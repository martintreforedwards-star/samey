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
    {k:"Last one standing", q:"In ‘hoist with his own petard’, what did ‘petard’ mean?", o:["a small bomb", "a noose", "a flagpole", "a sword"], why:"Used to blow in gates. It comes from the French for breaking wind."} ]
];
