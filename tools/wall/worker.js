/* Samey wall: a small comment wall for the samey.uk games, run as a Cloudflare Worker with a D1 database.
   Players post straight onto the page. Cloudflare Turnstile stops bots, a per-player rate limit stops floods,
   and three reports from different players hide a post until you look at it.

   Settings (Worker > Settings > Variables and secrets):
     DB               D1 database binding (required)
     TURNSTILE_SECRET Turnstile secret key (secret, required)
     ADMIN_KEY        the password for /admin (secret, required; make it long)
     IP_SALT          any long random text (secret, required). IPs are never stored, only a salted hash.
     ALLOWED_ORIGINS  comma-separated, e.g. https://samey.uk (text)
     BLOCKED_WORDS    optional comma-separated words; posts containing any of them are refused (text)

   Endpoints:
     GET  /api/comments?page=snug/2026-12-15   visible posts for a page, newest first
     POST /api/comments  {page,name,text,token}
     POST /api/report    {id}
     GET  /admin                               your moderation page (password = ADMIN_KEY)
     GET  /api/admin/comments                  latest posts, hidden ones included (Bearer ADMIN_KEY)
     POST /api/admin/hide {id, hidden}         hide or show a post (Bearer ADMIN_KEY)
     POST /api/admin/delete {id}               delete a post for good (Bearer ADMIN_KEY) */

const LIMITS = { name: 30, text: 280, perTenMin: 5, perDay: 20, reportsToHide: 3 };
const PAGE_RE = /^[a-z0-9-]{1,30}(\/[a-z0-9-]{1,30})?$/;

let ready = false;
async function setup(db) {
  if (ready) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS comments (id INTEGER PRIMARY KEY AUTOINCREMENT, page TEXT NOT NULL, name TEXT NOT NULL,
      text TEXT NOT NULL, at TEXT NOT NULL, iphash TEXT NOT NULL, reports INTEGER NOT NULL DEFAULT 0, hidden INTEGER NOT NULL DEFAULT 0)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS comments_page ON comments (page, hidden, id)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS comments_ip ON comments (iphash, at)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS reports (comment_id INTEGER NOT NULL, iphash TEXT NOT NULL, PRIMARY KEY (comment_id, iphash))`)
  ]);
  ready = true;
}

function cors(req, env) {
  const origin = req.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGINS || "https://samey.uk").split(",").map(s => s.trim());
  return allowed.includes(origin) ? { "Access-Control-Allow-Origin": origin, "Vary": "Origin",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, Authorization" } : {};
}
const json = (data, status, headers) => new Response(JSON.stringify(data), { status: status || 200,
  headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }, headers) });

async function ipHash(req, env) {
  const ip = req.headers.get("CF-Connecting-IP") || "unknown";
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode((env.IP_SALT || "") + "|" + ip));
  return [...new Uint8Array(buf)].slice(0, 16).map(b => b.toString(16).padStart(2, "0")).join("");
}

// Tidy what people type: no control characters, no runs of blank lines, trimmed.
const tidy = (s, max) => String(s || "").replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "").replace(/\n{3,}/g, "\n\n").trim().slice(0, max);

async function turnstileOk(token, req, env) {
  if (env.SKIP_TURNSTILE === "1") return true; // local testing only; never set this on the live Worker
  if (!token || !env.TURNSTILE_SECRET) return false;
  const form = new FormData();
  form.append("secret", env.TURNSTILE_SECRET);
  form.append("response", token);
  form.append("remoteip", req.headers.get("CF-Connecting-IP") || "");
  const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
  const out = await r.json().catch(() => ({}));
  return !!out.success;
}

function isAdmin(req, env) {
  const h = req.headers.get("Authorization") || "";
  return !!env.ADMIN_KEY && h === "Bearer " + env.ADMIN_KEY;
}

async function listComments(url, env, h) {
  const page = url.searchParams.get("page") || "";
  if (!PAGE_RE.test(page)) return json({ error: "bad page" }, 400, h);
  const { results } = await env.DB.prepare(
    "SELECT id, name, text, at FROM comments WHERE page = ? AND hidden = 0 ORDER BY id DESC LIMIT 200").bind(page).all();
  return json({ comments: results }, 200, h);
}

async function postComment(req, env, h) {
  const body = await req.json().catch(() => null);
  if (!body) return json({ error: "That didn't send properly. Try again?" }, 400, h);
  const page = String(body.page || "");
  const name = tidy(body.name, LIMITS.name).replace(/\s+/g, " ") || "A regular";
  const text = tidy(body.text, LIMITS.text + 1);
  if (!PAGE_RE.test(page)) return json({ error: "bad page" }, 400, h);
  if (text.length < 2) return json({ error: "Write a little more first." }, 400, h);
  if (text.length > LIMITS.text) return json({ error: `Keep it under ${LIMITS.text} characters.` }, 400, h);
  if (/https?:\/\/|www\.|\.(com|net|org|ru|io|xyz)\b/i.test(text + " " + name)) return json({ error: "No links, sorry. It keeps the spam out." }, 400, h);
  const blocked = (env.BLOCKED_WORDS || "").split(",").map(w => w.trim().toLowerCase()).filter(Boolean);
  const lower = (name + " " + text).toLowerCase();
  if (blocked.some(w => lower.includes(w))) return json({ error: "Let's keep it friendly. Try rewording that." }, 400, h);
  if (!(await turnstileOk(body.token, req, env))) return json({ error: "The robot check didn't go through. Try again?" }, 403, h);

  const ip = await ipHash(req, env);
  const now = new Date();
  const since = (ms) => new Date(now - ms).toISOString();
  const recent = await env.DB.prepare("SELECT COUNT(*) AS n FROM comments WHERE iphash = ? AND at > ?").bind(ip, since(10 * 60e3)).first();
  const today = await env.DB.prepare("SELECT COUNT(*) AS n FROM comments WHERE iphash = ? AND at > ?").bind(ip, since(24 * 3600e3)).first();
  if (recent.n >= LIMITS.perTenMin || today.n >= LIMITS.perDay) return json({ error: "That's a lot of posts. Have a break and come back later." }, 429, h);

  const at = now.toISOString();
  const r = await env.DB.prepare("INSERT INTO comments (page, name, text, at, iphash) VALUES (?, ?, ?, ?, ?)").bind(page, name, text, at, ip).run();
  return json({ comment: { id: r.meta.last_row_id, name, text, at } }, 201, h);
}

async function report(req, env, h) {
  const body = await req.json().catch(() => ({}));
  const id = parseInt(body.id, 10);
  if (!id) return json({ error: "bad id" }, 400, h);
  const ip = await ipHash(req, env);
  const ins = await env.DB.prepare("INSERT OR IGNORE INTO reports (comment_id, iphash) VALUES (?, ?)").bind(id, ip).run();
  if (ins.meta.changes) {
    await env.DB.prepare("UPDATE comments SET reports = reports + 1, hidden = CASE WHEN reports + 1 >= ? THEN 1 ELSE hidden END WHERE id = ?")
      .bind(LIMITS.reportsToHide, id).run();
  }
  return json({ ok: true }, 200, h);
}

async function admin(req, url, env) {
  if (!isAdmin(req, env)) return json({ error: "wrong password" }, 401);
  if (url.pathname === "/api/admin/comments") {
    const { results } = await env.DB.prepare("SELECT id, page, name, text, at, reports, hidden FROM comments ORDER BY id DESC LIMIT 300").all();
    return json({ comments: results });
  }
  const body = await req.json().catch(() => ({}));
  const id = parseInt(body.id, 10);
  if (!id) return json({ error: "bad id" }, 400);
  if (url.pathname === "/api/admin/hide") {
    await env.DB.prepare("UPDATE comments SET hidden = ?, reports = CASE WHEN ? = 0 THEN 0 ELSE reports END WHERE id = ?").bind(body.hidden ? 1 : 0, body.hidden ? 1 : 0, id).run();
    if (!body.hidden) await env.DB.prepare("DELETE FROM reports WHERE comment_id = ?").bind(id).run();
    return json({ ok: true });
  }
  if (url.pathname === "/api/admin/delete") {
    await env.DB.batch([env.DB.prepare("DELETE FROM comments WHERE id = ?").bind(id), env.DB.prepare("DELETE FROM reports WHERE comment_id = ?").bind(id)]);
    return json({ ok: true });
  }
  return json({ error: "not found" }, 404);
}

const ADMIN_PAGE = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Samey wall: moderation</title>
<style>body{margin:0;font:16px/1.45 system-ui,sans-serif;background:#f6f4f1;color:#222}main{max-width:640px;margin:0 auto;padding:16px}
h1{font-size:22px}.c{background:#fff;border:1px solid #ddd;border-radius:12px;padding:12px;margin:10px 0}.c.h{opacity:.55;border-style:dashed}
.m{color:#666;font-size:13px}.t{white-space:pre-wrap;margin:6px 0}button{font:inherit;padding:8px 12px;border-radius:8px;border:1px solid #bbb;background:#fff;margin-right:6px}
.del{color:#b00}input{font:inherit;padding:10px;width:100%;box-sizing:border-box;border-radius:8px;border:1px solid #bbb}</style></head>
<body><main><h1>Samey wall</h1><div id="app"></div></main><script>
const app=document.getElementById('app');const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let key=localStorage.getItem('wallKey')||'';
async function call(p,b){const r=await fetch(p,{method:b?'POST':'GET',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:b?JSON.stringify(b):undefined});if(r.status===401){localStorage.removeItem('wallKey');key='';login('Wrong password.');throw 0}return r.json()}
function login(msg){app.innerHTML=(msg?'<p>'+msg+'</p>':'')+'<p>Password:</p><input id="k" type="password" autocomplete="current-password"><p><button id="go">Open</button></p>';
document.getElementById('go').onclick=()=>{key=document.getElementById('k').value.trim();localStorage.setItem('wallKey',key);load()}}
async function load(){const d=await call('/api/admin/comments');
app.innerHTML='<p class="m">Newest first. Reported or hidden posts are dashed. Hide keeps a post out of sight; Delete removes it for good.</p>'+(d.comments.length?d.comments.map(c=>'<div class="c'+(c.hidden?' h':'')+'"><div class="m">'+esc(c.page)+' · '+esc(c.name)+' · '+new Date(c.at).toLocaleString('en-GB')+(c.reports?' · reported '+c.reports+'×':'')+(c.hidden?' · hidden':'')+'</div><div class="t">'+esc(c.text)+'</div><button data-a="'+(c.hidden?'show':'hide')+'" data-id="'+c.id+'">'+(c.hidden?'Show':'Hide')+'</button><button class="del" data-a="del" data-id="'+c.id+'">Delete</button></div>').join(''):'<p>No posts yet.</p>');
app.querySelectorAll('button[data-a]').forEach(b=>b.onclick=async()=>{const id=+b.dataset.id,a=b.dataset.a;
if(a==='del'){if(!confirm('Delete this post for good?'))return;await call('/api/admin/delete',{id})}else await call('/api/admin/hide',{id,hidden:a==='hide'});load()})}
key?load():login();
</script></body></html>`;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const h = cors(req, env);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    if (url.pathname === "/admin") return new Response(ADMIN_PAGE, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
    if (url.pathname === "/" ) return new Response("Samey wall is running.", { headers: { "Content-Type": "text/plain" } });
    try {
      await setup(env.DB);
      if (url.pathname === "/api/comments" && req.method === "GET") return await listComments(url, env, h);
      if (url.pathname === "/api/comments" && req.method === "POST") return await postComment(req, env, h);
      if (url.pathname === "/api/report" && req.method === "POST") return await report(req, env, h);
      if (url.pathname.startsWith("/api/admin/")) return await admin(req, url, env);
    } catch (e) {
      return json({ error: "Something went wrong on our side. Try again in a minute." }, 500, h);
    }
    return json({ error: "not found" }, 404, h);
  }
};
