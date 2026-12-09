// Dollop: a daily measure words game. 5 rounds a day: a clove of garlic, a pair of trousers, a piece of advice,
// firkins and furlongs, and counting words in other languages (Mandarin zhī, Japanese hon, Malay ekor).
// Kept to amounts and units, not collective nouns (those are Gaggle's).
// DAYS run Monday first; WD in index.html lines them up with the real weekday.
// Mon-Wed gentle, Thu-Sat every wrong option tempting, Sunday = boss day.
// Round fields: k = category, q = sentence (___ for a gap) or question, ask = question shown under q,
// o = options (answer first; shuffled per day), also = other options that also score, why = shown after answering.

const DAYS = [
  // ===== Week 1 =====
  // Mon
  [ {k:"In the kitchen", q:"Fry a ___ of garlic in the oil.", o:["clove","rasher","pinch","slice"], why:"A clove is one segment; the whole bulb is a head. Clove comes from Old English clufu, related to cleave (split)."},
    {k:"Round the house", q:"There's a new ___ of soap by the sink.", o:["bar","loaf","clove","rasher"], why:"Bar for solid blocks: soap, chocolate, gold."},
    {k:"Can't count it", q:"Can I give you a piece of ___?", o:["advice","advices","advise","tips"], why:"Advice is uncountable, so there's no advices: you count it with a piece of. Advise, with an s, is the verb."},
    {k:"Numbers and measures", q:"A baker's dozen is…", o:["13","12","11","20"], why:"Thirteen. The usual story is that bakers added an extra loaf so they couldn't be fined for selling short weight."},
    {k:"Other languages", q:"Mandarin: sān ___ gǒu (three dogs)", o:["zhī","běn","zhāng","liàng"], why:"Zhī (只) counts most animals. Chinese needs a measure word between the number and the noun: běn for books, zhāng for flat things, liàng for vehicles."} ],
  // Tue
  [ {k:"In the kitchen", q:"Two eggs and a ___ of bacon, please.", o:["rasher","clove","knob","sprig"], why:"A rasher is one thin slice of bacon. Where the word comes from is uncertain."},
    {k:"Round the house", q:"I need a new ___ of trousers.", o:["pair","set","couple","piece"], why:"Trousers, scissors and glasses have two matching halves, so they're plural and counted in pairs. Only clothes shops say a trouser."},
    {k:"Can't count it", q:"We need some new ___ for the lounge.", o:["furniture","furnitures","a furniture","furnishing"], why:"Furniture is uncountable: a piece of furniture, never furnitures. French meubles is countable, which catches out learners."},
    {k:"Numbers and measures", q:"How many pounds in a stone?", o:["14","16","12","10"], why:"Fourteen. Britain and Ireland still give body weight in stones; different goods once had stones of different weights."},
    {k:"Other languages", q:"Japanese counts pencils, bottles and umbrellas with hon. What do they share?", o:["long and thin","made of wood","flat","round"], why:"Hon (本) counts long, thin things: pencils, bottles, trees, even films and phone calls. Flat things take mai."} ],
  // Wed
  [ {k:"In the kitchen", q:"Season with a ___ of salt.", o:["pinch","dash","dollop","rasher"], why:"A pinch is what you hold between finger and thumb, so it's for dry things. A dash is for liquids: a dash of vinegar."},
    {k:"Round the house", q:"Can you pass me a ___ of paper?", o:["sheet","slice","bar","loaf"], why:"Sheet for thin, flat things: paper, glass, ice."},
    {k:"Can't count it", q:"How much ___ are you taking on holiday?", o:["luggage","luggages","bags","suitcases"], why:"Luggage is uncountable, so it takes how much: a piece of luggage. Bags and suitcases are countable, so they'd need how many."},
    {k:"Numbers and measures", q:"A score is…", o:["20","12","100","40"], why:"Twenty, probably from the notch scored on a tally stick for each 20. Four score and seven years ago means 87."},
    {k:"Other languages", q:"Malay counts animals with ekor: dua ekor kucing (two cats). Ekor means…", o:["tail","head","leg","animal"], why:"Ekor is tail: two tails of cat. People take orang (person) and many objects take buah, which means fruit."} ],
  // Thu
  [ {k:"In the kitchen", q:"Melt a ___ of butter in the pan.", o:["knob","clove","rasher","sprig"], why:"A knob, a rounded lump, is the British cookbook favourite. Americans tend to say a pat of butter."},
    {k:"Round the house", q:"Pick up a ___ of lettuce on your way home.", o:["head","ear","clove","bunch"], why:"Lettuce and cabbage come in heads, corn in ears, garlic in heads and cloves."},
    {k:"Little bits", q:"Winning the raffle was a ___ of luck.", o:["stroke","bar","clap","flash"], why:"A stroke of luck, a stroke of genius: stroke as a sudden blow. Thunder comes in claps and lightning in flashes."},
    {k:"Numbers and measures", q:"A firkin holds nine gallons of…", o:["beer","wine","oil","milk"], why:"Beer: a firkin is a quarter barrel, from Middle Dutch for a little fourth. Wine had its own set of casks."},
    {k:"Other languages", q:"Mandarin uses tiáo (条) for fish, rivers and roads. They're all…", o:["long and bendy","wet","flat","alive"], why:"Tiáo counts long, thin, often bendy things: fish, rivers, roads, trousers, even news items."} ],
  // Fri
  [ {k:"In the kitchen", q:"Garnish with a ___ of parsley.", o:["sprig","knob","clove","rasher"], why:"A sprig is a small stem with its leaves, for herbs like parsley, rosemary and thyme."},
    {k:"Round the house", q:"He was chewing a ___ of grass.", o:["blade","sheet","stick","ear"], why:"Grass grows in blades, flat and pointed like a knife. Wheat and corn have ears."},
    {k:"Little bits", q:"There was a loud ___ of thunder.", o:["clap","flash","stroke","gust"], why:"A clap of thunder, a flash of lightning, a gust of wind. Each kind of weather has its own measure word."},
    {k:"Numbers and measures", q:"A gross is…", o:["144","100","1,000","12"], why:"A dozen dozens: 144. A great gross is a dozen gross, 1,728."},
    {k:"Other languages", q:"Japanese traditionally counts rabbits with wa, the counter for…", o:["birds","fish","machines","books"], why:"Rabbits were counted like birds, with wa (羽). The usual story is that Buddhist monks, barred from eating four-legged animals, classed rabbits as birds."} ],
  // Sat
  [ {k:"In the kitchen", q:"Serve with a big ___ of cream.", o:["dollop","pinch","sprig","rasher"], why:"A dollop is a shapeless lump of something soft. It's probably from Scandinavia, and once meant a clump of grass."},
    {k:"Round the house", q:"The tailor unrolled a ___ of cloth.", o:["bolt","bar","blade","clove"], why:"A bolt is a long roll of cloth. Lightning comes in bolts too."},
    {k:"Can't count it", q:"We had terrible ___ on holiday.", o:["weather","weathers","a weather","climates"], why:"Weather is uncountable: no a weather. The only plural is in set phrases like in all weathers."},
    {k:"Numbers and measures", q:"A gill (said jill) is…", o:["a quarter pint","a half pint","a gallon","a tot of rum"], also:["a half pint"], why:"Officially a quarter of a pint. In parts of the North a gill meant half a pint, so both score."},
    {k:"Other languages", q:"Korean: gae du ___ (two dogs)", o:["mari","myeong","gwon","jang"], why:"Mari counts animals. Myeong counts people, gwon books, and jang flat things like paper."} ],
  // Sun (boss)
  [ {k:"Sunday boss", q:"Printers sell paper by the ream. A ream today is…", o:["500 sheets","480 sheets","144 sheets","24 sheets"], why:"500 sheets now. It used to be 480: 20 quires of 24 sheets."},
    {k:"Sunday boss", q:"Grouse and pheasants shot in twos are counted in…", o:["braces","pairs","couples","doubles"], why:"A brace is two, for game birds (and once for pistols and dogs). Bags were counted in braces: ten brace of grouse."},
    {k:"Sunday boss", q:"A horse that stands 16 hands is how tall at the shoulder?", o:["5 ft 4 in","4 ft","6 ft 8 in","16 ft"], why:"A hand is four inches, so 16 hands is 64 inches: 5 ft 4 in, measured to the withers."},
    {k:"Sunday boss", q:"Mandarin: yì ___ shū (a book)", o:["běn","zhī","tiáo","zhāng"], why:"Běn (本) counts books. It's the same character as Japanese hon, which counts long, thin things instead."},
    {k:"Sunday boss", q:"Which of these can never take a or an?", o:["equipment","coffee","beer","cake"], why:"You can order a coffee, a beer or a cake, meaning one serving. Equipment never: it's a piece of equipment."} ],

  // ===== Week 2 =====
  // Mon
  [ {k:"In the kitchen", q:"Could you pick up a ___ of bread?", o:["loaf","bar","clove","sheet"], why:"Loaf, from Old English hlaf. Lord comes from hlaford, loaf-keeper."},
    {k:"Round the house", q:"Where's my ___ of scissors?", o:["pair","set","piece","couple"], why:"Scissors have two blades joined, so they're plural: a pair of scissors, like a pair of glasses."},
    {k:"Can't count it", q:"Can you give me some ___ about trains?", o:["information","informations","an information","infos"], why:"Information is uncountable in English: a piece of information. Many European languages let you count it, hence informations."},
    {k:"Numbers and measures", q:"A fortnight is…", o:["14 nights","10 nights","a month","4 weeks"], why:"From fourteen nights. Everyday in Britain, rarely heard in the US."},
    {k:"Other languages", q:"German: ein Glas ___ (a glass of beer)", o:["Bier","von Bier","aus Bier","of Bier"], why:"German drops the of: a glass beer. Spanish keeps it: un vaso de cerveza."} ],
  // Tue
  [ {k:"In the kitchen", q:"Add a ___ of vinegar to the water.", o:["dash","pinch","clove","knob"], why:"A dash is a quick splash of liquid. A pinch would be for something dry, like salt."},
    {k:"Round the house", q:"I've lost my ___ of keys.", o:["bunch","bar","loaf","flock"], why:"A bunch is things fastened or growing together: keys, grapes, flowers."},
    {k:"Can't count it", q:"She's made a lot of ___ this term.", o:["progress","progresses","progressing","a progress"], why:"Progress is uncountable in English, so no progresses, even though you can make lots of it."},
    {k:"Numbers and measures", q:"A chain is 22 yards. It's still the length of…", o:["a cricket pitch","a football pitch","a swimming pool","a tennis court"], why:"A cricket pitch is a chain long. Edmund Gunter's surveyor's chain of the 1620s had 100 links."},
    {k:"Other languages", q:"Japanese counts paper, plates and shirts with…", o:["mai","hon","hiki","satsu"], why:"Mai (枚) is for flat things. Hon is long and thin, hiki small animals, satsu books."} ],
  // Wed
  [ {k:"In the kitchen", q:"I'll just have one ___ of chocolate.", o:["bar","clove","rasher","sprig"], why:"A bar of chocolate, or a square if you're being good. Bar is for solid blocks."},
    {k:"Round the house", q:"A ___ of smoke rose from the chimney.", o:["wisp","blade","clove","ream"], why:"A wisp is a thin, curling strand: smoke, hair, cloud."},
    {k:"Can't count it", q:"In a café: \"Two ___, please.\"", o:["coffees","coffee","cup coffees","coffee's"], why:"Coffee is uncountable as stuff (I love coffee) but countable as servings: two coffees. Lots of mass nouns switch like this."},
    {k:"Numbers and measures", q:"A British pint is 20 fluid ounces. A US pint is…", o:["16","20","24","12"], why:"Sixteen US fluid ounces, so a British pint (568 ml) is about a fifth bigger than an American one (473 ml)."},
    {k:"Other languages", q:"Thai counts animals with tua, meaning body. It also counts tables, chairs and shirts. Why?", o:["they have legs or limbs","they're wooden","they're flat","they're big"], why:"Tua is for things shaped like bodies, with legs or limbs: animals, but also tables, chairs, shirts and trousers."} ],
  // Thu
  [ {k:"In the kitchen", q:"One ___ of sugar or two?", o:["lump","clove","rasher","blade"], why:"A lump of sugar, or a sugar lump. Sugar cubes came in in the 1840s."},
    {k:"Round the house", q:"A sudden ___ of wind blew the door shut.", o:["gust","clap","flash","blade"], why:"A gust is a short burst of wind, from Old Norse gustr, a blast."},
    {k:"Can't count it", q:"The teacher set loads of ___.", o:["homework","homeworks","a homework","homework's"], why:"Homework is uncountable: a piece of homework, lots of homework. Housework works the same way."},
    {k:"Numbers and measures", q:"A bushel measures…", o:["dry goods like grain","beer","distance","body weight"], why:"Grain, apples and other dry goods. Hiding your light under a bushel means under a bushel basket."},
    {k:"Other languages", q:"Mandarin: yì ___ zhǐ (a sheet of paper)", o:["zhāng","tiáo","běn","zhī"], why:"Zhāng (张) is for flat things: paper, tickets, tables, beds, even faces."} ],
  // Fri
  [ {k:"In the kitchen", q:"Finish with a ___ of honey.", o:["drizzle","rasher","clove","sprig"], why:"A drizzle is a thin trickle, poured from above, like the rain it's named after."},
    {k:"Little bits", q:"A ___ of lightning lit up the sky.", o:["flash","clap","gust","stroke"], also:["stroke"], why:"A flash of lightning is the everyday phrase. A stroke of lightning is older and rarer, so it scores too. Thunder takes clap."},
    {k:"Can't count it", q:"I've got a ___ of good news!", o:["piece","bar","clove","flash"], why:"News is uncountable even though it ends in s: a piece of news, and the news is (not are) good."},
    {k:"Numbers and measures", q:"A furlong, still used in horse racing, is…", o:["an eighth of a mile","a quarter mile","a mile","100 yards"], why:"220 yards, an eighth of a mile. It's from furrow long: the length of a ploughed furrow."},
    {k:"Other languages", q:"Indonesian orang means person. Tiga orang guru means…", o:["three teachers","three people's teacher","the teacher's three","three apes"], why:"Orang counts people: three (person) teachers. Orangutan is orang hutan, person of the forest."} ],
  // Sat
  [ {k:"In the kitchen", q:"A ___ of mustard on the side.", o:["dab","rasher","clove","bolt"], why:"A dab is a small amount, lightly applied."},
    {k:"Round the house", q:"An ___ of corn", o:["ear","head","blade","clove"], why:"Corn and wheat grow in ears, from Old English ear, a spike of grain. It's unrelated to the ear you hear with."},
    {k:"Can't count it", q:"There's ___ traffic on the motorway today.", o:["a lot of","many","a few","several"], why:"Traffic is uncountable, so it takes a lot of or much. Many, a few and several need things you can count, like cars."},
    {k:"Numbers and measures", q:"A fathom (six feet) measures…", o:["the depth of water","the height of horses","lengths of cloth","beer"], why:"Water depth. It's from Old English for outstretched arms. Mark Twain means two fathoms, 12 feet."},
    {k:"Other languages", q:"Japanese: inu ga ni-___ imasu (there are two dogs)", o:["hiki","hon","mai","satsu"], why:"Hiki (匹) counts small animals. The sound shifts with the number: ippiki, nihiki, sanbiki."} ],
  // Sun (boss)
  [ {k:"Sunday boss", q:"A hogshead is a large…", o:["cask","pig","field","loaf"], why:"A large cask for wine, beer or tobacco. Nobody knows for sure why it's named after a hog's head."},
    {k:"Sunday boss", q:"Which of these is NOT uncountable in English?", o:["suggestion","advice","information","furniture"], why:"A suggestion, two suggestions. Advice, information and furniture all need a piece of."},
    {k:"Sunday boss", q:"Mandarin: yì ___ dāo (a knife)", o:["bǎ","zhāng","tiáo","běn"], why:"Bǎ (把) is for things you grip by a handle: knives, chairs, umbrellas, keys."},
    {k:"Sunday boss", q:"A smidgen, a skosh, a tad. Which came from Japanese?", o:["skosh","smidgen","tad","jot"], why:"Skosh is from Japanese sukoshi, a little, brought home by American servicemen after the Second World War and the Korean War."},
    {k:"Sunday boss", q:"A ___ of fresh air", o:["breath","gust","wisp","bolt"], why:"A breath of fresh air: someone who makes things livelier. Gust would be literal wind."} ]
];
