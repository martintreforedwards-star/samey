// Mispelt puzzles: weeks of seven days, Monday first. The game picks today's entry by weekday.
// Up to 14 Dec 2026 only the first week was played; from 15 Dec the weeks take turns (see index.html).
// Difficulty dots rise Monday (1) to Friday (5); weekends are 3.
// Every answer comes with a note (n): a short story about the word, shown after answering.
// The aim: the difficulty comes from how odd English spelling is, never from making anyone feel bad.
//
// Five rounds a day, always in this order:
//   std    = Standard spelling   c = standard spelling, x = two other spellings (wrong in British dictionaries too)
//   blame  = Blame the scholars  w = the word, i = position (from 0) of the letter that was added on purpose and is never said
//   became = Became right        q = the old form in a sentence, c = the word now, x = two other words
//   sound  = Sound-alikes        s = sentence with ___ for the gap, c = spelling that fits, x = the other sound-alike(s)
//   uk     = British or American b = British, a = American, ctx (optional) = which meaning
//   long   = Long word (Fridays only, instead of uk)  c, x as for std
const DOTS = [1, 2, 3, 4, 5, 3, 3];
const DAYS = [
  /* Mon */ {
    std: {c: "separate", x: ["seperate", "separete"], n: "From Latin <i>separare</i>: <i>se-</i> “apart” + <i>parare</i> “to prepare”. That <i>par</i> is why it isn't “seperate”, the version almost everyone reaches for."},
    blame: {w: "debt", i: 2, n: "In the Middle Ages it was <i>dette</i>, borrowed from French. In the 1500s scholars slipped in a <b>b</b> to show off its Latin roots (<i>debitum</i>). Nobody has ever said it."},
    became: {q: "Pease porridge hot! People heard “pease” as a plural, and invented a word for just one.", c: "pea", x: ["pod", "peanut"], n: "<i>Pease</i> was one pea, from Old English <i>pise</i>. The final s sounded plural, so in the 1600s a single <b>pea</b> was born. Pease pudding still keeps the old word."},
    sound: {s: "We need more envelopes from the ___ cupboard.", c: "stationery", x: ["stationary"], n: "Both come from Latin <i>statio</i>, “standing”. A <i>stationer</i> was a bookseller with a fixed stall, unlike the pedlars who wandered about. Their paper and pens became <b>stationery</b>."},
    uk: {b: "colour", a: "color", n: "Noah Webster dropped the u in his 1828 American dictionary. Britain kept the Norman French <i>-our</i>. The Latin original, <i>color</i>, never had a u at all."}
  },
  /* Tue */ {
    std: {c: "weird", x: ["wierd", "weerd"], n: "From Old English <i>wyrd</i>, “fate”. Macbeth's Weird Sisters are the Fates, not just odd. The meaning “strange” only arrived in the 1800s, inspired by them."},
    blame: {w: "island", i: 1, n: "Old English <i>iegland</i> had no s. In the 1500s people assumed it came from <i>isle</i> (Latin <i>insula</i>) and added one. The two words were never related."},
    became: {q: "In the 1400s you'd have tied on a <i>napron</i> before cooking.", c: "apron", x: ["napkin", "bib"], n: "“A napron” was heard as “an apron”, and the n slid across. <i>Napkin</i> comes from the same Old French <i>nape</i>, “cloth”, which is where that n came from."},
    sound: {s: "The dragon slept on a ___ of gold.", c: "hoard", x: ["horde"], n: "<b>Hoard</b> is Old English <i>hord</i>, a treasure store. <b>Horde</b> arrived via Polish from a Turkic word for a camp or army, <i>ordu</i>, the same root as <i>Urdu</i>, “language of the camp”."},
    uk: {b: "centre", a: "center", n: "Webster again: he switched <i>-re</i> to <i>-er</i>. But it wasn't new. Shakespeare's First Folio of 1623 spells it <i>center</i>, and Britain only settled on <i>centre</i> later."}
  },
  /* Wed */ {
    std: {c: "mnemonic", x: ["mneumonic", "nemonic"], n: "From Greek <i>mnēmē</i>, “memory”. The same root, with <i>a-</i> for “not”, gives us <i>amnesia</i> and <i>amnesty</i>, an official forgetting."},
    blame: {w: "receipt", i: 5, n: "Medieval English had <i>receite</i>. The silent <b>p</b> was added to match Latin <i>recepta</i>. Its cousin <i>recipe</i>, from the same Latin verb, kept the p and says it."},
    became: {q: "People once gave each other an <i>ekename</i>.", c: "nickname", x: ["surname", "name tag"], n: "<i>Eke</i> meant “also” (it survives in “eke out”), so an ekename was an extra name. “An ekename” became “a nekename”: here the n jumped the other way from apron."},
    sound: {s: "Red wine is the perfect ___ to cheese.", c: "complement", x: ["compliment"], n: "Both come from Latin <i>complementum</i>, “something that completes”. <b>Compliment</b> took a detour through Italian and Spanish politeness, and by the 1600s the two had split."},
    uk: {b: "cheque", a: "check", ctx: "for paying", n: "It began as <i>check</i>, a slip that checks against fraud. The British <b>cheque</b> spelling took hold in the 1800s, probably helped along by <i>exchequer</i>."}
  },
  /* Thu */ {
    std: {c: "rhythm", x: ["rythm", "rhythym"], n: "From Greek <i>rhythmos</i>, “flow”. The <i>rh</i> is a Greek habit, as in <i>rhinoceros</i>. And look: not a single a, e, i, o or u."},
    blame: {w: "doubt", i: 3, n: "Medieval English said and wrote <i>doute</i>. Scholars added a <b>b</b> from Latin <i>dubitare</i>. Its relative <i>dubious</i>, borrowed straight from Latin, says the b out loud."},
    became: {q: "A medieval contest needed a <i>noumpere</i> to settle disputes.", c: "umpire", x: ["herald", "marshal"], n: "From Old French <i>nonper</i>, “not equal”: the odd one out, on neither side. “A noumpere” became “an umpire”, just like apron."},
    sound: {s: "The ___ of the story: never trust a fox.", c: "moral", x: ["morale"], n: "Both are French. English added the e to <b>morale</b> (team spirit) to keep the stress on the end. In French itself, both are spelt <i>moral</i>."},
    uk: {b: "aluminium", a: "aluminum", n: "Humphry Davy named it <i>alumium</i>, then <i>aluminum</i>. In 1812 it became <i>aluminium</i> to match sodium and potassium. America stuck with an earlier version."}
  },
  /* Fri */ {
    std: {c: "fuchsia", x: ["fuschia", "fushia"], n: "Named after the German botanist Leonhart Fuchs (1501–1566). The awkward <i>chs</i> is just his surname, so blame him, not yourself."},
    blame: {w: "ptarmigan", i: 0, n: "From Scottish Gaelic <i>tàrmachan</i>. In 1684 a writer added a <b>p</b>, probably thinking of Greek words like <i>pteron</i>, “wing”. The bird is no relation of the pterodactyl."},
    became: {q: "Falstaff loved a cup of <i>sherris</i>, a wine named after a Spanish town.", c: "sherry", x: ["port", "sangria"], n: "<i>Sherris</i> came from <i>Xeres</i>, now Jerez. It sounded plural, so a single <b>sherry</b> was coined, the same trick as pea."},
    sound: {s: "Please be ___: it's a surprise party.", c: "discreet", x: ["discrete"], n: "Both come from Latin <i>discretus</i>, “separated”. For a long time they were one word. The spellings split by meaning: <b>discreet</b> for careful, <b>discrete</b> for separate."},
    long: {c: "floccinaucinihilipilification", x: ["floccinaucinihilipilifacation", "flocinaucinihilipilification"], n: "The act of judging something worthless. A joke word stitched from four Latin words for a trifle, <i>flocci, nauci, nihili, pili</i>, all listed together in an old Eton Latin grammar. William Shenstone used it in 1741."}
  },
  /* Sat */ {
    std: {c: "liaison", x: ["liason", "liaision"], n: "French, from <i>lier</i>, “to bind”, from Latin <i>ligare</i>. The same root ties together <i>ligament</i> and <i>league</i>."},
    blame: {w: "scissors", i: 1, n: "Middle English <i>sisoures</i>, from Old French. A <b>c</b> crept in because people linked it to Latin <i>scindere</i>, “to cut” (as in <i>rescind</i>). They were wrong."},
    became: {q: "An <i>ewt</i> was a small creature found in ponds.", c: "newt", x: ["eel", "toad"], n: "“An ewt” became “a newt”. Its cousin <i>eft</i> comes from the very same Old English word, <i>efete</i>, without the stray n."},
    sound: {s: "Keep a tight ___ on the spending.", c: "rein", x: ["reign", "rain"], n: "It's horses, not kings: <b>reins</b> steer a horse. That's why it's “free rein” too, though “free reign” is everywhere."},
    uk: {b: "plough", a: "plow", n: "A surprise: <i>plow</i> was the usual spelling in England until the 1700s. Britain then moved to <b>plough</b>, while America kept the old one."}
  },
  /* Sun */ {
    std: {c: "embarrass", x: ["embarass", "embarras"], n: "Two rs and two ss. Through French from a word meaning to block or hamper. For its first 150 years in English it meant to hinder or perplex. Feeling awkward only came in the 1820s."},
    blame: {w: "rhyme", i: 1, n: "Medieval English wrote <i>rime</i>. Around 1600 an <b>h</b> was added by association with <i>rhythm</i>. Coleridge's <i>Rime of the Ancient Mariner</i> uses the old spelling on purpose."},
    became: {q: "Norman French gave English the <i>cherise</i>.", c: "cherry", x: ["chervil", "cress"], n: "<i>Cherise</i> sounded plural, so a single <b>cherry</b> was coined around 1300. The French kept theirs: <i>cerise</i>."},
    sound: {s: "She would ___ over old maps for hours.", c: "pore", x: ["pour"], n: "To <b>pore</b> over something is a medieval verb of unknown origin. It has nothing to do with skin pores (from Greek) or with pouring."},
    uk: {b: "tyre", a: "tire", n: "<i>Tire</i> is the older spelling, in England too (probably short for <i>attire</i>, the wheel's clothing). Britain revived <b>tyre</b> in the 1800s, just in time for rubber ones."}
  },
  // ===== Week 2 (new from 15 Dec 2026) =====
  /* Mon */ {
    std: {c: "necessary", x: ["neccessary", "necessery"], n: "From Latin <i>necesse</i>, “unavoidable”. One collar and two sleeves: one c, two s."},
    blame: {w: "subtle", i: 2, n: "Medieval English borrowed <i>sotil</i> from French. In the 1500s scholars added a <b>b</b> to match Latin <i>subtilis</i>. Nobody has ever said it."},
    became: {q: "Watch out: there's a <i>nadder</i> in the long grass!", c: "adder", x: ["otter", "ladder"], n: "Old English <i>nædre</i> meant a snake. “A nadder” was heard as “an adder”, and the n slid across, just as it did in apron."},
    sound: {s: "The head teacher is the ___ of the school.", c: "principal", x: ["principle"], n: "Both come from Latin <i>princeps</i>, “first”. A <b>principal</b> is the chief person; a <b>principle</b> is a rule or belief."},
    uk: {b: "grey", a: "gray", n: "Both spellings are old, and both were used in Britain for centuries. Britain settled on <b>grey</b>, America on <b>gray</b>."}
  },
  /* Tue */ {
    std: {c: "accommodate", x: ["accomodate", "acommodate"], n: "Latin <i>ad-</i> “to” + <i>commodus</i> “fitting”. Plenty of room here: two c's and two m's."},
    blame: {w: "salmon", i: 2, n: "Medieval English had <i>samoun</i>, from French. Scholars put in an <b>l</b> to match Latin <i>salmo</i>, but nobody started saying it."},
    became: {q: "Spanish traders sold <i>naranjas</i>, and English shoppers bought “a norange”.", c: "orange", x: ["melon", "lemon"], n: "The word came from Arabic <i>nāranj</i> through Spanish and French. In French and English the first n got lost, much as it did with adder."},
    sound: {s: "We waited with ___ breath for the results.", c: "bated", x: ["baited"], n: "<b>Bated</b> is short for <i>abated</i>, “held back”. Shakespeare used it in The Merchant of Venice. Baited breath would smell of worms."},
    uk: {b: "programme", a: "program", ctx: "on TV", n: "English had <i>program</i> first. The French-looking <b>programme</b> took over in Britain in the 1800s. For computers, Britain uses <i>program</i> too."}
  },
  /* Wed */ {
    std: {c: "definitely", x: ["definately", "definitly"], n: "From Latin <i>finis</i>, “end”, as in <i>finite</i>. Spot the word <i>finite</i> inside it and you won't reach for an a."},
    blame: {w: "indict", i: 4, n: "Medieval English wrote <i>endite</i>, and said it to rhyme with <i>write</i>. Around 1600 a <b>c</b> went in to match Latin <i>indictare</i>. We still say “in-dite”."},
    became: {q: "Bring the <i>nauger</i> and we'll bore a hole in this plank.", c: "auger", x: ["hammer", "awl"], n: "Old English <i>nafogār</i>, a tool for boring a wheel's hub. “A nauger” became “an auger”, the same slip as adder and apron."},
    sound: {s: "Mix the colours on your ___ before you start painting.", c: "palette", x: ["palate", "pallet"], n: "<b>Palette</b> (a painter's board) is French for a little shovel. A <i>palate</i> is the roof of your mouth; a <i>pallet</i> is a wooden platform or a straw bed."},
    uk: {b: "mould", a: "mold", ctx: "fungus or shape", n: "Webster trimmed the u for America. Britain kept the older <b>-ould</b> spelling, as in <i>shoulder</i> and <i>boulder</i>."}
  },
  /* Thu */ {
    std: {c: "occurrence", x: ["occurence", "ocurrence"], n: "Latin <i>ob-</i> + <i>currere</i>, “to run”, the root of <i>current</i> and <i>courier</i>. Double c, double r."},
    blame: {w: "victuals", i: 2, n: "Medieval English had <i>vitaille</i>, from French. Scholars added a <b>c</b> from Latin <i>victualia</i>. It's still said “vittles”."},
    became: {q: "Old English speakers told each other a <i>rædels</i> to pass the time.", c: "riddle", x: ["rumour", "ballad"], n: "<i>Rædels</i> was one riddle, but the final s sounded plural, so speakers dropped it, just as they did with pease and pea."},
    sound: {s: "Don't let the noise ___ you. Keep going.", c: "faze", x: ["phase"], n: "<b>Faze</b> comes from an old dialect word, <i>feeze</i>, “to frighten”. A <i>phase</i>, from Greek, is a stage, like the moon's."},
    uk: {b: "kerb", a: "curb", ctx: "edge of the pavement", n: "Both are versions of the same word, meaning a border or restraint. Britain uses <b>kerb</b> for the road edge and keeps <i>curb</i> for holding back."}
  },
  /* Fri */ {
    std: {c: "conscience", x: ["concience", "consience"], n: "Latin <i>con-</i> “with” + <i>scientia</i> “knowing”. There's <i>science</i> hiding inside it."},
    blame: {w: "could", i: 3, n: "Medieval English wrote <i>coude</i>. In the 1500s an <b>l</b> was added to match <i>would</i> and <i>should</i>, where the l had once been said. In could it never was."},
    became: {q: "The children found a hairy <i>chatepelose</i> munching the cabbages.", c: "caterpillar", x: ["centipede", "earwig"], n: "Old French <i>chatepelose</i> means “hairy cat”. English speakers reshaped it to look like <i>cater</i> (to eat greedily) and <i>pillar</i> (a plunderer)."},
    sound: {s: "The circus ___ toured every town on the coast.", c: "troupe", x: ["troop"], n: "Both are the same French word, <i>troupe</i>, “a band”. English kept <b>troupe</b> for performers and <i>troop</i> for soldiers."},
    long: {c: "antidisestablishmentarianism", x: ["antidisestablishmenterianism", "antidisestablismentarianism"], n: "Opposition to disestablishment: removing the Church of England's place as the state church. A real Victorian debate, now mostly famous for its length."}
  },
  /* Sat */ {
    std: {c: "millennium", x: ["millenium", "milennium"], n: "Latin <i>mille</i> “thousand” + <i>annus</i> “year”. The double n comes from <i>annus</i>, as in <i>annual</i> and <i>anniversary</i>."},
    blame: {w: "foreign", i: 5, n: "Medieval English had <i>forein</i>, from French <i>forain</i>, “outside”. A <b>g</b> crept in on the model of <i>reign</i> and <i>sovereign</i>. The words aren't related."},
    became: {q: "At an Old English wedding, all eyes were on the <i>brydguma</i>.", c: "bridegroom", x: ["bridesmaid", "best man"], n: "<i>Guma</i> meant man. When the word died out, people swapped in <i>groom</i>, which then meant a lad or servant. So the bride-man became a bride-servant."},
    sound: {s: "The magician's ___ of hand fooled everyone.", c: "sleight", x: ["slight"], n: "<b>Sleight</b> is from Old Norse <i>slœgð</i>, “cunning”, a cousin of <i>sly</i>. <i>Slight</i>, meaning small or thin, is a different word."},
    uk: {b: "storey", a: "story", ctx: "floor of a building", n: "Possibly from Latin <i>historia</i>: some say medieval buildings had a painted story on each level. Britain uses the <b>-ey</b> to tell it apart from a tale."}
  },
  /* Sun */ {
    std: {c: "questionnaire", x: ["questionaire", "questionnair"], n: "Borrowed from French in the early 1900s, double n, <i>-aire</i> ending and all."},
    blame: {w: "phlegm", i: 4, n: "Medieval English had <i>fleume</i>. Scholars respelt it after Greek <i>phlegma</i>, adding a <b>g</b> that's silent here but said in <i>phlegmatic</i>."},
    became: {q: "The fishmonger had a basket of <i>crevices</i> fresh from the river.", c: "crayfish", x: ["cuttlefish", "catfish"], n: "Old French <i>crevice</i> (a crab). English speakers heard a <i>fish</i> in the end, though it isn't one."},
    sound: {s: "The new mayor has a real ___ for public speaking.", c: "flair", x: ["flare"], n: "<b>Flair</b> is French, from <i>flairer</i>, “to smell”: a nose for something. A <i>flare</i> is a sudden flame."},
    uk: {b: "defence", a: "defense", n: "Both spellings were used in Britain for centuries. Britain settled on <b>-ce</b>; America kept <b>-se</b>, closer to Latin <i>defensum</i>."}
  },
  // ===== Week 3 =====
  /* Mon */ {
    std: {c: "privilege", x: ["priviledge", "privelege"], n: "Latin <i>privilegium</i>: <i>privus</i> “private” + <i>lex</i> “law”. A law for one person. No d anywhere."},
    blame: {w: "ghost", i: 1, n: "Old English <i>gāst</i>. When William Caxton set up England's first printing press in the 1470s, his Flemish-trained typesetters spelt it with <b>gh</b>, as in Flemish <i>gheest</i>. It stuck."},
    became: {q: "Medieval builders added a lean-to <i>pentis</i> against the castle wall.", c: "penthouse", x: ["gatehouse", "outhouse"], n: "Old French <i>apentis</i>, a lean-to. English reshaped the end into <i>house</i>. Today it's the poshest flat at the top."},
    sound: {s: "The church bells rang out a joyful ___.", c: "peal", x: ["peel"], n: "<b>Peal</b> is short for <i>appeal</i>, a summons to church. <i>Peel</i>, from Latin <i>pilare</i>, is what you do to an orange."},
    uk: {b: "catalogue", a: "catalog", n: "From Greek <i>katalogos</i>, a list. America gradually shortened it to <b>catalog</b>; Britain kept the French-style <b>-ogue</b>, as in <i>dialogue</i>."}
  },
  /* Tue */ {
    std: {c: "cemetery", x: ["cemetary", "cemetry"], n: "From Greek <i>koimētērion</i>, “sleeping place”. Three e's, like a row of headstones."},
    blame: {w: "aghast", i: 2, n: "Medieval English had <i>agast</i>, “frightened”. The <b>h</b> came in by association with <i>ghost</i>, which had just got its own h."},
    became: {q: "He looked very <i>shamefast</i> when he was caught.", c: "shamefaced", x: ["two-faced", "red-faced"], n: "<i>Shamefast</i> meant held fast by shame. People heard <i>face</i> in it, and it fits: shame shows on your face."},
    sound: {s: "Wait for your ___, then walk on stage.", c: "cue", x: ["queue"], n: "Actors' scripts once marked entrances with <i>q</i>, maybe for Latin <i>quando</i>, “when”. <b>Queue</b>, a line, is French for a tail."},
    uk: {b: "pyjamas", a: "pajamas", n: "From Hindi and Urdu <i>pāyjāma</i>, “leg garment”, brought home from India. Britain went with <b>py-</b>, America with <b>pa-</b>."}
  },
  /* Wed */ {
    std: {c: "restaurant", x: ["restaraunt", "resturant"], n: "French <i>restaurer</i>, “to restore”. The first Paris restaurants sold restoring broths."},
    blame: {w: "whole", i: 0, n: "Old English <i>hāl</i>, related to <i>hale</i> and <i>heal</i>. In the 1400s some people spelt it with a <b>w</b> to show a dialect way of saying it. The spelling stayed, the sound didn't."},
    became: {q: "Spanish sailors grumbled about the <i>cucarachas</i> in the ship's biscuits.", c: "cockroach", x: ["cockerel", "woodlouse"], n: "Spanish <i>cucaracha</i>, made to sound like English: <i>cock</i> and <i>roach</i>. It has nothing to do with either."},
    sound: {s: "The baby was ___ on Christmas Day.", c: "born", x: ["borne"], n: "Both come from the verb <i>bear</i>. <b>Born</b> is used for birth; <i>borne</i> means carried, as in “airborne”."},
    uk: {b: "sceptic", a: "skeptic", n: "From Greek <i>skeptikos</i>, “thoughtful”. Britain kept the Latin-style <b>sc</b>, America went back to the Greek k sound in spelling too."}
  },
  /* Thu */ {
    std: {c: "pharaoh", x: ["pharoah", "pharoh"], n: "From an Egyptian phrase for “great house”, the palace, through Hebrew and Greek. The a comes before the o."},
    blame: {w: "isle", i: 1, n: "Medieval English had <i>ile</i>, from French. In the 1500s scholars added an <b>s</b> from Latin <i>insula</i>. Then <i>island</i> caught it too."},
    became: {q: "Old English speakers gathered for a <i>byrgels</i> in the churchyard.", c: "burial", x: ["service", "harvest"], n: "Like <i>rædels</i> and riddle, <i>byrgels</i> sounded plural, so the s was dropped, and it ended up looking like <i>-ial</i> words."},
    sound: {s: "Our local ___ helped get the bus stop moved.", c: "councillor", x: ["counsellor"], n: "A <b>councillor</b> sits on a council. A <i>counsellor</i> gives counsel (advice). Two different Latin words, <i>concilium</i> and <i>consilium</i>."},
    uk: {b: "jewellery", a: "jewelry", n: "From French <i>jouel</i>, a jewel. Britain doubles the l and keeps the extra e; America trims both."}
  },
  /* Fri */ {
    std: {c: "parallel", x: ["paralell", "parrallel"], n: "Greek <i>para allēlois</i>, “beside one another”. The two l's in the middle stand side by side, like parallel lines."},
    blame: {w: "gherkin", i: 1, n: "From early modern Dutch <i>gurkkijn</i>, a little cucumber. English spelling added an <b>h</b>, which also stops readers saying the g like a j."},
    became: {q: "Her hands were sore and she had an <i>angnægl</i> on her thumb.", c: "hangnail", x: ["toenail", "fingertip"], n: "Old English <i>ang</i> meant painful (as in <i>anguish</i>). Once that word was forgotten, people heard <i>hang</i>, which suits a loose flap of skin."},
    sound: {s: "The hurricane will ___ havoc on the coast.", c: "wreak", x: ["reek"], n: "<b>Wreak</b> is Old English <i>wrecan</i>, “to drive out, avenge”. To <i>reek</i> is to smell strongly."},
    long: {c: "honorificabilitudinitatibus", x: ["honorificabilitudinatibus", "honorificabilitudinitatibas"], n: "Shakespeare gave it to the clown Costard in Love's Labour's Lost. With 27 letters, it's the longest word in his plays."}
  },
  /* Sat */ {
    std: {c: "bureaucracy", x: ["beaurocracy", "bureacracy"], n: "French <i>bureau</i>, “desk”, plus Greek <i>kratos</i>, “power”. Literally rule by desks."},
    blame: {w: "aisle", i: 2, n: "From French <i>aile</i>, a wing of a church. In the 1700s people mixed it up with <i>isle</i> and borrowed its silent <b>s</b>."},
    became: {q: "The new word for a woman, <i>femelle</i>, looked a lot like <i>male</i> once English got hold of it.", c: "female", x: ["feline", "fellow"], n: "Old French <i>femelle</i>, from Latin <i>femella</i>, a little woman. English respelt it to match <i>male</i>, but the two words aren't related."},
    sound: {s: "The branch of the apple tree, or ___, broke in the wind.", c: "bough", x: ["bow"], n: "<b>Bough</b> is Old English <i>bōg</i>. The <i>bow</i> you take on stage comes from Old English <i>būgan</i>, to bend."},
    uk: {b: "licence", a: "license", ctx: "the noun", n: "Britain uses <b>licence</b> for the noun and <i>license</i> for the verb, like practice and practise. America uses <i>license</i> for both."}
  },
  /* Sun */ {
    std: {c: "manoeuvre", x: ["manouevre", "manoeuver"], n: "French <i>manœuvre</i>, from Latin <i>manu operari</i>, “to work by hand”. America simplified it to <i>maneuver</i>."},
    blame: {w: "scent", i: 1, n: "From French <i>sentir</i>, “to feel, smell”. English wrote <i>sent</i> until the 1600s, when a <b>c</b> appeared, perhaps on the model of <i>scene</i> and <i>science</i>."},
    became: {q: "We picked wild <i>moussérons</i> in the woods for supper.", c: "mushroom", x: ["mustard", "marrow"], n: "From French <i>mousseron</i>. English speakers reshaped it with <i>room</i> on the end, which it has nothing to do with."},
    sound: {s: "Close the window, there's a terrible ___.", c: "draught", x: ["draft"], n: "Same word, two spellings. In Britain a <b>draught</b> is a breeze (or a beer from the tap); a <i>draft</i> is a first version."},
    uk: {b: "aeroplane", a: "airplane", n: "<b>Aeroplane</b> is from French <i>aéroplane</i>, from Greek <i>aēr</i>. America respelt it as <i>airplane</i>."}
  },
  /* ===== Week 4 (from 28 Dec 2026) ===== */
  /* Mon */ {
    std: {c: "Caribbean", x: ["Carribean", "Caribean"], n: "Named after the Carib people, through Spanish <i>Caribe</i>. One r, two b's."},
    blame: {w: "sovereign", i: 7, n: "Middle English had <i>soverain</i>, from French. In the 1500s a <b>g</b> crept in through a mistaken link with <i>reign</i>. The two words aren't related."},
    became: {q: "A big tent was a <i>marquise</i>. People heard the s as a plural and trimmed it off.", c: "marquee", x: ["market", "marquis"], n: "From French <i>marquise</i>, a canopy over an officer's tent. English decided one tent couldn't end in s."},
    sound: {s: "Portsmouth has a long ___ history.", c: "naval", x: ["navel"], n: "<b>Naval</b> is from Latin <i>navis</i>, a ship. A <b>navel</b> is your bellybutton, from Old English <i>nafela</i>."},
    uk: {b: "cosy", a: "cozy", n: "Nobody is sure where the word came from, perhaps Scots. Americans spell it with a z, Britain with an s."}
  },
  /* Tue */ {
    std: {c: "acquaintance", x: ["aquaintance", "acquaintence"], n: "From Old French <i>acointance</i>. The c before the q crept in later, to look like <i>acquire</i>."},
    blame: {w: "people", i: 2, n: "Middle English had <i>peple</i>, from French <i>peuple</i>. An <b>o</b> was slipped in to echo Latin <i>populus</i>. Nobody says it."},
    became: {q: "Chaucer's pilgrims did things <i>for the nones</i>, from <i>for then anes</i>, ‘for the once’.", c: "nonce", x: ["once", "nuance"], n: "The n of <i>then</i> slid onto <i>anes</i>, the way <i>a napron</i> became <i>an apron</i>, but in the opposite direction."},
    sound: {s: "The ___ lit up the whole valley.", c: "lightning", x: ["lightening"], n: "<b>Lightning</b> is the flash. <b>Lightening</b> is making something lighter, or brighter."},
    uk: {b: "travelled", a: "traveled", n: "Britain doubles the l before -ed. Noah Webster dropped the second l when the stress isn't on the end of the word."}
  },
  /* Wed */ {
    std: {c: "supersede", x: ["supercede", "superseed"], n: "Latin <i>super</i> ‘above’ + <i>sedere</i> ‘to sit’. The only common English word ending in -sede."},
    blame: {w: "limb", i: 3, n: "Old English <i>lim</i> had no b. One was added in the 1500s, perhaps to match <i>climb</i> and <i>thumb</i>."},
    became: {q: "The little bird was once a <i>titmose</i>. <i>Mose</i> meant a small bird, but by Tudor times nobody knew that.", c: "titmouse", x: ["dormouse", "titbit"], n: "People swapped the strange <i>mose</i> for a familiar word. So now the plural is titmice."},
    sound: {s: "You need to ___ the piano every day.", c: "practise", x: ["practice"], n: "In British spelling, <b>practise</b> is the verb and <b>practice</b> the noun, like advise and advice. Americans use practice for both."},
    uk: {b: "analyse", a: "analyze", n: "British -yse keeps the Greek <i>lysis</i>, loosening. American -yze followed the -ize pattern."}
  },
  /* Thu */ {
    std: {c: "harass", x: ["harrass", "harras"], n: "From French <i>harasser</i>. One r, two s's: harass, harassment."},
    blame: {w: "scythe", i: 1, n: "Old English <i>sithe</i>. In the 1600s a <b>c</b> was added, through a mistaken link with Latin <i>scindere</i>, to cut."},
    became: {q: "The cut of beef was <i>surloine</i>, French for ‘above the loin’.", c: "sirloin", x: ["tenderloin", "silverside"], n: "The story that a king knighted the beef is a myth, but it may have helped the spelling along."},
    sound: {s: "The builders cleared the ___ for the new school.", c: "site", x: ["sight", "cite"], n: "<b>Site</b> is a place (Latin <i>situs</i>). <b>Sight</b> is seeing. To <b>cite</b> is to quote."},
    uk: {b: "moustache", a: "mustache", n: "From French <i>moustache</i>, through Italian. America dropped the o."}
  },
  /* Fri */ {
    std: {c: "Fahrenheit", x: ["Farenheit", "Fahrenhiet"], n: "Named after Daniel Gabriel Fahrenheit (1686–1736). The h is part of his surname. Happy New Year."},
    blame: {w: "anchor", i: 3, n: "Old English <i>ancor</i>, from Latin <i>ancora</i>. The <b>h</b> came in the 1500s, copied from a mistaken Latin spelling, <i>anchora</i>."},
    became: {q: "Italian growers called the plant <i>girasole</i>, ‘turning to the sun’, like its cousin the sunflower.", c: "Jerusalem artichoke", x: ["globe artichoke", "Jersey Royal"], n: "Nothing to do with Jerusalem. English ears turned <i>girasole</i> into something familiar."},
    sound: {s: "Don't ___ in other people's business.", c: "meddle", x: ["medal"], n: "<b>Meddle</b> once meant to mix (Old French <i>medler</i>). A <b>medal</b> came through French from Latin <i>metallum</i>, metal."},
    long: {c: "pneumonoultramicroscopicsilicovolcanoconiosis", x: ["pneumonoultramicroscopicsilicovolcanaconiosis", "pnuemonoultramicroscopicsilicovolcanoconiosis"], n: "A lung disease from breathing in very fine volcanic dust. Invented in 1935 by Everett Smith of the National Puzzlers' League, to be the longest word in English."}
  },
  /* Sat */ {
    std: {c: "inoculate", x: ["innoculate", "inocculate"], n: "Latin <i>in-</i> + <i>oculus</i>, eye, or bud: it first meant grafting a bud onto a plant. One n, one c."},
    blame: {w: "Thames", i: 1, n: "The Romans wrote <i>Tamesis</i>. The <b>h</b> was a learned flourish added later, and it has never been said."},
    became: {q: "Salt was kept in a <i>saler</i>, from French <i>salière</i>.", c: "salt cellar", x: ["salt mine", "celery"], n: "Once <i>saler</i> stopped making sense, people added <i>salt</i> and heard <i>cellar</i>. So it's really a salt salt-pot."},
    sound: {s: "She had to ___ hard to get up the hill.", c: "pedal", x: ["peddle"], n: "<b>Pedal</b> is from Latin <i>pes</i>, foot. To <b>peddle</b> is to sell, from <i>pedlar</i>."},
    uk: {b: "axe", a: "ax", n: "Ax was common in older English too. Britain kept the e; America went back to the shorter form."}
  },
  /* Sun */ {
    std: {c: "idiosyncrasy", x: ["idiosyncracy", "idiosincrasy"], n: "Greek <i>idios</i> ‘own’ + <i>syn</i> ‘together’ + <i>krasis</i> ‘mixture’. It ends -crasy, not -cracy as in democracy."},
    blame: {w: "crumb", i: 4, n: "Old English <i>cruma</i> had no b. One was added in the 1500s, as in <i>thumb</i> and <i>limb</i>."},
    became: {q: "Settlers heard an Algonquian name for the animal and made it sound like English words.", c: "woodchuck", x: ["woodpecker", "chuckwagon"], n: "It has nothing to do with wood or chucking. The tongue-twister came much later."},
    sound: {s: "Grandad is still ___ and hearty at ninety.", c: "hale", x: ["hail"], n: "<b>Hale</b> is Old English <i>hal</i>, whole, healthy. <b>Hail</b>, the ice, is a different old word."},
    uk: {b: "doughnut", a: "donut", n: "Donut turned up in the early 1900s and spread with American chains. Doughnut is still standard in both countries."}
  }
];

// ---- Special days ----
// A themed day swaps in its own entries for any of the rounds above (same shapes), keyed by date (UTC).
// theme = a line shown at the top of the first round. Rounds not listed stay as normal for that weekday.
const SPECIAL = {
  '2026-12-14': {
    theme: "<b>Special: Rank and file.</b> It's titles day across Samey and friends, from sergeants to sovereigns. Try <a href=\"/roots/\">Roots</a> for a whole day of them.",
    std: {c: "lieutenant", x: ["leiutenant", "lieutenent"], n: "French <i>lieu</i>, “place”, plus <i>tenant</i>, “holding”: an officer who holds the place of the one above. Why the British say “lef-tenant” is a puzzle nobody has fully solved."},
    blame: {w: "sovereign", i: 7, n: "Middle English had <i>soverain</i>, from French. In the 1400s people added a <b>g</b> because they thought it must be linked to <i>reign</i>. It isn't: it comes from Latin <i>super</i>, “above”."},
    sound: {s: "The ___ inspected the troops before the parade.", c: "colonel", x: ["kernel"], n: "Italian <i>colonnello</i> led a column of soldiers. French turned it into <i>coronel</i>, and English took that sound. Later the spelling went back to the Italian l, but nobody changed how they said it."}
  }
};
