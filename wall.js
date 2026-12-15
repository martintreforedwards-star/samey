/* The Samey wall: lets players post short notes under a game, straight onto the page.
   The posts live in a small Cloudflare Worker (see tools/wall/). Usage on a game page:
     <div id="wall"></div>
     <script src="/wall.js"></script>
     <script>SameyWall.mount('#wall', { page: 'snug/2026-12-15', title: 'The noticeboard', prompt: 'Know a pub we missed?' })</script>
   The robot check (Cloudflare Turnstile) only loads when someone starts writing, so readers never fetch it. */
(function () {
  // Filled in once the Worker is deployed. Both are public values, safe to keep here.
  var API = "";       // e.g. "https://samey-wall.yourname.workers.dev"
  var SITEKEY = "";   // Turnstile site key

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ago = function (iso) {
    var s = (Date.now() - Date.parse(iso)) / 1000;
    if (s < 60) return "just now";
    if (s < 3600) return Math.floor(s / 60) + " min ago";
    if (s < 86400) return Math.floor(s / 3600) + " h ago";
    return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  };
  var css = ".sw-wall{margin-top:14px}.sw-wall h2{font:700 19px/1.2 var(--head,Georgia,serif);margin:0 0 4px}" +
    ".sw-wall .sw-p{color:var(--muted);font-size:15px;margin:0 0 10px}.sw-wall textarea,.sw-wall input{width:100%;box-sizing:border-box;font:inherit;font-size:16px;" +
    "padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink)}.sw-wall textarea{min-height:76px;resize:vertical}" +
    ".sw-row{display:flex;gap:8px;align-items:center;margin-top:8px}.sw-row input{flex:1}.sw-post{padding:10px 16px;border:0;border-radius:10px;background:var(--deep);" +
    "color:var(--bg);font-weight:700;cursor:pointer}.sw-post:disabled{opacity:.5}.sw-n{font-size:13px;color:var(--muted);text-align:right;margin-top:2px}" +
    ".sw-msg{font-size:14px;margin-top:6px}.sw-list{list-style:none;padding:0;margin:12px 0 0}.sw-list li{border-top:1px solid var(--line);padding:10px 0;font-size:15px}" +
    ".sw-who{font-weight:700}.sw-when,.sw-rep{color:var(--muted);font-size:13px}.sw-rep{background:none;border:0;padding:0;margin-left:8px;text-decoration:underline;cursor:pointer}" +
    ".sw-t{white-space:pre-wrap;margin-top:2px;overflow-wrap:anywhere}.sw-ts{margin-top:8px}";

  function mount(sel, o) {
    var el = typeof sel === "string" ? document.querySelector(sel) : sel;
    if (!el || !o || !o.page) return;
    if (!API) { el.hidden = true; return; } // not switched on yet
    if (!document.getElementById("sw-css")) { var st = document.createElement("style"); st.id = "sw-css"; st.textContent = css; document.head.appendChild(st); }
    var NAMEKEY = "sy-wall-name", mine = {};
    var savedName = ""; try { savedName = localStorage.getItem(NAMEKEY) || ""; } catch (e) {}
    el.className = (el.className + " card sw-wall").trim();
    el.innerHTML = '<h2>' + esc(o.title || "The wall") + '</h2><p class="sw-p">' + esc(o.prompt || "Leave a note for other players.") + '</p>' +
      '<textarea maxlength="280" aria-label="Your note" placeholder="' + esc(o.placeholder || "Your note") + '"></textarea><div class="sw-n">0/280</div>' +
      '<div class="sw-ts"></div><div class="sw-row"><input maxlength="30" aria-label="Your name" placeholder="Name (optional)" value="' + esc(savedName) + '">' +
      '<button class="sw-post" disabled>Post</button></div><div class="sw-msg" role="status"></div><ul class="sw-list"><li class="sw-when">Loading…</li></ul>' +
      '<p class="sw-when" style="margin:8px 0 0">Posts appear straight away. Be kind, no links. Report anything nasty and three reports hide it.</p>';
    var ta = el.querySelector("textarea"), nm = el.querySelector("input"), btn = el.querySelector(".sw-post"),
      msg = el.querySelector(".sw-msg"), list = el.querySelector(".sw-list"), tsBox = el.querySelector(".sw-ts"), count = el.querySelector(".sw-n");
    var token = "", widget = null, tsLoading = false;

    function render(items) {
      if (!items.length) { list.innerHTML = '<li class="sw-when">' + esc(o.empty || "Nothing here yet. Be the first.") + '</li>'; return; }
      list.innerHTML = items.map(function (c) {
        return '<li><span class="sw-who">' + esc(c.name) + '</span> <span class="sw-when">' + ago(c.at) + '</span>' +
          (mine[c.id] ? "" : '<button class="sw-rep" data-id="' + c.id + '">Report</button>') + '<div class="sw-t">' + esc(c.text) + '</div></li>';
      }).join("");
      list.querySelectorAll(".sw-rep").forEach(function (b) {
        b.onclick = function () {
          if (!confirm("Report this post as spam or unkind?")) return;
          fetch(API + "/api/report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: +b.dataset.id }) }).catch(function () {});
          b.replaceWith(Object.assign(document.createElement("span"), { className: "sw-rep", textContent: "Reported, thanks" }));
        };
      });
    }
    function load() {
      fetch(API + "/api/comments?page=" + encodeURIComponent(o.page)).then(function (r) { return r.json(); })
        .then(function (d) { render(d.comments || []); })
        .catch(function () { list.innerHTML = '<li class="sw-when">The wall couldn\'t load just now.</li>'; });
    }
    function ready() { btn.disabled = !(token && ta.value.trim().length >= 2); }
    function loadTurnstile() {
      if (tsLoading || !SITEKEY) return; tsLoading = true;
      window.swTsReady = function () {
        widget = window.turnstile.render(tsBox, { sitekey: SITEKEY, size: "flexible", theme: "auto",
          callback: function (t) { token = t; ready(); }, "expired-callback": function () { token = ""; ready(); } });
      };
      var s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=swTsReady"; s.async = true;
      document.head.appendChild(s);
    }
    ta.addEventListener("focus", loadTurnstile);
    ta.addEventListener("input", function () { count.textContent = ta.value.length + "/280"; ready(); });
    btn.onclick = function () {
      btn.disabled = true; msg.textContent = "Posting…";
      var name = nm.value.trim(); try { localStorage.setItem(NAMEKEY, name); } catch (e) {}
      fetch(API + "/api/comments", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ page: o.page, name: name, text: ta.value, token: token }) })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (x) {
          if (!x.ok) { msg.textContent = x.d.error || "That didn't post. Try again?"; }
          else { mine[x.d.comment.id] = 1; ta.value = ""; count.textContent = "0/280"; msg.textContent = "Posted."; load(); }
        })
        .catch(function () { msg.textContent = "That didn't post. Check your signal and try again."; })
        .then(function () { token = ""; if (widget !== null && window.turnstile) window.turnstile.reset(widget); ready(); });
    };
    load();
  }
  window.SameyWall = { mount: mount, configured: function () { return !!API; } };
})();
