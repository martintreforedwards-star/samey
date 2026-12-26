/* The Samey library: the home page's list of games, arranged as a library (Reading room look).
   Drawn into <section class="sy-grid" id="games"> on the home page when daily.js says the library is on:
   samey.uk/?library=1 turns it on for this device, ?library=0 turns it off, and LIBRARY_FROM in daily.js
   turns it on for everyone. Until then the old "Today's games" grid is shown as before.
   Uses window.SameyGames from daily.js: games, readSet(), shareSet(), shelfCounts(). */
(function () {
  var SG = window.SameyGames;
  if (!SG) return;

  /* Four shelves of seven. A game's "inside" list holds the games being merged into it: until a merge is
     done they keep their own pages, so the card links to each of them, and search finds them by name. */
  var SHELVES = [
    { name: "Meanings", note: "What words mean, and how close they come", c: "#1f6b5c", dark: "#5fb8a5",
      games: [["samey"], ["spinonym"], ["passe"], ["idiomy"], ["doornail"], ["shades", ["fig", "gnash"]], ["gaggle", ["dollop"]]] },
    { name: "Words and where they're from", note: "Origins, new words, places and other tongues", c: "#8c3b2e", dark: "#e08a76",
      games: [["roots", ["posh", "diachrony"]], ["rizz", ["dodo", "inkling"]], ["namesake", ["hamlet", "biro"]], ["babel", ["gift", "hiraeth", "tethera"]],
        ["natter", ["toque", "mither", "apples"]], ["snug"], ["trolley"]] },
    { name: "Sound, spelling and grammar", note: "How words sound, how they're spelt and how they fit", c: "#3d4f7a", dark: "#93a6d8",
      games: [["dotty"], ["whisper"], ["rhymey", ["folderol"]], ["mispelt", ["thorn", "fixy"]], ["phoney", ["fillum", "gonna", "lilt", "selador", "slips"]],
        ["syntaxed", ["twixt", "tiddly", "mote", "fork", "albeit", "ergo"]], ["oxen", ["thee", "worser", "casey", "octopi"]]] },
    { name: "Books and wordplay", note: "Opening lines, poets, plays and puzzles", c: "#6b4c86", dark: "#b99bd6",
      games: [["incipit"], ["versed"], ["forsooth"], ["splash"], ["afrit"], ["kayak"], ["gonzago", ["ruby", "offstage"]]] }
  ];
  /* Trolley: a different world of words each day. Until it's one game, it wheels out one of these each day. */
  var TROLLEY = ["scran", "footman", "snafu", "nave", "boggart", "gamey", "puce", "fauve"];
  /* Search also matches these words, for people who don't know the names yet. */
  var KEYS = {
    samey: "synonyms thesaurus", spinonym: "antonyms homonyms nyms", passe: "old archaic forgotten", idiomy: "idioms sayings", doornail: "similes metaphors",
    shades: "connotation euphemism", gaggle: "collective nouns animals measures", roots: "etymology origins latin greek myths", rizz: "slang new words dying fiction",
    namesake: "eponyms people place names trademarks", babel: "languages translation false friends counting", natter: "dialect accent scots welsh canada slang cockney",
    snug: "pubs inn signs", trolley: "food drink army church folklore sport colour art", dotty: "punctuation accents apostrophe", whisper: "chinese whispers",
    rhymey: "rhyme metre poetry folk songs", mispelt: "spelling letters prefixes suffixes", phoney: "pronunciation sounds spoonerisms",
    syntaxed: "grammar prepositions verbs clauses logic", oxen: "plurals pronouns cases comparatives", incipit: "novels first lines books",
    versed: "poets poetry poems", forsooth: "shakespeare chaucer plays", splash: "newspaper headlines", afrit: "cryptic crossword clues",
    kayak: "palindromes anagrams puns wordplay", gonzago: "books within books films retellings"
  };
  /* Something on the wrong shelf: one made-up book a day, misfiled overnight. None of them is a real game. */
  var STRAYS = [
    ["Semicolonel", "One officer's campaign for correct punctuation.", 2], ["Thesaurus Rex", "A dinosaur with a word for everything.", 0],
    ["Wherefrom", "Trace every word back to its first owner.", 1], ["Ghost Writer", "Finish the novels their authors abandoned.", 3],
    ["Apostrophe Catastrophe", "Rescue the greengrocer's sign.", 2], ["Malapropolis", "A city where every word is nearly right.", 0],
    ["Lost in Translation", "Words that didn't survive the crossing.", 1], ["Sonnet Sprint", "Fourteen lines before the kettle boils.", 3],
    ["Silent K", "Find the letter nobody says.", 2], ["Synonym Roll", "Sweet words that all mean the same.", 0],
    ["Passport Words", "Words that have travelled further than you.", 1], ["Plot Hole", "Spot what's missing from a famous story.", 3],
    ["Comma Chameleon", "Move one comma and change everything.", 2], ["Nearly Antonyms", "Words that aren't quite opposites.", 0],
    ["Old Norse Code", "Decode the Vikings' leftovers in English.", 1], ["Bookends", "Match a novel's first line to its last.", 3],
    ["Rhyme and Punishment", "Every rhyme is just slightly wrong.", 2], ["Mean Streak", "Words that turned nasty over the centuries.", 1],
    ["Shades of Maybe", "Words that mean two things at once.", 0], ["Unreliable Narrator", "Which part of the story is a lie?", 3],
    ["Vowel Play", "Put the missing vowels back.", 2], ["Placename Detective", "Solve the mystery hidden in a village name.", 1],
    ["Word to the Wise", "Proverbs, and what they really mean.", 0], ["Chapter and Verse", "Find the line in the right chapter.", 3],
    ["Hyphen-ated", "Hyphens that lost their way.", 2], ["Borrowed Time", "Words English never gave back.", 1],
    ["Euphemism Express", "Say it politely, in fewer words.", 0], ["Pun Intended", "Finish the joke the setter started.", 3],
    ["Accent Gradient", "Which way does the stress fall?", 2], ["Doubtful Origins", "Word stories too good to be true.", 1],
    ["The Lost Chapter", "A book that grows a page each day.", 3]
  ];
  /* Book display of the month (month 0 is January). Months with none skip the display. */
  var DISPLAYS = {
    0: { title: "Burns Night", line: "Four games to play before the haggis on the 25th.", items: [
      ["versed", "Name the poet from a single line. Burns is on the shelf."], ["rhymey", "Rhyme and metre, with folk songs and Auld Lang Syne."],
      ["natter", "Local words from all over, with plenty of Scots."], ["passe", "Old words worth bringing back."]] }
  };
  var STARTERS = ["spinonym", "roots", "incipit"];
  var STRAY_KEY = "samey-stray", FIND_KEY = "samey-library-find";

  var byId = {}; SG.games.forEach(function (g) { byId[g.id] = g; });
  var dayNo = function (d) { return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  var dayKey = function (d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function trolleyToday() { var id = TROLLEY[dayNo(new Date()) % TROLLEY.length]; return byId[id] ? id : TROLLEY.filter(function (x) { return byId[x]; })[0]; }
  /* One entry per shelf game: name, blurb, link and colour, plus the games inside it. */
  function info(id, shelf) {
    if (id === "trolley") {
      var t = byId[trolleyToday()] || {};
      return { id: id, name: "Trolley", blurb: "A different world of words each day. Today: " + (t.name || "a surprise") + ".", href: t.href || "/", shelf: shelf,
        inside: TROLLEY.filter(function (x) { return byId[x]; }), playIds: TROLLEY };
    }
    var g = byId[id]; if (!g) return null;
    return { id: id, name: g.name, blurb: g.blurb, href: g.href, shelf: shelf, inside: [], playIds: [id] };
  }
  var BOOKS = [];
  SHELVES.forEach(function (sh, si) {
    sh.books = sh.games.map(function (pair) {
      var b = info(pair[0], si); if (!b) return null;
      if (pair[1]) b.inside = pair[1].filter(function (x) { return byId[x]; });
      b.playIds = b.playIds.concat(b.inside);
      BOOKS.push(b); return b;
    }).filter(Boolean);
  });
  var bookById = {}; BOOKS.forEach(function (b) { bookById[b.id] = b; });

  var state = { open: "", find: "", miss: "", lucky: "" };
  try { state.find = sessionStorage.getItem(FIND_KEY) || ""; } catch (e) {}
  function strayToday() {
    var n = dayNo(new Date()), s = STRAYS[n % STRAYS.length];
    return { name: s[0], blurb: s[1], belongs: s[2], at: (s[2] + 1 + n % 3) % 4, slot: n % 7 };
  }
  function strayDone() { try { return localStorage.getItem(STRAY_KEY) === dayKey(new Date()); } catch (e) { return false; } }
  function played(set, b) { return b.playIds.some(function (id) { return set.g[id]; }); }

  function style() {
    if (document.getElementById("lib-style")) return;
    var f = document.createElement("link"); f.rel = "stylesheet";
    f.href = "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap"; document.head.append(f);
    var css = [
      ".lib{--lb-bg:#f4f1ea;--lb-card:#fffdf8;--lb-ink:#1c2420;--lb-muted:#56605a;--lb-line:#ddd5c4;--lb-deep:#163f37;--lb-brass:#c9952b;--lb-brass-ink:#1c1405;--lb-wood:#8a6a3e;",
      "display:flex;flex-direction:column;gap:30px;margin:8px -16px 0;padding:26px 16px 30px;background:var(--lb-bg);color:var(--lb-ink);border-radius:18px}",
      ".lib h2,.lib h3,.lib .lb-title{font-family:Fraunces,var(--display),Georgia,serif;font-weight:700;margin:0;line-height:1.1}",
      ".lib h2{font-size:1.6rem}.lib h3{font-size:1.2rem}.lib p{margin:0}",
      ".lb-head{display:flex;flex-direction:column;gap:2px}.lb-note{color:var(--lb-muted);font-size:.93rem}",
      ".lb-find label{display:block;font-weight:700;margin-bottom:6px}",
      ".lb-find input{width:100%;min-height:48px;padding:0 14px;border:2px solid var(--lb-line);border-radius:12px;background:var(--lb-card);color:var(--lb-ink);font-size:16px}",
      ".lb-find input:focus-visible{outline:none;border-color:var(--lb-deep)}",
      ".lb-list{display:flex;flex-direction:column;margin-top:8px}",
      ".lb-item{display:flex;gap:12px;align-items:center;padding:10px 0;border-top:1px solid var(--lb-line);color:var(--lb-ink);text-decoration:none}",
      ".lb-item:hover strong{text-decoration:underline}.lb-item span{color:var(--lb-muted);display:block;font-size:.93rem}",
      ".lb-tab{flex:none;width:10px;height:42px;border-radius:3px}",
      ".lb-stray{background:var(--lb-brass);color:var(--lb-brass-ink);border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;gap:4px}",
      ".lb-stray .lb-title{font-size:1.15rem}",
      ".lb-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}",
      ".lb-book{min-height:120px;border-radius:4px 12px 12px 4px;padding:14px 12px 12px 20px;color:#fff;text-decoration:none;display:flex;flex-direction:column;gap:4px;box-shadow:inset 8px 0 0 rgba(0,0,0,.22)}",
      ".lb-book .lb-title{font-size:1.2rem;color:#fff}.lb-book span{flex:1;font-size:.9rem;line-height:1.35}.lb-book b{font-size:.9rem}",
      ".lb-display{background:var(--lb-deep);color:#f4f1ea;margin:0 -16px;padding:24px 16px;display:flex;flex-direction:column;gap:14px}",
      ".lb-display .lb-note{color:#d8e3dd}",
      ".lb-display .lb-row{border-bottom:10px solid var(--lb-brass);padding-bottom:0}",
      ".lb-shelf{display:flex;flex-direction:column;gap:10px}",
      ".lb-spines{display:flex;align-items:flex-end;gap:3px;min-height:150px;padding:0 4px;border-bottom:9px solid var(--lb-wood)}",
      ".lb-spine{flex:1 1 0;min-width:0;max-width:56px;border:0;border-radius:4px 4px 0 0;color:#fff;padding:10px 0;writing-mode:vertical-rl;",
      "font:700 15px/1 Fraunces,var(--display),Georgia,serif;display:flex;align-items:center;justify-content:space-between;gap:6px;cursor:pointer;position:relative}",
      ".lb-spine[aria-expanded=true]{outline:3px solid var(--lb-brass);outline-offset:-3px}",
      ".lb-spine:focus-visible{outline:3px solid var(--lb-ink);outline-offset:2px}",
      ".lb-spine .lb-done{writing-mode:horizontal-tb;font-size:13px}",
      ".lb-spine.stray{background:repeating-linear-gradient(135deg,#7a5c3a 0 10px,#6b4f31 10px 20px)}",
      ".lb-card{background:var(--lb-card);border:1px solid var(--lb-line);border-radius:12px;padding:14px 16px;display:flex;flex-direction:column;gap:10px}",
      ".lb-card p{color:var(--lb-muted)}.lb-card p.lb-title{font-size:1.2rem;color:var(--lb-ink)}",
      ".lb-also{font-size:.93rem;color:var(--lb-muted)}.lb-also a{color:var(--lb-ink)}",
      ".lb-btn{align-self:flex-start;min-height:44px;padding:0 18px;border:0;border-radius:10px;background:var(--lb-deep);color:#fff;font:inherit;font-weight:700;text-decoration:none;display:inline-flex;align-items:center;cursor:pointer}",
      ".lb-btn.ghost{background:transparent;color:var(--lb-deep);border:2px solid var(--lb-deep)}",
      ".lb-places{display:flex;flex-wrap:wrap;gap:8px}",
      ".lb-lucky{background:var(--lb-brass);color:var(--lb-brass-ink);border-radius:14px;padding:18px;display:flex;flex-direction:column;gap:10px;align-items:flex-start}",
      ".lb-today{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between}",
      "@media (min-width:480px){.lb-row.four{grid-template-columns:repeat(4,minmax(0,1fr))}}",
      "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .lib{--lb-bg:#111814;--lb-card:#18211d;--lb-ink:#ece8de;--lb-muted:#a8b2ac;--lb-line:#2e3833;--lb-deep:#5fb8a5;--lb-wood:#6b5232}",
      ":root:not([data-theme=light]) .lb-display{background:#0c2a24}:root:not([data-theme=light]) .lb-btn{color:#0c1a16}:root:not([data-theme=light]) .lb-btn.ghost{color:var(--lb-deep)}}",
      ":root[data-theme=dark] .lib{--lb-bg:#111814;--lb-card:#18211d;--lb-ink:#ece8de;--lb-muted:#a8b2ac;--lb-line:#2e3833;--lb-deep:#5fb8a5;--lb-wood:#6b5232}",
      ":root[data-theme=dark] .lb-display{background:#0c2a24}:root[data-theme=dark] .lb-btn{color:#0c1a16}:root[data-theme=dark] .lb-btn.ghost{color:var(--lb-deep)}",
      // After the dark rules, so the brass card's buttons stay dark-on-brass in both themes.
      ":root .lib .lb-lucky .lb-btn{background:#1c1405;color:#fff}:root .lib .lb-lucky .lb-btn.ghost{background:transparent;color:#1c1405;border-color:#1c1405}"
    ].join("");
    var st = el("style"); st.id = "lib-style"; st.textContent = css; document.head.append(st);
  }
  function colour(sh) {
    return sh.c; // spines keep their colour at night: white text on them reads well either way
  }
  function link(href, text) { var a = el("a", null, text); a.href = href; return a; }
  function item(b) {
    var a = el("a", "lb-item"); a.href = b.href;
    var tab = el("span", "lb-tab"); tab.style.background = colour(SHELVES[b.shelf]);
    var t = el("span"); t.style.color = "inherit"; t.append(el("strong", null, b.name), el("span", null, b.blurb));
    a.append(tab, t); return a;
  }
  /* Search: shelf games by name, blurb or keyword, and games inside them by their own names. */
  function search(q) {
    q = q.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    if (q.length < 2) return null;
    var out = [];
    BOOKS.forEach(function (b) {
      var hay = (b.name + " " + b.blurb + " " + (KEYS[b.id] || "")).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (hay.indexOf(q) >= 0) out.push(b);
      b.inside.forEach(function (id) {
        var g = byId[id], n = (g.name + " " + (g.blurb || "")).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        if (n.indexOf(q) >= 0) out.push({ id: id, name: g.name, blurb: "On the " + b.name + " shelf. " + g.blurb, href: g.href, shelf: b.shelf });
      });
    });
    return out;
  }

  function render(box) {
    style();
    var set = SG.readSet(), now = new Date(), stray = strayToday(), solved = strayDone();
    box.textContent = ""; box.classList.add("lib");

    // Front desk: search and today's stray book.
    var desk = el("div", "lb-find");
    var lab = el("label", null, "What are you in the mood for?"); lab.htmlFor = "lb-find";
    var inp = el("input"); inp.id = "lb-find"; inp.type = "search"; inp.placeholder = "Try Shakespeare, spelling or pubs"; inp.value = state.find;
    inp.autocomplete = "off";
    var res = el("div", "lb-list"); res.setAttribute("aria-live", "polite");
    var showRes = function () {
      var r = search(state.find); res.textContent = "";
      if (!r) return;
      res.append(el("p", "lb-note", r.length ? (r.length === 1 ? "One game for that" : r.length + " games for that") : "Nothing on the shelves for that yet. Try another word, or ask for it on the ideas page."));
      r.forEach(function (b) { res.append(item(b)); });
    };
    inp.oninput = function () { state.find = inp.value; try { sessionStorage.setItem(FIND_KEY, state.find); } catch (e) {} showRes(); };
    desk.append(lab, inp, res); showRes();
    box.append(desk);

    var hook = el("div", "lb-stray");
    hook.append(el("p", "lb-title", solved ? "Back where it belongs" : "Something is on the wrong shelf"),
      el("p", null, solved ? "Thank you. The library will muddle another one tomorrow." : "One book in the shelves below was misfiled overnight. It isn't a real game. Can you spot it and put it back?"));
    box.append(hook);

    // Your shelf: the games you play most on this device, or three to start with.
    var counts = SG.shelfCounts ? SG.shelfCounts() : {}, mine = BOOKS.filter(function (b) { return b.id !== "samey"; })
      .map(function (b) { return [b, b.playIds.reduce(function (n, id) { return n + (counts[id] || 0); }, 0)]; })
      .filter(function (x) { return x[1] > 0; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 4).map(function (x) { return x[0]; });
    var isNew = mine.length < 2;
    if (isNew) mine = STARTERS.map(function (id) { return bookById[id]; }).filter(Boolean);
    var yours = el("section", "lb-shelf"), yh = el("div", "lb-head");
    yh.append(el("h2", null, isNew ? "New here? Try these three next" : "Your shelf"),
      el("p", "lb-note", isNew ? "Your own shelf fills up as you play." : "The games you play most, kept on this device only."));
    var yr = el("div", "lb-row" + (mine.length === 4 ? " four" : ""));
    mine.forEach(function (b) {
      var a = el("a", "lb-book"); a.href = b.href; a.style.background = colour(SHELVES[b.shelf]);
      a.append(el("span", "lb-title", b.name), el("span", null, b.blurb), el("b", null, played(set, b) ? "✓ Played today" : "Play"));
      yr.append(a);
    });
    var n = SG.games.filter(function (g) { return set.g[g.id]; }).length, today = el("div", "lb-today");
    today.append(el("span", "lb-note", n ? n + (n === 1 ? " game" : " games") + " played today" : "Nothing played yet today"));
    if (n >= 2 && SG.shareSet) { var sb = el("button", "lb-btn ghost", "Share today's set"); sb.type = "button"; sb.onclick = function () { SG.shareSet(sb); }; today.append(sb); }
    yours.append(yh, yr, today); box.append(yours);

    // Book display of the month.
    var dsp = DISPLAYS[now.getMonth()];
    if (dsp) {
      var d = el("section", "lb-display"), dh = el("div", "lb-head");
      dh.append(el("span", "lb-note", now.toLocaleString("en-GB", { month: "long" }) + "'s display"), el("h2", null, dsp.title), el("p", "lb-note", dsp.line));
      var dr = el("div", "lb-row four");
      dsp.items.forEach(function (it) {
        var b = bookById[it[0]]; if (!b) return;
        var a = el("a", "lb-book"); a.href = b.href; a.style.background = colour(SHELVES[b.shelf]);
        a.append(el("span", "lb-title", b.name), el("span", null, it[1]), el("b", null, "Play"));
        dr.append(a);
      });
      d.append(dh, dr); box.append(d);
    }

    // New acquisitions: the three newest games that have a page.
    var fresh = SG.games.filter(function (g) { return g.added; }).sort(function (a, b) { return a.added < b.added ? 1 : -1; }).slice(0, 3);
    if (fresh.length) {
      var na = el("section", "lb-shelf"); na.append(el("h3", null, "New acquisitions"));
      var nl = el("div", "lb-list");
      fresh.forEach(function (g) {
        var home = BOOKS.filter(function (b) { return b.id === g.id || b.inside.indexOf(g.id) >= 0; })[0];
        nl.append(item({ name: g.name, blurb: g.blurb, href: g.href, shelf: home ? home.shelf : 3 }));
      });
      na.append(nl); box.append(na);
    }

    // The shelves.
    var sh = el("section", "lb-shelf"), shh = el("div", "lb-head");
    shh.append(el("h2", null, "The shelves"), el("p", "lb-note", solved ? "Take a game off the shelf to see what's inside." : "One of these is on the wrong shelf."));
    sh.append(shh); box.append(sh);
    SHELVES.forEach(function (s, si) {
      var wrap = el("div", "lb-shelf"), hd = el("div", "lb-head");
      hd.append(el("h3", null, s.name), el("p", "lb-note", s.note));
      var row = el("div", "lb-spines"), books = s.books.slice();
      var strayHere = solved ? null : (stray.at === si);
      if (strayHere) books.splice(stray.slot, 0, { id: "stray", name: stray.name });
      books.forEach(function (b, i) {
        var btn = el("button", "lb-spine" + (b.id === "stray" ? " stray" : "")); btn.type = "button";
        btn.style.height = (b.id === state.open ? 146 : [132, 118, 140, 124, 136, 114, 128][(i * 3 + si) % 7]) + "px";
        if (b.id !== "stray") btn.style.background = colour(s);
        var done = b.id !== "stray" && played(set, b);
        btn.append(el("span", null, b.name)); if (done) btn.append(el("span", "lb-done", "✓"));
        btn.setAttribute("aria-expanded", String(state.open === b.id));
        btn.setAttribute("aria-label", b.name + (done ? ", played today" : ""));
        btn.onclick = function () { state.open = state.open === b.id ? "" : b.id; state.miss = ""; render(box); var again = box.querySelector("[data-open='" + b.id + "']"); if (again) again.focus(); };
        btn.dataset.open = b.id;
        row.append(btn);
      });
      wrap.append(hd, row);
      var open = state.open === "stray" && strayHere ? "stray" : (s.books.some(function (b) { return b.id === state.open; }) ? state.open : "");
      if (open === "stray") {
        var c = el("div", "lb-card"); c.setAttribute("aria-live", "polite");
        c.append(el("p", "lb-title", stray.name), el("p", null, stray.blurb),
          el("strong", null, state.miss ? "Not " + state.miss + ". Where else might it go?" : "You found it. Which shelf does it belong on?"));
        var pl = el("div", "lb-places");
        SHELVES.forEach(function (t, ti) {
          if (ti === si) return;
          var pb = el("button", "lb-btn ghost", t.name); pb.type = "button";
          pb.onclick = function () {
            if (ti === stray.belongs) { try { localStorage.setItem(STRAY_KEY, dayKey(new Date())); } catch (e) {} state.open = ""; state.miss = ""; }
            else state.miss = t.name;
            render(box);
          };
          pl.append(pb);
        });
        c.append(pl); wrap.append(c);
      } else if (open) {
        var b = bookById[open], card = el("div", "lb-card");
        card.append(el("p", "lb-title", b.name), el("p", null, b.blurb));
        if (b.inside.length) {
          var also = el("p", "lb-also"); also.append(b.id === "trolley" ? "Today's world, and the others it wheels out: " : "Also inside: ");
          b.inside.forEach(function (id, k) { if (k) also.append(", "); also.append(link(byId[id].href, byId[id].name)); });
          card.append(also);
        }
        var go = el("a", "lb-btn", "Play " + (b.id === "trolley" ? (byId[trolleyToday()] || {}).name || "" : b.name)); go.href = b.href; card.append(go);
        wrap.append(card);
      }
      box.append(wrap);
    });

    // Can't decide?
    var lk = el("div", "lb-lucky"), lb = bookById[state.lucky];
    lk.append(el("p", "lb-title", "Can't decide?"), el("p", null, lb ? "How about " + lb.name + "? " + lb.blurb : "Tell us nothing and the librarian will choose."));
    if (lb) { var lg = el("a", "lb-btn", "Play " + lb.name); lg.href = lb.href; lk.append(lg); }
    var pick = el("button", "lb-btn" + (lb ? " ghost" : ""), lb ? "Pick another" : "Pick one for me"); pick.type = "button";
    pick.onclick = function () { var pool = BOOKS.filter(function (b) { return b.id !== "samey" && b.id !== state.lucky; }); state.lucky = pool[Math.floor(Math.random() * pool.length)].id; render(box); };
    lk.append(pick); box.append(lk);
  }
  window.SameyLibrary = { render: render, shelves: SHELVES, books: BOOKS };
})();
