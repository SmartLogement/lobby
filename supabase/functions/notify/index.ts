// SmartLogement "notify" function: sends phone notifications (web push).
// The app calls it right after someone logs a package, posts a notice or sends a unit message.
// It checks who is calling, reads the new row, and notifies:
//   package  -> the people in that unit
//   notice   -> everyone, when management or the concierge posted it;
//               management and the concierge, when a tenant posted it
//   message  -> the people in that unit
// Needs two secrets: VAPID_PUBLIC_KEY and VAPID_PRIVATE_JWK (made on the setup page).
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

function rest(path: string, init: RequestInit = {}) {
  const headers: Record<string, string> = { apikey: SECRET, "Content-Type": "application/json" };
  if (SECRET.split(".").length === 3) headers.Authorization = "Bearer " + SECRET;
  return fetch(`${URL_}/rest/v1/${path}`, { ...init, headers: { ...headers, ...(init.headers as Record<string, string> ?? {}) } });
}
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const q = encodeURIComponent;

export async function handler(req: Request) {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  // The app asks for the public half of the notification keys with a GET.
  if (req.method === "GET") return json({ vapid: env("VAPID_PUBLIC_KEY") || null });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  const auth = req.headers.get("Authorization") ?? "";
  const who = await fetch(`${URL_}/auth/v1/user`, { headers: { apikey: PUBLISHABLE, Authorization: auth } });
  if (!who.ok) return json({ error: "sign in first" }, 401);
  const uid = (await who.json()).id as string;
  let body: { kind?: string; id?: string };
  try { body = await req.json(); } catch { return json({ error: "bad request" }, 400); }
  const table = ({ package: "packages", notice: "notices", message: "unit_messages" } as Record<string, string>)[body.kind ?? ""];
  if (!table || !/^[0-9a-f-]{36}$/.test(body.id ?? "")) return json({ error: "bad request" }, 400);
  const rows = await (await rest(`${table}?id=eq.${q(body.id!)}&select=*`)).json();
  const row = rows?.[0];
  if (!row) return json({ error: "not found" }, 404);
  const author = row.logged_by ?? row.posted_by ?? row.sent_by;
  const at = Date.parse(row.logged_at ?? row.posted_at ?? row.sent_at);
  if (author !== uid) return json({ error: "not yours" }, 403);
  if (!(Date.now() - at < 10 * 60 * 1000)) return json({ error: "too old" }, 400);

  const b = q(row.building_id);
  let filter: string, title: string, text: string, url: string;
  if (body.kind === "notice") {
    // A notice from management or the concierge goes to everyone; a tenant's notice only to them.
    const mine = await (await rest(`members?building_id=eq.${b}&user_id=eq.${q(uid)}&approved=is.true&select=role`)).json();
    const fromStaff = (mine as { role: string }[]).some((m) => m.role === "staff" || m.role === "mgmt");
    filter = fromStaff ? `building_id=eq.${b}&approved=is.true` : `building_id=eq.${b}&approved=is.true&role=in.(staff,mgmt)`;
    title = "New notice · Nouvel avis";
    text = row.title; url = APP + "#noticeboard";
  } else if (body.kind === "message") {
    filter = `building_id=eq.${b}&approved=is.true&unit=eq.${q(row.unit)}`;
    title = row.title; text = row.body ?? "Message from management · Message de la gestion"; url = APP + "#messages";
  } else {
    filter = `building_id=eq.${b}&approved=is.true&unit=eq.${q(row.unit)}`;
    title = "Package for you · Colis pour vous";
    text = `Unit ${row.unit} · Logement ${row.unit}`; url = APP;
  }
  const members = await (await rest(`members?${filter}&select=user_id`)).json();
  const ids = (members as { user_id: string }[]).map((m) => m.user_id).filter((x) => x !== uid);
  if (!ids.length) return json({ sent: 0 });
  const subs = await (await rest(`push_subscriptions?user_id=in.(${ids.map(q).join(",")})&select=id,endpoint,p256dh,auth`)).json();
  const payload = enc.encode(JSON.stringify({ title: String(title).slice(0, 120), body: String(text).slice(0, 300), url }));
  const pub = env("VAPID_PUBLIC_KEY"), priv = env("VAPID_PRIVATE_JWK");
  if (!pub || !priv) return json({ error: "notification keys missing" }, 500);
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
  return json({ sent });
}

Deno.serve(handler);
