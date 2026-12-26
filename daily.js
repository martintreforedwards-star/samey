/* Shared by all the samey.uk games.
   Each game changes over at midnight on the player's own device (like Wordle).
   - Fills any element with a data-next attribute with a countdown, e.g. data-next="Next Dotty in {t}."
   - When the day changes: if the page is in the background it quietly loads the new puzzle when the player comes back;
     if they are looking at it, it offers a "new puzzle ready" bar rather than yanking them out of a game.
   Archive (?day=N) and preview (#test) pages are left alone. */
(function () {
  // Lets players install the games as an app and keep playing with a poor signal (see /sw.js).
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function () {}); });
  }
  var dayKey = function (d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
  var loaded = dayKey(new Date());
  var onToday = function () { return !new URLSearchParams(location.search).has("day") && location.hash !== "#test"; };
  var left = function () {
    var now = new Date(), mid = new Date(now); mid.setHours(24, 0, 0, 0);
    var m = Math.max(0, Math.ceil((mid - now) / 6e4));
    return Math.floor(m / 60) + "h " + (m % 60) + "m";
  };
  function fill() {
    var t = left();
    document.querySelectorAll("[data-next]").forEach(function (el) {
      var s = el.getAttribute("data-next").replace("{t}", t);
      if (el.textContent !== s) el.textContent = s;
    });
  }
  var offered = false;
  function offer() {
    if (offered) return; offered = true;
    var bar = document.createElement("div");
    bar.setAttribute("role", "status");
    bar.style.cssText = "position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9999;display:flex;gap:12px;align-items:center;" +
      "max-width:calc(100% - 32px);box-sizing:border-box;padding:10px 12px 10px 16px;border-radius:12px;background:#17203A;color:#fff;" +
      "font:600 15px/1.3 system-ui,-apple-system,Segoe UI,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25)";
    var msg = document.createElement("span"); msg.textContent = "A new puzzle is ready.";
    var btn = document.createElement("button"); btn.type = "button"; btn.textContent = "Play it";
    btn.style.cssText = "border:0;border-radius:8px;padding:8px 14px;background:#fff;color:#17203A;font:inherit;cursor:pointer";
    btn.onclick = function () { location.reload(); };
    bar.append(msg, btn); document.body.append(bar);
  }
  var stale = function () { return dayKey(new Date()) !== loaded && onToday(); };
  function check() { if (stale() && !document.hidden) offer(); fill(); }
  // Coming back to a tab or app left open overnight: just load today's puzzle.
  function back() { if (document.hidden) return; if (stale()) location.reload(); else fill(); }
  setInterval(check, 30000);
  document.addEventListener("visibilitychange", back);
  addEventListener("pageshow", function (e) { if (e.persisted) back(); });

  /* ---------- Today's set: which of the games you've played today, and one share for all of them ----------
     Each game reports a finished daily puzzle with
       (window.SameySetQ = window.SameySetQ || []).push(["dotty", "2/4"]);
     (a queue, because the games run before this file loads). */
  var GAMES = [
    { id: "samey", name: "Samey", href: "/", c: "#1f7a6d", blurb: "Find the word that means the same.", wlv: "samey" },
    { id: "spinonym", name: "Spinonym", href: "/spinonym/", c: "#d99a1e", blurb: "Spin the wheel for today's kind of word.", wlv: "spinonym" },
    { id: "dotty", name: "Dotty", href: "/dotty/", c: "#E2405A", blurb: "Put the missing accents and punctuation back.", wlv: "dotty" },
    { id: "syntaxed", name: "Syntaxed", href: "/syntaxed/", c: "#3B5BDB", blurb: "Grammar puzzles that make you giggle, not wince.", wlv: "syntaxed" },
    { id: "passe", name: "Passé", href: "/passe/", c: "#7B3F73", blurb: "Spot the real meaning of forgotten words.", wlv: "passe" },
    { id: "natter", name: "Natter", href: "/natter/", c: "#B0186A", blurb: "Real local word, or made up?", wlv: "natter" },
    { id: "roots", name: "Roots", href: "/roots/", c: "#8A5A2B", blurb: "Where words come from, in four quick rounds.", wlv: "roots" },
    { id: "rizz", name: "Rizz", href: "/rizz/", c: "#2b8a3e", blurb: "The newest words in English, in five quick rounds.", wlv: "rizz" },
    { id: "babel", name: "Babel", href: "/babel/", c: "#c2410c", blurb: "Spot one word in four mystery languages, then name it in English.", wlv: "babel-2" },
    { id: "rhymey", name: "Rhymey", href: "/rhymey/", c: "#0b7285", blurb: "Rhyme and rhythm in quick daily rounds.", wlv: "rhymey" },
    { id: "phoney", name: "Phoney", href: "/phoney/", c: "#6741d9", blurb: "How words really sound, from silent letters to glottal stops.", wlv: "phoney" },
    { id: "idiomy", name: "Idiomy", href: "/idiomy/", c: "#b45309", blurb: "Tap words together to make idioms from today's hive.", wlv: "idiomy" },
    { id: "incipit", name: "Incipit", href: "/incipit/", c: "#8c2f1b", blurb: "Name the book from its famous first line.", wlv: "incipit" },
    { id: "versed", name: "Versed", href: "/versed/", c: "#21585a", blurb: "Name the poet from a single line, then guess their country.", wlv: "versed" },
    { id: "gamey", name: "Gamey", href: "/gamey/", c: "#1d4e89", blurb: "Words from sports, games and pastimes around the world." },
    { id: "dodo", name: "Dodo", href: "/dodo/", c: "#2f5d62", blurb: "Words on their way out, and whether you can save them." },
    { id: "inkling", name: "Inkling", href: "/inkling/", c: "#3b3486", blurb: "Words first coined in novels, plays and science fiction." },
    { id: "forsooth", name: "Forsooth", href: "/forsooth/", c: "#7a1f3d", blurb: "Shakespeare, Chaucer and their rivals, with a red herring." },
    { id: "gaggle", name: "Gaggle", href: "/gaggle/", c: "#2f6b3f", blurb: "Collective nouns and the names for things, from tarns to tombolos.", wlv: "gaggle" },
    { id: "fixy", name: "Antepostee", href: "/fixy/", c: "#5b3c96", blurb: "Prefixes and suffixes, and whether gruntled is a word." },
    { id: "mispelt", name: "Mispelt", href: "/mispelt/", c: "#1d2a44", blurb: "The stories behind odd spellings, like the b in debt." },
    { id: "mither", name: "Mither", href: "/mither/", c: "#46607a", blurb: "The tongues of these islands, from Welsh to Polari." },
    { id: "twixt", name: "Twixt", href: "/twixt/", c: "#1f7a80", blurb: "Prepositions: on Skye but in Guernsey?" },
    { id: "doornail", name: "Doornail", href: "/doornail/", c: "#8a3d63", blurb: "Similes and metaphors, mixed and otherwise." },
    { id: "splash", name: "Splash", href: "/splash/", c: "#c8102e", blurb: "Famous newspaper headlines and the language of headlinese." },
    { id: "diachrony", name: "Diachrony", href: "/diachrony/", c: "#9a6b12", blurb: "Follow one word's journey through languages and meanings." },
    { id: "whisper", name: "Whisper", href: "/whisper/", c: "#56688a", blurb: "A famous saying garbled down the line: what was first said?", added: "2026-12-06" },
    { id: "tiddly", name: "Tiddly", href: "/tiddly/", c: "#8a3d86", blurb: "The tiddly words: a or an, fewer or less, innit.", added: "2026-12-09" },
    { id: "thee", name: "Thee", href: "/thee/", c: "#2f6b4a", blurb: "Pronouns, from who and whom to thou and youse.", added: "2026-12-09" },
    { id: "dollop", name: "Dollop", href: "/dollop/", c: "#9a5a16", blurb: "Measure words, from a knob of butter to a firkin of beer.", added: "2026-12-09" },
    { id: "oxen", name: "Oxen", href: "/oxen/", c: "#3f5596", blurb: "The endings English forgot to lose, like mice and sang.", added: "2026-12-09" },
    { id: "octopi", name: "Octopi", href: "/octopi/", c: "#b4462c", blurb: "Trying too hard to be correct, like between you and I.", added: "2026-12-09" },
    { id: "mote", name: "Mote", href: "/mote/", c: "#5e7020", blurb: "Helper verbs: mustn't or don't have to?", added: "2026-12-10" },
    { id: "ergo", name: "Ergo", href: "/ergo/", c: "#8f6a12", blurb: "Syllogisms: does it follow?", added: "2026-12-10" },
    { id: "ruby", name: "Ruby", href: "/ruby/", c: "#a51d3a", blurb: "Book versus film: were Dorothy's slippers always ruby?", added: "2026-12-10" },
    { id: "fig", name: "Fig", href: "/fig/", c: "#8a3677", blurb: "Euphemisms: what does \"tired and emotional\" really mean?", added: "2026-12-10" },
    { id: "posh", name: "Posh", href: "/posh/", c: "#2a4a85", blurb: "Word-origin stories: true or myth?", added: "2026-12-10" },
    { id: "gonzago", name: "Gonzago", href: "/gonzago/", c: "#7a2d8a", blurb: "Books inside books and plays inside plays.", added: "2026-12-10" },
    { id: "thorn", name: "Thorn", href: "/thorn/", c: "#8a4b1c", blurb: "The letters English lost, and why it's Ye Olde.", added: "2026-12-10" },
    { id: "gonna", name: "Gonna", href: "/gonna/", c: "#0f7c79", blurb: "Squashed words, from o'clock to fo'c'sle.", added: "2026-12-10" },
    { id: "selador", name: "Selador", href: "/selador/", c: "#3a4ea6", blurb: "Sound and meaning: why does kiki look spiky?", added: "2026-12-10" },
    { id: "namesake", name: "Namesake", href: "/namesake/", c: "#1d5fa8", blurb: "Places and things named after people.", added: "2026-12-11" },
    { id: "fillum", name: "Fillum", href: "/fillum/", c: "#b5414f", blurb: "Sounds that sneak in, from hampster to fillum.", added: "2026-12-11" },
    { id: "lilt", name: "Lilt", href: "/lilt/", c: "#8e44ad", blurb: "Stress, tune and pauses: I never said SHE stole it.", added: "2026-12-11" },
    { id: "worser", name: "Worser", href: "/worser/", c: "#c4661f", blurb: "Comparing: comfier, further, and the most unkindest cut.", added: "2026-12-11" },
    { id: "fork", name: "Fork", href: "/fork/", c: "#2d6a8c", blurb: "One sentence, two readings: who had the binoculars?", added: "2026-12-11" },
    { id: "folderol", name: "Fol-de-rol", href: "/folderol/", c: "#3e6b2a", blurb: "Words from folk songs, shanties and carols.", added: "2026-12-11" },
    { id: "shades", name: "Shades", href: "/shades/", c: "#55607a", blurb: "Shades of meaning: thrifty or stingy?", added: "2026-12-11" },
    { id: "gift", name: "Gift", href: "/gift/", c: "#b8336a", blurb: "False friends: why German Gift is poison.", added: "2026-12-11" },
    { id: "hamlet", name: "Hamlet", href: "/hamlet/", c: "#8a6a1e", blurb: "The history hidden in place names.", added: "2026-12-11" },
    { id: "offstage", name: "Offstage", href: "/offstage/", c: "#1f6b5c", blurb: "Classic stories retold by the minor characters.", added: "2026-12-15" },
    { id: "puce", name: "Puce", href: "/puce/", c: "#8e3b5e", blurb: "Colour words: name the shade, and why puce means flea.", added: "2026-12-15" },
    { id: "snug", name: "Snug", href: "/snug/", c: "#9a4f12", blurb: "Pair the words into real pubs. Mind the traps.", added: "2026-12-16" },
    { id: "fauve", name: "Fauve", href: "/fauve/", c: "#b8400a", blurb: "Genres: the words we sort art, books, films and music with.", added: "2026-12-17", from: "2026-12-17" },
    { id: "scran", name: "Scran", href: "/scran/", c: "#c2702b", blurb: "Food and drink words: balti, bara brith and Bombay duck.", added: "2026-12-16" },
    { id: "toque", name: "Toque", href: "/toque/", c: "#d52b1e", blurb: "Canadian words, from double-double to b'y.", added: "2026-12-16" },
    { id: "footman", name: "Footman", href: "/footman/", c: "#2f4858", blurb: "Upstairs, downstairs: butlers, tweenies and Your Grace.", added: "2026-12-16" },
    { id: "snafu", name: "Snafu", href: "/snafu/", c: "#4b5a2a", blurb: "Military words: radio talk, nicknames and old warfare.", added: "2026-12-16" },
    { id: "biro", name: "Biro", href: "/biro/", c: "#2440a8", blurb: "Brand names that became words: biro, hoover, escalator.", added: "2026-12-16" },
    { id: "hiraeth", name: "Hiraeth", href: "/hiraeth/", c: "#3c7a89", blurb: "Words English lacks: hiraeth, hygge, oxter.", added: "2026-12-16" },
    { id: "tethera", name: "Tethera", href: "/tethera/", c: "#7a6a4f", blurb: "Counting words: yan, tan, tethera, score and gross.", added: "2026-12-16" },
    { id: "slips", name: "Slips", href: "/slips/", c: "#a67c00", blurb: "Slips of the tongue: spoonerisms and malapropisms.", added: "2026-12-16" },
    { id: "boggart", name: "Boggart", href: "/boggart/", c: "#4a6b1f", blurb: "Folklore: ghosts, monsters and odd old customs.", added: "2026-12-17", from: "2026-12-17" },
    { id: "albeit", name: "Albeit", href: "/albeit/", c: "#3b3f8f", blurb: "Clauses: stand alone, or needs more?", added: "2026-12-17", from: "2026-12-17" },
    { id: "casey", name: "Casey", href: "/casey/", c: "#7a2e8e", blurb: "Cases: who did what to whom?", added: "2026-12-17", from: "2026-12-17" },
    { id: "afrit", name: "Afrit", href: "/afrit/", c: "#9e2a2b", blurb: "Cryptic clues, one trick at a time.", added: "2026-12-17", from: "2026-12-17" },
    { id: "nave", name: "Nave", href: "/nave/", c: "#5b3f8c", blurb: "Church words: thuribles, vergers and where the misericords are.", added: "2026-12-17" },
    { id: "gnash", name: "Gnash", href: "/gnash/", c: "#7d2238", blurb: "Words that keep certain company: what do you coddle?", added: "2026-12-18" },
    { id: "apples", name: "Apples", href: "/apples/", c: "#b4232a", blurb: "Slang and secret talk: what's a top o' reeb?", added: "2026-12-19", from: "2026-12-19" },
    { id: "kayak", name: "Kayak", href: "/kayak/", c: "#0d5c75", blurb: "Wordplay: palindromes, anagrams and puns, letter by letter.", added: "2026-12-19", from: "2026-12-19" }
  ];
  // A game with a from date stays off every list until that day starts, on the player's own clock.
  GAMES = GAMES.filter(function (g) {
    if (!g.from) return true;
    var f = g.from.split("-"); return new Date() >= new Date(+f[0], f[1] - 1, +f[2]);
  });
  // A game shows "New" for 14 days after its added date, then the badge drops off by itself.
  GAMES.forEach(function (g) { if (g.added) g.isNew = (Date.now() - Date.parse(g.added)) < 14 * 864e5; });
  /* Themes for the "Today's games" grid on the home page. Every game in GAMES should be in exactly one group;
     anything left out lands in a final "More games" group so it never disappears. */
  var GROUPS = [
    { name: "Meanings", note: "Synonyms, lost words and local words", ids: ["samey", "spinonym", "passe", "natter", "gaggle", "gamey", "fig", "shades", "gift", "puce", "scran", "toque", "hiraeth", "gnash"] },
    { name: "Word histories", note: "Where words come from, and where they're going", ids: ["roots", "rizz", "dodo", "inkling", "babel", "mither", "diachrony", "posh", "namesake", "hamlet", "snug", "footman", "biro", "nave"] },
    { name: "Spelling and sound", note: "Spelling, punctuation, wordplay, slang and how words sound", ids: ["dotty", "mispelt", "phoney", "rhymey", "thorn", "gonna", "fillum", "selador", "lilt", "slips", "snafu", "tethera", "apples", "kayak"] },
    { name: "Grammar", note: "How words and sentences fit together, from prefixes to pronouns, plus a little logic", ids: ["syntaxed", "twixt", "tiddly", "thee", "oxen", "mote", "octopi", "ergo", "worser", "fork", "albeit", "casey", "dollop", "fixy"] },
    { name: "Books, poems and phrases", note: "Literature, films of books and figures of speech", ids: ["incipit", "versed", "forsooth", "idiomy", "doornail", "splash", "whisper", "ruby", "gonzago", "folderol", "offstage", "fauve", "boggart", "afrit"] }
  ];
  var WORDS = ["", "", "", "", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty", "twenty-one", "twenty-two", "twenty-three", "twenty-four", "twenty-five", "twenty-six", "twenty-seven", "twenty-eight", "twenty-nine", "thirty", "thirty-one", "thirty-two", "thirty-three", "thirty-four", "thirty-five", "thirty-six", "thirty-seven", "thirty-eight", "thirty-nine", "forty"];
  var here = (location.pathname.split("/")[1] || "samey").toLowerCase();
  // Shared with pages that list the games themselves (the Lexicon and its audit page).
  window.SameyGames = { games: GAMES, groups: GROUPS };
  var SET_KEY = "samey-set";
  /* The Samey library (library.js) replaces the home page's "Today's games" grid.
     samey.uk/?library=1 turns it on for this device and ?library=0 turns it off again.
     To open it for everyone, set LIBRARY_FROM to a date, e.g. new Date(2027, 0, 4). */
  var LIBRARY_FROM = new Date(2026, 11, 26), LIB_KEY = "samey-library";
  function libraryOn() {
    try {
      var p = new URLSearchParams(location.search).get("library");
      if (p === "1") localStorage.setItem(LIB_KEY, "1");
      if (p === "0") localStorage.removeItem(LIB_KEY);
      if (localStorage.getItem(LIB_KEY)) return true;
    } catch (e) {}
    return !!LIBRARY_FROM && new Date() >= LIBRARY_FROM;
  }
  /* With the library on, the games bar shows the 28 shelf games in shelf order (keep in step with SHELVES in library.js).
     A game being merged into another shows next to it only on its own page; Trolley links to today's world. */
  var LIB_BAR = ["samey", "spinonym", "passe", "idiomy", "doornail", "shades", "gaggle", "roots", "rizz", "namesake", "babel", "natter", "snug", "trolley",
    "dotty", "whisper", "rhymey", "mispelt", "phoney", "syntaxed", "oxen", "incipit", "versed", "forsooth", "splash", "afrit", "kayak", "gonzago"];
  var LIB_INSIDE = { shades: ["fig", "gnash"], gaggle: ["dollop"], roots: ["posh", "diachrony"], rizz: ["dodo", "inkling"], namesake: ["hamlet", "biro"],
    babel: ["gift", "hiraeth", "tethera"], natter: ["toque", "mither", "apples"], rhymey: ["folderol"], mispelt: ["thorn", "fixy"],
    phoney: ["fillum", "gonna", "lilt", "selador", "slips"], syntaxed: ["twixt", "tiddly", "mote", "fork", "albeit", "ergo"], oxen: ["thee", "worser", "casey", "octopi"],
    gonzago: ["ruby", "offstage"], trolley: ["scran", "footman", "snafu", "nave", "boggart", "gamey", "puce", "fauve"] };
  function libBar() {
    var byId = {}; GAMES.forEach(function (g) { byId[g.id] = g; });
    var d = new Date(), n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), out = [];
    LIB_BAR.forEach(function (id) {
      var inside = (LIB_INSIDE[id] || []).filter(function (x) { return byId[x]; });
      if (id === "trolley") {
        if (!inside.length) return;
        var w = byId[inside[n % inside.length]];
        out.push({ id: "trolley", name: "Trolley", href: w.href, ids: inside, here: here === w.id });
        if (inside.indexOf(here) >= 0 && here !== w.id) out.push({ id: here, name: byId[here].name, href: byId[here].href, ids: [here], here: true });
        return;
      }
      var g = byId[id]; if (!g) return;
      out.push({ id: id, name: g.name, href: g.href, isNew: g.isNew, ids: [id].concat(inside), here: id === here });
      if (inside.indexOf(here) >= 0) out.push({ id: here, name: byId[here].name, href: byId[here].href, ids: [here], here: true });
    });
    return out;
  }
  /* How many days this device has played each game: "Your shelf" in the library is built from it. */
  var SHELF_KEY = "samey-shelf";
  /* Wordleverse players: Wordleverse links here with ?utm_source=wordleverse.net (and sends a referrer).
     Remember that for 60 days, so those players see a small "rate it on Wordleverse" line on result screens.
     Ratings there only count for signed-in players, which is why it only goes to people who came from there.
     A game gets the line once its Wordleverse listing is live: add its page slug as wlv in GAMES above. */
  var WLV_KEY = "sy-wlv", WLV_DONE = "sy-wlv-rated";
  try {
    var src = (new URLSearchParams(location.search).get("utm_source") || "") + " " + (document.referrer || "");
    if (/wordleverse/i.test(src)) localStorage.setItem(WLV_KEY, String(Date.now()));
  } catch (e) {}
  function fromWordleverse() {
    try { return Date.now() - (+localStorage.getItem(WLV_KEY) || 0) < 60 * 864e5; } catch (e) { return false; }
  }
  function ratedHere() { var r = getJSON(WLV_DONE); return !!(r && r[here]); }
  function getJSON(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function readSet() {
    var today = dayKey(new Date()), s = getJSON(SET_KEY);
    if (!s || s.day !== today) s = { day: today, g: {} };
    // Games finished before this was added (or before a score was reported) still count, just without a score.
    ["samey", "spinonym", "dotty"].forEach(function (id) {
      var st = getJSON(id + "-stats");
      if (!s.g[id] && st && st.lastPlayed === today) s.g[id] = st.lastWon === today ? "✓" : "✗";
    });
    var d = new Date(), pad = function (n) { return String(n).padStart(2, "0"); };
    var iso = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
    ["syntaxed", "passe", "rizz", "rhymey", "phoney"].forEach(function (id) {
      var r = getJSON(id + "-" + iso);
      if (!s.g[id] && Array.isArray(r) && r.length) s.g[id] = r.filter(Boolean).length + "/" + r.length;
    });
    return s;
  }
  function report(id, score) {
    var s = readSet(), first = !s.g[id]; s.g[id] = String(score);
    if (first) { var c = getJSON(SHELF_KEY) || {}; c[id] = (c[id] || 0) + 1; try { localStorage.setItem(SHELF_KEY, JSON.stringify(c)); } catch (e) {} }
    try { localStorage.setItem(SET_KEY, JSON.stringify(s)); } catch (e) {}
    renderSets();
  }
  var q = window.SameySetQ || [];
  window.SameySetQ = { push: function (a) { report(a[0], a[1]); } };
  // Scores a game reported before this file loaded (e.g. a finished game reopened) are replayed at the end of this file,
  // once everything they draw with is set up.

  function themeCounts(done) {
    var left = done.length, parts = [];
    GROUPS.forEach(function (gr) {
      var n = done.filter(function (g) { return gr.ids.indexOf(g.id) >= 0; }).length;
      if (n) { parts.push(gr.name + " " + n); left -= n; }
    });
    if (left) parts.push("More games " + left);
    return parts.join(" · ");
  }
  var FRIEND_TEXT = "Samey and friends: free daily word games, a few minutes each. Have a go: https://samey.uk/";
  // The link a player sends from a game's own page; the home page and pages that aren't games send the whole site.
  function friendText() {
    var g = here !== "samey" && GAMES.filter(function (x) { return x.id === here; })[0];
    return g ? g.name + ", a free daily word game. " + g.blurb + " Have a go: https://samey.uk" + g.href : FRIEND_TEXT;
  }
  // A Share link for the row under the games bar. The text only shows on pages with a text menu (Dotty, Spinonym).
  function shareLink(cls, label) {
    var a = el("a", cls), t = el("span", null, label);
    a.href = "https://samey.uk" + location.pathname; a.setAttribute("role", "button"); a.setAttribute("aria-label", "Share this page with a friend");
    if (!label) a.append(icon("M12 15V3M7 8l5-5 5 5M5 13v7h14v-7"));
    a.append(t);
    a.onclick = function (e) { e.preventDefault(); shareOrCopy(t, friendText(), "Copied"); };
    a.onkeydown = function (e) { if (e.key === " ") { e.preventDefault(); a.click(); } };
    return a;
  }
  // Opens the phone's share menu, or copies the text where there isn't one.
  function shareOrCopy(btn, text, copied) {
    if (navigator.share) { navigator.share({ text: text }).catch(function () {}); return; }
    var byHand = function () { window.prompt("Copy this to share:", text); };
    try { navigator.clipboard.writeText(text).then(function () {
      var was = btn.textContent; if (was === copied) return;
      btn.textContent = copied; setTimeout(function () { btn.textContent = was; }, 2500);
    }, byHand); } catch (e) { byHand(); }
  }
  function shareText(s) {
    var done = GAMES.filter(function (g) { return s.g[g.id]; });
    var date = new Date().toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
    // Up to five games get a line each; more than that and it's a count per theme, so the message stays short.
    var lines = done.length <= 5 ? done.map(function (g) { return g.name + " " + s.g[g.id]; }).join("\n") : themeCounts(done);
    return "My samey.uk set · " + date + "\n" + lines +
      "\n" + (done.length === GAMES.length ? "All " + (WORDS[GAMES.length] || GAMES.length) + " done 🏆" : done.length + " of " + GAMES.length + " done") + "\nYour go: https://samey.uk/ #sameyuk";
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function fillSet(box) {
    var s = readSet(), n = GAMES.filter(function (g) { return s.g[g.id]; }).length;
    box.textContent = "";
    var head = el("div", "sy-set-head");
    head.append(el("b", null, "Today's set"), el("span", null, n === GAMES.length ? "All " + (WORDS[GAMES.length] || GAMES.length) + " done 🏆" : n + " of " + GAMES.length + " done"));
    var row = el("div", "sy-set-row");
    GAMES.forEach(function (g) {
      var sc = s.g[g.id], chip = el(g.id === here ? "span" : "a", "sy-chip" + (sc ? " done" : "") + (g.id === here ? " here" : ""));
      if (g.id === here) chip.setAttribute("aria-current", "page"); else chip.href = g.href;
      chip.append(el("span", "sy-chip-name", g.name), el("span", "sy-chip-score", !sc ? "Play" : (sc === "✓" || sc === "✗") ? "Done" : sc));
      chip.setAttribute("aria-label", g.name + (sc ? ", done, " + sc : ", not played yet"));
      row.append(chip);
    });
    box.append(head, row);
    if (n >= 2) {
      var btn = el("button", "sy-set-share", "Share today's set");
      btn.type = "button";
      btn.onclick = function () { shareOrCopy(btn, shareText(readSet()), "Copied"); };
      box.append(btn);
    }
    // Tip-jar line on the result screen, unless the game already shows its own (Samey, Spinonym, Dotty).
    if (!document.querySelector("a[href*='ko-fi.com']")) {
      var tip = el("p", "sy-coffee", "All the games are free and ad-free, made by one librarian in Canterbury. Enjoyed today's? ");
      var k = el("a", null, "☕ Buy me a coffee");
      k.href = "https://ko-fi.com/playtheroute"; k.target = "_blank"; k.rel = "noopener";
      tip.append(k); box.append(tip);
    }
    // "Rate it on Wordleverse", only for players who came from there, and gone once they've tapped it for this game.
    var game = GAMES.filter(function (g) { return g.id === here; })[0];
    if (game && game.wlv && fromWordleverse() && !ratedHere()) {
      var rate = el("p", "sy-wlv");
      rate.append(el("b", null, "Found us on Wordleverse? "), "A quick rating helps other players find " + game.name + ". Sign in there to make it count. ");
      var ra = el("a", null, "⭐ Rate it");
      ra.href = "https://wordleverse.net/games/" + game.wlv; ra.target = "_blank"; ra.rel = "noopener";
      ra.onclick = function () {
        var r = getJSON(WLV_DONE) || {}; r[here] = Date.now();
        try { localStorage.setItem(WLV_DONE, JSON.stringify(r)); } catch (e) {}
        setTimeout(function () { document.querySelectorAll(".sy-wlv").forEach(function (n) { n.remove(); }); }, 300);
      };
      rate.append(ra); box.append(rate);
    }
  }
  /* ---------- Games bar (.sy-bar) and "Today's games" grid (.sy-grid) ----------
     Put <nav class="sy-bar" aria-label="Games"></nav> or <section class="sy-grid" id="games"></section> on a page and these fill them. */
  function tick(cls) {
    var ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg"), path = document.createElementNS(ns, "path");
    svg.setAttribute("viewBox", "0 0 14 14"); svg.setAttribute("aria-hidden", "true"); svg.setAttribute("class", cls);
    path.setAttribute("d", "M2.5 7.5l3 3 6-7"); svg.append(path); return svg;
  }
  function scoreText(sc) { return (sc === "✓" || sc === "✗") ? "Done" : sc; }
  function fillBar(box) {
    var s = readSet(); box.textContent = "";
    var list = libraryOn() ? libBar() : GAMES.map(function (g) { return { id: g.id, name: g.name, href: g.href, isNew: g.isNew, ids: [g.id], here: g.id === here }; });
    list.forEach(function (g) {
      var sc = g.ids.some(function (id) { return s.g[id]; }), cur = g.here, a = el("a", "sy-bchip" + (cur ? " here" : "") + (sc ? " done" : ""));
      a.href = g.href;
      if (cur) a.setAttribute("aria-current", "page");
      if (sc) a.append(tick("sy-tick"));
      a.append(el("span", null, g.name));
      if (g.isNew) a.append(el("span", "sy-newb", "New"));
      a.setAttribute("aria-label", g.name + (cur ? ", this game" : "") + (sc ? ", played today" : ""));
      box.append(a);
    });
    var cur = box.querySelector(".here");
    if (cur && box.scrollWidth > box.clientWidth && !box.dataset.scrolled) { box.dataset.scrolled = "1"; box.scrollLeft = Math.max(0, cur.offsetLeft - box.clientWidth / 2 + cur.offsetWidth / 2); }
    nudgeBar(box);
    addMeta(box);
    addStrap(s);
  }
  /* Strapline: one line under the game's title, taken from its blurb in GAMES, so someone arriving from the
     games bar knows what the game is. Skipped on Samey (its card says it) and where the header already has one (Dotty, Spinonym), and
     dropped once today's game is played, to give the screen back to the result. */
  function addStrap(s) {
    var old = document.querySelector(".sy-strap");
    var g = GAMES.filter(function (x) { return x.id === here; })[0], head = document.querySelector("main header, header");
    if (!g || !g.blurb || !head || here === "samey" || s.g[here] || head.querySelector(".strap, small")) { if (old) old.remove(); return; }
    if (old) return;
    head.parentNode.insertBefore(el("p", "sy-strap", g.blurb), head.nextSibling);
  }
  /* A one-off "wink" so people see the games bar scrolls: once a day, the bar glides about 80px and
     springs back, then stays still. Skipped if the bar fits, if "reduce motion" is on, or if the
     player touches the bar first. */
  var NUDGE_KEY = "samey-bar-nudge";
  function nudgeBar(box) {
    if (box.dataset.nudged) return; box.dataset.nudged = "1";
    if (box.scrollWidth <= box.clientWidth + 8) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var today = new Date().toDateString(), last;
    try { last = localStorage.getItem(NUDGE_KEY); } catch (e) {}
    if (last === today) return;
    var touched = false, stop = function () { touched = true; };
    ["pointerdown", "wheel", "keydown"].forEach(function (t) { box.addEventListener(t, stop, { once: true, passive: true }); });
    setTimeout(function () {
      if (touched || document.hidden) return;
      try { localStorage.setItem(NUDGE_KEY, today); } catch (e) {}
      var start = box.scrollLeft, room = box.scrollWidth - box.clientWidth - start,
        dist = room > 40 ? Math.min(80, room) : -Math.min(80, start); // go right if there's room, otherwise left
      if (!dist) return;
      box.scrollTo({ left: start + dist, behavior: "smooth" });
      setTimeout(function () { if (!touched) box.scrollTo({ left: start, behavior: "smooth" }); }, 550);
    }, 1200);
  }
  /* Feedback / Support links, a slim row just under the games bar. Added once per bar. */
  function icon(d) {
    var ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg"), path = document.createElementNS(ns, "path");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("aria-hidden", "true");
    path.setAttribute("d", d); svg.append(path); return svg;
  }
  function addMeta(box) {
    var nx = box.nextElementSibling;
    if (nx && nx.classList.contains("sy-meta")) return;
    var own = document.querySelector(".navlinks a[href^='/support/']"); // page has its own Feedback / Support us menu (Dotty, Spinonym)
    if (own) { if (!document.querySelector(".sy-navshare")) own.parentNode.insertBefore(shareLink("navlink sy-navshare", "Share"), own); return; }
    var row = el("div", "sy-meta"), g = encodeURIComponent(here);
    var fb = el("a", "sy-fb"); fb.href = "/feedback/?game=" + g; fb.setAttribute("aria-label", "Feedback");
    fb.append(icon("M4 5h16v11H9l-5 4z"), el("span", null, "Feedback"));
    var lx = el("a"); lx.href = "/lexicon/" + (here === "lexicon" ? "" : "?game=" + g);
    lx.append(icon("M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4zM5 16a4 4 0 0 1 4-4h10"), el("span", null, here === "lexicon" ? "Lexicon" : "Terms"));
    var sp = el("a", "sy-support"); sp.href = "/support/?game=" + g;
    sp.append(icon("M12 20s-7-4.4-9.2-8.6A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 9.2 4.8C19 15.6 12 20 12 20z"), el("span", null, "Support"));
    sp.setAttribute("aria-label", "Support the games");
    if (here === "lexicon") row.append(fb, shareLink("sy-share", ""), sp); else row.append(fb, lx, shareLink("sy-share", ""), sp);
    box.parentNode.insertBefore(row, box.nextSibling);
  }
  /* "New here? Start with these three": a small starter route above the full grid, so 21 games isn't daunting.
     Shown until the player has finished all three starters on one day, or taps "Show me everything". */
  var STARTERS = ["samey", "spinonym", "roots"], STARTER_KEY = "samey-starter-done";
  function starterBox(s) {
    var gone; try { gone = localStorage.getItem(STARTER_KEY); } catch (e) {}
    var picks = STARTERS.map(function (id) { return GAMES.filter(function (g) { return g.id === id; })[0]; }).filter(Boolean);
    var played = picks.filter(function (g) { return s.g[g.id]; }).length, allDone = played === picks.length;
    // Finishing all three hides the strip from tomorrow; today it stays up to say well done.
    if (allDone && !gone) { gone = s.day + "*"; try { localStorage.setItem(STARTER_KEY, gone); } catch (e) {} }
    if (gone && gone !== s.day + "*") return null;
    var box = el("div", "sy-start"), head = el("div", "sy-shead");
    head.append(el("h2", null, allDone ? "Starter set done 🎉" : "New here? Start with these three"));
    var skip = el("button", "sy-sskip", allDone ? "Hide" : "Show me everything");
    skip.type = "button";
    skip.onclick = function () { try { localStorage.setItem(STARTER_KEY, "skip"); } catch (e) {} box.remove(); };
    head.append(skip);
    box.append(head, el("p", "sy-snote", allDone
      ? "That's the starter route. Pick anything below next: there's no need to finish the whole set."
      : "Quick daily word games, a few minutes each. Play one or all three, then explore the rest whenever you like."));
    var row = el("ol", "sy-srow");
    picks.forEach(function (g, i) {
      var sc = s.g[g.id], li = el("li"), a = el("a", "sy-scard" + (sc ? " done" : "") + (g.id === here ? " here" : ""));
      a.href = g.href; a.style.setProperty("--gc", g.c);
      var top = el("span", "sy-stop");
      top.append(sc ? tick("sy-tick") : el("span", "sy-snum", String(i + 1)), el("span", "sy-gname", g.name));
      a.append(top, el("span", "sy-gblurb", g.blurb), el("span", "sy-gst", sc ? scoreText(sc) : (g.id === here ? "Playing now" : "Play →")));
      li.append(a); row.append(li);
    });
    box.append(row);
    return box;
  }
  function fillGrid(box) {
    var s = readSet(), n = GAMES.filter(function (g) { return s.g[g.id]; }).length;
    box.textContent = "";
    var start = starterBox(s); if (start) box.append(start);
    var head = el("div", "sy-ghead");
    head.append(el("h2", null, "Today's games"), el("span", null, n === GAMES.length ? "All " + (WORDS[GAMES.length] || GAMES.length) + " played 🏆" : n + " of " + GAMES.length + " played"));
    var bar = el("div", "sy-gprog"), fillEl = el("span");
    bar.setAttribute("role", "img"); bar.setAttribute("aria-label", n + " of " + GAMES.length + " played");
    fillEl.style.width = (n / GAMES.length * 100) + "%"; bar.append(fillEl);
    box.append(head, bar);
    // Share row: "Tell a friend" is always there; "Share today's set" joins it once two games are played.
    var shares = el("div", "sy-gshare");
    if (n >= 2) {
      var setBtn = el("button", "sy-gsharebtn main", "Share today's set"); setBtn.type = "button";
      setBtn.onclick = function () { shareOrCopy(setBtn, shareText(readSet()), "Copied"); };
      shares.append(setBtn);
    }
    var pal = el("button", "sy-gsharebtn", "Tell a friend"); pal.type = "button";
    pal.onclick = function () { shareOrCopy(pal, FRIEND_TEXT, "Link copied"); };
    shares.append(pal); box.append(shares);
    var byId = {}; GAMES.forEach(function (g) { byId[g.id] = g; });
    var seen = {}, groups = GROUPS.map(function (gr) {
      return { name: gr.name, note: gr.note, games: gr.ids.map(function (id) { seen[id] = 1; return byId[id]; }).filter(Boolean) };
    });
    var rest = GAMES.filter(function (g) { return !seen[g.id]; });
    if (rest.length) groups.push({ name: "More games", games: rest });
    // Each theme folds away (an accordion). The page remembers which ones you open or close;
    // otherwise the first theme with games still to play starts open.
    var openKey = "samey-groups-open", openSaved = {};
    try { openSaved = JSON.parse(localStorage.getItem(openKey) || "{}") || {}; } catch (e) {}
    var firstToPlay = null;
    groups.forEach(function (gr) { if (!firstToPlay && gr.games.some(function (g) { return !s.g[g.id]; })) firstToPlay = gr.name; });
    if (!firstToPlay && groups.length) firstToPlay = groups[0].name;
    groups.forEach(function (gr) {
      var sec = el("details", "sy-gsec"), gh = el("summary", "sy-gsh"), h = el("h3", null, gr.name);
      var played = gr.games.filter(function (g) { return s.g[g.id]; }).length;
      var fresh = gr.games.filter(function (g) { return g.isNew && !s.g[g.id]; }).length;
      var meta = el("span", "sy-gsmeta");
      if (fresh) meta.append(el("span", "sy-newb", fresh + " new"));
      meta.append(el("span", "sy-gscount", played + "/" + gr.games.length), el("span", "sy-gschev"));
      meta.lastChild.setAttribute("aria-hidden", "true");
      gh.append(h, meta);
      sec.open = gr.name in openSaved ? !!openSaved[gr.name] : gr.name === firstToPlay;
      sec.addEventListener("toggle", function () {
        try { var o = JSON.parse(localStorage.getItem(openKey) || "{}") || {}; o[gr.name] = sec.open; localStorage.setItem(openKey, JSON.stringify(o)); } catch (e) {}
      });
      sec.append(gh);
      if (gr.note) sec.append(el("p", "sy-gsnote", gr.note));
      var grid = el("div", "sy-gcards");
      gr.games.forEach(function (g) { grid.append(gcard(g, s)); });
      sec.append(grid); box.append(sec);
    });
  }
  function gcard(g, s) {
      var sc = s.g[g.id], cur = g.id === here, card = el("a", "sy-gcard" + (sc ? " done" : "") + (cur ? " here" : ""));
      card.href = g.href; if (cur) card.setAttribute("aria-current", "page");
      var top = el("span", "sy-gtop"); top.append(el("span", "sy-gname", g.name));
      if (g.isNew) top.append(el("span", "sy-newb", "New"));
      var st = el("span", "sy-gst");
      if (sc) { st.append(tick("sy-tick"), document.createTextNode(scoreText(sc))); }
      else st.textContent = cur ? "Playing now" : "Play →";
      card.append(top, el("span", "sy-gblurb", g.blurb), st);
      return card;
  }
  var navStyled = false;
  function addNavStyle() {
    if (navStyled) return; navStyled = true;
    // Each game page has its own palette, so pick up whichever names it uses: Samey's teal, an --accent, or plain ink.
    var I = "var(--ink,#1b2422)", L = "var(--line,#d5ddd8)", M = "var(--muted,#5e6b67)",
      S = "var(--surface,var(--card,#fff))",
      T = "var(--sy-accent,var(--teal,var(--accent,var(--ink,#1f7a6d))))",
      TI = "var(--sy-accent-ink,var(--teal-ink,var(--on-accent,var(--bg,var(--paper,#fff)))))",
      OK = "var(--teal,var(--good,var(--ok,currentColor)))",
      A = "var(--amber,#d99a1e)", AI = "var(--amber-ink,#2a1d00)";
    var css =
      ".sy-bar{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;font-family:var(--body,inherit);margin:var(--sy-bar-margin,0 0 4px);padding:var(--sy-bar-pad,2px 0 12px);border-bottom:1px solid " + L + "}" +
      ".sy-bar::-webkit-scrollbar{display:none}" +
      ".sy-strap{margin:-2px 0 12px;font-family:var(--body,inherit);font-size:1rem;line-height:1.35;color:" + M + "}" +
      ".sy-meta{display:flex;justify-content:flex-end;gap:8px;margin:4px 0 10px;font-family:var(--body,inherit);font-size:.9rem}" +
      ".sy-meta a{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:0 14px;border-radius:999px;border:1.5px solid " + L + ";background:" + S + ";color:" + I + ";text-decoration:none;font-weight:700}" +
      ".sy-meta .sy-share span:empty{display:none}.sy-meta .sy-share svg{stroke-linecap:round}" +
      "@media (max-width:480px){.sy-meta .sy-fb span{display:none}.sy-meta{gap:6px}.sy-meta a{padding:0 11px;line-height:1.25}.sy-meta a.sy-fb,.sy-meta a.sy-share{min-width:42px;justify-content:center}}" + // room for Share on phones; the footer has Send feedback too
      ".sy-meta a:hover,.sy-meta a:focus-visible{border-color:" + I + "}" +
      ".sy-meta svg{width:16px;height:16px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round}" +
      ".sy-meta a.sy-support{background:" + A + ";border-color:" + A + ";color:" + AI + ";box-shadow:0 2px 8px color-mix(in srgb," + A + " 35%,transparent)}" +
      ".sy-meta a.sy-support:hover,.sy-meta a.sy-support:focus-visible{border-color:" + AI + "}" +
      ".sy-meta .sy-support svg{fill:#c92a2a;stroke:#c92a2a;transform-origin:center;animation:sy-beat 1.6s ease-in-out .6s 2}" +
      "@keyframes sy-beat{0%,100%{transform:scale(1)}15%{transform:scale(1.25)}30%{transform:scale(1)}45%{transform:scale(1.18)}}" +
      "@media (prefers-reduced-motion:reduce){.sy-meta .sy-support svg{animation:none}}" +
      ".sy-bchip{flex:0 0 auto;display:flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border-radius:999px;border:1.5px solid " + L + ";background:" + S + ";color:" + I + ";font-weight:700;font-size:.95rem;text-decoration:none;white-space:nowrap}" +
      "a.sy-bchip:hover{border-color:" + I + "}" +
      ".sy-bchip.here{background:" + T + ";border-color:" + T + ";color:" + TI + "}" +
      ".sy-tick{width:14px;height:14px;flex:none;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}" +
      ".sy-bchip.done:not(.here) .sy-tick{stroke:" + OK + "}" +
      ".sy-newb{font-size:.62rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;background:" + A + ";color:" + AI + ";border-radius:6px;padding:2px 6px;line-height:1.3}" +
      ".sy-grid{display:flex;flex-direction:column;gap:12px}" +
      ".sy-ghead{display:flex;justify-content:space-between;align-items:baseline;gap:8px}" +
      ".sy-ghead h2{margin:0;font-family:var(--display,inherit);font-weight:800;font-size:1.6rem;letter-spacing:-.01em;color:" + I + "}" +
      ".sy-ghead span{font-weight:700;color:" + T + ";font-size:.95rem}" +
      ".sy-gshare{display:flex;flex-wrap:wrap;gap:8px}" +
      ".sy-gsharebtn{flex:1 1 auto;min-height:44px;padding:8px 12px;white-space:nowrap;border-radius:999px;border:2px solid #1f7a6d;background:none;color:" + I + ";font:inherit;font-weight:700;cursor:pointer}" +
      ".sy-gsharebtn.main{background:#1f7a6d;color:#fff}" +
      ".sy-gprog{height:8px;border-radius:999px;background:" + L + ";overflow:hidden}" +
      ".sy-gprog span{display:block;height:100%;background:" + T + ";border-radius:999px;transition:width .4s}" +
      ".sy-gsec{border-bottom:1px solid " + L + "}" +
      ".sy-gsec[open]{padding-bottom:12px}" +
      ".sy-gsh{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:48px;padding:6px 0;cursor:pointer;list-style:none;-webkit-tap-highlight-color:transparent}" +
      ".sy-gsh::-webkit-details-marker{display:none}" +
      ".sy-gsh:focus-visible{outline:2px solid " + T + ";outline-offset:2px;border-radius:6px}" +
      ".sy-gsh h3{margin:0;font-family:var(--display,inherit);font-weight:800;font-size:1.15rem;color:" + I + "}" +
      ".sy-gsmeta{display:flex;align-items:center;gap:8px;flex:none}" +
      ".sy-gscount{font-size:.85rem;font-weight:700;color:" + M + "}" +
      ".sy-gschev{width:9px;height:9px;margin:0 4px 4px 2px;border-right:2.2px solid " + M + ";border-bottom:2.2px solid " + M + ";transform:rotate(45deg);transition:transform .2s}" +
      ".sy-gsec[open] .sy-gschev{transform:rotate(-135deg);margin-bottom:-4px}" +
      ".sy-gsnote{margin:0 0 10px;font-size:.85rem;color:" + M + "}" +
      ".sy-gcards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}" +
      ".sy-gcard{display:flex;flex-direction:column;gap:6px;min-height:118px;padding:14px;border-radius:14px;border:1px solid " + L + ";background:" + S + ";color:" + I + ";text-decoration:none}" +
      ".sy-gcard:hover{border-color:" + I + "}" +
      ".sy-gcard.done{background:color-mix(in srgb," + T + " 10%," + S + ");border-color:color-mix(in srgb," + T + " 30%," + L + ")}" +
      ".sy-gcard.here{border:2px solid " + T + ";padding:13px}" +
      ".sy-gtop{display:flex;justify-content:space-between;align-items:center;gap:6px}" +
      ".sy-gname{font-family:var(--display,inherit);font-weight:800;font-size:1.15rem}" +
      ".sy-gblurb{flex:1 1 auto;font-size:.86rem;line-height:1.35;color:" + M + "}" +
      ".sy-gst{display:flex;align-items:center;gap:5px;font-size:.85rem;font-weight:700}" +
      ".sy-gcard.done .sy-gst{color:" + OK + "}" +
      "@media (min-width:480px){.sy-gcards{grid-template-columns:repeat(3,minmax(0,1fr))}}" +
      ".sy-start{display:flex;flex-direction:column;gap:8px;padding:14px;margin-bottom:8px;border-radius:16px;background:color-mix(in srgb," + A + " 16%," + S + ");border:1.5px solid color-mix(in srgb," + A + " 60%," + L + ")}" +
      ".sy-shead{display:flex;justify-content:space-between;align-items:center;gap:10px}" +
      ".sy-shead h2{margin:0;font-family:var(--display,inherit);font-weight:800;font-size:1.25rem;letter-spacing:-.01em;color:" + I + "}" +
      ".sy-sskip{flex:none;border:0;background:none;padding:6px 0;color:" + M + ";font:inherit;font-size:.85rem;text-decoration:underline;cursor:pointer}" +
      ".sy-snote{margin:0;font-size:.9rem;line-height:1.4;color:" + M + "}" +
      ".sy-srow{list-style:none;margin:4px 0 0;padding:0;display:grid;grid-template-columns:1fr;gap:8px}" +
      ".sy-scard{display:flex;flex-direction:column;gap:4px;padding:12px 14px;border-radius:12px;border:1px solid " + L + ";border-left:5px solid var(--gc," + T + ");background:" + S + ";color:" + I + ";text-decoration:none}" +
      ".sy-scard:hover{border-color:" + I + ";border-left-color:var(--gc," + T + ")}" +
      ".sy-scard.here{outline:2px solid " + T + ";outline-offset:-1px}" +
      ".sy-stop{display:flex;align-items:center;gap:8px}" +
      ".sy-snum{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--gc," + T + ");color:#fff;font-size:.8rem;font-weight:800}" +
      ".sy-scard .sy-tick{width:22px;height:22px;stroke:" + OK + "}" +
      ".sy-scard.done .sy-gst{color:" + OK + "}" +
      "@media (min-width:480px){.sy-srow{grid-template-columns:repeat(3,minmax(0,1fr))}.sy-scard{min-height:118px}}" +
      "@media (prefers-reduced-motion:reduce){.sy-gprog span,.sy-gschev{transition:none}}";
    var st = document.createElement("style"); st.textContent = css; document.head.append(st);
  }
  function renderNav() {
    var bars = document.querySelectorAll(".sy-bar"), grids = document.querySelectorAll(".sy-grid");
    if (!bars.length && !grids.length) return;
    addNavStyle(); bars.forEach(fillBar);
    grids.forEach(function (g) { if (here === "samey" && window.SameyLibrary && libraryOn()) window.SameyLibrary.render(g); else fillGrid(g); });
  }
  function renderSets() { document.querySelectorAll(".sy-set").forEach(fillSet); renderNav(); }
  /* ---------- Advent calendar banner, 24 Nov to 31 Dec 2026 ----------
     A slim strip above the games bar (or the "Today's games" grid on the home page) pointing to /advent/.
     Before 1 December it counts down; through December it says which door is open. Players can hide it for the day. */
  function placeAdvent() {
    if (here === "advent" || document.querySelector(".sy-advent")) return;
    var now = new Date(), y = now.getFullYear(), m = now.getMonth(), d = now.getDate();
    if (y !== 2026 || m < 10 || (m === 10 && d < 24)) return;
    var hideKey = "samey-advent-hide";
    try { if (localStorage.getItem(hideKey) === dayKey(now)) return; } catch (e) {}
    var spot = document.querySelector(".sy-bar") || document.querySelector(".sy-grid");
    if (!spot) return;
    var msg;
    if (m === 10) { var n = 31 - d; msg = n === 1 ? "🎁 Advent calendar opens tomorrow →" : "🎁 Advent calendar opens in " + n + " days →"; }
    else if (d <= 24) msg = "🎄 Advent door " + d + " is open →";
    else msg = "🎄 All 24 Advent doors are open →";
    var box = el("div", "sy-advent"), a = el("a", null, msg), x = el("button", null, "×");
    a.href = "/advent/"; x.type = "button"; x.setAttribute("aria-label", "Hide for today");
    x.onclick = function () { try { localStorage.setItem(hideKey, dayKey(new Date())); } catch (e) {} box.remove(); };
    box.append(a, x);
    // twinkling stars: [left %, top %, size px, delay s]
    [[3,8,11,0],[22,72,9,.7],[41,6,10,1.4],[58,74,12,.3],[74,10,9,1.1],[86,70,11,1.8],[12,40,8,2.1],[66,42,8,.9]].forEach(function (p) {
      var sp = el("span", "sy-adv-star", "\u2726"); sp.setAttribute("aria-hidden", "true");
      sp.style.cssText = "left:" + p[0] + "%;top:" + p[1] + "%;font-size:" + p[2] + "px;animation-delay:" + p[3] + "s";
      box.append(sp);
    });
    if (!document.getElementById("sy-advent-css")) {
      var st = document.createElement("style"); st.id = "sy-advent-css";
      st.textContent = ".sy-advent{display:flex;align-items:center;gap:4px;margin:0 0 6px;padding:2px 2px 2px 12px;border-radius:10px;background:#7a4a3a;color:#fff;font-family:var(--body,inherit);font-size:.85rem;font-weight:700;box-shadow:0 0 8px 1px rgba(214,40,40,.35);position:relative;overflow:hidden;isolation:isolate}" +
        ".sy-advent::before{content:'';position:absolute;top:0;left:0;bottom:0;width:300%;z-index:-1;background:linear-gradient(90deg,#1b7a45,#d62828,#1b7a45,#d62828);will-change:transform;animation:sy-adv-shift 3s ease-in-out infinite alternate;pointer-events:none}" +
        "@keyframes sy-adv-shift{from{transform:translateX(0)}to{transform:translateX(-50%)}}" +
        ".sy-advent::after{content:'';position:absolute;top:0;bottom:0;left:0;width:30%;z-index:0;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);will-change:transform;animation:sy-adv-shine 4s ease-in-out infinite;pointer-events:none}" +
        "@keyframes sy-adv-shine{0%{transform:translateX(-140%)}45%,100%{transform:translateX(400%)}}" +
        ".sy-adv-star{position:absolute;z-index:0;color:#fff6c2;line-height:1;pointer-events:none;opacity:.15;will-change:transform,opacity;animation:sy-adv-twinkle 2.4s ease-in-out infinite}" +
        "@keyframes sy-adv-twinkle{0%,100%{opacity:.15;transform:scale(.6)}50%{opacity:1;transform:scale(1.15)}}" +
        ".sy-advent a,.sy-advent button{position:relative;z-index:1}" +
        "@media (prefers-reduced-motion:reduce){.sy-advent::before,.sy-advent::after,.sy-adv-star{animation:none}.sy-advent::after{display:none}.sy-adv-star{opacity:.6}}" +
        ".sy-advent a{flex:1;min-width:0;color:#fff;text-decoration:none;padding:5px 0;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
        ".sy-advent a:hover{text-decoration:underline}" +
        ".sy-advent button{flex:none;width:30px;height:30px;border:0;border-radius:8px;background:rgba(255,255,255,.15);color:#fff;font-size:17px;line-height:1;cursor:pointer}" +
        ".sy-advent a:focus-visible,.sy-advent button:focus-visible{outline:3px solid #fff;outline-offset:2px}";
      document.head.append(st);
    }
    var idea = document.querySelector(".sy-idea, .sy-soon");
    if (idea && idea.parentNode === spot.parentNode) spot = idea; // keep the order: Advent strip, idea line, games bar
    spot.parentNode.insertBefore(box, spot);
  }
  /* ---------- "Got an idea for a game?" line ----------
     One quiet line just above the games bar on every game, linking to /ideas/. The × hides it for 30 days;
     sending an idea hides it for 90 (the ideas page sets samey-idea-hide). */
  /* Home page only, to the end of January 2027: a "coming soon" strip for the Samey library. It also asks for
     ideas until New Year, so it takes the place of the idea line rather than adding a third strip.
     The × hides it for good (samey-library-hide), and the usual idea line comes back.
     When the library opens, delete placeSoon and its call in placeIdea. */
  function placeSoon() {
    var now = new Date(), hideKey = "samey-library-hide";
    if (here !== "samey" || now >= new Date(2027, 1, 1) || libraryOn()) return false;
    try { if (localStorage.getItem(hideKey)) return false; } catch (e) {}
    var spot = document.querySelector(".sy-bar") || document.querySelector(".sy-grid");
    if (!spot) return false;
    var asking = now < new Date(2027, 0, 1);
    var box = el("div", "sy-soon"), a = el(asking ? "a" : "p"), x = el("button", null, "×");
    a.append(el("b", null, "📚 Coming in January: the Samey library. "),
      el("span", null, "New shelves, and a book out of place every day. "));
    if (asking) { a.href = "/ideas/?from=samey"; a.append(el("b", "sy-soon-go", "Got a game idea? Tell me →")); }
    x.type = "button"; x.setAttribute("aria-label", "Hide this");
    x.onclick = function () { try { localStorage.setItem(hideKey, "1"); } catch (e) {} box.remove(); };
    box.append(a, x);
    var st = document.createElement("style");
    st.textContent = ".sy-soon{display:flex;align-items:flex-start;gap:4px;margin:0 0 6px;padding:8px 2px 8px 12px;border-radius:10px;background:#17594f;color:#fff;font-family:var(--body,inherit);font-size:.9rem;line-height:1.4}" +
      ".sy-soon a,.sy-soon p{flex:1;min-width:0;margin:0;color:#fff;text-decoration:none}.sy-soon-go{text-decoration:underline;text-underline-offset:2px}" +
      ".sy-soon button{flex:none;width:36px;height:36px;margin:-6px 0 0;border:0;border-radius:8px;background:transparent;color:#fff;font-size:17px;line-height:1;cursor:pointer}" +
      ".sy-soon a:focus-visible,.sy-soon button:focus-visible{outline:3px solid #f2c27a;outline-offset:2px}";
    document.head.append(st);
    spot.parentNode.insertBefore(box, spot);
    return true;
  }
  function placeIdea() {
    if (placeSoon()) return;
    if (here === "ideas" || here === "feedback" || here === "support" || document.querySelector(".sy-idea")) return;
    var hideKey = "samey-idea-hide";
    try { var until = +localStorage.getItem(hideKey); if (until && Date.now() < until) return; } catch (e) {}
    var spot = document.querySelector(".sy-bar") || document.querySelector(".sy-grid");
    if (!spot) return;
    var box = el("div", "sy-idea"), a = el("a"), x = el("button", null, "×");
    a.href = "/ideas/?from=" + encodeURIComponent(here);
    a.append(el("span", "sy-idea-bulb", "💡"), el("span", null, "Got a game idea? "), el("b", null, "Tell me →"));
    x.type = "button"; x.setAttribute("aria-label", "Hide this for now");
    x.onclick = function () { try { localStorage.setItem(hideKey, String(Date.now() + 30 * 864e5)); } catch (e) {} box.remove(); };
    box.append(a, x);
    if (!document.getElementById("sy-idea-css")) {
      var st = document.createElement("style"); st.id = "sy-idea-css";
      st.textContent = ".sy-idea{display:flex;align-items:center;gap:4px;margin:0 0 6px;padding:0 2px 0 12px;border:1px dashed rgba(127,127,127,.45);border-radius:10px;font-family:var(--body,inherit);font-size:.85rem}" +
        ".sy-idea a{flex:1;min-width:0;color:inherit;text-decoration:none;padding:5px 0;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
        ".sy-idea a span{opacity:.85}.sy-idea a .sy-idea-bulb{opacity:1;margin-right:6px}.sy-idea a b{white-space:nowrap}" +
        ".sy-idea a:hover b{text-decoration:underline}" +
        ".sy-idea button{flex:none;width:30px;height:30px;border:0;border-radius:8px;background:transparent;color:inherit;opacity:.6;font-size:17px;line-height:1;cursor:pointer}" +
        ".sy-idea button:hover{opacity:1}.sy-idea a:focus-visible,.sy-idea button:focus-visible{outline:2px solid currentColor;outline-offset:2px}";
      document.head.append(st);
    }
    spot.parentNode.insertBefore(box, spot);
  }
  var styled = false;
  function addStyle() {
    if (styled) return; styled = true;
    var css = ".sy-set{margin:20px 0 8px;padding:14px;border:1px solid rgba(127,127,127,.3);border-radius:14px;text-align:left;font-family:inherit}" +
      ".sy-set-head{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:10px;font-size:15px}" +
      ".sy-set-head span{opacity:.7;font-size:14px}" +
      ".sy-set-row{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}.sy-set-row .sy-chip{flex:0 0 calc((100% - 16px)/3)}" +
      ".sy-chip{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border-radius:10px;border:1px solid rgba(127,127,127,.35);color:inherit;text-decoration:none;font-size:14px;line-height:1.2;min-width:0}" +
      ".sy-chip-name{font-weight:700;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
      ".sy-chip-score{font-size:13px;opacity:.75}" +
      ".sy-chip.done{background:#1f7a6d;border-color:#1f7a6d;color:#fff}.sy-chip.done .sy-chip-score{opacity:.95}" +
      ".sy-chip.done .sy-chip-score::before{content:'✓ '}" +
      ".sy-chip.here{outline:2px solid currentColor;outline-offset:1px}.sy-chip.done.here{outline-color:#1f7a6d}" +
      "a.sy-chip:not(.done):hover{border-color:currentColor}" +
      ".sy-coffee{margin:12px 0 0;font-size:14px;line-height:1.45;text-align:center;opacity:.85}.sy-coffee a{color:inherit;font-weight:700;white-space:nowrap}" +
      ".sy-wlv{margin:10px 0 0;padding:10px 12px;border-radius:10px;border:1px dashed rgba(127,127,127,.45);font-size:14px;line-height:1.45;text-align:center}.sy-wlv a{color:inherit;font-weight:700;white-space:nowrap}" +
      ".sy-set-share{display:block;width:100%;margin-top:10px;padding:10px;border-radius:10px;border:0;background:#1f7a6d;color:#fff;font:inherit;font-weight:700;cursor:pointer}" +
      "";
    var st = document.createElement("style"); st.textContent = css; document.head.append(st);
  }
  // Shown on each game's result screen, just above the "Fancy another?" cards.
  function placeSets() {
    if (!onToday()) return;
    document.querySelectorAll(".xg:not([data-sy]), .roots-card:not([data-sy])").forEach(function (a) {
      a.setAttribute("data-sy", "");
      addStyle();
      var box = el("div", "sy-set");
      if (a.classList.contains("xg")) a.prepend(box); else a.parentNode.insertBefore(box, a);
      fillSet(box);
    });
  }

  /* ---------- "Fancy another?" cards, built from GAMES so every game always lists every other game ----------
     A page just needs an empty <div class="xg" data-sy-cards></div> on its result screen.
     Games not played yet today come first (new ones at the top); ones already played drop to the bottom. */
  var cardsStyled = false;
  function cardsStyle() {
    if (cardsStyled) return; cardsStyled = true;
    var st = document.createElement("style");
    // :where() keeps these at zero specificity, so a page's own .xg styles still win.
    st.textContent = ":where(.card,.result) + :where(.xg){margin-top:14px}" +
      ":where(.xg[data-sy-cards]){display:flex;flex-direction:column;gap:10px;text-align:left;--xg-s:var(--surface,var(--card,#fff))}" +
      ":where(.xg[data-sy-cards] .xg-head){text-align:left;margin:4px 0 0;font-size:.92rem;font-weight:700;color:var(--muted,inherit);opacity:.9}" +
      ":where(.xg[data-sy-cards] .xg-card){display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:10px;background:color-mix(in srgb,var(--c) 12%,var(--xg-s));border:2px solid var(--c);color:var(--ink,inherit);text-decoration:none;min-height:44px}" +
      ":where(.xg[data-sy-cards] .xg-card:hover .xg-arrow){transform:translateX(3px)}" +
      ":where(.xg[data-sy-cards] .xg-card:focus-visible){outline:3px solid var(--c);outline-offset:2px}" +
      ":where(.xg[data-sy-cards] .xg-icon){flex:none;width:48px;height:48px}" +
      ":where(.xg[data-sy-cards] .xg-text){display:flex;flex-direction:column;gap:1px;min-width:0}" +
      ":where(.xg[data-sy-cards] .xg-new){font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:color-mix(in srgb,var(--c) 60%,var(--ink,currentColor))}" +
      ":where(.xg[data-sy-cards] .xg-title){font-family:var(--display,inherit);font-weight:800;font-size:1.3rem;line-height:1.1}" +
      ":where(.xg[data-sy-cards] .xg-sub){font-size:.9rem;color:var(--muted,inherit)}" +
      ":where(.xg[data-sy-cards] .xg-arrow){margin-left:auto;font-size:1.4rem;font-weight:700;flex:none;color:color-mix(in srgb,var(--c) 60%,var(--ink,currentColor));transition:transform .15s}" +
      ":where(.xg[data-sy-cards] .xg-card.played){opacity:.7}";
    document.head.append(st);
  }
  function fillCards(box) {
    box.setAttribute("data-sy-cards", "done");
    cardsStyle();
    var s = readSet();
    var others = GAMES.filter(function (g) { return g.id !== here; });
    var rank = function (g) { return (s.g[g.id] ? 2 : 0) + (g.isNew ? 0 : 1); };
    others = others.map(function (g, i) { return [g, i]; })
      .sort(function (a, b) { return rank(a[0]) - rank(b[0]) || a[1] - b[1]; })
      .map(function (x) { return x[0]; });
    box.append(el("p", "xg-head", "Fancy another?"));
    others.forEach(function (g) {
      var played = s.g[g.id];
      var a = el("a", "xg-card xg-" + g.id + (played ? " played" : "")); a.href = g.href; a.style.setProperty("--c", g.c);
      var img = el("img", "xg-icon"); img.src = g.id === "samey" ? "/icons/samey.svg" : g.href + "favicon.svg"; img.alt = ""; img.width = 48; img.height = 48;
      var txt = el("span", "xg-text");
      txt.append(el("span", "xg-new", played ? "Played today · " + scoreText(played) : (g.isNew ? "New from Samey" : "Also from Samey")),
        el("span", "xg-title", "Play " + g.name), el("span", "xg-sub", g.blurb.replace(/\.$/, "")));
      var arr = el("span", "xg-arrow", "→"); arr.setAttribute("aria-hidden", "true");
      a.append(img, txt, arr); box.append(a);
    });
  }
  function placeCards() { document.querySelectorAll(".xg[data-sy-cards='']").forEach(fillCards); }

  /* ---------- "Install Samey & friends" (adds the whole set to the home screen; see /sw.js) ----------
     Goes just under the "Enjoyed today's? Buy me a coffee" line on every game's result screen.
     Hidden if already installed, if "Not now" was tapped in the last 30 days, or if the browser can't install.
     Android/desktop Chrome and Edge get the browser's own install prompt; iPhone/iPad get the two-step instructions. */
  var HIDE_KEY = "sy-install-hide", deferredPrompt = null;
  var isInstalled = function () {
    return (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  };
  var isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var hidden = function () {
    var t = 0; try { t = +localStorage.getItem(HIDE_KEY) || 0; } catch (e) {}
    return Date.now() - t < 30 * 864e5;
  };
  var instStyled = false;
  function installStyle() {
    if (instStyled) return; instStyled = true;
    var st = document.createElement("style");
    st.textContent = ".sy-install{margin:12px auto 0;max-width:420px;text-align:center;font-size:14px;line-height:1.45}" +
      ".sy-install-btn{display:block;width:100%;padding:10px;border-radius:10px;border:2px solid currentColor;background:transparent;color:inherit;font:inherit;font-size:15px;font-weight:700;cursor:pointer}" +
      ".sy-install-sub{margin:6px 0 0;opacity:.75}" +
      ".sy-install-how{margin:8px 0 0;padding:10px 12px;border-radius:10px;border:1px solid rgba(127,127,127,.35);text-align:left}" +
      ".sy-install-no{margin-top:4px;padding:4px 8px;border:0;background:none;color:inherit;font:inherit;font-size:13px;opacity:.65;text-decoration:underline;cursor:pointer}";
    document.head.append(st);
  }
  function removeInstall() { document.querySelectorAll(".sy-install").forEach(function (n) { n.remove(); }); }
  function makeInstall() {
    var box = el("div", "sy-install"), btn = el("button", "sy-install-btn", "📲 Install Samey & friends");
    btn.type = "button";
    var sub = el("p", "sy-install-sub", "All the games on your home screen, and they work offline too.");
    var no = el("button", "sy-install-no", "Not now"); no.type = "button";
    no.onclick = function () { try { localStorage.setItem(HIDE_KEY, String(Date.now())); } catch (e) {} removeInstall(); };
    btn.onclick = function () {
      if (deferredPrompt) {
        var p = deferredPrompt; deferredPrompt = null;
        p.prompt();
        p.userChoice.then(function (c) { if (c && c.outcome === "accepted") removeInstall(); }).catch(function () {});
        return;
      }
      if (isIOS && !box.querySelector(".sy-install-how")) {
        var how = el("p", "sy-install-how");
        how.append("1. Tap the Share button ", el("b", null, "⬆"), " (the square with an arrow, at the bottom or top of the screen).",
          document.createElement("br"), "2. Scroll down and tap ", el("b", null, "Add to Home Screen"), ".");
        sub.after(how);
      }
    };
    box.append(btn, sub, no);
    return box;
  }
  function placeInstall() {
    if (isInstalled() || hidden() || !(deferredPrompt || isIOS)) return;
    document.querySelectorAll("a[href*='ko-fi.com']").forEach(function (a) {
      var p = a.closest("p");
      if (!p || p.textContent.indexOf("Enjoyed today") === -1) return;
      var next = p.nextElementSibling;
      if (next && next.classList.contains("sy-install")) return;
      installStyle();
      p.after(makeInstall());
    });
  }
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferredPrompt = e; placeInstall(); });
  window.addEventListener("appinstalled", function () { deferredPrompt = null; removeInstall(); });

  new MutationObserver(function () { fill(); placeCards(); placeSets(); placeInstall(); }).observe(document.documentElement, { childList: true, subtree: true });
  try { q.forEach(function (a) { report(a[0], a[1]); }); } catch (e) {}
  window.SameyGames.readSet = readSet;
  window.SameyGames.shelfCounts = function () { return getJSON(SHELF_KEY) || {}; };
  window.SameyGames.shareSet = function (btn) { shareOrCopy(btn, shareText(readSet()), "Copied"); };
  function init() { fill(); placeCards(); placeSets(); renderNav(); placeInstall(); placeIdea(); placeAdvent(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
