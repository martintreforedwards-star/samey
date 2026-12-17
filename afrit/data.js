// Afrit: a daily game of cryptic crossword clues, named after A. F. Ritchie ("Afrit"), mentor of Ximenes.
// TEST PAGE: deliberately unlinked (not in daily.js, sw.js or the home page) until it's approved.
// All clues are original to samey.uk. Answers checked letter by letter.
// 5 rounds a day: spot the definition, name the trick, find the indicator, solve it, fair or foul?
// DAYS run Monday first; Sunday = boss day.
// Round fields: k = category, q = question, ask = prompt under it, o = options (answer first; shuffled per day), why = shown after answering.

const DAYS = [
  // ===== Week 1 =====
  [ {k:"Spot the definition", q:"Rat bizarrely showing skill (3)", ask:"Which part is the definition?", o:["skill","rat","bizarrely","showing"], why:"Definitions sit at one end of the clue. ART is an anagram of RAT, signalled by 'bizarrely'; 'showing' just links the two halves."},
    {k:"Name the trick", q:"Bird seen in slow lorries (3)", ask:"What kind of wordplay is this?", o:["hidden word","anagram","reversal","homophone"], why:"OWL is hiding in 'slOW Lorries'. 'Seen in' is the indicator."},
    {k:"Find the indicator", q:"Rose broken? God of love (4)", ask:"Which word tells you what to do?", o:["broken","rose","god","love"], why:"'Broken' tells you to rearrange ROSE into EROS."},
    {k:"Solve it", q:"Listen out to be quiet (6)", ask:"What's the answer?", o:["SILENT","TINSEL","ENLIST","INLETS"], why:"All four are anagrams of LISTEN, but only SILENT means quiet. The definition settles it."},
    {k:"Fair or foul?", q:"Tar mixed (3)", ask:"The answer is ART. Fair or foul?", o:["Foul: there's no definition","Fair"], why:"Every Ximenean clue needs a definition. This is wordplay with nothing to check it against."} ],
  [ {k:"Spot the definition", q:"Heart shattered: it's a planet (5)", ask:"Which part is the definition?", o:["planet","heart","shattered","it's a"], why:"EARTH, an anagram of HEART. 'It's a' is a link, and 'shattered' the indicator."},
    {k:"Name the trick", q:"Containers to stop coming back (4)", ask:"What kind of wordplay is this?", o:["reversal","anagram","hidden word","charade"], why:"STOP coming back gives POTS, the containers."},
    {k:"Find the indicator", q:"Fruit pair, we hear (4)", ask:"Which words tell you what to do?", o:["we hear","fruit","pair"], why:"'We hear' signals a sound-alike: PAIR sounds like PEAR."},
    {k:"Solve it", q:"Friend gets a thousand, finds a tree (4)", ask:"What's the answer?", o:["PALM","PINE","PLUM","LIME"], why:"PAL (friend) + M (a thousand, in Roman numerals) = PALM. A charade: pieces in a row."},
    {k:"Fair or foul?", q:"Canine upset: a deity (3)", ask:"The answer is GOD. Fair or foul?", o:["Foul: it's an indirect anagram","Fair"], why:"You'd have to turn 'canine' into DOG first, then rearrange it. Ximeneans only let you rearrange letters you can see."} ],
  [ {k:"Spot the definition", q:"Name broken at prayer's end (4)", ask:"Which part is the definition?", o:["prayer's end","name","broken","at"], why:"AMEN, an anagram of NAME, comes at the end of a prayer."},
    {k:"Name the trick", q:"Just a funfair (4)", ask:"What kind of wordplay is this?", o:["double definition","hidden word","anagram","reversal"], why:"Two meanings, no wordplay: 'just' is FAIR, and so is a funfair."},
    {k:"Find the indicator", q:"Fuel from pet eating a (4)", ask:"Which word tells you what to do?", o:["eating","fuel","pet","from"], why:"'Eating' puts A inside PET: PE(A)T. A container clue."},
    {k:"Solve it", q:"Teacher upset by a cheat (7)", ask:"What's the answer?", o:["CHEATER","HECTARE","TEACHER","REACHED"], why:"CHEATER is an anagram of TEACHER. So is HECTARE, but that's no cheat."},
    {k:"Fair or foul?", q:"Pots coming up to stop (4)", ask:"In an ACROSS clue, the answer is STOP. Fair or foul?", o:["Foul: 'up' only works in a Down clue","Fair"], why:"Ximeneans want indicators to fit the grid: across answers read back, not up."} ],
  [ {k:"Spot the definition", q:"Eat out for a cuppa (3)", ask:"Which part is the definition?", o:["a cuppa","eat","out","for"], why:"TEA is an anagram of EAT, signalled by 'out'. 'For' links the halves."},
    {k:"Name the trick", q:"Refusal in south-west brings flakes (4)", ask:"What kind of wordplay is this?", o:["container","charade","anagram","double definition"], why:"NO goes inside SW: S(NO)W."},
    {k:"Find the indicator", q:"Animal in big oat field (4)", ask:"Which word tells you what to do?", o:["in","animal","big","field"], why:"'In' tells you the answer is hiding: biG OAT."},
    {k:"Solve it", q:"Darling animal, we hear (4)", ask:"What's the answer?", o:["DEER","DEAR","DOE","HART"], why:"DEAR (darling) sounds like DEER. The definition, animal, tells you which spelling."},
    {k:"Fair or foul?", q:"Rat, skill, bizarrely (3)", ask:"The answer is ART. Fair or foul?", o:["Foul: the definition is stuck in the middle","Fair"], why:"The definition must sit at the start or the end, so the solver knows where to look."} ],
  [ {k:"Spot the definition", q:"Car and pet make floor covering (6)", ask:"Which part is the definition?", o:["floor covering","car","pet","make"], why:"A charade: CAR + PET = CARPET."},
    {k:"Name the trick", q:"Rain, we hear, for a monarch's time (5)", ask:"What kind of wordplay is this?", o:["homophone","hidden word","anagram","reversal"], why:"RAIN sounds like REIGN, a monarch's time on the throne."},
    {k:"Find the indicator", q:"Live turning wicked (4)", ask:"Which word tells you what to do?", o:["turning","live","wicked"], why:"LIVE turned round is EVIL."},
    {k:"Solve it", q:"Insect found in a giant tree (3)", ask:"What's the answer?", o:["ANT","BEE","GNAT","FLY"], why:"Hidden in 'giANT'. 'Found in' is the indicator."},
    {k:"Fair or foul?", q:"Bird, you know, seen in slow lorries (3)", ask:"The answer is OWL. Fair or foul?", o:["Foul: 'you know' does no job","Fair"], why:"Every word must be definition, wordplay or a link. Padding is out."} ],
  [ {k:"Spot the definition", q:"Sweets stressed when turned back (8)", ask:"Which part is the definition?", o:["sweets","stressed","turned back","when"], why:"STRESSED turned back is DESSERTS."},
    {k:"Name the trick", q:"Freight vehicle leaves (5)", ask:"What kind of wordplay is this?", o:["charade","container","anagram","homophone"], why:"CAR (vehicle) + GO (leaves) = CARGO."},
    {k:"Find the indicator", q:"Moon starer, possibly an astronomer (10)", ask:"Which word tells you what to do?", o:["possibly","moon","starer","an"], why:"'Possibly' says rearrange: MOON STARER becomes ASTRONOMER."},
    {k:"Solve it", q:"Sweeper's Australian animal, briefly, in British Museum (5)", ask:"What's the answer?", o:["BROOM","BRUSH","BESOM","DUSTER"], why:"ROO (a kangaroo, briefly) inside BM: B(ROO)M."},
    {k:"Fair or foul?", q:"Note: a clue's surface reading is nonsense, but its wordplay works.", ask:"What would a Ximenean say?", o:["Fair, but inelegant","Foul: banned outright"], why:"Fairness is about whether the clue can be solved. A good surface, reading like a real sentence, is the art on top."} ],
  [ {k:"Sunday boss", q:"Bird starting every afternoon gliding lazily east (5)", ask:"What's the answer?", o:["EAGLE","EGRET","ROBIN","GOOSE"], why:"An acrostic: the first letters of Every Afternoon Gliding Lazily East."},
    {k:"Sunday boss", q:"In an &lit clue, the definition is…", o:["the whole clue","the first word","missing","the last word"], why:"'And literally so': the whole clue is wordplay and definition at once. The hardest kind to write."},
    {k:"Sunday boss", q:"Ximenes was the pen name of…", o:["Derrick Macnutt","Alistair Ferguson Ritchie","John Graham","Edward Powys Mathers"], why:"A. F. Ritchie was Afrit, John Graham was Araucaria, and Edward Powys Mathers was Torquemada."},
    {k:"Sunday boss", q:"Afrit's rule: \"I need not mean what I say, but I must…\"", o:["say what I mean","mean what I say","say it twice","be understood"], why:"A clue may mislead you, but it mustn't lie."},
    {k:"Sunday boss", q:"Torquemada and Ximenes both took their pen names from…", o:["Spanish Inquisitors","Greek gods","racehorses","Roman emperors"], why:"Their successor at the Observer, Azed, is Deza backwards: Diego de Deza, another Inquisitor."} ]
];
