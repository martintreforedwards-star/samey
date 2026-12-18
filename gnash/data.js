// Gnash: a daily game of words that only keep certain company (gnash teeth, coddle an egg).
// 5 rounds a day: only partner, two's company, odd one out, wrong partner, last one standing.
// DAYS run Monday first; WD in index.html lines them up with the real weekday. Each week gets harder towards Sunday.
// Round fields: k = category, q = question (___ for a gap), o = options (answer first; shuffled per day),
//   two = pick two (the first TWO options are the answers), also = other options that also score, why = shown after answering.
// Go by what people usually say: never claim a word has only one possible partner.

const DAYS = [
  // ===== Week 1 =====
  // Monday
  [ {k:"Only partner", q:"Gnash your ___", o:["teeth", "fists", "lips", "knuckles"], why:"Hence \"gnashers\"."},
    {k:"Two's company", q:"Which two do you coddle?", ask:"Pick two.", two:true, o:["an egg", "a child", "a kettle", "a garden"], why:"Cooking came first, around 1600. Pampering turns up in Jane Austen's Emma."},
    {k:"Odd one out", q:"Which doesn't go rancid?", o:["bread", "butter", "walnuts", "lard"], why:"Bread goes stale. Rancid is for fats and oils, and walnuts are full of oil."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["shrugged eyebrows", "furrowed brow", "pursed lips", "wagged finger"], why:"Only shoulders shrug. Eyebrows are raised."},
    {k:"Last one standing", q:"‘Kith’, as in ‘kith and kin’, comes from an Old English word for…", o:["knowledge", "cattle", "blood", "marriage"], why:"Kith was what and whom you knew, then your home country. \"Kith and kin\" first meant country and family."} ],
  // Tuesday
  [ {k:"Only partner", q:"Twiddle your ___", o:["thumbs", "toes", "ears", "shoulders"], why:"You can also twiddle a knob, but not any other part of yourself."},
    {k:"Two's company", q:"Which two do you hatch?", ask:"Pick two.", two:true, o:["an egg", "a plot", "a tree", "a bargain"], why:"Both need keeping warm and quiet until they're ready."},
    {k:"Odd one out", q:"Which don't you throw?", o:["a fuss", "a party", "a tantrum", "a wobbly"], why:"You make a fuss, or kick one up."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["pitch white", "pitch black", "brand new", "crystal clear"], why:"Pitch is black, sticky tar. Things are snow white."},
    {k:"Last one standing", q:"In ‘hale and hearty’, what did ‘hale’ mean?", o:["healthy", "hungry", "cheerful", "wealthy"], why:"A northern cousin of whole."} ],
  // Wednesday
  [ {k:"Only partner", q:"Stub your ___", o:["toe", "knee", "elbow", "chin"], why:"Cigarettes get stubbed out, which is a different job."},
    {k:"Two's company", q:"Which two do you quench?", ask:"Pick two.", two:true, o:["a thirst", "a fire", "hunger", "boredom"], why:"Hunger gets satisfied. Only thirst is treated like a blaze."},
    {k:"Odd one out", q:"Which isn't strong?", o:["rain", "tea", "wind", "an accent"], why:"Rain is heavy. Wind is strong."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["torrential snow", "gale-force wind", "thick fog", "blazing sun"], why:"A torrent is rushing water, so only rain is torrential. Snow is heavy."},
    {k:"Last one standing", q:"In ‘beck and call’, what did ‘beck’ mean?", o:["a beckoning gesture", "a small stream", "a whistle", "a servant's bell"], why:"Short for beckon. The northern beck, a stream, is a different word."} ],
  // Thursday
  [ {k:"Only partner", q:"Crane your ___", o:["neck", "back", "arm", "ankle"], why:"From the long-necked bird, which also gave its name to the lifting machine."},
    {k:"Two's company", q:"Which two do you shuffle?", ask:"Pick two.", two:true, o:["cards", "your feet", "dice", "your elbows"], why:"Dice are rolled or shaken."},
    {k:"Odd one out", q:"Which don't you pay?", o:["a favour", "attention", "a compliment", "heed"], why:"You do a favour, though you might pay one back."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["fast awake", "fast asleep", "wide awake", "stone cold"], why:"Fast here means firmly fixed, as in hold fast."},
    {k:"Last one standing", q:"In ‘to and fro’, what did ‘fro’ mean?", o:["away, or back", "fast", "sideways", "around"], why:"A sibling of from, with Old Norse behind it."} ],
  // Friday
  [ {k:"Only partner", q:"Inclement ___", o:["weather", "advice", "music", "traffic"], why:"Its opposite, clement, is kin to clemency: inclement weather shows no mercy."},
    {k:"Two's company", q:"Which two do you pluck?", ask:"Pick two.", two:true, o:["a chicken", "your eyebrows", "a carrot", "your beard"], why:"Carrots are pulled and beards are trimmed."},
    {k:"Odd one out", q:"Which doesn't brew?", o:["soup", "trouble", "beer", "a storm"], why:"Soup simmers."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["deeply likely", "highly unlikely", "utterly ridiculous", "sorely tempted"], why:"Things are highly likely, but deeply regrettable."},
    {k:"Last one standing", q:"In ‘without further ado’, what did ‘ado’ mean?", o:["fuss", "delay", "applause", "speech"], why:"From \"at do\", a northern way of saying \"to do\". Much to-do about nothing."} ],
  // Saturday
  [ {k:"Only partner", q:"A blithering ___", o:["idiot", "hero", "expert", "genius"], why:"To blither is to talk nonsense, a variant of blather."},
    {k:"Two's company", q:"Which two curdle?", ask:"Pick two.", two:true, o:["milk", "blood", "beer", "bone"], why:"Curdle comes from curd. Only a fright does it to blood."},
    {k:"Odd one out", q:"Which don't you commit?", o:["a lie", "a crime", "perjury", "fraud"], why:"You tell a lie. Tell it under oath and you've committed perjury."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["roaring failure", "roaring success", "crushing defeat", "narrow escape"], why:"Successes roar. Failures are abject, dismal or miserable."},
    {k:"Last one standing", q:"In ‘might and main’, what did ‘main’ mean?", o:["strength", "the sea", "the head", "a chief"], why:"From Old English mægen, power, so the phrase says the same thing twice."} ],
  // Sunday
  [ {k:"Only partner", q:"Without batting an ___", o:["eyelid", "ear", "elbow", "ankle"], why:"From falconry: a hawk that bated was beating its wings."},
    {k:"Two's company", q:"Which two do you stoke?", ask:"Pick two.", two:true, o:["a fire", "fears", "a silence", "a puddle"], why:"A stoker fed the furnace. Fears burn just as well."},
    {k:"Odd one out", q:"Which don't you pull?", o:["a blind eye", "a face", "a fast one", "strings"], why:"You turn a blind eye."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["barefaced truth", "barefaced lie", "white lie", "naked truth"], why:"Lies go barefaced. The truth has to be naked."},
    {k:"Last one standing", q:"In ‘hue and cry’, what did ‘hue’ mean?", o:["shouting", "colour", "horn", "crowd"], why:"From Old French huee, an outcry. It was a legal call to chase a felon, and nothing to do with colour."} ],
  // ===== Week 2 =====
  // Monday
  [ {k:"Only partner", q:"An ulterior ___", o:["motive", "meeting", "moment", "manner"], why:"Latin for \"further off\": the motive beyond the one you can see."},
    {k:"Two's company", q:"Which two do you forge?", ask:"Pick two.", two:true, o:["a signature", "a horseshoe", "a loaf", "a melody"], why:"One is a crime and one is a craft, but both go back to Latin fabrica, a workshop."},
    {k:"Odd one out", q:"Which don't you run?", o:["a bargain", "a bath", "a temperature", "an errand"], why:"You strike or drive a bargain."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["petty fortune", "petty cash", "petty crime", "small fortune"], why:"Petty is French petit, small, but a fortune insists on English."},
    {k:"Last one standing", q:"In ‘in the offing’, what did ‘offing’ mean?", o:["sea visible from the shore", "a harbour wall", "an auction", "a doorway"], why:"It's the far part of the sea that you can see from land. \"In the offing\" first meant a long way off, and only later about to happen."} ],
  // Tuesday
  [ {k:"Only partner", q:"Gird your ___", o:["loins", "hips", "ankles", "elbows"], why:"You tucked up your robes with a belt, ready to run or fight."},
    {k:"Two's company", q:"Which two get addled?", ask:"Pick two.", two:true, o:["an egg", "a brain", "a loaf", "a bone"], why:"In Old English adela was liquid filth. Addled eggs are rotten; addled brains came later."},
    {k:"Odd one out", q:"Which don't you catch?", o:["a blank", "a cold", "a glimpse", "fire"], why:"You draw a blank."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["tousled jaw", "dimpled chin", "bushy eyebrows", "ruddy cheeks"], why:"Only hair gets tousled."},
    {k:"Last one standing", q:"In ‘taken aback’, what did ‘aback’ mean?", o:["sails blown back against the mast", "a horse refusing a fence", "a boxer on the ropes", "a step down a ladder"], why:"It stopped a ship in its tracks."} ],
  // Wednesday
  [ {k:"Only partner", q:"An unsung ___", o:["hero", "villain", "genius", "saint"], why:"Literally, nobody has sung about them."},
    {k:"Two's company", q:"Which two do you slake?", ask:"Pick two.", two:true, o:["a thirst", "lime", "a grudge", "coal"], why:"Slake is a cousin of slack. Slaking lime means adding water to it, so it gets a drink too."},
    {k:"Odd one out", q:"Which don't you hold?", o:["a promise", "your breath", "a grudge", "sway"], why:"You keep a promise, though someone can hold you to it."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["bitterly amused", "bitterly cold", "fiercely loyal", "painfully shy"], why:"Bitterly goes with cold, regret and disappointment."},
    {k:"Last one standing", q:"In ‘left in the lurch’, what did ‘lurch’ mean?", o:["a heavy defeat in a game", "a ship's roll", "a ditch", "a church porch"], why:"Probably from lorche, an old game rather like backgammon."} ],
  // Thursday
  [ {k:"Only partner", q:"Extenuating ___", o:["circumstances", "evidence", "witnesses", "arguments"], why:"From Latin tenuis, thin: they thin out the blame."},
    {k:"Two's company", q:"Which two do you levy?", ask:"Pick two.", two:true, o:["a tax", "a fine", "a wage", "a discount"], why:"From French lever, to raise, as in lever and levitate."},
    {k:"Odd one out", q:"Which don't you draw?", o:["a toll", "a blank", "the line", "breath"], why:"Time takes its toll."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["tacit announcement", "tacit agreement", "tacit approval", "formal announcement"], why:"Tacit is from Latin for silent, so a tacit announcement defeats itself."},
    {k:"Last one standing", q:"In ‘bear the brunt’, what did ‘brunt’ mean?", o:["a sharp blow", "a heavy load", "a hot iron", "a front line"], why:"By the 1400s it was the worst part of an attack. Its origin is uncertain."} ],
  // Friday
  [ {k:"Only partner", q:"Scantily ___", o:["clad", "fed", "paid", "lit"], why:"Clad is an old past form of clothe."},
    {k:"Two's company", q:"Which two do you ply?", ask:"Pick two.", two:true, o:["a trade", "a guest with wine", "a promise", "a holiday"], why:"Short for apply."},
    {k:"Odd one out", q:"Which is never rife?", o:["kindness", "rumour", "corruption", "speculation"], why:"Rife keeps bad company. Good things are plentiful or abundant."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["rampant calm", "rampant inflation", "untold riches", "sheer luck"], why:"First said of beasts up on their hind legs, like a heraldic lion."},
    {k:"Last one standing", q:"In ‘at loggerheads’, what did ‘loggerhead’ mean?", o:["a blockhead", "a ram", "a log fire", "a bridge"], why:"Perhaps from logger, a heavy block of wood. How it came to mean quarrelling is uncertain."} ],
  // Saturday
  [ {k:"Only partner", q:"Arrant ___", o:["nonsense", "wisdom", "courage", "beauty"], why:"A variant of errant, wandering. An arrant thief was a roving one."},
    {k:"Two's company", q:"Which two do you foment?", ask:"Pick two.", two:true, o:["unrest", "rebellion", "peace", "trust"], why:"It began as medicine: to foment a wound was to put a hot compress on it."},
    {k:"Odd one out", q:"Which doesn't set in?", o:["applause", "rot", "winter", "panic"], why:"Applause breaks out. What sets in is usually unwelcome."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["wanton care", "wanton destruction", "gratuitous violence", "unmitigated disaster"], why:"Wanton first meant undisciplined, or badly brought up."},
    {k:"Last one standing", q:"In ‘moral turpitude’, what did ‘turpitude’ mean?", o:["vileness", "laziness", "greed", "cowardice"], why:"From Latin turpis, foul or base."} ],
  // Sunday
  [ {k:"Only partner", q:"Hermetically ___", o:["sealed", "opposed", "challenged", "sworn"], why:"From Hermes Trismegistus, whom alchemists credited with inventing an airtight seal."},
    {k:"Two's company", q:"Which two do you rescind?", ask:"Pick two.", two:true, o:["an offer", "an order", "a mistake", "a visit"], why:"From Latin rescindere, to cut back."},
    {k:"Odd one out", q:"Which don't you take?", o:["dudgeon", "umbrage", "exception", "offence"], why:"You go off in high dudgeon. Nobody knows where the word came from."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["abject success", "stark naked", "moot point", "diametrically opposed"], why:"Abject prefers failure, misery and poverty. Stark naked was once start naked, and a start was a tail."},
    {k:"Last one standing", q:"In ‘hoist with his own petard’, what did ‘petard’ mean?", o:["a small bomb", "a noose", "a flagpole", "a sword"], why:"Used to blow in gates. It comes from the French for breaking wind."} ],
  // ===== Week 3 =====
  // Monday
  [ {k:"Only partner", q:"Auburn ___", o:["hair", "eyes", "cheeks", "teeth"], why:"Auburn first meant yellowish-white. It probably turned reddish because it sounded like brown."},
    {k:"Two's company", q:"Which two do you blow?", ask:"Pick two.", two:true, o:["your nose", "a kiss", "a hug", "a wink"], why:"Hugs are given and winks are tipped."},
    {k:"Odd one out", q:"Which don't you tell?", o:["a speech", "a joke", "the time", "a fib"], why:"You give or make a speech."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["chips and fish", "salt and vinegar", "knife and fork", "black and white"], why:"Pairs like these set hard in one order. Linguists call them irreversible binomials."},
    {k:"Last one standing", q:"In ‘in the nick of time’, what did ‘nick’ mean?", o:["a notch", "a thief", "a prison", "a tick"], why:"Perhaps from marking time with notches on a stick."} ],
  // Tuesday
  [ {k:"Only partner", q:"In broad ___", o:["daylight", "moonlight", "twilight", "candlelight"], why:"Broad here means full and open. Nobody is ever robbed in broad moonlight."},
    {k:"Two's company", q:"Which two do you strike?", ask:"Pick two.", two:true, o:["a match", "a pose", "a nap", "a smile"], why:"You take a nap and crack a smile."},
    {k:"Odd one out", q:"Which don't you make?", o:["your homework", "a mistake", "a mess", "an effort"], why:"You do your homework, unless you're making it up."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["quick food", "fast food", "quick meal", "fast car"], why:"Food is fast but a meal is quick."},
    {k:"Last one standing", q:"In ‘in good stead’, what did ‘stead’ mean?", o:["advantage", "a horse", "a farm", "a bed"], why:"Stead first meant a place, as it still does in instead. By about 1300 it could also mean help or advantage."} ],
  // Wednesday
  [ {k:"Only partner", q:"A cloven ___", o:["hoof", "paw", "wing", "beak"], why:"Cloven is an old past form of cleave, to split. These days it hardly goes anywhere without its hoof."},
    {k:"Two's company", q:"Which two are poetic?", ask:"Pick two.", two:true, o:["justice", "licence", "weather", "traffic"], why:"Justice is poetic when the punishment fits. Licence is poetic when the facts don't."},
    {k:"Odd one out", q:"Which isn't deep?", o:["traffic", "sleep", "trouble", "snow"], why:"Traffic is heavy."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["a tall price", "a tall story", "a tall building", "a high price"], why:"Prices are high or steep."},
    {k:"Last one standing", q:"In ‘days of yore’, what did ‘yore’ mean?", o:["long ago", "youth", "kings", "harvest"], why:"From an Old English word that literally meant \"of years\"."} ],
  // Thursday
  [ {k:"Only partner", q:"Unrequited ___", o:["love", "hunger", "work", "sleep"], why:"To requite is to repay, so it's love with nothing coming back."},
    {k:"Two's company", q:"Which two do you spin?", ask:"Pick two.", two:true, o:["a yarn", "a coin", "a ladder", "a promise"], why:"A yarn is both a thread and a tale, and you can spin either."},
    {k:"Odd one out", q:"Which don't you break?", o:["a rumour", "a promise", "the news", "a record"], why:"You spread a rumour, or start one."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["a heavy thinker", "a heavy smoker", "a heavy sleeper", "a deep thinker"], why:"You can do a lot of thinking, but only smokers, drinkers and sleepers are heavy."},
    {k:"Last one standing", q:"In ‘flotsam and jetsam’, what did ‘jetsam’ mean?", o:["goods thrown overboard", "seaweed", "driftwood", "a sunken anchor"], why:"From the same old word as jettison. Flotsam simply floated off the wreck."} ],
  // Friday
  [ {k:"Only partner", q:"An aquiline ___", o:["nose", "chin", "ear", "elbow"], why:"From Latin aquila, eagle: a nose like a beak."},
    {k:"Two's company", q:"Which two do you cast?", ask:"Pick two.", two:true, o:["a vote", "a spell", "an election", "a potion"], why:"To cast is to throw. Elections are held and potions are brewed."},
    {k:"Odd one out", q:"Which isn't thick?", o:["tea", "fog", "soup", "an accent"], why:"Tea is strong or weak."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["stale milk", "stale bread", "a stale joke", "sour milk"], why:"Bread, jokes and air go stale. Milk goes off, or sour."},
    {k:"Last one standing", q:"In ‘raise your hackles’, what did ‘hackles’ mean?", o:["a cockerel's neck feathers", "a guard dog's bared teeth", "a horse's flattened ears", "a cat's claws"], why:"An angry cockerel puffs them up."} ],
  // Saturday
  [ {k:"Only partner", q:"Rapt ___", o:["attention", "panic", "boredom", "laughter"], why:"From Latin for seized or carried off. It has nothing to do with being wrapped up."},
    {k:"Two's company", q:"Which two do you jog?", ask:"Pick two.", two:true, o:["a memory", "an elbow", "a dream", "an ankle"], why:"To jog was to nudge long before it was a way of keeping fit."},
    {k:"Odd one out", q:"Which don't you lay?", o:["a bed", "a table", "an egg", "bricks"], why:"You make a bed, even though you lie in it."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["a hardened bachelor", "a hardened criminal", "a seasoned traveller", "a confirmed bachelor"], why:"Criminals harden, travellers are seasoned and bachelors are confirmed."},
    {k:"Last one standing", q:"In ‘make inroads’, what did ‘inroads’ mean?", o:["raids", "short cuts", "harbours", "tunnels"], why:"Road once meant a ride on horseback, often a hostile one."} ],
  // Sunday
  [ {k:"Only partner", q:"A foregone ___", o:["conclusion", "beginning", "argument", "question"], why:"Foregone means gone before: settled in advance. The phrase is first found in Othello."},
    {k:"Two's company", q:"Which two do you pitch?", ask:"Pick two.", two:true, o:["a tent", "an idea", "a house", "a mistake"], why:"Both get put up in the hope they won't fall down."},
    {k:"Odd one out", q:"Which don't you lose?", o:["a train", "your temper", "your nerve", "count"], why:"You miss a train."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["a stiff bargain", "a stiff drink", "a stiff breeze", "a hard bargain"], why:"Bargains are hard. Drinks, breezes and penalties are stiff."},
    {k:"Last one standing", q:"In ‘ride roughshod’, what did ‘roughshod’ mean?", o:["with nails sticking out of the horseshoes", "with neither saddle nor bridle", "with boots still muddy", "on a horse that isn't broken in"], why:"It stopped the horse slipping. It was no fun to be underneath."} ],
  // ===== Week 4 =====
  // Monday
  [ {k:"Only partner", q:"A rhetorical ___", o:["question", "answer", "reply", "promise"], why:"Rhetoric was the art of public speaking, where you ask things without wanting an answer."},
    {k:"Two's company", q:"Which two do you pick?", ask:"Pick two.", two:true, o:["a lock", "a fight", "a key", "a truce"], why:"Truces are called. Nobody has ever needed to pick a key."},
    {k:"Odd one out", q:"Which don't you keep?", o:["a risk", "a secret", "a diary", "a straight face"], why:"You take a risk, or run one."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["sweet and short", "safe and sound", "neat and tidy", "short and sweet"], why:"The shorter word usually goes first, but these two are the same length, so it's pure habit."},
    {k:"Last one standing", q:"In ‘batten down the hatches’, what did ‘batten’ mean?", o:["a strip of wood", "a heavy rope", "a hammer", "a sailor"], why:"Battens held the tarpaulin tight over a ship's hatches in a storm."} ],
  // Tuesday
  [ {k:"Only partner", q:"An eligible ___", o:["bachelor", "landlord", "uncle", "plumber"], why:"Eligible means fit to be chosen. You can be eligible for a grant too, but it's less romantic."},
    {k:"Two's company", q:"Which two do you hone?", ask:"Pick two.", two:true, o:["a skill", "a blade", "a mood", "a pillow"], why:"A hone is a fine sharpening stone, so a skill is sharpened like a knife."},
    {k:"Odd one out", q:"Which don't you raise?", o:["a shrug", "a smile", "an eyebrow", "the alarm"], why:"You give a shrug."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["light tea", "a light lunch", "light rain", "weak tea"], why:"Tea is weak, though a light meal at teatime is fine."},
    {k:"Last one standing", q:"In ‘cut to the quick’, what did ‘quick’ mean?", o:["living flesh", "speed", "bone", "a short road"], why:"Quick first meant alive, as in the quick and the dead."} ],
  // Wednesday
  [ {k:"Only partner", q:"Dulcet ___", o:["tones", "colours", "smells", "steps"], why:"From Latin dulcis, sweet. These days it's mostly said about people who are shouting."},
    {k:"Two's company", q:"Which two do you wring?", ask:"Pick two.", two:true, o:["your hands", "a wet cloth", "your feet", "a wet umbrella"], why:"Umbrellas get shaken. Wringing needs a twist."},
    {k:"Odd one out", q:"Which don't you pass?", o:["a decision", "the time", "an exam", "judgement"], why:"You make or reach a decision. Oddly, you pass judgement."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["a bleak idea", "a bleak future", "a bright future", "a bright idea"], why:"Outlooks, winters and moors are bleak. Ideas are just bad."},
    {k:"Last one standing", q:"In ‘take umbrage’, what did ‘umbrage’ mean?", o:["shade", "a bribe", "a bitter drink", "an insult"], why:"From Latin umbra, shadow, like umbrella. If you take umbrage, you feel somebody has put you in the shade."} ],
  // Thursday
  [ {k:"Only partner", q:"A vested ___", o:["interest", "hobby", "opinion", "concern"], why:"From Latin for clothed. A right vested in you was put on you like a robe."},
    {k:"Two's company", q:"Which two do you broach?", ask:"Pick two.", two:true, o:["a subject", "a barrel", "a door", "a meal"], why:"To broach was to pierce. You tapped the barrel to let the drink flow, then did the same with the subject."},
    {k:"Odd one out", q:"Which is never bitter?", o:["a hint", "an enemy", "a quarrel", "the end"], why:"Hints are broad, subtle or heavy."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["low seas", "high tide", "low tide", "high seas"], why:"The high seas are the open sea, far from land. Nobody has ever sailed the low ones."},
    {k:"Last one standing", q:"In ‘run the gamut’, what did ‘gamut’ mean?", o:["the lowest note of a scale", "a line of soldiers", "a racecourse", "a card game"], why:"Squashed from gamma ut. It grew to mean the whole scale, then the whole range of anything."} ],
  // Friday
  [ {k:"Only partner", q:"Eke out a ___", o:["living", "fortune", "holiday", "victory"], why:"To eke was to increase, so eking out made a small supply go further."},
    {k:"Two's company", q:"Which two do you parry?", ask:"Pick two.", two:true, o:["a blow", "a question", "a promise", "a gift"], why:"A fencing word: to parry is to turn something aside."},
    {k:"Odd one out", q:"Which don't you wield?", o:["a grudge", "an axe", "power", "influence"], why:"You bear a grudge, or hold one."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["a mortal friend", "a mortal enemy", "mortal danger", "a bosom friend"], why:"Mortal goes with enemies, danger and fear, because it means deadly."},
    {k:"Last one standing", q:"In ‘under the auspices of’, what did ‘auspices’ mean?", o:["omens read from birds", "a church roof", "a royal seal", "a wealthy aunt"], why:"Roman priests watched how birds flew before anything important."} ],
  // Saturday
  [ {k:"Only partner", q:"A prehensile ___", o:["tail", "beard", "wing", "hoof"], why:"From Latin for grasp: a tail that can hold on. Spider monkeys have one; cats don't."},
    {k:"Two's company", q:"Which two do you truss?", ask:"Pick two.", two:true, o:["a chicken", "a roof", "a salad", "a road"], why:"A truss was a bundle. A trousseau, the bride's bundle, is from the same French word."},
    {k:"Odd one out", q:"Which don't you bear?", o:["a complaint", "a grudge", "fruit", "witness"], why:"You make or lodge a complaint."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["a staunch enemy", "a staunch ally", "a staunch supporter", "a sworn enemy"], why:"Staunch first meant watertight, so it's for people who won't let you down."},
    {k:"Last one standing", q:"In ‘by dint of’, what did ‘dint’ mean?", o:["a blow", "a coin", "a debt", "a prayer"], why:"A blow in battle, usually from a sword. By dint of was by force of."} ],
  // Sunday
  [ {k:"Only partner", q:"A wry ___", o:["smile", "elbow", "sneeze", "ankle"], why:"Wry means twisted, as in awry. Necks and faces were wry long before smiles were."},
    {k:"Two's company", q:"Which two do you flout?", ask:"Pick two.", two:true, o:["a rule", "a convention", "a talent", "a suspicion"], why:"You flaunt a talent. Flout and flaunt are often mixed up, but flouting is showing contempt."},
    {k:"Odd one out", q:"Which don't you lodge?", o:["an apology", "a complaint", "an appeal", "an objection"], why:"You make or offer an apology. Only grumbles get lodged."},
    {k:"Wrong partner", q:"Which one sounds wrong?", o:["hotly agreed", "hotly disputed", "fiercely competitive", "roundly condemned"], why:"Hotly is for arguments, denials and pursuits. People agree warmly."},
    {k:"Last one standing", q:"In ‘on the hustings’, what did ‘hustings’ mean?", o:["a household council", "a row of houses", "a horse market", "a drinking song"], why:"From Old Norse husthing, house assembly. The platform came much later."} ]
];
