// Fauve: a daily game about the words for genres, in art, books, film and music.
// Named after les fauves, 'the wild beasts', a critic's insult that became the name of a movement.
// One kind of puzzle a day, always out of five. DAYS run Monday first; WD in index.html lines them up with the real weekday.
// Three shapes of puzzle:
//  t:'pool'   five items, each answered from the same list of options (opts). once:true = each option is used up when played.
//             drift:true = the items are one story, revealed a sentence at a time.
//  t:'clues'  one hidden word, five clues, hardest first. accept = spellings that count. Each wrong guess costs a point.
//  t:'splice' pairs = two halves of a genre name; real = other real genres hiding in the tiles (no charge; check only one full matching exists); bonus = last question.

const BADGE=["Insult","Badge"], FAKE=["Real","Invented"];

const DAYS = [
  // ===== Week 1 =====
  // Mon
  {t:'pool',k:"In the style of",intro:"Someone misses a train. Which genre is telling the story?",
   opts:["Noir","Gothic","Kitchen sink","Regency romance","Epic fantasy","Western","Science fiction","Fairy tale"],once:true,
   items:[
    {q:"The 7.14 left without me. They always do. Her tail lights lied to me all the way down the line.",a:"Noir",why:"First person, world-weary, and even the train is a woman who did him wrong."},
    {q:"'Missed it, then,' said Mam, not turning from the chip pan. 'Your dad missed his an' all.'",a:"Kitchen sink",why:"Ordinary homes, plain speech and small disappointments. The name comes from a 1954 article about painters such as John Bratby, who really did paint kitchen sinks."},
    {q:"Miss Harcourt had missed the train, her aunt's good opinion and, she now perceived, Captain Lisle, who was standing directly behind her.",a:"Regency romance",why:"Manners, an aunt and a captain. Strictly, there were no trains to miss in Regency England, so she was very early indeed."},
    {q:"No train has stopped here, sir, since the old Count died. And yet there were footprints on the platform, and they were wet.",a:"Gothic",why:"A dead count, a lonely place and something that shouldn't be there."},
    {q:"Nine platforms had the kings of old, and from the ninth the Iron Wyrm was gone. 'Then we walk,' said Brannoc, and took up the sandwiches of his fathers.",a:"Epic fantasy",why:"Ancient kings, a capitalised Wyrm and a very long walk ahead."}
   ]},
  // Tue
  {t:'clues',k:"One word, many arts",intro:"One word fits every clue. You get the next clue each time you miss.",
   answer:"Grotesque",accept:["grotesque","grotesques"],
   clues:["An early kind of sans-serif typeface","A carving on a church that looks like a gargoyle but carries no rainwater","Painted ornament of twining plants and odd creatures, copied from buried Roman rooms","A Southern kind of American fiction, as discussed by Flannery O'Connor","Hideously ugly or distorted"],
   why:"From the Italian grotta, a cave. When the buried rooms of Nero's palace were found in Rome, they looked like caves, so the strange paintings on the walls were called grottesche."},
  // Wed
  {t:'pool',k:"Insult or badge?",intro:"Did the name start as a put-down, or did the artists' own side choose it?",
   opts:BADGE,
   items:[
    {q:"Cubism",a:"Insult",why:"The critic Louis Vauxcelles sneered in 1908 that Braque reduced everything to cubes."},
    {q:"Futurism",a:"Badge",why:"The poet Marinetti announced it himself, in a manifesto on the front page of Le Figaro in 1909."},
    {q:"The metaphysical poets",a:"Insult",why:"Samuel Johnson used it to complain that Donne and company were showing off their learning. None of them ever used the name."},
    {q:"The Pre-Raphaelites",a:"Badge",why:"Seven young men formed the Pre-Raphaelite Brotherhood in 1848 and signed pictures with a secretive 'PRB'."},
    {q:"Shoegaze",a:"Insult",why:"The British music press was mocking bands who stood still and stared down, usually at their effects pedals."}
   ]},
  // Thu
  {t:'splice',k:"Genre splice",intro:"Join the halves to make five genres. Some fit more than one way, but only one way uses them all.",
   pairs:[
    ["Horse","opera","An old nickname for a western. Soap opera and space opera followed the same pattern."],
    ["Space","western","Frontier towns, outlaws and showdowns, on other planets."],
    ["Folk","horror","Old customs, lonely villages and outsiders who should have gone home. The Wicker Man is the classic."],
    ["Magic","realism","First used of German painting, by the critic Franz Roh in 1925, long before it was used of Latin American novels."],
    ["Tartan","noir","Scottish crime fiction. The American writer James Ellroy usually gets the credit for the name."]],
   real:[
    ["Space","opera","Space opera","real: big, starry adventure stories"],
    ["Space","horror","Space horror","real: think of the film Alien"],
    ["Folk","opera","Folk opera","real: it's what Gershwin called Porgy and Bess"],
    ["Folk","noir","Folk noir","real: dark, brooding folk music"],
    ["Magic","opera","Magic opera","real: Zauberoper in German, and close kin to The Magic Flute"]],
   bonus:{q:"Which of the five began as a joke name for an ordinary cowboy film?",o:["Horse opera","Space western","Folk horror","Magic realism","Tartan noir"],why:"The space western borrows the cowboys. The horse opera simply is one."}},
  // Fri
  {t:'pool',k:"Real or invented?",intro:"Some of these genres exist. Some we made up.",
   opts:FAKE,
   items:[
    {q:"Skweee: squelchy synth-funk from Sweden and Finland",a:"Real",why:"Named by the producer Daniel Savio, who was trying to squeeze every last sound out of his synthesiser."},
    {q:"Mulchwave: slowed-down theme tunes from gardening programmes",a:"Invented",why:"We made it up. Vaporwave, which slows down old pop and shopping-centre music, is real."},
    {q:"Zeuhl: French progressive rock sung in an invented language",a:"Real",why:"The band Magma sing in Kobaïan, the language of their made-up planet. Zeuhl is Kobaïan for celestial."},
    {q:"Lowercase: music made from very quiet sounds, such as paper being handled",a:"Real",why:"The artist Steve Roden named it. His album Forms of Paper is made entirely from the sounds of paper."},
    {q:"Kettlestep: dance music built around the rise of a boiling kettle",a:"Invented",why:"We made it up, though dubstep and its cousins are real enough."}
   ]},
  // Sat
  {t:'pool',k:"Literally speaking",intro:"What does the name mean, word for word?",
   opts:["new trend","pictures of the floating world","shellwork","building house","work","wild beasts","goat song"],once:true,
   items:[
    {q:"Rococo",a:"shellwork",why:"From the French rocaille, the shell and pebble decoration of garden grottoes. It may be blended with the Italian for baroque."},
    {q:"Bossa nova",a:"new trend",why:"Brazilian Portuguese. Bossa was slang for a knack or a way of doing things."},
    {q:"Opera",a:"work",why:"Plain Italian for a work, from the Latin. It's the same word as in 'magnum opus'."},
    {q:"Ukiyo-e",a:"pictures of the floating world",why:"Japanese prints of the pleasure districts: actors, beauties, wrestlers and later landscapes."},
    {q:"Bauhaus",a:"building house",why:"Walter Gropius turned round the ordinary German word Hausbau, house-building, to name his school in 1919. The spares were Fauvism's wild beasts and tragedy, Greek for goat song."}
   ]},
  // Sun
  {t:'pool',k:"Genre drift",intro:"One story, five genres. Name each one as it changes.",drift:true,
   opts:["Whodunnit","Historical romance","Science fiction","Western","Fairy tale","Gothic","Spy thriller","War story"],once:true,
   items:[
    {q:"The body lay in the library, and the butler had already dusted round it.",a:"Whodunnit",why:"The library, the body and the butler: all three on the first line."},
    {q:"Lady Ashcombe's bosom heaved as the inspector slowly removed his gloves.",a:"Historical romance",why:"Nobody's bosom heaves in a whodunnit."},
    {q:"Beyond the window, the third moon was rising.",a:"Science fiction",why:"One word, 'third', and we've left the planet."},
    {q:"'Draw,' said the butler, and the piano stopped.",a:"Western",why:"When the piano stops in a saloon, get under a table."},
    {q:"And so they divided the kingdom in three, and the youngest got the horse that could talk.",a:"Fairy tale",why:"Everything comes in threes, and the youngest always does best."}
   ]},

  // ===== Week 2 =====
  // Mon
  {t:'pool',k:"In the style of",intro:"Someone makes a cup of tea. Which genre is telling the story?",
   opts:["Spy thriller","Norse saga","Cyberpunk","Nature writing","Fairy tale","Police procedural","Regency romance","Gothic"],once:true,
   items:[
    {q:"Thorgrim, son of Ketil, put the kettle on. He was a quiet man, and unlucky. The milk was off. For this, eleven men would die.",a:"Norse saga",why:"Family trees, flat understatement, and a small slight that ends in a feud."},
    {q:"Two sugars meant he'd been followed. One meant it was safe to talk. Harker looked down at the saucer. Three.",a:"Spy thriller",why:"Everything is a signal, and the signal is always wrong."},
    {q:"The kettle wanted a firmware update. Rain crawled down the neon. She jacked in, paid the water company in stolen credit, and drank it black.",a:"Cyberpunk",why:"High tech, low life: hackers, neon, rain and big companies."},
    {q:"I have been watching the steam for some weeks now. It does not know it is steam. My father, too, took milk.",a:"Nature writing",why:"Patient looking, present wonder, and then, quietly, the father."},
    {q:"The first cup was too hot and the second was too cold, and the old woman at the door said, 'You may have the third, but you must never ask who washed it.'",a:"Fairy tale",why:"Threes again, an old woman at the door and one rule that's bound to be broken."}
   ]},
  // Tue
  {t:'pool',k:"In the style of",intro:"The wifi has gone down. Which genre is telling the story?",
   opts:["Melodrama","Ghost story","Police procedural","Sea story","Superhero comic","Noir","Epic fantasy","Western"],once:true,
   items:[
    {q:"'Router's been dead since about four,' said Marsh, signing the log. 'No sign of forced entry. Get me everyone with the password.'",a:"Police procedural",why:"Times, logs and a list of people to interview. The paperwork is the point."},
    {q:"'Cut off! And on the very night the rent is due! Oh, Father, what is to become of us?' At the window, Sir Jasper twirled his moustache.",a:"Melodrama",why:"Big feelings, unpaid rent and a villain with a moustache. The 'melo' is Greek for song: the first ones had music."},
    {q:"Four days we lay without a signal, and the men grew strange. On the fifth the mate swore he saw one bar, low on the horizon.",a:"Sea story",why:"The wifi is becalmed, and so is the crew."},
    {q:"The engineer was very kind and had it working by six. It was only afterwards that my wife asked who had let him in, and why his boots had left no mark.",a:"Ghost story",why:"A calm, sensible teller, and the chill saved for the last few words."},
    {q:"By day, a mild-mannered librarian. But when the network falls, one woman alone can turn it off… AND ON AGAIN!",a:"Superhero comic",why:"A secret identity, capital letters and a power that's really quite ordinary."}
   ]},
  // Wed
  {t:'pool',k:"Insult or badge?",intro:"Did the name start as a put-down, or did the artists' own side choose it?",
   opts:BADGE,
   items:[
    {q:"Impressionism",a:"Insult",why:"Louis Leroy's mocking review of the 1874 show picked on the title of Monet's Impression, Sunrise."},
    {q:"Dada",a:"Badge",why:"The group in Zurich chose it in 1916. One story says they stuck a knife in a dictionary and it landed on a child's word for a hobby horse."},
    {q:"Vorticism",a:"Badge",why:"The poet Ezra Pound, one of the circle, gave it its name, after the still point at the heart of a whirlpool."},
    {q:"Gothic architecture",a:"Insult",why:"Renaissance Italians blamed the pointed style on the Goths, meaning barbarians. The Goths had nothing to do with it."},
    {q:"The Decadents",a:"Insult",why:"French critics meant it as abuse. The writers liked it so much that by 1886 there was a magazine called Le Décadent."}
   ]},
  // Thu
  {t:'splice',k:"Genre splice",intro:"Join the halves to make five genres. Some fit more than one way, but only one way uses them all.",
   pairs:[
    ["Steam","punk","The writer K. W. Jeter suggested it in 1987, as a joke on cyberpunk.","Steampunk"],
    ["Slapstick","comedy","Custard pies and falling over."],
    ["Body","horror","The terror is your own flesh, changing. David Cronenberg's The Fly is the classic."],
    ["Romantic","fiction","Love stories in print. Britain's Romantic Novelists' Association was founded in 1960."],
    ["Gothic","romance","Castles, secrets and a heroine in danger. 'Romance' first meant a tale of wonders, not a love story."]],
   real:[
    ["Romantic","comedy","Romantic comedy","real, of course, and usually cut down to romcom"],
    ["Gothic","fiction","Gothic fiction","real: the family name for the whole haunted lot"],
    ["Gothic","horror","Gothic horror","real: Dracula and friends"],
    ["Gothic","comedy","Gothic comedy","real: cobwebs, played for laughs"],
    ["Gothic","punk","Gothic punk","real: where punk put on its black eyeliner"],
    ["Slapstick","horror","Slapstick horror","real, and also known as splatstick"]],
   bonus:{q:"Which of the five is named after a stage prop?",o:["Slapstick comedy","Steampunk","Body horror","Romantic fiction","Gothic romance"],why:"A slapstick was two flat pieces of wood that clapped together, so a stage blow sounded far worse than it was."}},
  // Fri
  {t:'pool',k:"Real or invented?",intro:"Some of these genres exist. Some we made up.",
   opts:FAKE,
   items:[
    {q:"Bardcore: modern pop hits played as if they were medieval",a:"Real",why:"It took off online in 2020, all lutes and recorders, sometimes with the words rewritten in mock Middle English."},
    {q:"Ferrycore: electronic music made from car-deck recordings",a:"Invented",why:"We made it up. Music made from everyday recorded sounds is real, and called musique concrète."},
    {q:"Pirate metal: heavy metal about life on the high seas",a:"Real",why:"The Scottish band Alestorm are its best-known crew."},
    {q:"Weird West: cowboys meet ghosts, monsters and magic",a:"Real",why:"A long-standing mix of western and horror or fantasy, in comics, games and books."},
    {q:"Allotment gothic: ghost stories set among sheds and runner beans",a:"Invented",why:"We made it up, but somebody should write it."}
   ]},
  // Sat
  {t:'pool',k:"Literally speaking",intro:"What does the name mean, or come from, word for word?",
   opts:["yellow","fate","little song","joke","whimsical pictures","black","new wave"],once:true,
   items:[
    {q:"Giallo, Italian crime and horror",a:"yellow",why:"After the yellow covers of a series of cheap crime novels that the publisher Mondadori began in 1929."},
    {q:"Sonnet",a:"little song",why:"From the Italian sonetto."},
    {q:"Fado, Portuguese song",a:"fate",why:"From the Latin fatum. The songs are full of longing and bad luck."},
    {q:"Burlesque",a:"joke",why:"From the Italian burla. It meant a comic send-up long before it meant feathers and sequins."},
    {q:"Manga",a:"whimsical pictures",why:"The artist Hokusai used the word for his sketchbooks from 1814. The spares were film noir and the French nouvelle vague."}
   ]},
  // Sun
  {t:'pool',k:"Genre drift",intro:"One story, five genres. Name each one as it changes.",drift:true,
   opts:["Noir","Regency romance","Horror","Action thriller","Musical","Science fiction","Western","Fairy tale"],once:true,
   items:[
    {q:"It was raining in the city, and I was out of gin, luck and clients, in that order.",a:"Noir",why:"Rain, gin and a private eye feeling sorry for himself."},
    {q:"'You must marry Mr Pemberton by Michaelmas,' said Mama, 'or we shall be obliged to live in Bath.'",a:"Regency romance",why:"Money, marriage and the threat of Bath."},
    {q:"Far beneath the drawing room, something older than the house turned over in its sleep.",a:"Horror",why:"Nothing good has ever been older than the house."},
    {q:"'Ninety seconds, two wires,' said the captain. 'Red or blue?'",a:"Action thriller",why:"A countdown and a choice of wires. It stops at one second, every time."},
    {q:"And at that, the milkman threw down his crate, and the whole street turned as one and told her how he'd always felt about Doreen.",a:"Musical",why:"When the feelings get too big to say, everybody sings, and somehow knows the steps."}
   ]},

  // ===== Week 3 =====
  // Mon
  {t:'pool',k:"In the style of",intro:"Someone has lost their keys. Which genre is telling the story?",
   opts:["Dystopian fiction","Greek tragedy","Courtroom drama","Magic realism","Stream of consciousness","Spy thriller","Ghost story","Regency romance"],once:true,
   items:[
    {q:"'And when you say you left them on the hook, Mr Pym, would that be the same hook you told us on Tuesday had fallen off?'",a:"Courtroom drama",why:"A polite question with a trap in it. The witness always forgets what he said on Tuesday."},
    {q:"Citizens who have lost their keys are reminded that there are no locks. There have never been locks. Please report to Door Services.",a:"Dystopian fiction",why:"A cheerful official voice, a rewritten past and a department with an innocent name."},
    {q:"The year the keys began to leave us, my grandmother took to sleeping with the front door in her bed. Nobody thought it odd. It was also the year it rained buttons.",a:"Magic realism",why:"The impossible, told as calmly as the weather."},
    {q:"Keys yes the blue bowl no that was Mother's bowl and the sea that day, the sea and his hat, blue, Thursday, where was I, keys",a:"Stream of consciousness",why:"Thoughts as they arrive, with hardly a full stop to hold them. The philosopher William James made the phrase famous in 1890."},
    {q:"Unhappy man, who swore no key was lost! Look not within the coat, O master. See: he looks within the coat.",a:"Greek tragedy",why:"The chorus can see it coming, says so, and can't do a thing about it."}
   ]},
  // Tue
  {t:'clues',k:"One word, many arts",intro:"One word fits every clue. You get the next clue each time you miss.",
   answer:"Pastoral",accept:["pastoral","pastorale","pastorals"],
   clues:["A letter from a bishop","American ___, a 1997 novel by Philip Roth","The kind of care a school gives, beyond the lessons","Beethoven's Sixth Symphony","Poems and paintings of shepherds and the simple country life"],
   why:"From the Latin pastor, a shepherd. Poets used it for life among the sheep, and the Church for looking after its flock, which is how it reached schools."},
  // Wed
  {t:'pool',k:"Insult or badge?",intro:"Did the name start as a put-down, or did the artists' own side choose it?",
   opts:BADGE,
   items:[
    {q:"Surrealism",a:"Badge",why:"The poet Apollinaire coined it in 1917, and André Breton took it up for his manifesto in 1924."},
    {q:"The Lake Poets",a:"Insult",why:"The Edinburgh Review used it to look down on Wordsworth, Coleridge and Southey, as if they were one gang with one bad habit."},
    {q:"Arts and Crafts",a:"Badge",why:"Taken from the Arts and Crafts Exhibition Society, which the makers set up themselves in 1887."},
    {q:"The Kailyard school of Scottish fiction",a:"Insult",why:"A kailyard is a cabbage patch. Critics in the 1890s used it for cosy, sentimental tales of village life, such as J. M. Barrie's early books."},
    {q:"Imagism",a:"Badge",why:"Ezra Pound again. In 1912 he sent off some of Hilda Doolittle's poems signed 'H.D., Imagiste'."}
   ]},
  // Thu
  {t:'splice',k:"Genre splice",intro:"Join the halves to make five genres. Some fit more than one way, but only one way uses them all.",
   pairs:[
    ["Free","jazz","No fixed chords or beat. Named after a 1961 album by Ornette Coleman."],
    ["Glam","metal","Loud guitars, louder hair. Also known as hair metal."],
    ["Deep","house","A slower, more soulful kind of house music."],
    ["Acid","rock","The loud, trippy guitar music of the late 1960s."],
    ["Synth","pop","Pop led by synthesisers, from the late 1970s on: the Human League, Depeche Mode and friends."]],
   real:[
    ["Glam","rock","Glam rock","real: glitter, platform boots and T. Rex"],
    ["Glam","pop","Glam pop","real: glam rock's catchier cousin"],
    ["Acid","house","Acid house","real: the sound of the late-80s raves"],
    ["Acid","jazz","Acid jazz","real: jazz with a funky dance beat"],
    ["Synth","rock","Synth rock","real: rock bands who bought a keyboard"],
    ["Free","house","Free house","real, but it's a pub, and you'll want Snug for that"]],
   bonus:{q:"Which of the five grew up in the clubs of 1980s Chicago?",o:["Deep house","Free jazz","Acid rock","Glam metal","Synth pop"],why:"House music is usually said to be named after the Warehouse, a Chicago club."}},
  // Fri
  {t:'pool',k:"Real or invented?",intro:"Some of these genres exist. Some we made up.",
   opts:FAKE,
   items:[
    {q:"Lichen metal: heavy metal played very slowly, on hillsides",a:"Invented",why:"We made it up. Doom metal is real, and quite slow enough."},
    {q:"Dungeon synth: gloomy keyboard music for imaginary castles",a:"Real",why:"It grew out of the moody keyboard introductions on 1990s black metal records."},
    {q:"Bus-stop realism: short stories in which nobody gets anywhere",a:"Invented",why:"We made it up, though Waiting for Godot comes close."},
    {q:"Cli-fi: fiction about climate change",a:"Real",why:"Short for climate fiction, on the pattern of sci-fi."},
    {q:"Teaspoon jazz: improvised music played only on cutlery",a:"Invented",why:"We made it up. Playing the spoons, on the other hand, is a fine old folk tradition."}
   ]},
  // Sat
  {t:'pool',k:"Literally speaking",intro:"What does the name mean, or come from, word for word?",
   opts:["touched","sung","sounded","fresh","skill","little new thing","scratched"],once:true,
   items:[
    {q:"Fresco",a:"fresh",why:"Italian. The paint goes on while the plaster is still fresh, or wet. 'Alfresco', in the fresh air, is the same word."},
    {q:"Toccata",a:"touched",why:"Italian. A showy keyboard piece, all about the player's touch."},
    {q:"Noh, Japanese masked drama",a:"skill",why:"The Japanese word means skill or talent."},
    {q:"Novella",a:"little new thing",why:"Italian for a short tale, and also a piece of news. 'Novel' comes from it."},
    {q:"Cantata",a:"sung",why:"Italian. The spares were its partner the sonata, which is sounded, or played, and sgraffito, which is scratched."}
   ]},
  // Sun
  {t:'pool',k:"Genre drift",intro:"One story, five genres. Name each one as it changes.",drift:true,
   opts:["Ghost story","Heist film","Fable","Soap opera","Creation myth","Western","Courtroom drama","Regency romance"],once:true,
   items:[
    {q:"Nobody had slept in the east bedroom since the Colonel died, and yet the bed was warm.",a:"Ghost story",why:"An empty room, a dead colonel and one small thing that's wrong."},
    {q:"'I can be in and out in four minutes,' said Lefty, 'but I'll need the twins, a van and someone who can cry on demand.'",a:"Heist film",why:"The best part of any heist is getting the gang together."},
    {q:"The fox, finding no room in the van, remarked that he had never much cared for crime.",a:"Fable",why:"A talking animal and a moral. He was the same about the grapes."},
    {q:"'He's not your brother, Kayleigh,' said Pat, putting down her glass. 'He's your dad.'",a:"Soap opera",why:"A family secret, told in a pub, just before the music starts."},
    {q:"So Kayleigh wept for nine days, and that was the sea; and she threw down her earrings, and those were the sun and the moon.",a:"Creation myth",why:"Somebody's bad week turns into the whole world."}
   ]}
];
