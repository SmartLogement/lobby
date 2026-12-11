// SmartLogement "notify" function: sends phone notifications (web push).
// The app calls it right after someone logs a package, posts a notice or sends a unit message.
// It checks who is calling, reads the new row, and notifies:
//   package  -> the people in that unit
//   message  -> the people in that unit
//   notice   -> everyone, when management or the concierge posted it (urgent ones too);
//               management and the concierge, when a tenant posted it
//   repair   -> management and the concierge for a new request; the unit when its status changes
//   entry    -> the unit for a new entry notice; management and the concierge for the unit's answer
//   due      -> once a day, called by the database: jobs that are due, to management and the concierge;
//               also forgets the phones of people who were removed
// Notification keys: the VAPID_PUBLIC_KEY and VAPID_PRIVATE_JWK secrets if they're set; otherwise the
// function makes its own pair once and keeps it in the private push_keys table, so nobody has to copy keys.
// Uses only built-in web features, no libraries.

const env = (k: string) => Deno.env.get(k) ?? "";
const URL_ = env("SUPABASE_URL");
function pickKey(json: string, legacy: string) {
  try { const o = JSON.parse(env(json)); return o.default ?? Object.values(o)[0] ?? env(legacy); } catch { return env(legacy); }
}
const SECRET = pickKey("SUPABASE_SECRET_KEYS", "SUPABASE_SERVICE_ROLE_KEY");
const PUBLISHABLE = pickKey("SUPABASE_PUBLISHABLE_KEYS", "SUPABASE_ANON_KEY");
const APP = "https://smartlogement.github.io/lobby/";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};
const enc = new TextEncoder();
const b64u = (b: ArrayBuffer | Uint8Array) => {
  const u = b instanceof Uint8Array ? b : new Uint8Array(b);
  let s = ""; for (const x of u) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
const unb64u = (s: string) => {
  const t = s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4);
  return Uint8Array.from(atob(t), (c) => c.charCodeAt(0));
};
const cat = (...a: Uint8Array[]) => {
  const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0;
  for (const x of a) { o.set(x, i); i += x.length; } return o;
};
async function hmac(key: Uint8Array, data: Uint8Array) {
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, data));
}

// Encrypts a message for one phone (RFC 8291, aes128gcm).
export async function encryptPush(payload: Uint8Array, p256dh: string, authSecret: string, salt = crypto.getRandomValues(new Uint8Array(16))) {
  const ua = unb64u(p256dh), auth = unb64u(authSecret);
  const uaKey = await crypto.subtle.importKey("raw", ua, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const as = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const asPub = new Uint8Array(await crypto.subtle.exportKey("raw", as.publicKey));
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, as.privateKey, 256));
  const prkKey = await hmac(auth, shared);
  const ikm = await hmac(prkKey, cat(enc.encode("WebPush: info\0"), ua, asPub, new Uint8Array([1])));
  const prk = await hmac(salt, ikm);
  const cek = (await hmac(prk, cat(enc.encode("Content-Encoding: aes128gcm\0"), new Uint8Array([1])))).slice(0, 16);
  const nonce = (await hmac(prk, cat(enc.encode("Content-Encoding: nonce\0"), new Uint8Array([1])))).slice(0, 12);
  const key = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, cat(payload, new Uint8Array([2]))));
  const header = cat(salt, new Uint8Array([0, 0, 16, 0]), new Uint8Array([asPub.length]), asPub);
  return cat(header, ct);
}

// Signs the "it's really us" header that push services ask for (VAPID).
export async function vapidHeader(endpoint: string, pub: string, privJwk: string) {
  const aud = new URL(endpoint).origin;
  const h = b64u(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const c = b64u(enc.encode(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: APP })));
  const k = await crypto.subtle.importKey("jwk", JSON.parse(privJwk), { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, k, enc.encode(h + "." + c));
  return `vapid t=${h}.${c}.${b64u(sig)}, k=${pub}`;
}

let keyCache: { pub: string; priv: string } | null = null;
async function vapidKeys() {
  if (keyCache) return keyCache;
  if (env("VAPID_PUBLIC_KEY") && env("VAPID_PRIVATE_JWK")) return (keyCache = { pub: env("VAPID_PUBLIC_KEY"), priv: env("VAPID_PRIVATE_JWK") });
  const read = async () => ((await (await rest("push_keys?id=eq.1&select=pub,priv_jwk")).json()) as { pub: string; priv_jwk: string }[])?.[0];
  let row = await read();
  if (!row) {
    const k = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    const pub = b64u(await crypto.subtle.exportKey("raw", k.publicKey));
    const priv = JSON.stringify(await crypto.subtle.exportKey("jwk", k.privateKey));
    await rest("push_keys", { method: "POST", headers: { Prefer: "resolution=ignore-duplicates,return=minimal" }, body: JSON.stringify({ id: 1, pub, priv_jwk: priv }) });
    row = await read();
  }
  if (!row) throw new Error("notification keys missing");
  return (keyCache = { pub: row.pub, priv: row.priv_jwk });
}

function rest(path: string, init: RequestInit = {}) {
  const headers: Record<string, string> = { apikey: SECRET, "Content-Type": "application/json" };
  if (SECRET.split(".").length === 3) headers.Authorization = "Bearer " + SECRET;
  return fetch(`${URL_}/rest/v1/${path}`, { ...init, headers: { ...headers, ...(init.headers as Record<string, string> ?? {}) } });
}
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const q = encodeURIComponent;

type Msg = { title: string; body: string; url: string };
const recent = (t?: string | null) => !!t && Date.now() - Date.parse(t) < 10 * 60 * 1000;
const STAFF = "role=in.(staff,mgmt)";
const when = (a: string, b?: string | null) => {
  const o: Intl.DateTimeFormatOptions = { timeZone: "America/Toronto", weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" };
  const s = new Date(a).toLocaleString("en-CA", o);
  return b ? `${s} – ${new Date(b).toLocaleTimeString("en-CA", { timeZone: "America/Toronto", hour: "numeric", minute: "2-digit" })}` : s;
};
const REPAIR: Record<string, string> = {
  received: "Repair request received · Demande de réparation reçue",
  scheduled: "Repair scheduled · Réparation prévue",
  fixed: "Repair done · Réparation terminée",
  cancelled: "Repair request closed · Demande de réparation fermée",
};

// Sends one notification to every phone of these people.
async function sendTo(ids: string[], m: Msg) {
  if (!ids.length) return 0;
  const { pub, priv } = await vapidKeys();
  const subs = await (await rest(`push_subscriptions?user_id=in.(${ids.map(q).join(",")})&select=id,endpoint,p256dh,auth`)).json();
  const payload = enc.encode(JSON.stringify({ title: String(m.title).slice(0, 120), body: String(m.body).slice(0, 300), url: m.url }));
  let sent = 0;
  await Promise.all((subs as { id: string; endpoint: string; p256dh: string; auth: string }[]).map(async (s) => {
    try {
      const r = await fetch(s.endpoint, {
        method: "POST",
        headers: { Authorization: await vapidHeader(s.endpoint, pub, priv), "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: "86400", Urgency: "high" },
        body: await encryptPush(payload, s.p256dh, s.auth),
      });
      if (r.status === 404 || r.status === 410) await rest(`push_subscriptions?id=eq.${q(s.id)}`, { method: "DELETE" });
      else if (r.ok) sent++;
      else console.log("push failed", r.status, await r.text());
    } catch (e) { console.log("push error", String(e)); }
  }));
  return sent;
}
const people = async (filter: string, not?: string) =>
  ((await (await rest(`members?${filter}&approved=is.true&select=user_id`)).json()) as { user_id: string }[])
    .map((m) => m.user_id).filter((x) => x !== not);

// Once a day (called by the database's scheduler): remind staff about jobs that are due.
// Each job is reminded at most once a day, so extra calls do nothing.
async function runDue() {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Toronto" });
  const jobs = await (await rest(`jobs?done=is.false&next_due=lte.${today}&or=(reminded_on.is.null,reminded_on.lt.${today})&select=id,building_id,title,next_due,for_role`)).json() as
    { id: string; building_id: string; title: string; next_due: string; for_role: string }[];
  let sent = 0;
  const groups = new Map<string, typeof jobs>();
  for (const j of jobs) { const k = j.building_id + "|" + j.for_role; groups.set(k, [...(groups.get(k) ?? []), j]); }
  for (const [k, list] of groups) {
    const [b, role] = k.split("|");
    const roles = role === "both" ? STAFF : `role=eq.${q(role)}`;
    const ids = await people(`building_id=eq.${q(b)}&${roles}`);
    const late = list.filter((j) => j.next_due < today).length;
    sent += await sendTo(ids, {
      title: list.length === 1 ? `Job due · Tâche à faire: ${list[0].title}` : `${list.length} jobs due · ${list.length} tâches à faire`,
      body: list.map((j) => j.title).join(", ") + (late ? ` (${late} late · ${late} en retard)` : ""),
      url: APP + "#jobs",
    });
    await rest(`jobs?id=in.(${list.map((j) => q(j.id)).join(",")})`, { method: "PATCH", body: JSON.stringify({ reminded_on: today }) });
  }
  return json({ jobs: jobs.length, sent, cleaned: await cleanSubs() });
}

// Phones of people who were removed from every building stop being kept.
async function cleanSubs() {
  const mem = await (await rest("members?select=user_id")).json();
  const subs = await (await rest("push_subscriptions?select=id,user_id")).json();
  if (!Array.isArray(mem) || !Array.isArray(subs) || !mem.length) return 0;
  const keep = new Set(mem.map((m: { user_id: string }) => m.user_id));
  const gone = (subs as { id: string; user_id: string }[]).filter((s) => !keep.has(s.user_id)).map((s) => s.id);
  for (let i = 0; i < gone.length; i += 50) await rest(`push_subscriptions?id=in.(${gone.slice(i, i + 50).map(q).join(",")})`, { method: "DELETE" });
  return gone.length;
}

export async function handler(req: Request) {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  // The app asks for the public half of the notification keys with a GET.
  if (req.method === "GET") { try { return json({ vapid: (await vapidKeys()).pub }); } catch (e) { console.log("keys error", String(e)); return json({ vapid: null }); } }
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  let body: { kind?: string; id?: string };
  try { body = await req.json(); } catch { return json({ error: "bad request" }, 400); }
  try {
    if (body.kind === "due") return await runDue();
    const auth = req.headers.get("Authorization") ?? "";
    const who = await fetch(`${URL_}/auth/v1/user`, { headers: { apikey: PUBLISHABLE, Authorization: auth } });
    if (!who.ok) return json({ error: "sign in first" }, 401);
    const uid = (await who.json()).id as string;
    const table = ({ package: "packages", notice: "notices", message: "unit_messages", repair: "repairs", entry: "entry_notices" } as Record<string, string>)[body.kind ?? ""];
    if (!table || !/^[0-9a-f-]{36}$/.test(body.id ?? "")) return json({ error: "bad request" }, 400);
    const row = (await (await rest(`${table}?id=eq.${q(body.id!)}&select=*`)).json())?.[0];
    if (!row) return json({ error: "not found" }, 404);
    const b = `building_id=eq.${q(row.building_id)}`, unit = `${b}&unit=eq.${q(row.unit)}`;
    // Only the person who just made the change can send its notification.
    const mine = (by: string | null, at: string | null) => by === uid && recent(at);
    let ids: string[] = [], m: Msg;
    if (body.kind === "package") {
      if (!mine(row.logged_by, row.logged_at)) return json({ error: "not yours" }, 403);
      ids = await people(unit, uid);
      m = { title: "Package for you · Colis pour vous", body: `Unit ${row.unit} · Logement ${row.unit}`, url: APP };
    } else if (body.kind === "message") {
      if (!mine(row.sent_by, row.sent_at)) return json({ error: "not yours" }, 403);
      ids = await people(unit, uid);
      m = { title: row.title, body: row.body ?? "Message from management · Message de la gestion", url: APP + "#messages" };
    } else if (body.kind === "notice") {
      if (!mine(row.posted_by, row.posted_at)) return json({ error: "not yours" }, 403);
      // A notice from management or the concierge goes to everyone; a tenant's notice only to them.
      const me = (await (await rest(`members?${b}&user_id=eq.${q(uid)}&approved=is.true&select=role`)).json()) as { role: string }[];
      const fromStaff = me.some((x) => x.role === "staff" || x.role === "mgmt");
      ids = await people(fromStaff ? b : `${b}&${STAFF}`, uid);
      m = row.urgent
        ? { title: row.title, body: row.body ?? "SmartLogement", url: APP + "#noticeboard" }
        : { title: "New notice · Nouvel avis", body: row.title, url: APP + "#noticeboard" };
    } else if (body.kind === "repair") {
      if (!mine(row.updated_by, row.updated_at)) return json({ error: "not yours" }, 403);
      if (row.status === "new") {
        ids = await people(`${b}&${STAFF}`, uid);
        m = { title: "New repair request · Nouvelle demande de réparation", body: `Unit ${row.unit} · Logement ${row.unit}: ${row.title}`, url: APP + "#repairs" };
      } else {
        ids = await people(unit, uid);
        const extra = [row.status === "scheduled" ? row.scheduled_for : null, row.staff_note].filter(Boolean).join(" · ");
        m = { title: REPAIR[row.status] ?? "Repair update · Mise à jour de la réparation", body: row.title + (extra ? ` · ${extra}` : ""), url: APP + "#repairs" };
      }
    } else {
      if (row.answered_by && mine(row.answered_by, row.answered_at)) {
        ids = await people(`${b}&${STAFF}`, uid);
        m = row.answer === "ok"
          ? { title: `Unit ${row.unit} said OK · Le logement ${row.unit} a dit OK`, body: `${row.reason} · ${when(row.starts_at, row.ends_at)}`, url: APP + "#messages" }
          : { title: `Unit ${row.unit} asks for another time · Le logement ${row.unit} demande un autre moment`, body: row.answer_note ?? row.reason, url: APP + "#messages" };
      } else if (mine(row.sent_by, row.sent_at)) {
        ids = await people(unit, uid);
        m = { title: "Entry notice · Avis d'entrée", body: `${when(row.starts_at, row.ends_at)} · ${row.reason}`, url: APP + "#messages" };
      } else return json({ error: "not yours" }, 403);
    }
    return json({ sent: await sendTo(ids, m) });
  } catch (e) {
    console.log("notify error", String(e));
    return json({ error: String((e as Error).message ?? e) }, 500);
  }
}

Deno.serve(handler);
