// Thee: a daily pronouns game. 5 rounds a day: I or me, who or whom, thou and thee, youse and tha,
// dummy it, the royal we, and pronouns in other languages (tu/vous, kita/kami, dropped pronouns, 她).
// DAYS run Monday first; WD in index.html lines them up with the real weekday.
// Mon-Wed gentle, Thu-Sat every wrong option tempting, Sunday = boss day.
// Round fields: k = category, q = sentence (___ for a gap) or question, ask = question shown under q,
// spot = true to highlight the answer inside q once answered, o = options (answer first; shuffled per day),
// also = other options that also score, why = shown after answering.

const DAYS = [
  // ===== Week 1 =====
  // Mon
  [ {k:"I or me", q:"Mum gave the tickets to my brother and ___.", o:["me","I","myself","mine"], why:"Take away my brother and: Mum gave the tickets to me. After a preposition like to, it's me."},
    {k:"Thou and thee", q:"In Shakespeare's day, which word did you use to a close friend, a child or a servant, but never to a lord?", o:["thou","you","ye","one"], why:"Thou was the singular, familiar form; you was plural and polite. Calling a superior thou was cheeky, or an insult."},
    {k:"Reflexives", q:"I cut ___ shaving this morning.", o:["myself","me","I","mine"], why:"When the doer and the one it's done to are the same person, English uses a reflexive: myself, yourself, themselves."},
    {k:"Spot the pronoun", q:"Somebody left the gate open.", ask:"Which word is the pronoun?", spot:true, o:["Somebody","left","gate","open"], why:"Somebody is an indefinite pronoun: it stands for a person without saying who. So are anyone, nothing and everything."},
    {k:"Other languages", q:"French: which you would you use to your new boss?", o:["vous","tu","il","on"], why:"Vous is polite (and plural); tu is for friends, family, children and pets. Linguists call it the T–V distinction, after Latin tu and vos."} ],
  // Tue
  [ {k:"Possessives", q:"That coat isn't mine, it's ___.", o:["hers","her's","her","she's"], why:"Possessive pronouns never take an apostrophe: hers, ours, yours, theirs, its. She's means she is."},
    {k:"Dialect", q:"Liverpool, Glasgow, Dublin: \"Are ___ coming to the match?\" (you lot)", o:["youse","thee","yon","one"], why:"Youse fills a gap: standard English lost its plural you when thou died out. Irish English spread it to Liverpool and Glasgow."},
    {k:"Generic pronouns", q:"\"They drive on the left in Japan.\"", ask:"Who are they?", o:["people in general","a particular group","the speaker","the police"], why:"Generic they means people in general, no one in particular. Generic you works the same way: you can't get decent bread round here."},
    {k:"Relatives", q:"That's the man ___ car got towed.", o:["whose","who's","who","which"], why:"Whose is the possessive. Who's always means who is or who has."},
    {k:"Other languages", q:"Spanish: Tengo hambre. (I'm hungry.)", ask:"Where's the I?", o:["it's dropped","it's tengo","it's hambre","there's no word for I"], why:"Spanish usually drops subject pronouns: the -o ending on tengo already says it's me. Yo tengo hambre adds weight: I'm hungry (never mind you)."} ],
  // Wed
  [ {k:"I or me", q:"In a formal letter: \"Sam and ___ would like to thank you.\"", o:["I","me","myself","us"], why:"It's the subject, so I. Me and Sam is fine in chat, but formal writing wants Sam and I. Myself as a posh-sounding I is common but frowned on."},
    {k:"Thou and thee", q:"Which pronoun started out as plural only?", o:["you","thou","he","she"], why:"You (and ye) were plural; thou was singular. Using plural you to one person began as a mark of respect, like French vous, then took over completely."},
    {k:"Reciprocals", q:"The twins always help ___ with their homework.", o:["each other","themselves","theirselves","them"], why:"Each other is the reciprocal pronoun: each twin helps the other. Help themselves would mean each does their own."},
    {k:"Dummy pronouns", q:"\"It's raining.\"", ask:"What does it stand for?", o:["nothing","the weather","the sky","the rain"], why:"This it is a dummy pronoun: English needs a subject, so it fills the slot. It refers to nothing at all. Italian just says piove."},
    {k:"Other languages", q:"German, to your new neighbour: Wie heißen ___? (What's your name?)", o:["Sie","du","ihr","er"], why:"Sie, with a capital S, is the polite you, and it's the same word as they. Du is for friends; ihr is you lot, informally."} ],
  // Thu
  [ {k:"Who or whom", q:"To ___ it may concern.", o:["whom","who","which","whoever"], why:"After a preposition, the formal object form is whom. It survives mostly in set phrases like this; in speech, who has taken over (who did you give it to?)."},
    {k:"Dialect", q:"Yorkshire: \"Tha knows.\"", ask:"Tha is…", o:["you","that","they","the"], why:"Tha is thou, still alive in Yorkshire and parts of Lancashire: tha knows means you know. Thee is its object form: I'll tell thee."},
    {k:"Reflexives", q:"Work email: \"Please send any questions to ___.\"", o:["me","myself","I","mine"], why:"Myself needs an I earlier in the sentence (I'll do it myself). Using it for plain me sounds formal, but it's widely frowned on."},
    {k:"Spot the pronoun", q:"Ours is the red one.", ask:"Which of these is a pronoun?", spot:true, o:["one","red","the","is"], why:"One here is a prop-word, standing in for a noun (the red car). Ours is a pronoun too. Our, in our car, would be a determiner."},
    {k:"Other languages", q:"Indonesian has two words for we. Kita means…", o:["you and me","them and me","only me","you lot"], why:"Kita is inclusive we: it takes in the person you're talking to. Kami is exclusive: us, but not you. English can't make the difference."} ],
  // Fri
  [ {k:"I or me", q:"On the phone: \"It was ___ who rang earlier.\"", o:["I","me","myself","mine"], also:["me"], why:"Strict grammar wants It was I, after the verb be. Almost everyone says it was me, and has for centuries. Both score."},
    {k:"Thou and thee", q:"Quakers kept saying thee and thou long after everyone else. Why?", o:["equality","to sound posh","to be rude","it was local"], why:"You had become the respectful form for superiors. Quakers held that everyone was equal before God, so they called everyone thee, lords and judges included."},
    {k:"Who or whom", q:"___ did you invite?", o:["Who","Whom","Whose","Which"], also:["Whom"], why:"Formally it's whom (you invited whom?). In everyday speech who is standard, and whom can sound stiff. Both score."},
    {k:"The royal we", q:"\"We are not amused.\" Using we to mean yourself is called…", o:["nosism","egotism","plurality","royalese"], why:"From Latin nos, we. The royal we, the editorial we and the nurse's how are we today? are all nosism. Queen Victoria probably never said it."},
    {k:"Other languages", q:"Japanese: to say you to your teacher, you'd usually…", o:["use their title","say anata","say kimi","say omae"], why:"Japanese avoids you with superiors: you'd say sensei. Anata can sound distant, kimi is for juniors, and omae is rough."} ],
  // Sat
  [ {k:"I or me", q:"Between you and ___, he's leaving.", o:["me","I","myself","us"], also:["I"], why:"After between, the standard form is me. But between you and I is old: Shakespeare has 'all debts are cleared between you and I' in The Merchant of Venice. Both score."},
    {k:"Dialect", q:"North of England: \"Give ___ a kiss.\" (meaning me)", o:["us","we","our","they"], why:"Us for me is widespread in the North and beyond: give us a hand. Standard English does it too, inside let's (let us)."},
    {k:"Singular they", q:"Someone's left ___ umbrella on the train.", o:["their","his","her","its"], why:"Singular they for an unknown person goes back to the 1300s: Chaucer, Shakespeare and Jane Austen all used it. Older grammar books insisted on his."},
    {k:"Relatives", q:"This is the house ___ Jack built.", o:["that","who","whom","whose"], why:"That (or which) for things; who and whom for people. That's why the nursery rhyme says the house that Jack built."},
    {k:"Other languages", q:"Mandarin tā means he, she or it. The written she, 她, only appeared around…", o:["1920","1820","1620","1220"], why:"Spoken Mandarin still has the one sound, tā. The poet Liu Bannong championed 她, with the woman radical 女, around 1920."} ],
  // Sun (boss)
  [ {k:"Sunday boss", q:"She's taller than ___.", o:["me","I"], also:["I"], why:"Than I (am) is the traditional rule, treating than as a conjunction. Than me is normal speech and widely accepted. Both score."},
    {k:"Sunday boss", q:"Give the prize to ___ finishes first.", o:["whoever","whomever","who","whom"], why:"The pronoun is the subject of finishes, so whoever, even straight after to. Whomever here is a classic over-correction."},
    {k:"Sunday boss", q:"He's an old friend of ___.", o:["mine","me","my","myself"], why:"The double possessive: a friend of mine. Oddly, a picture of me and a picture of mine mean different things."},
    {k:"Sunday boss", q:"\"That's the lad who I don't know where he lives.\" Which word would standard English cut?", o:["he","who","where","lad"], why:"That extra he is a resumptive pronoun: it fills a gap standard grammar leaves empty. Common in speech, and standard in Arabic and Hebrew."},
    {k:"Sunday boss", q:"Japanese has several words for I. Boku is used mostly by…", o:["boys and men","women","royalty","children only"], why:"Boku is a casual I used mostly by boys and men. Watashi is neutral and polite, ore rough and macho, atashi soft and mostly female."} ],

  // ===== Week 2 =====
  // Mon
  [ {k:"I or me", q:"Can you come to the shops with Dad and ___?", o:["me","I","myself","mine"], why:"Drop Dad and: come with me. After with, it's me, however many people come first."},
    {k:"Possessives", q:"The dog wagged ___ tail.", o:["its","it's","his","their"], also:["his"], why:"Its, with no apostrophe, is the possessive. Plenty of owners would say his (or her) for their own dog, so his scores too."},
    {k:"Reflexives", q:"The children made the cake all by ___.", o:["themselves","theirselves","them","themself"], why:"Themselves is standard. Theirselves is heard in dialect but not in writing; themself is used for one person whose gender isn't given."},
    {k:"Spot the pronoun", q:"Nobody knows the answer.", ask:"Which word is the pronoun?", spot:true, o:["Nobody","knows","the","answer"], why:"Nobody is a negative indefinite pronoun. The is a determiner: it goes with answer rather than standing in for it."},
    {k:"Other languages", q:"Which language usually leaves out the I in I'm hungry?", o:["Italian","English","French","German"], why:"Italian, like Spanish: Ho fame. The verb ending shows who. English, French and German all need the pronoun."} ],
  // Tue
  [ {k:"Thou and thee", q:"Thee is to thou as me is to…", o:["I","my","mine","you"], why:"Thou was the subject (thou art), thee the object (I love thee), just like I and me. Thy and thine were the possessives."},
    {k:"Relatives", q:"My sister, ___ lives in Leeds, is a nurse.", o:["who","which","whom","whose"], why:"Who for people, which for things. Whom would only work as an object: my sister, whom you met."},
    {k:"Question words", q:"___ is your favourite colour?", o:["What","Which","Who","Whose"], also:["Which"], why:"What is the usual choice. Which works too when you're thinking of a set to pick from, and British speakers often use it here. Both score."},
    {k:"Dialect", q:"Ireland: \"Are ___ all right there?\" (you lot)", o:["ye","thee","they","one"], why:"Ye, the old plural you, never died out in Ireland. Yous and youse are heard there too."},
    {k:"Other languages", q:"French: On y va!", ask:"What does it mean?", o:["Let's go!","One goes there.","He's going.","Go away!"], why:"On began as a generic one, but in speech it has largely replaced nous (we). On y va: let's go."} ],
  // Wed
  [ {k:"We or us", q:"___ Brits love a queue.", o:["We","Us","Our","Ours"], why:"It's the subject, so we. Us Brits is very common in speech, though: test it by dropping Brits (we love a queue)."},
    {k:"Generic pronouns", q:"\"You can't get good bread round here.\"", ask:"Who's you?", o:["anyone","the listener","the speaker only","the baker"], why:"Generic you means anyone at all. The posh version is one: one can't get good bread."},
    {k:"Reflexives", q:"The Queen ___ opened the bridge.", o:["herself","her","she","hers"], why:"Here herself is emphatic, not reflexive: the Queen in person, not a stand-in."},
    {k:"Spot the pronoun", q:"Everyone enjoyed themselves.", ask:"Which word is the reflexive pronoun?", spot:true, o:["themselves","Everyone","enjoyed"], why:"Themselves points back to everyone. Everyone is a pronoun too, but an indefinite one."},
    {k:"Other languages", q:"Vietnamese speakers often swap I and you for…", o:["family words","numbers","colour words","nothing at all"], why:"Speakers pick kinship words by age and status: anh (older brother), chị (older sister), em (younger sibling), even with strangers."} ],
  // Thu
  [ {k:"Who or whom", q:"The woman ___ I met in Paris was a poet.", o:["whom","who","which","whose"], also:["who"], why:"Formally whom (I met her). Who is normal in speech, and leaving it out is most natural of all: the woman I met. Who and whom both score."},
    {k:"Thou and thee", q:"Shakespeare: \"Shall I compare thee to a summer's day?\" Why thee, not thou?", o:["it's the object","it's more polite","it's plural","it scans better"], why:"Thee is the object, like me. The next line switches to the subject form: Thou art more lovely and more temperate."},
    {k:"Possessives", q:"Is this pen ___ or mine?", o:["yours","your's","your","you're"], why:"Yours, no apostrophe, like ours and theirs. You're means you are."},
    {k:"Dialect", q:"Southern US: \"Are ___ coming?\" (you lot)", o:["y'all","thee","thou","one"], why:"Y'all, from you all, gives English back its plural you. Pittsburgh has yinz, from you ones."},
    {k:"Other languages", q:"German sie can mean she, they, or (with a capital)…", o:["polite you","it","we","he"], why:"One word, three jobs: sie is she or they, and Sie is polite you. The verb ending and the capital letter sort it out."} ],
  // Fri
  [ {k:"I or me", q:"Neither he nor ___ knew the answer.", o:["I","me","myself","mine"], why:"Both are subjects of knew, so I. Test it: I knew the answer, not me knew."},
    {k:"Dummy pronouns", q:"\"There's a fox in the garden.\"", ask:"What is there doing?", o:["filling the subject slot","pointing at a place","meaning their","asking a question"], why:"This there, like dummy it, just fills the subject slot so the sentence can say something exists. The fox is the real subject."},
    {k:"Prop-words", q:"I'd like the blue ___, please.", o:["one","it","that","them"], why:"One is English's prop-word: it props up an adjective when the noun's understood (the blue one, the big ones)."},
    {k:"The royal we", q:"Nurse: \"And how are ___ feeling today?\" (meaning you)", o:["we","us","you","they"], why:"The nurse's we, also called the patronising we, is a kind of nosism: we used for someone else, to sound caring."},
    {k:"Other languages", q:"Tok Pisin (Papua New Guinea) has yumi and mipela, both meaning we. Yumi is…", o:["you and me","them and me","just me","you lot"], why:"Yumi (you + me) is inclusive; mipela (me + fellow) leaves the listener out. English has just the one we."} ],
  // Sat
  [ {k:"Who or whom", q:"___ shall I say is calling?", o:["Who","Whom"], why:"Who is the subject of is calling (who is calling?). Whom here is an over-correction, though you'll hear it in posh receptions."},
    {k:"History", q:"Which pronoun did English borrow from Old Norse?", o:["they","he","she","we"], why:"They, them and their came with the Vikings, replacing Old English hie, which sounded far too much like he."},
    {k:"Dialect", q:"Standard English: \"He's hurt ___.\"", o:["himself","hisself","him","his"], why:"Himself is standard. Hisself is widespread in dialect and arguably more logical: myself, yourself and herself all use the possessive."},
    {k:"Spot the pronoun", q:"Whoever wins gets a cup.", ask:"Which word is the pronoun?", spot:true, o:["Whoever","wins","gets","cup"], why:"Whoever is a relative pronoun with the -ever ending: it means the person who, whoever that turns out to be."},
    {k:"Other languages", q:"Mandarin shénme means what?, but in Nǐ yào shénme ma? it means…", o:["anything","what","nothing","which"], why:"With ma on the end, shénme becomes anything: do you want anything? One word does both jobs."} ],
  // Sun (boss)
  [ {k:"Sunday boss", q:"It's ___ who should apologise.", o:["he","him"], also:["him"], why:"Formal grammar wants he after it's (it is he). It's him is what nearly everyone says. Both score."},
    {k:"Sunday boss", q:"I'm a better cook than ___ is.", o:["he","him"], why:"With is on the end, it has to be he: he is a cook. Than him only works when the sentence stops there."},
    {k:"Sunday boss", q:"Tell me ___ you think is right.", o:["who","whom"], why:"Who is the subject of is right; you think is just slotted in. Whom here is a very common over-correction."},
    {k:"Sunday boss", q:"Is that umbrella ___?", o:["theirs","their's","there's","theres"], why:"Theirs, no apostrophe. There's is there is, and theres isn't a word."},
    {k:"Sunday boss", q:"Which language has a separate we for you and me, and another for them and me?", o:["Tagalog","Spanish","Russian","Welsh"], why:"Tagalog has tayo (inclusive: you and me) and kami (exclusive: not you). Many languages of Asia, Australia and the Pacific make the same split."} ]
];
