// Tiddly: a daily game of the tiddly words: particles (give UP, the TO in to go, well, innit, Japanese ka, German doch)
// and determiners (a/an/the, this/that, fewer/less, each/every, our kid).
// 5 rounds a day. No. 1 is lined up with the real weekday by WD in index.html; DAYS run Monday first.
// Mon-Wed gentle, Thu-Sat every wrong option tempting, Sunday = boss day.
// Round fields: k = category label, q = sentence (use ___ for a gap), ask = question shown under q when there's no gap,
// spot = true to highlight the answer inside q once answered, o = options (answer first; shuffled per day),
// also = other options that also score, why = shown after answering. "(nothing)" means no word at all.

const DAYS = [
  // ===== Week 1 =====
  // Mon
  [ {k:"a or an", q:"It took ___ hour to get there.", o:["an","a"], why:"A or an goes by sound, not spelling. The h in hour is silent, so it starts with a vowel sound: an hour, but a house."},
    {k:"Phrasal verbs", q:"Can you turn the music ___? I'm trying to sleep.", o:["down","up","in","over"], why:"Turn down means quieter; turn up, louder. Turn off would stop it altogether. The little word after the verb is a particle: it changes the verb's meaning."},
    {k:"Quantifiers", q:"There are ___ cars on the road today.", o:["fewer","less"], why:"Fewer for things you can count (cars), less for things you can't (traffic). In 2008 Tesco swapped its '10 items or less' signs for 'Up to 10 items' after complaints."},
    {k:"Little words, big jobs", q:"\"Well, I suppose we could try again tomorrow.\"", ask:"What's well doing here?", o:["buying time","meaning healthy","asking a question","adding a warning"], why:"Well at the start of a reply is a discourse particle: it gives you a second to think and softens what comes next. It has nothing to do with being well."},
    {k:"Other languages", q:"Japanese: Genki desu ___? (Are you well?)", o:["ka","wa","o","ni"], why:"Ka at the end of a sentence works like a spoken question mark. Japanese traditionally didn't write a ? at all: ka did the job."} ],
  // Tue
  [ {k:"Articles", q:"We're off to ___ Lake District this weekend.", o:["the","(nothing)","a"], why:"Single lakes take no article (Windermere, Lake Windermere), but the district, a region, takes the. So do the Lakes, the Dales and the Peak District."},
    {k:"Phrasal verbs", q:"Our plane took ___ an hour late.", o:["off","up","out","over"], why:"Take off is for planes and clothes. Take up is starting a hobby; take over is seizing control; take out is a meal or a loan."},
    {k:"Quantifiers", q:"How ___ money have you got on you?", o:["much","many","few","several"], why:"Much for things you can't count (money, time, milk), many for things you can (coins, pounds, minutes)."},
    {k:"Spot the determiner", q:"Pass me that hammer, please.", ask:"Which word is the determiner?", spot:true, o:["that","me","pass","please"], why:"That points at the hammer: a demonstrative determiner. Me is a pronoun: it stands in for a noun rather than going in front of one."},
    {k:"Other languages", q:"Mandarin: Nǐ hǎo ___? (How are you?)", o:["ma","le","de","ne"], why:"Ma on the end turns a statement into a yes/no question: Nǐ hǎo is hello, Nǐ hǎo ma? is how are you? Le marks a change, de links things like 's, and ne asks what about…?"} ],
  // Wed
  [ {k:"Articles", q:"My son plays ___ piano.", o:["the","(nothing)","a"], also:["(nothing)"], why:"Instruments traditionally take the in British English: plays the piano. American English often drops it (plays piano), so both score. Sports never take it: plays tennis."},
    {k:"Phrasal verbs", q:"I'll pick you ___ from the station.", o:["up","out","off","on"], why:"Pick up is collect. Pick out is choose, pick off is shoot one by one, and pick on is bully."},
    {k:"Quantifiers", q:"___ student gets a certificate.", o:["Every","All","Both","Many"], why:"Every takes a singular noun: every student. All, both and many need a plural: all students."},
    {k:"Spot the particle", q:"I want to go home.", ask:"Which word is a particle?", spot:true, o:["to","want","go","home"], why:"The to in front of a verb isn't a preposition: it's the infinitive particle, just flagging up the verb. Compare I went to Wigan, where to is a preposition."},
    {k:"Other languages", q:"German: \"You're not coming?\" But you are. One word answers it:", o:["Doch!","Ja!","Nein!","Mal!"], why:"Doch contradicts a negative: oh yes I am. English has no single word for it; French has si. Nein would agree that you're not coming, and ja sounds muddled after a negative question."} ],
  // Thu
  [ {k:"a or an", q:"The concert was ___ one-off.", o:["a","an"], why:"One starts with a w sound, so a one-off, a once-in-a-lifetime trip. Same with a European and a uniform: it's the sound that counts."},
    {k:"Phrasal verbs", q:"Could you put me ___ for the night?", o:["up","out","off","down"], why:"Put someone up gives them a bed. Put out is inconvenience, put off is discourage, put down is belittle. One verb, four very different particles."},
    {k:"Quantifiers", q:"I've got ___ friends here, so I'm never lonely.", o:["a few","few","a little","little"], why:"A few is positive: some. Few on its own is negative: hardly any. I've got few friends here would mean you were lonely. A little and little are for uncountables."},
    {k:"Dialect", q:"Yorkshire: \"Put wood in t'hole.\"", ask:"What is t' short for?", o:["the","to","that","it"], why:"T' is the, cut down to a t or a glottal stop: linguists call it definite article reduction. It's heard across Yorkshire and Lancashire. The full saying means shut the door."},
    {k:"Other languages", q:"Japanese: Watashi ___ gakusei desu. (As for me, I'm a student.)", o:["wa","ga","o","ka"], why:"Wa marks the topic: as for me. Ga would mark the subject with weight on it: it's me (not someone else) who's the student. Learners wrestle with wa and ga for years."} ],
  // Fri
  [ {k:"Articles", q:"We flew to ___ Hague for the weekend.", o:["the","(nothing)"], why:"The Hague is one of a handful of cities with a the. The Dutch name, Den Haag, comes from 's-Gravenhage, the count's hedge, and the article stuck."},
    {k:"Phrasal verbs", q:"Don't drink that: the milk's gone ___.", o:["off","out","over","down"], why:"Go off means turn sour (or an alarm sounding). Go out is lights and fires; go over is checking; go down is falling or sinking."},
    {k:"Quantifiers", q:"___ answer is right: they're both wrong.", o:["Neither","Either","None","Both"], why:"Neither means not one and not the other. Either is one or the other. None works for more than two, and goes with of (none of the answers)."},
    {k:"Little words, big jobs", q:"\"It's cold out there, mind.\"", ask:"What does mind add?", o:["a touch of though","look after it","a question","a telling-off"], why:"Tagged on the end in the North, the Midlands and Wales, mind works like though or mind you: a gentle 'by the way'. It's a discourse particle, not the brain."},
    {k:"Spot the determiner", q:"Whose coat is this?", ask:"Which word is the determiner?", spot:true, o:["Whose","this","is","coat"], why:"Whose goes in front of coat, so it's a determiner. This stands alone at the end, so it's a pronoun. Put a noun after it (this coat) and it'd be a determiner too."} ],
  // Sat
  [ {k:"Articles", q:"My daughter's at ___ school until three.", o:["(nothing)","the","a"], why:"At school, with no article, means as a pupil: the place's job matters. At the school means the building, as a visiting parent might be. Same with church, prison and university in British English."},
    {k:"Phrasal verbs", q:"The writing's so faint I can't make ___ what it says.", o:["out","up","off","over"], why:"Make out is manage to see or read. Make up is invent, make off is run away, make over is transform."},
    {k:"Quantifiers", q:"After three hours of queueing, I had ___ patience left.", o:["little","few","a few","less"], why:"Little goes with uncountables like patience; few with countables. With no a it means hardly any, which fits three hours of queueing."},
    {k:"Possessives", q:"The company has changed ___ logo again.", o:["its","it's","their"], also:["their"], why:"Its is the possessive determiner, with no apostrophe (like his and her). It's always means it is or it has. British English often treats companies as plural, so their scores too."},
    {k:"Other languages", q:"French: Je ne sais pas. (I don't know.) Which word often vanishes in speech?", o:["ne","pas","je","sais"], why:"The negative particle ne is usually dropped when talking: Je sais pas, even J'sais pas. Pas, which once meant a step, now does the work on its own."} ],
  // Sun (boss)
  [ {k:"Sunday boss", q:"___ than 20 people turned up.", o:["Fewer","Less"], also:["Less"], why:"People can be counted, so fewer is the rule. But less than with a number is centuries old (less than 20 miles, less than ten items) and most style guides now accept it. Both score."},
    {k:"Sunday boss", q:"Hang ___ a minute, I'll grab a pen.", o:["on","about","out","up"], also:["about"], why:"Hang on and hang about both mean wait in British English. Hang out is spending time together; hang up ends a phone call."},
    {k:"Sunday boss", q:"I'm off to ___ Wirral for the weekend.", o:["the","(nothing)"], why:"The Wirral, like the Fylde, the Lakes and the Black Country, takes the: they're regions named after a feature, not towns."},
    {k:"Sunday boss", q:"___ of the two films did you prefer?", o:["Which","What","Whose","Each"], why:"Which picks from a set you've already got (the two films). What is open-ended: What films do you like?"},
    {k:"Sunday boss", q:"Japanese: Ii tenki desu ___. (Lovely weather, isn't it?)", o:["ne","yo","ka","wa"], why:"Ne asks for agreement, like isn't it or innit. Yo would be telling them something they didn't know; ka would make it a genuine question."} ],

  // ===== Week 2 =====
  // Mon
  [ {k:"Other languages", q:"German anrufen means to phone. Ich rufe dich morgen ___. (I'll ring you tomorrow.)", o:["an","auf","ab","aus"], why:"Anrufen splits: the an flies off to the end of the sentence, rather like English lets you ring someone up. Linguists call these separable verbs, and the bit that splits off a preverb."},
    {k:"Phrasal verbs", q:"Could you fill ___ this form, please?", o:["in","out","on","at"], also:["out"], why:"British English fills in a form; American English fills it out. Both mean the same, so both score."},
    {k:"Quantifiers", q:"Would you like ___ tea?", o:["some","many","few","several"], why:"Some for an amount of something you can't count, like tea. Offers and requests take some, even though they're questions: would you like some?"},
    {k:"Little words, big jobs", q:"\"She was, like, really annoyed.\"", ask:"What's like doing here?", o:["hedging","comparing","enjoying","asking"], why:"This like is a discourse particle: it softens or hedges, roughly sort of, or flags up a quote (she was like, no way). Often mocked, but it does a real job."},
    {k:"Other languages", q:"Mandarin: Wǒ chī ___. (I've eaten.)", o:["le","ma","ne","de"], why:"Le marks something done or changed. Chī le ma? (Have you eaten?) is an everyday greeting in China, a bit like how are you?"} ],
  // Tue
  [ {k:"Articles", q:"I'll come ___ bus.", o:["by","by the","by a","with"], why:"By plus transport takes no article: by bus, by train, by car. Add the and it changes: on the bus. The article and the preposition travel together."},
    {k:"Phrasal verbs", q:"Look ___! There's a car coming.", o:["out","up","after","over"], why:"Look out means watch for danger. Look up is search; look after is care for; look over is check."},
    {k:"Quantifiers", q:"We've got ___ eggs left. Can you get some?", o:["no","none","any","some"], why:"No is the determiner, sitting in front of eggs. None is the pronoun, standing alone: we've got none."},
    {k:"Spot the particle", q:"Turn the lights off.", ask:"Which word is a particle?", spot:true, o:["off","the","turn","lights"], why:"Off belongs to turn: a phrasal verb particle. Particles can hop over the object: turn off the lights, turn the lights off. Prepositions can't."},
    {k:"Other languages", q:"German: Das ist ja toll!", ask:"What does ja add?", o:["surprise","yes","a question","doubt"], why:"As a modal particle, ja doesn't mean yes: it adds surprise or 'as we both know'. Roughly: well, that's great! German is full of these little flavour words."} ],
  // Wed
  [ {k:"Demonstratives", q:"Can you pass me ___ books over there?", o:["those","these","them","that"], why:"Those for plural things further away, these for close by. Them books is widespread in dialect, but those is standard."},
    {k:"Phrasal verbs", q:"We ran ___ an old friend in town.", o:["into","over","up","off"], why:"Run into is meet by chance. Run over is knock down; run up is a bill; run off is escape."},
    {k:"Quantifiers", q:"Don't worry, I've got ___ money for both of us.", o:["enough","many","few","several"], why:"Enough works with countables and uncountables alike. Many, few and several only go with things you can count."},
    {k:"Dialect", q:"Lancashire: \"___ kid's coming round later.\" (my brother)", o:["Our","Me","Us","Them"], why:"Our kid means my brother or sister in Lancashire and Manchester. Our is a possessive determiner, even with just one speaker. Me kid is heard too, but our kid is the classic."},
    {k:"Other languages", q:"Japanese: Sushi ___ tabemasu. (I eat sushi.)", o:["o","ka","ni","de"], why:"O marks the object, the thing being eaten. It's written with the old kana for wo. Ni marks a destination; de, a place where things happen."} ],
  // Thu
  [ {k:"Articles", q:"We drove right through ___ Netherlands.", o:["the","(nothing)"], why:"Plural names take the: the Netherlands (the low lands), the Philippines, the Hebrides. So do names with a common noun in: the United Kingdom."},
    {k:"Phrasal verbs", q:"The match was called ___ because of the snow.", o:["off","out","up","in"], why:"Call off is cancel. Call up is phone or summon to the army; call in is visit or bring in help; call out is challenge."},
    {k:"Quantifiers", q:"___ of the twins got a present.", o:["Each","Every","Either","All"], why:"Each of works; every of doesn't (you'd need every one of). Each also suits just two; every needs three or more."},
    {k:"Little words, big jobs", q:"\"He's got a new car, innit.\"", ask:"Here, innit stands in for…", o:["hasn't he","isn't it","isn't he","in it"], why:"Innit began as isn't it, but in London speech it became an all-purpose tag that fits any sentence. Here it does the job of hasn't he."},
    {k:"Other languages", q:"Mandarin: Wǒ hěn hǎo, nǐ ___? (I'm fine, and you?)", o:["ne","ma","le","ba"], why:"Ne asks what about…? Ma needs a full yes/no statement before it; ba suggests or softens (let's…)."} ],
  // Fri
  [ {k:"Other languages", q:"German aufstehen means to get up. Ich stehe um sieben ___. (I get up at seven.)", o:["auf","an","ab","aus"], why:"The auf splits off and goes to the end, just as up carries the meaning in get up. Without it, ich stehe just means I stand."},
    {k:"Phrasal verbs", q:"I can't put ___ with that noise any longer.", o:["up","off","out","down"], why:"Put up with means tolerate: a three-part phrasal verb, two particles and all. Without the with, put up means give someone a bed."},
    {k:"Quantifiers", q:"There's ___ room in the car for one more.", o:["enough","plenty","many","several"], why:"Enough goes straight before a noun. Plenty needs of in standard English (plenty of room); plenty room is heard in Scotland and the US."},
    {k:"Spot the determiner", q:"Both teams played well.", ask:"Which word is the determiner?", spot:true, o:["Both","well","played","teams"], why:"Both goes in front of teams, so it's a determiner. Well is an adverb here, telling you how they played."},
    {k:"Other languages", q:"Welsh: ___ welais i'r ffilm. (I saw the film.) South Wales starts with…", o:["Fe","Yn","Yr","Ac"], why:"Fe (and mi in the North) is an affirmative particle: it just marks a positive statement and means nothing on its own. It softens the verb too: gwelais becomes welais."} ],
  // Sat
  [ {k:"Articles", q:"I had ___ breakfast at seven.", o:["(nothing)","the","a"], why:"Meals in general take no article: have breakfast, have lunch. Add a word and it changes: a big breakfast, the breakfast at the hotel."},
    {k:"Phrasal verbs", q:"She takes ___ her mum: same laugh, same temper.", o:["after","to","up","over"], why:"Take after is resemble a parent or relative. Take to is start to like; take up is start a hobby; take over is seize control."},
    {k:"Phrasal verbs", q:"Which of these is NOT natural English?", o:["Turn off it.","Turn it off.","Turn off the light.","Turn the light off."], why:"A particle can hop over a noun (turn the light off) but a pronoun must go first: turn it off, never turn off it. German goes further and sends its particle to the end of the clause every time."},
    {k:"Dialect", q:"Scotland: \"See ___ hill?\"", ask:"Yon hill means…", o:["that one over there","this one here","the young one","any old one"], why:"Yon is an old demonstrative, a third one beyond this and that: something away over there. It survives in standard English as yonder."},
    {k:"Other languages", q:"Japanese: Ashita wa yasumi desu ___! (Tomorrow's a day off, you know!)", o:["yo","ne","ka","no"], why:"Yo marks news for the listener: I'm telling you. Ne would ask them to agree; ka would make it a question."} ],
  // Sun (boss)
  [ {k:"Sunday boss", q:"___ a few people came: the hall was packed.", o:["Quite","Very","Too","So"], why:"Quite a few means lots, not a few. English is odd like that: a good few means plenty too."},
    {k:"Sunday boss", q:"The campfire went ___ in the rain.", o:["out","off","down","over"], why:"Fires and lights go out; alarms and bombs go off. Food goes off too, but fires never do."},
    {k:"Sunday boss", q:"There's ___ reason to worry.", o:["no","not","none","any"], why:"No is the determiner: no reason. Not needs an article (there's not a reason); none stands alone; any needs a negative (there isn't any reason)."},
    {k:"Sunday boss", q:"German: Der Zug fährt um acht ___. (The train leaves at eight.)", o:["ab","an","aus","auf"], why:"Abfahren is depart and ankommen is arrive. The little prefix leaves its verb and ends the sentence, so you have to wait till the last word to find out what the train is doing."},
    {k:"Sunday boss", q:"German: Komm mal her!", ask:"What does mal do?", o:["softens it","means time","means twice","makes it past"], why:"Mal, short for einmal (once), softens a command: just come here a sec. Without it, Komm her! sounds sharper."} ]
];
