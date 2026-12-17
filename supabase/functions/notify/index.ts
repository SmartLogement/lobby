// SmartLogement "notify" function: sends phone notifications (web push, and Apple push for the iPhone app).
// The app calls it right after someone logs a package, posts a notice or sends a unit message.
// It checks who is calling, reads the new row, and notifies:
//   package  -> the people in that unit
//   message  -> the people in that unit
//   notice   -> everyone, when management or the concierge posted it (urgent ones too);
//               management and the concierge, when a tenant posted it
//   repair   -> management and the concierge for a new request; the unit when it's acknowledged (seen)
//               and each time its status changes
//   entry    -> the unit for a new entry notice; management and the concierge for the unit's answer
//   courier  -> no sign-in: a delivery person scanned the lobby poster; logs the package with its photo
//               and notifies that unit (limited per phone, per unit and per building)
//   delete_me -> the signed-in person deletes their own account
//   due      -> every hour, called by the database: jobs whose reminder time has come (on the day or the
//               evening before), to management and the concierge; once a day also forgets the phones
//               of people who were removed
//   escalate -> every 5 minutes, called by the database: repair reports nobody acknowledged in time
//               (an hour by default) go to management, once each; outside quiet hours unless major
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
const APP = "https://smartlogement.ca/";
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

// alarm: a fire alert. Phones keep it on screen until it's tapped and alert again even if an older one is showing.
type Msg = { title: string; body: string; url: string; alarm?: boolean; tag?: string };
// An urgent notice about a fire, but not an all clear, a planned test or a back to normal. app.js uses the same test.
const FIRE_RE = /\b(fire|smoke|evacuat)|feu|incendie|fum[ée]e|[ée]vacu/i;
const CALM_RE = /all clear|fin de l'alerte|\btests?\b|test prévu|false alarm|fausse alarme|back to normal|retour [àa] la normale/i;
const isFire = (n: { urgent?: boolean | null; title?: string | null; body?: string | null }) =>
  !!n.urgent && !CALM_RE.test(n.title ?? "") && FIRE_RE.test(`${n.title ?? ""} ${n.body ?? ""}`);
const recent = (t?: string | null) => !!t && Date.now() - Date.parse(t) < 10 * 60 * 1000;
const STAFF = "role=in.(staff,mgmt)";
const when = (a: string, b?: string | null) => {
  const o: Intl.DateTimeFormatOptions = { timeZone: "America/Toronto", weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" };
  const s = new Date(a).toLocaleString("en-CA", o);
  return b ? `${s} – ${new Date(b).toLocaleTimeString("en-CA", { timeZone: "America/Toronto", hour: "numeric", minute: "2-digit" })}` : s;
};
const PLACE: Record<string, string> = {
  washer1: "Washer 1 · Laveuse 1", washer2: "Washer 2 · Laveuse 2", dryer1: "Dryer 1 · Sécheuse 1", dryer2: "Dryer 2 · Sécheuse 2",
  laundry: "Laundry room · Salle de lavage",
};
const SPOT: Record<string, string> = {
  shelf: "in the lobby · dans le hall", desk: "at the concierge desk · au bureau du concierge",
  mailroom: "in the mailroom · à la salle du courrier", door: "at your door · à votre porte",
};
const CARRIERS = new Set(["canadapost", "purolator", "ups", "fedex", "amazon", "intelcom", "dhl", "other"]);
const REPAIR: Record<string, string> = {
  received: "Repair request received · Demande de réparation reçue",
  scheduled: "Repair scheduled · Réparation prévue",
  fixed: "Repair done · Réparation terminée",
  cancelled: "Repair request closed · Demande de réparation fermée",
};

// iPhone app (App Store version): Apple push. It stays off until the four APNS_ secrets are set.
// The app saves its Apple device token as the endpoint APNS_PREFIX + token.
const APNS_PREFIX = "https://api.push.apple.com/3/device/";
const APNS = { p8: env("APNS_KEY_P8"), kid: env("APNS_KEY_ID"), team: env("APNS_TEAM_ID"), topic: env("APNS_TOPIC") || "ca.smartlogement.app", sandbox: env("APNS_SANDBOX") === "1" };
let apnsJwt: { t: string; at: number } | null = null;
async function apnsToken() {
  if (apnsJwt && Date.now() - apnsJwt.at < 40 * 60 * 1000) return apnsJwt.t;
  const der = APNS.p8.replace(/\\n/g, "\n").replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const key = await crypto.subtle.importKey("pkcs8", Uint8Array.from(atob(der), (c) => c.charCodeAt(0)), { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const head = b64u(enc.encode(JSON.stringify({ alg: "ES256", kid: APNS.kid })));
  const claims = b64u(enc.encode(JSON.stringify({ iss: APNS.team, iat: Math.floor(Date.now() / 1000) })));
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, enc.encode(head + "." + claims));
  apnsJwt = { t: `${head}.${claims}.${b64u(sig)}`, at: Date.now() };
  return apnsJwt.t;
}
async function sendApple(s: { id: string; endpoint: string }, m: Msg) {
  if (!APNS.p8 || !APNS.kid || !APNS.team) return false;
  const tok = s.endpoint.slice(APNS_PREFIX.length);
  if (!/^[0-9a-fA-F]{32,200}$/.test(tok)) { await rest(`push_subscriptions?id=eq.${q(s.id)}`, { method: "DELETE" }); return false; }
  const host = APNS.sandbox ? "https://api.sandbox.push.apple.com" : "https://api.push.apple.com";
  const r = await fetch(`${host}/3/device/${tok}`, {
    method: "POST",
    headers: { authorization: "bearer " + await apnsToken(), "apns-topic": APNS.topic, "apns-push-type": "alert", "apns-priority": "10", "apns-expiration": String(Math.floor(Date.now() / 1000) + 86400), "content-type": "application/json" },
    // Fire alerts are "time-sensitive" so they break through a Focus that allows it. A true critical alert
    // (rings on silent) needs Apple's approval and a special entitlement, which this app doesn't have.
    body: JSON.stringify({ aps: { alert: { title: String(m.title).slice(0, 120), body: String(m.body).slice(0, 300) }, sound: "default", ...(m.alarm ? { "interruption-level": "time-sensitive", "thread-id": m.tag ?? "fire" } : {}) }, url: m.url }),
  });
  if (r.ok) return true;
  const why = await r.text();
  if (r.status === 410 || /BadDeviceToken|DeviceTokenNotForTopic|Unregistered/.test(why)) await rest(`push_subscriptions?id=eq.${q(s.id)}`, { method: "DELETE" });
  else console.log("apple push failed", r.status, why);
  return false;
}

// Sends one notification to every phone of these people.
async function sendTo(ids: string[], m: Msg) {
  if (!ids.length) return 0;
  const { pub, priv } = await vapidKeys();
  const subs = await (await rest(`push_subscriptions?user_id=in.(${ids.map(q).join(",")})&select=id,endpoint,p256dh,auth`)).json();
  const payload = enc.encode(JSON.stringify({ title: String(m.title).slice(0, 120), body: String(m.body).slice(0, 300), url: m.url, ...(m.alarm ? { alarm: true, tag: m.tag } : {}) }));
  let sent = 0;
  await Promise.all((subs as { id: string; endpoint: string; p256dh: string; auth: string }[]).map(async (s) => {
    try {
      if (s.endpoint.startsWith(APNS_PREFIX)) { if (await sendApple(s, m)) sent++; return; }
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

// Every hour (called by the database's scheduler): remind staff about jobs that are due.
// Each job has its own reminder hour in the building's time zone (8 AM unless set), on the day it's due
// or the day before. Ordinary jobs remind again each day at that hour until marked done. Jobs on set
// weekdays (garbage bins on Tuesday and Thursday) remind once, and a missed day moves on to the next one.
// A job is reminded at most once a day, so extra calls do nothing.
type Job = { id: string; building_id: string; title: string; next_due: string; for_role: string; weekdays: number[] | null;
  remind_hour: number | null; remind_days_before: number | null; reminded_on: string | null };
const addDays = (d: string, n: number) => new Date(Date.parse(d + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10);
const dow = (d: string) => new Date(d + "T12:00:00Z").getUTCDay();
// First date on or after d that falls on one of the weekdays.
export const onWeekday = (d: string, days: number[]) => { for (let i = 0; i < 7; i++) { const x = addDays(d, i); if (days.includes(dow(x))) return x; } return d; };
const dayName = (d: string, l: string) => new Date(d + "T12:00:00Z").toLocaleDateString(l, { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" });
function localNow(tz: string) {
  const f = (z: string) => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: z, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).map((x) => [x.type, x.value]));
    return { day: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour) % 24 };
  };
  try { return f(tz || "America/Toronto"); } catch { return f("America/Toronto"); }
}
// Whether a job's reminder is due now, given the building's date and hour.
export function remindNow(j: Job, day: string, hour: number) {
  if (j.reminded_on && j.reminded_on >= day) return false;
  const h = j.remind_hour ?? 8, on = addDays(j.next_due, -(j.remind_days_before ?? 0));
  if (hour < h) return false;
  return j.weekdays?.length ? day === on : day >= on;
}
async function runDue() {
  const blds = (await (await rest("buildings?select=id,time_zone")).json()) as { id: string; time_zone: string | null }[];
  const tz = new Map((Array.isArray(blds) ? blds : []).map((b) => [b.id, b.time_zone ?? ""]));
  const soon = addDays(new Date().toISOString().slice(0, 10), 2);
  let jobs = await (await rest(`jobs?done=is.false&next_due=lte.${soon}&select=id,building_id,title,next_due,for_role,weekdays,remind_hour,remind_days_before,reminded_on`)).json() as Job[];
  // Before update 10 the reminder columns don't exist yet: fall back to the old once-a-day list.
  if (!Array.isArray(jobs)) jobs = ((await (await rest(`jobs?done=is.false&next_due=lte.${soon}&select=id,building_id,title,next_due,for_role,reminded_on`)).json()) ?? []) as Job[];
  let sent = 0, moved = 0;
  const groups = new Map<string, { j: Job; day: string }[]>();
  for (const j of Array.isArray(jobs) ? jobs : []) {
    const { day, hour } = localNow(tz.get(j.building_id) ?? "");
    // A weekday job whose day went by without being marked done moves on to its next weekday.
    if (j.weekdays?.length && j.next_due < day) {
      const next = onWeekday(day, j.weekdays);
      const r = await rest(`jobs?id=eq.${q(j.id)}&next_due=eq.${j.next_due}&done=is.false`, { method: "PATCH", body: JSON.stringify({ next_due: next }) });
      if (!r.ok) continue;
      j.next_due = next; moved++;
    }
    if (!remindNow(j, day, hour)) continue;
    const k = j.building_id + "|" + j.for_role;
    groups.set(k, [...(groups.get(k) ?? []), { j, day }]);
  }
  for (const [k, list] of groups) {
    const [b, role] = k.split("|");
    const roles = role === "both" ? STAFF : `role=eq.${q(role)}`;
    const ids = await people(`building_id=eq.${q(b)}&${roles}`);
    const late = list.filter((x) => x.j.next_due < x.day).length;
    const tmrw = (x: { j: Job; day: string }) => x.j.next_due > x.day;
    const one = list.length === 1 ? list[0] : null;
    sent += await sendTo(ids, {
      title: one
        ? (tmrw(one) ? `Tomorrow · Demain: ${one.j.title}` : `Job due · Tâche à faire: ${one.j.title}`)
        : `${list.length} jobs due · ${list.length} tâches à faire`,
      body: one && tmrw(one)
        ? `Due ${dayName(one.j.next_due, "en-CA")} · Prévu ${dayName(one.j.next_due, "fr-CA")}`
        : list.map((x) => x.j.title + (tmrw(x) ? " (tomorrow · demain)" : "")).join(", ") + (late ? ` (${late} late · ${late} en retard)` : ""),
      url: APP + "#jobs",
    });
    for (const { j, day } of list) await rest(`jobs?id=eq.${q(j.id)}`, { method: "PATCH", body: JSON.stringify({ reminded_on: day }) });
  }
  // Housekeeping once a day (around 3 AM Montreal time), not every hour.
  let cleaned = 0;
  if (localNow("America/Toronto").hour === 3) {
    await rest(`courier_hits?at=lt.${new Date(Date.now() - 3 * 864e5).toISOString()}`, { method: "DELETE" });
    cleaned = await cleanSubs();
  }
  return json({ jobs: Array.isArray(jobs) ? jobs.length : 0, moved, sent, cleaned });
}

// Every 5 minutes (called by the database's scheduler): a report still "New" and not acknowledged
// after the building's wait (an hour by default) goes to management, once. Reports older than a day
// are left alone, so turning this on doesn't flood anyone with old reports.
// Quiet hours (7 PM to 7 AM by default, building time): only major reports go out at night: ones marked
// urgent, laundry room reports, and ones that mention a leak, flooding, fire, smoke or gas. The rest wait
// and go out when quiet hours end.
const waited = (min: number, fr = false) => min % 60 !== 0 ? `${min} min`
  : `${min / 60} ${fr ? "heure" : "hour"}${min > 60 ? "s" : ""}`;
const MAJOR = /leak|flood|burst|fire|smoke|gas\b|sprinkler|fuite|inond|d[ée]g[âa]t d'eau|feu\b|incendie|fum[ée]e|gaz\b|gicleur/i;
type Rep = { id: string; unit: string; title: string; details: string | null; place: string | null; urgent: boolean | null };
const isMajor = (x: Rep) => !!x.urgent || (!!x.place && x.place !== "unit") || MAJOR.test(`${x.title} ${x.details ?? ""}`);
function inQuiet(tz: string, from: string | null, until: string | null) {
  if (!from || !until) return false;
  let hm: string;
  try { hm = new Date().toLocaleTimeString("en-GB", { timeZone: tz || "America/Toronto", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }); }
  catch { hm = new Date().toLocaleTimeString("en-GB", { timeZone: "America/Toronto", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }); }
  const f = from.slice(0, 5), u = until.slice(0, 5);
  return f <= u ? hm >= f && hm < u : hm >= f || hm < u;
}
async function runEscalate() {
  const blds = (await (await rest("buildings?escalate_minutes=not.is.null&select=id,escalate_minutes,quiet_from,quiet_until,time_zone")).json()) as
    { id: string; escalate_minutes: number; quiet_from: string | null; quiet_until: string | null; time_zone: string | null }[];
  let reports = 0, sent = 0, held = 0;
  for (const bl of Array.isArray(blds) ? blds : []) {
    const cutoff = new Date(Date.now() - bl.escalate_minutes * 60e3).toISOString();
    const oldest = new Date(Date.now() - bl.escalate_minutes * 60e3 - 864e5).toISOString();
    const due = (await (await rest(`repairs?building_id=eq.${q(bl.id)}&status=eq.new&acknowledged_at=is.null&escalated_at=is.null&created_at=lt.${cutoff}&created_at=gt.${oldest}&select=id,unit,title,details,place,urgent`)).json()) as Rep[];
    if (!Array.isArray(due) || !due.length) continue;
    const quiet = inQuiet(bl.time_zone ?? "", bl.quiet_from, bl.quiet_until);
    const pick = quiet ? due.filter(isMajor) : due;
    held += due.length - pick.length;
    if (!pick.length) continue;
    // Claim the reports first (only rows not yet escalated), so two runs at once can't both send.
    const r = await rest(`repairs?id=in.(${pick.map((x) => q(x.id)).join(",")})&escalated_at=is.null&acknowledged_at=is.null&status=eq.new`, {
      method: "PATCH", headers: { Prefer: "return=representation" },
      body: JSON.stringify({ escalated_at: new Date().toISOString() }),
    });
    const list = (r.ok ? await r.json() : []) as Rep[];
    if (!list.length) continue;
    reports += list.length;
    const ids = await people(`building_id=eq.${q(bl.id)}&role=eq.mgmt`);
    const line = (x: Rep) => `${x.place && x.place !== "unit" ? PLACE[x.place] + ": " : ""}${x.title} (unit ${x.unit} · logement ${x.unit})`;
    sent += await sendTo(ids, {
      title: `${quiet ? "Urgent · " : ""}Not acknowledged after ${waited(bl.escalate_minutes)} · Sans réponse après ${waited(bl.escalate_minutes, true)}`,
      body: list.length === 1 ? line(list[0]) : `${list.length} reports · ${list.length} demandes: ` + list.map(line).join(", "),
      url: APP + "#repairs",
    });
  }
  return json({ escalated: reports, sent, held });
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

// A delivery person (no account) left a package. Everything is checked here, with the server key:
// the building's courier code, the unit's format, a real photo, and how often this phone has sent.
// The answer is the same whether or not anyone in that unit uses the app, so the page reveals nothing.
const LIMITS = { phoneHour: 8, phoneDay: 30, unitHour: 4, buildingHour: 60 };
async function count(path: string) {
  const r = await rest(path + "&select=id", { method: "HEAD", headers: { Prefer: "count=exact" } });
  return Number((r.headers.get("content-range") ?? "*/0").split("/")[1]) || 0;
}
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
function photoType(b: Uint8Array) {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return ["image/jpeg", "jpg"];
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return ["image/png", "png"];
  if (String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP") return ["image/webp", "webp"];
  return null;
}
async function courierBuilding(code: string) {
  if (!/^[A-Z0-9]{4,12}$/.test(code)) return null;
  return ((await (await rest(`buildings?courier_code=eq.${q(code)}&select=id,name`)).json()) as { id: string; name: string }[])?.[0] ?? null;
}
async function courier(req: Request, body: Record<string, unknown>) {
  const bld = await courierBuilding(String(body.code ?? "").toUpperCase().trim());
  if (!bld) return json({ error: "code" }, 404);
  const unit = String(body.unit ?? "").toUpperCase().replace(/\s+/g, "");
  if (!/^[0-9A-Z-]{1,6}$/.test(unit)) return json({ error: "unit" }, 400);
  const carrier = CARRIERS.has(String(body.carrier)) ? String(body.carrier) : "other";
  const spot = String(body.spot) in SPOT ? String(body.spot) : "shelf";
  const mt = /^data:image\/(?:jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(body.photo ?? ""));
  if (!mt || mt[1].length > 4_200_000) return json({ error: "photo" }, 400);
  const bytes = unb64(mt[1]), kind = photoType(bytes);
  if (!kind || bytes.length < 1500) return json({ error: "photo" }, 400);
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("cf-connecting-ip") || "unknown";
  const ipHash = b64u(await crypto.subtle.digest("SHA-256", enc.encode(SECRET.slice(-16) + "|" + ip))).slice(0, 32);
  const hour = new Date(Date.now() - 3600e3).toISOString(), day = new Date(Date.now() - 864e5).toISOString();
  const B = `building_id=eq.${q(bld.id)}`;
  const [ph, pd, uh, bh] = await Promise.all([
    count(`courier_hits?ip_hash=eq.${ipHash}&at=gt.${hour}`), count(`courier_hits?ip_hash=eq.${ipHash}&at=gt.${day}`),
    count(`courier_hits?${B}&unit=eq.${q(unit)}&at=gt.${hour}`), count(`courier_hits?${B}&at=gt.${hour}`)]);
  if (ph >= LIMITS.phoneHour || pd >= LIMITS.phoneDay || uh >= LIMITS.unitHour || bh >= LIMITS.buildingHour) return json({ error: "limit" }, 429);
  await rest("courier_hits", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ building_id: bld.id, unit, ip_hash: ipHash }) });
  const path = `${bld.id}/${unit}/courier-${crypto.randomUUID()}.${kind[1]}`;
  const sh: Record<string, string> = { apikey: SECRET, "Content-Type": kind[0], "x-upsert": "false" };
  if (SECRET.split(".").length === 3) sh.Authorization = "Bearer " + SECRET;
  const up = await fetch(`${URL_}/storage/v1/object/repair-photos/${path}`, { method: "POST", headers: sh, body: bytes });
  if (!up.ok) { console.log("courier photo failed", up.status, await up.text()); return json({ error: "photo upload" }, 502); }
  const ins = await rest("packages", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ building_id: bld.id, unit, carrier, size: "medium", spot, photo_path: path, source: "courier" }) });
  if (!ins.ok) { console.log("courier package failed", ins.status, await ins.text()); return json({ error: "save" }, 500); }
  const ids = await people(`${B}&unit=eq.${q(unit)}`);
  const sent = await sendTo(ids, { title: "Package delivered · Colis livré", body: `A delivery person left a package ${SPOT[spot].split(" · ")[0]}. · Un livreur a laissé un colis ${SPOT[spot].split(" · ")[1]}.`, url: APP });
  console.log("courier", unit, "phones", sent);
  return json({ ok: true });
}

export async function handler(req: Request) {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  // The app asks for the public half of the notification keys with a GET.
  if (req.method === "GET" && new URL(req.url).searchParams.get("courier")) {
    const bld = await courierBuilding(String(new URL(req.url).searchParams.get("courier")).toUpperCase());
    return bld ? json({ building: bld.name }) : json({ error: "code" }, 404);
  }
  if (req.method === "GET") { try { return json({ vapid: (await vapidKeys()).pub }); } catch (e) { console.log("keys error", String(e)); return json({ vapid: null }); } }
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  let body: { kind?: string; id?: string; [k: string]: unknown };
  try { body = await req.json(); } catch { return json({ error: "bad request" }, 400); }
  try {
    if (body.kind === "due") return await runDue();
    if (body.kind === "escalate") return await runEscalate();
    if (body.kind === "courier") return await courier(req, body);
    const auth = req.headers.get("Authorization") ?? "";
    const who = await fetch(`${URL_}/auth/v1/user`, { headers: { apikey: PUBLISHABLE, Authorization: auth } });
    if (!who.ok) return json({ error: "sign in first" }, 401);
    const uid = (await who.json()).id as string;
    // The app reports why turning on notifications failed on a phone, so it shows in the logs.
    if (body.kind === "diag") { console.log("push diag", uid, String(body.msg ?? "").slice(0, 400)); return json({ ok: true }); }
    // "Send me a test": goes only to the phones saved for the person asking.
    if (body.kind === "test") {
      const n = (await (await rest(`push_subscriptions?user_id=eq.${q(uid)}&select=id`)).json() as unknown[]).length;
      const sent = await sendTo([uid], { title: "SmartLogement", body: "Notifications work on this phone. · Les notifications fonctionnent sur ce téléphone.", url: APP });
      return json({ phones: n, sent });
    }
    // "Delete my account": removes the person's sign-in. Their membership, saved phones and phone codes go with it;
    // packages, notices and repairs they logged stay for the building, without their name.
    // A building's last manager can't delete themselves while other people are in it.
    if (body.kind === "delete_me") {
      const mine = (await (await rest(`members?user_id=eq.${q(uid)}&role=eq.mgmt&approved=is.true&select=building_id`)).json()) as { building_id: string }[];
      for (const m of mine) {
        const others = (await (await rest(`members?building_id=eq.${q(m.building_id)}&user_id=neq.${q(uid)}&select=role,approved`)).json()) as { role: string; approved: boolean }[];
        if (others.length && !others.some((o) => o.role === "mgmt" && o.approved)) return json({ error: "last manager" }, 409);
      }
      const h: Record<string, string> = { apikey: SECRET };
      if (SECRET.split(".").length === 3) h.Authorization = "Bearer " + SECRET;
      const del = await fetch(`${URL_}/auth/v1/admin/users/${uid}`, { method: "DELETE", headers: h });
      if (!del.ok) { console.log("delete account failed", del.status, await del.text()); return json({ error: "delete" }, 500); }
      console.log("account deleted", uid);
      return json({ deleted: true });
    }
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
        ? { title: row.title, body: row.body ?? "SmartLogement", url: APP + "#noticeboard", ...(isFire(row) ? { alarm: true, tag: "fire-" + row.id } : {}) }
        : { title: "New notice · Nouvel avis", body: row.title, url: APP + "#noticeboard" };
    } else if (body.kind === "repair") {
      if (!mine(row.updated_by, row.updated_at)) return json({ error: "not yours" }, 403);
      const where = row.place && row.place !== "unit" ? PLACE[row.place] : "";
      if (row.status === "new" && where) {
        ids = await people(`${b}&${STAFF}`, uid);
        m = { title: "Laundry problem · Problème à la buanderie", body: `${where}: ${row.title} (unit ${row.unit} · logement ${row.unit})`, url: APP + "#laundry" };
      } else if (row.status === "new") {
        ids = await people(`${b}&${STAFF}`, uid);
        m = { title: "New repair request · Nouvelle demande de réparation", body: `Unit ${row.unit} · Logement ${row.unit}: ${row.title}`, url: APP + "#repairs" };
      } else if (row.status === "received" && mine(row.acknowledged_by, row.acknowledged_at)) {
        // The concierge (or management) just acknowledged it: tell the unit it was seen.
        ids = await people(unit, uid);
        const me = (await (await rest(`members?${b}&user_id=eq.${q(uid)}&approved=is.true&select=role`)).json()) as { role: string }[];
        const by = me.some((x) => x.role === "mgmt") ? "Management · La gestion" : "The concierge · Le concierge";
        m = { title: "Your report was seen · Votre demande a été vue", body: `${by}: ${where ? where + ": " : ""}${row.title}`, url: APP + (where ? "#laundry" : "#repairs") };
      } else {
        ids = await people(unit, uid);
        const extra = [row.status === "scheduled" ? row.scheduled_for : null, row.staff_note].filter(Boolean).join(" · ");
        m = { title: REPAIR[row.status] ?? "Repair update · Mise à jour de la réparation", body: (where ? where + ": " : "") + row.title + (extra ? ` · ${extra}` : ""), url: APP + (where ? "#laundry" : "#repairs") };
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
