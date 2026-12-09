// Oxen: a daily game of English's leftover endings (traditional grammar's "accidents" or accidence:
// number, case, gender, tense, mood, voice). Old plurals, strong verbs, the subjunctive, blond and blonde,
// and how other languages kept what English lost.
// DAYS run Monday first; WD in index.html lines them up with the real weekday.
// Mon-Wed gentle, Thu-Sat every wrong option tempting, Sunday = boss day.
// Round fields: k = category, q = sentence (___ for a gap) or question, ask = question shown under q,
// o = options (answer first; shuffled per day), also = other options that also score, why = shown after answering.

const DAYS = [
  // ===== Week 1 =====
  // Mon
  [ {k:"Odd plurals", q:"One mouse, two ___.", o:["mice","mouses","meese","mousen"], why:"Mouse to mice changes the vowel, like goose to geese and foot to feet: an Old English pattern called i-mutation."},
    {k:"Strong verbs", q:"Yesterday she ___ in the choir.", o:["sang","sung","singed","sing"], why:"Sing, sang, sung: strong verbs change their vowel instead of adding -ed. Singed is from singe, to scorch."},
    {k:"Mood", q:"If I ___ you, I'd take the job.", o:["were","was","am","be"], also:["was"], why:"If I were is the subjunctive, for things that aren't true. If I was is everyday speech, so both score."},
    {k:"Gender", q:"Ships are traditionally called…", o:["she","he","it","they"], why:"Sailors have called ships she for centuries. The shipping paper Lloyd's List switched to it in 2002."},
    {k:"Leftover endings", q:"The 's in Mum's car comes from…", o:["an old -es ending","his (Mum his car)","a French ending","a printing error"], why:"Old English marked possession with -es: cyninges, the king's. The apostrophe stands for the lost e. The idea that it's short for his is a myth."} ],
  // Tue
  [ {k:"Odd plurals", q:"One child, two ___.", o:["children","childs","childer","childen"], why:"Children is a double plural: the old plural was childer (still heard in the North), and -en was added on top."},
    {k:"Strong verbs", q:"I've ___ a letter to the council.", o:["written","wrote","writed","writ"], why:"Write, wrote, written. I've wrote is common in dialect, but standard English keeps the -en form after have."},
    {k:"Gender", q:"She's engaged to my brother. She's his ___.", o:["fiancée","fiancé","fiance","finance"], why:"French marks the woman with an extra e: fiancé for a man, fiancée for a woman. English kept both."},
    {k:"Pairs", q:"___ of my parents came to the show.", o:["Both","All","Every","Several"], why:"Both is for exactly two. Old English had special pair pronouns too: wit (we two) and git (you two). Grammarians call that the dual."},
    {k:"Other languages", q:"Latin changes a noun's ending for each job it does in the sentence. These forms are called…", o:["cases","tenses","moods","voices"], why:"Cases: nominative for the subject, accusative for the object and so on. English keeps a few in pronouns: I and me, who and whom."} ],
  // Wed
  [ {k:"Odd plurals", q:"One goose, two ___.", o:["geese","gooses","geeses","goosen"], why:"Geese, by the same vowel change as mice and feet. But one mongoose, two mongooses: it was never a goose."},
    {k:"Strong verbs", q:"Last week we ___ a half marathon.", o:["ran","run","runned","ranned"], why:"Run, ran, run. We run it last week is heard in dialect, but standard English uses ran."},
    {k:"Mood", q:"God ___ the King.", o:["save","saves","saved","saving"], why:"Save is subjunctive here, a wish: may God save the King. That's why there's no -s."},
    {k:"Leftover endings", q:"Whom is the object form of who. Which pair works the same way?", o:["he and him","this and that","a and an","good and well"], why:"He and him, she and her, they and them, who and whom: English's last case endings, all in pronouns."},
    {k:"Gender", q:"Blond or blonde: traditionally, which is used for a man?", o:["blond","blonde"], why:"Like fiancé, it comes from French, with an extra e for a woman. Many now use blond for everyone, especially in American English."} ],
  // Thu
  [ {k:"Odd plurals", q:"One ox, two ___.", o:["oxen","oxes","oxi","ox"], why:"Oxen is the last unchanged survivor of the Old English -en plural. Shoes were once shoon, and eyes were eyen."},
    {k:"Strong verbs", q:"The diver ___ into the pool.", o:["dived","dove"], also:["dove"], why:"Dived is traditional and British; dove grew up in American English, by analogy with drive and drove. Both score."},
    {k:"Mood", q:"I insist that he ___ on time.", o:["be","is","was","being"], also:["is"], why:"That he be is the subjunctive, common in American English. British English often says that he is (or should be). Both score."},
    {k:"Gender", q:"In old-fashioned usage, a female hero is a…", o:["heroine","heroess","herine","heroette"], why:"Heroine, from Greek. Female forms like actress and stewardess are fading in favour of one word for everyone."},
    {k:"Other languages", q:"Arabic has singular, plural and a special form for exactly two. It's called the…", o:["dual","double","pair","twin"], why:"The dual: kitāb is a book, kitābān two books, kutub books. English lost its dual over a thousand years ago."} ],
  // Fri
  [ {k:"Odd plurals", q:"One cactus, two ___.", o:["cacti","cactuses","cactusses","cactae"], also:["cactuses"], why:"Cacti keeps the Latin plural; cactuses is the English one. Both are fine, so both score."},
    {k:"Strong verbs", q:"Wrought, as in wrought iron, is the old past tense of…", o:["work","wring","write","wreak"], why:"Work once had a strong past: wrought. It survives in wrought iron and in Samuel Morse's first telegraph message, What hath God wrought."},
    {k:"Leftover endings", q:"The -ce in once, twice and thrice is a leftover…", o:["s ending, meaning of","plural ending","past-tense ending","French spelling"], why:"Once was ones: the old -es ending (as in the king's) used to make adverbs. The -ce spelling just keeps the s sound hissing. Nowadays and always kept the s."},
    {k:"Pairs", q:"Either and neither are, strictly, for…", o:["two things","three or more","any number","people only"], why:"Like both, they're made for pairs. For more than two, the words are any and none."},
    {k:"Mood", q:"Long ___ the King!", o:["live","lives","lived","living"], why:"Live is subjunctive, a wish: may he live long. Hence no -s."} ],
  // Sat
  [ {k:"Odd plurals", q:"Kine is the old plural of…", o:["cow","king","kin","kind"], why:"Cow had the plural ky, and -en was later added: kine. Like children, a double plural."},
    {k:"Strong verbs", q:"The fox ___ into the henhouse.", o:["sneaked","snuck"], also:["snuck"], why:"Sneaked is traditional. Snuck appeared in American English in the 1800s and keeps spreading: a rare verb going strong rather than weak. Both score."},
    {k:"Voice", q:"\"The cake was eaten by the dog.\"", ask:"This sentence is…", o:["passive","active","subjunctive","plural"], why:"Passive voice: the thing that something happened to (the cake) is the subject. Active would be the dog ate the cake."},
    {k:"Mood", q:"Which phrase is a leftover of the subjunctive?", o:["come what may","come in","come on","come off it"], why:"Come what may: let whatever may come, come. So be it and be that as it may are others."},
    {k:"Other languages", q:"About how many noun cases does Finnish have?", o:["15","4","2","40"], why:"Fifteen. Talo is house, talossa in the house, talosta out of the house, talolle onto the house… English nouns manage two."} ],
  // Sun (boss)
  [ {k:"Sunday boss", q:"One octopus, two ___.", o:["octopuses","octopi","octopodes"], also:["octopodes"], why:"Octopus is Greek, not Latin, so octopi is a mock-Latin plural. Octopuses is standard; octopodes is the Greek one, beloved of pedants. Those two score."},
    {k:"Sunday boss", q:"She's ___ her bike to work for years.", o:["ridden","rode","rided","rid"], why:"Ride, rode, ridden. Has rode is common in speech but not in standard English."},
    {k:"Sunday boss", q:"I wish it ___ Friday.", o:["were","was","is","be"], also:["was"], why:"Wishes take the subjunctive were. I wish it was is everyday speech, so both score."},
    {k:"Sunday boss", q:"One mongoose, two ___.", o:["mongooses","mongeese"], why:"Mongoose comes from Marathi mangūs and has nothing to do with geese, so mongooses."},
    {k:"Sunday boss", q:"Old English had the pronouns wit and git. They meant…", o:["we two and you two","wit and humour","you and me forever","yes and no"], why:"The dual pronouns: wit, we two, and git, you two. Both had gone by about 1300. Today's git is a different word."} ],

  // ===== Week 2 =====
  // Mon
  [ {k:"Odd plurals", q:"One foot, two ___.", o:["feet","foots","feets","footen"], why:"Feet, by the same vowel change as geese and teeth."},
    {k:"Strong verbs", q:"The church bell ___ at noon.", o:["rang","rung","ringed","rang'd"], why:"Ring, rang, rung. Ringed is from the other ring, a circle: the date was ringed in red."},
    {k:"Mood", q:"If need ___, I'll drive you myself.", o:["be","is","are","been"], why:"If need be is a fossil of the subjunctive: be with no ending, for something that may or may not happen."},
    {k:"Gender", q:"Which word do many women in British theatre now prefer for themselves?", o:["actor","actress","actrix","acteur"], why:"Actor, for everyone. Some awards still have best actress categories."},
    {k:"Leftover endings", q:"The -en on golden and woollen turns a noun into…", o:["an adjective","a plural","a past tense","a verb"], why:"An old adjective ending: golden, woollen, wooden, earthen. Not to be confused with the -en of oxen."} ],
  // Tue
  [ {k:"Odd plurals", q:"One sheep, two ___.", o:["sheep","sheeps","sheepen","shoop"], why:"Sheep, deer and often fish have no plural ending: a leftover of a group of Old English nouns that never took one."},
    {k:"Strong verbs", q:"She ___ the ball over the fence.", o:["threw","throwed","thrown","threwed"], why:"Throw, threw, thrown. Throwed is heard in dialect and from small children working out the rules."},
    {k:"Number", q:"The news ___ good today.", o:["is","are"], why:"News looks plural but is singular now. In the 1800s, the news are was common."},
    {k:"Leftover endings", q:"Whose is the possessive of…", o:["who","what","why","whom"], why:"Who plus the old -s possessive ending. It works for things too: a house whose roof leaks."},
    {k:"Other languages", q:"German has der, die and das. How many genders do its nouns have?", o:["three","two","one","four"], why:"Three: masculine, feminine and neuter. Das Mädchen (the girl) is neuter, because words ending -chen always are."} ],
  // Wed
  [ {k:"Odd plurals", q:"One louse, two ___.", o:["lice","louses","lices","lousen"], why:"Lice, like mice: the same vowel change."},
    {k:"Strong verbs", q:"The dog has ___ the postman.", o:["bitten","bit","bited","bote"], why:"Bite, bit, bitten. Has bit is heard in dialect, but the standard form keeps the -en."},
    {k:"Mood", q:"I'd rather you ___ tell her yet.", o:["didn't","don't","won't","not"], why:"After I'd rather, English uses a past form for the present: a ghost of the old subjunctive."},
    {k:"Leftover endings", q:"Thou sayest, he saith. What did the -th of saith turn into?", o:["-s","-ed","-ing","-en"], why:"He saith became he says. The -th was Southern and the -s was Northern, and the North won."},
    {k:"Voice", q:"Which of these is active?", o:["The dog chased the cat.","The cat was chased.","The cat was chased by the dog.","The cat got chased."], why:"In the active, the doer (the dog) is the subject. The other three are all passive."} ],
  // Thu
  [ {k:"Odd plurals", q:"Members of a church or guild are traditionally the…", o:["brethren","brothers","brotheren","brethers"], why:"Brethren is another double plural: a vowel change plus -en. Ordinary brothers took the -s."},
    {k:"Strong verbs", q:"He ___ his shirt on the line to dry.", o:["hung","hanged"], why:"Hung for things; hanged is kept for executions."},
    {k:"Mood", q:"It's vital that she ___ told today.", o:["be","is","was","been"], also:["is"], why:"That she be told is the subjunctive; that she is told is common in British English. Both score."},
    {k:"Gender", q:"Widower is unusual because…", o:["the man's word is built on the woman's","it's French","it has no plural","it's Old Norse"], why:"Usually the female word is built on the male (actor, actress). Widow came first, and widower was made from it."},
    {k:"Other languages", q:"How many cases do Russian nouns have?", o:["six","three","nine","two"], why:"Six: nominative, accusative, genitive, dative, instrumental and prepositional."} ],
  // Fri
  [ {k:"Odd plurals", q:"Dice is the plural of…", o:["die","dye","dick","dicer"], why:"One die, two dice, as in the die is cast. Today dice is often used for one as well."},
    {k:"Strong verbs", q:"I ___ the whole cake. Sorry.", o:["ate","eated","eaten","eat"], why:"Eat, ate, eaten. In Britain ate is often said et."},
    {k:"Leftover endings", q:"The -st in thou knowest marks…", o:["you, said to one person","the past","a plural","the future"], why:"Thou took its own ending: thou knowest, thou art. When thou died out, so did -st."},
    {k:"Number", q:"Traditionally, data is the plural of…", o:["datum","date","datus","dato"], why:"Datum, Latin for a thing given. Today data is usually treated as singular: the data is clear."},
    {k:"Strong verbs", q:"Help once had a strong past. The King James Bible says He hath ___ his servant Israel.", o:["holpen","helpen","halp","helpt"], why:"Holpen. Help went weak (helped), but the old form survives in the Bible and some dialects."} ],
  // Sat
  [ {k:"Odd plurals", q:"One criterion, two ___.", o:["criteria","criterions","criterias","criterium"], why:"Criterion is Greek, so its plural is criteria. A criteria for one is common but still frowned on."},
    {k:"Strong verbs", q:"He ___ to finish first.", o:["strove","strived","strave","strivened"], also:["strived"], why:"Strove is the strong past; strived is the regular one. Both are standard, so both score."},
    {k:"Mood", q:"\"Suffice it to say, we lost.\"", ask:"What mood is suffice?", o:["subjunctive","passive","imperative","plural"], why:"Subjunctive: let it suffice to say. No -s on the verb gives it away."},
    {k:"Gender", q:"Old English wīf (woman, wife) was grammatically…", o:["neuter","feminine","masculine","plural"], why:"Neuter, like German das Weib. Grammatical gender had little to do with who or what a thing was."},
    {k:"Other languages", q:"Welsh plu means feathers; pluen means one feather. The singular is…", o:["longer","shorter","the same","Latin"], why:"Longer: Welsh adds an ending to make one. Coed is trees and coeden one tree. Linguists call it a singulative."} ],
  // Sun (boss)
  [ {k:"Sunday boss", q:"The plural of mother-in-law is…", o:["mothers-in-law","mother-in-laws","mother-ins-law","mothers-in-laws"], why:"The plural goes on the main word: mothers-in-law, like passers-by and attorneys general."},
    {k:"Sunday boss", q:"He ___ his shoes for the interview.", o:["shined","shone"], why:"With an object it's shined (he shined his shoes); without one it's shone (the sun shone)."},
    {k:"Sunday boss", q:"Which of these is NOT a real plural?", o:["phenomenas","phenomena","bacteria","alumni"], why:"Phenomena is already plural (one phenomenon), so phenomenas doubles it up."},
    {k:"Sunday boss", q:"The Ye in Ye Olde Tea Shoppe was pronounced…", o:["the","yee","yay","you"], why:"The: the y stands in for the old letter thorn, þ, which made the th sound. Early printers used y because their type had no thorn."},
    {k:"Sunday boss", q:"How many cases do modern English nouns have, by most counts?", o:["two","none","four","six"], why:"Two: plain (dog) and possessive (dog's). Pronouns keep a third: I, me and my."} ]
];
