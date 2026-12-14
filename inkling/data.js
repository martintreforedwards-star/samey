// Inkling puzzles, by day of the week (Monday first): words first coined in fiction. Saturday leans to science fiction.
// DAYS is a run of whole weeks; the game picks today's weekday, cycling through the weeks.
// Five rounds a day:
//   p = "Who coined it?"  t = the word, h = what it means, c = the writer, o = three wrong writers (same kind of writer), n = note
//   x = "Odd one out"     f = what three share (reads after "The other three are"), w = three words coined in fiction, odd = one that wasn't, n = note
//   m = "Match them"      four [word, book or play] pairs
//   q = "Put in order"    ask = what to order by, i = [word, year] pairs in the RIGHT order, n = note
//   s = "Which book?"     t = the word, c = the book or play it came from, o = three wrong ones (ideally by the same writer or from the same era), n = note
// Only use coinages that are well attested. "Popularised by" isn't "coined by".
const DAYS = [
  /* ---------- Week 1 ---------- */
  /* Mon */ {
    p: {t: "chortle", h: "To chuckle gleefully, a blend of chuckle and snort.", c: "Lewis Carroll", o: ["Edward Lear", "Roald Dahl", "P. G. Wodehouse"], n: "“He chortled in his joy”, in Jabberwocky, from Through the Looking-Glass (1871). Carroll gave us galumph in the same poem."},
    x: {f: "words coined in fiction", w: ["nerd", "yahoo", "scrooge"], odd: "sandwich", n: "Sandwich comes from a real man, the 4th Earl of Sandwich, who liked his meat between two slices of bread."},
    m: [["Big Brother", "Nineteen Eighty-Four"], ["Shangri-La", "Lost Horizon"], ["pandemonium", "Paradise Lost"], ["Lilliputian", "Gulliver's Travels"]],
    q: {ask: "Oldest to newest coinage", i: [["utopia", "1516"], ["Lilliputian", "1726"], ["robot", "1920"], ["metaverse", "1992"]], n: "Thomas More's Utopia is a pun in Greek: “no place”, which sounds like “good place”."},
    s: {t: "gaslighting", c: "Gas Light", o: ["Rebecca", "Jane Eyre", "The Woman in White"], n: "In Patrick Hamilton's 1938 play, a husband dims the gas lights and insists his wife is imagining it. The 1944 film made it famous."}
  },
  /* Tue */ {
    p: {t: "grok", h: "To understand something completely and intuitively.", c: "Robert A. Heinlein", o: ["Isaac Asimov", "Ray Bradbury", "Philip K. Dick"], n: "From Stranger in a Strange Land (1961), where it's a Martian word that literally means “to drink”."},
    x: {f: "words coined in fiction", w: ["robot", "pollyanna", "Svengali"], odd: "meme", n: "Meme was coined by the biologist Richard Dawkins in The Selfish Gene (1976), a work of science, not fiction."},
    m: [["scrooge", "A Christmas Carol"], ["doublethink", "Nineteen Eighty-Four"], ["yahoo", "Gulliver's Travels"], ["freelance", "Ivanhoe"]],
    q: {ask: "Oldest to newest coinage", i: [["pandemonium", "1667"], ["Svengali", "1894"], ["grinch", "1957"], ["muggle", "1997"]], n: "Svengali is the sinister hypnotist in George du Maurier's novel Trilby."},
    s: {t: "Walter Mitty", c: "The Secret Life of Walter Mitty", o: ["Three Men in a Boat", "The Diary of a Nobody", "Lucky Jim"], n: "James Thurber's 1939 story follows a mild man lost in daydreams of heroics. A Walter Mitty is a fantasist."}
  },
  /* Wed */ {
    p: {t: "blatant", h: "Done openly and shamelessly.", c: "Edmund Spenser", o: ["William Shakespeare", "Christopher Marlowe", "John Milton"], n: "Spenser's Blatant Beast in The Faerie Queene (1596) is a monster of slander with a thousand tongues."},
    x: {f: "words coined in fiction", w: ["Catch-22", "Frankenstein", "doublethink"], odd: "boycott", n: "Boycott comes from a real man, Captain Charles Boycott, an Irish land agent shunned by the whole district in 1880."},
    m: [["chortle", "Through the Looking-Glass"], ["Svengali", "Trilby"], ["Pooh-Bah", "The Mikado"], ["grinch", "How the Grinch Stole Christmas!"]],
    q: {ask: "Oldest to newest coinage", i: [["Lilliputian", "1726"], ["scrooge", "1843"], ["nerd", "1950"], ["cyberspace", "1982"]], n: "Gibson first used cyberspace in a 1982 short story, Burning Chrome, then made it famous in Neuromancer."},
    s: {t: "Shangri-La", c: "Lost Horizon", o: ["The Razor's Edge", "A Passage to India", "Kim"], n: "James Hilton's 1933 novel hides the paradise of Shangri-La in a remote Tibetan valley."}
  },
  /* Thu */ {
    p: {t: "freelance", h: "Working for yourself, for different clients.", c: "Walter Scott", o: ["Alexandre Dumas", "Robert Louis Stevenson", "Thomas Malory"], n: "In Ivanhoe (1819), free lances are knights who sell their lances to whoever will pay."},
    x: {f: "words coined in fiction", w: ["muggle", "Lilliputian", "gaslighting"], odd: "brainwashing", n: "Brainwashing came from journalism: a 1950 newspaper article about indoctrination in China."},
    m: [["doublethink", "Nineteen Eighty-Four"], ["metaverse", "Snow Crash"], ["ansible", "Rocannon's World"], ["Svengali", "Trilby"]],
    q: {ask: "Oldest to newest coinage", i: [["utopia", "1516"], ["pandemonium", "1667"], ["yahoo", "1726"], ["scrooge", "1843"]], n: "Swift's Yahoos are brutish humans, ruled by wise talking horses."},
    s: {t: "malapropism", c: "The Rivals", o: ["The School for Scandal", "She Stoops to Conquer", "The Beggar's Opera"], n: "Mrs Malaprop, in Sheridan's The Rivals (1775), mangles long words: “as headstrong as an allegory on the banks of the Nile.” The School for Scandal is Sheridan's too."}
  },
  /* Fri */ {
    p: {t: "pandemonium", h: "Wild uproar and chaos.", c: "John Milton", o: ["William Blake", "John Bunyan", "Christopher Marlowe"], n: "In Paradise Lost (1667), Pandæmonium is the capital of Hell: “all the demons”."},
    x: {f: "words coined in fiction", w: ["grinch", "waldo", "utopia"], odd: "googol", n: "Googol, 1 followed by 100 zeros, was named by a mathematician's nine-year-old nephew, Milton Sirotta."},
    m: [["yahoo", "Gulliver's Travels"], ["gargantuan", "Gargantua and Pantagruel"], ["Big Brother", "Nineteen Eighty-Four"], ["chortle", "Through the Looking-Glass"]],
    q: {ask: "Oldest to newest coinage", i: [["Frankenstein", "1818"], ["chortle", "1871"], ["Svengali", "1894"], ["Shangri-La", "1933"]], n: "Strictly, Frankenstein is the scientist, not the monster."},
    s: {t: "nerd", c: "If I Ran the Zoo", o: ["The Cat in the Hat", "Green Eggs and Ham", "Horton Hears a Who!"], n: "All four are Dr Seuss. The nerd is one of the odd creatures in If I Ran the Zoo (1950)."}
  },
  /* Sat: science fiction */ {
    p: {t: "robotics", h: "The science of building and using robots.", c: "Isaac Asimov", o: ["Arthur C. Clarke", "H. G. Wells", "Karel Čapek"], n: "Asimov used it in his 1941 story Liar!, thinking it was already a word."},
    x: {f: "words coined in fiction", w: ["Lilliputian", "Svengali", "Pooh-Bah"], odd: "spoonerism", n: "Spoonerism comes from a real man, the Reverend William Spooner of Oxford, famous for swapping his sounds."},
    m: [["robot", "R.U.R."], ["cyberspace", "Burning Chrome"], ["thoughtcrime", "Nineteen Eighty-Four"], ["muggle", "Harry Potter and the Philosopher's Stone"]],
    q: {ask: "Oldest to newest science fiction coinage", i: [["credit card", "1888"], ["waldo", "1942"], ["grok", "1961"], ["cyberspace", "1982"]], n: "A waldo, a remote-controlled mechanical hand, is from a Heinlein story."},
    s: {t: "credit card", c: "Looking Backward", o: ["The Time Machine", "Erewhon", "News from Nowhere"], n: "Edward Bellamy's 1888 novel imagines the year 2000, when everyone pays with a card instead of cash."}
  },
  /* Sun */ {
    p: {t: "yahoo", h: "A rough, rude, loutish person.", c: "Jonathan Swift", o: ["Daniel Defoe", "Laurence Sterne", "Henry Fielding"], n: "In Gulliver's Travels (1726), the Yahoos are brutish humans, ruled by wise talking horses called Houyhnhnms."},
    x: {f: "words coined in fiction", w: ["Walter Mitty", "jabberwocky", "Frankenstein"], odd: "silhouette", n: "Silhouette comes from a real man, Étienne de Silhouette, a penny-pinching French finance minister."},
    m: [["Room 101", "Nineteen Eighty-Four"], ["Shangri-La", "Lost Horizon"], ["galumph", "Through the Looking-Glass"], ["gaslighting", "Gas Light"]],
    q: {ask: "Oldest to newest coinage", i: [["pandemonium", "1667"], ["freelance", "1819"], ["pollyanna", "1913"], ["Catch-22", "1961"]], n: "Pollyanna, in Eleanor H. Porter's novel, plays “the glad game”, finding something to be glad about in everything."},
    s: {t: "quark", c: "Finnegans Wake", o: ["Ulysses", "A Portrait of the Artist as a Young Man", "Dubliners"], n: "All four are James Joyce. “Three quarks for Muster Mark!” is in Finnegans Wake (1939); the physicist Murray Gell-Mann borrowed it in 1963."}
  },
  /* ---------- Week 2 ---------- */
  /* Mon */ {
    p: {t: "quixotic", h: "Idealistic in a noble but hopelessly impractical way.", c: "Miguel de Cervantes", o: ["Lope de Vega", "François Rabelais", "Giovanni Boccaccio"], n: "From Don Quixote (1605), the dreamy knight who tilts at windmills. English made the adjective in the 1700s."},
    x: {f: "words coined in fiction", w: ["Pickwickian", "Micawber", "Gradgrind"], odd: "cardigan", n: "Cardigan comes from a real man, the 7th Earl of Cardigan, who led the Charge of the Light Brigade."},
    m: [["Man Friday", "Robinson Crusoe"], ["Panglossian", "Candide"], ["Ruritanian", "The Prisoner of Zenda"], ["newspeak", "Nineteen Eighty-Four"]],
    q: {ask: "Oldest to newest coinage", i: [["Man Friday", "1719"], ["Panglossian", "1759"], ["Ruritanian", "1894"], ["Stepford wife", "1972"]], n: "Ruritania is the made-up kingdom in Anthony Hope's The Prisoner of Zenda."},
    s: {t: "Micawber", c: "David Copperfield", o: ["Great Expectations", "Bleak House", "Little Dorrit"], n: "All four are Dickens. Mr Micawber is always sure that something will turn up: a Micawber is a hopeless optimist."}
  },
  /* Tue */ {
    p: {t: "terraforming", h: "Reshaping a planet to make it like Earth.", c: "Jack Williamson", o: ["Isaac Asimov", "Robert A. Heinlein", "Arthur C. Clarke"], n: "From his 1942 science-fiction story Collision Orbit."},
    x: {f: "Lewis Carroll's words", w: ["frabjous", "Bandersnatch", "galumph"], odd: "bloomers", n: "Bloomers come from a real woman, Amelia Bloomer, who championed loose trousers for women in the 1850s."},
    m: [["Fagin", "Oliver Twist"], ["Pecksniffian", "Martin Chuzzlewit"], ["Gradgrind", "Hard Times"], ["Micawber", "David Copperfield"]],
    q: {ask: "Oldest to newest coinage", i: [["Tartuffe", "1664"], ["Mrs Grundy", "1798"], ["Jekyll and Hyde", "1886"], ["Babbitt", "1922"]], n: "Mrs Grundy never appears in Thomas Morton's play Speed the Plough: the characters just keep asking what she'll say."},
    s: {t: "Ruritanian", c: "The Prisoner of Zenda", o: ["King Solomon's Mines", "The Thirty-Nine Steps", "The Riddle of the Sands"], n: "Anthony Hope's 1894 adventure is set in Ruritania, a made-up Central European kingdom of uniforms and palace plots."}
  },
  /* Wed */ {
    p: {t: "newspeak", h: "Slippery official language meant to mislead.", c: "George Orwell", o: ["Aldous Huxley", "H. G. Wells", "Evelyn Waugh"], n: "In Nineteen Eighty-Four (1949), the Party trims the language so that rebellious thoughts can't be put into words."},
    x: {f: "words coined in fiction", w: ["Man Friday", "Rip Van Winkle", "Peter Pan"], odd: "maverick", n: "Maverick comes from a real man, Samuel Maverick, a Texas rancher who didn't brand his calves."},
    m: [["quixotic", "Don Quixote"], ["Lilliputian", "Gulliver's Travels"], ["Rip Van Winkle", "The Sketch Book"], ["Stepford wife", "The Stepford Wives"]],
    q: {ask: "Oldest to newest coinage", i: [["pandemonium", "1667"], ["Pickwickian", "1836"], ["Peter Pan", "1902"], ["grok", "1961"]], n: "Peter Pan first appeared in Barrie's 1902 novel The Little White Bird, two years before the famous play."},
    s: {t: "Babbitt", c: "Babbitt", o: ["Main Street", "Elmer Gantry", "Arrowsmith"], n: "All four are Sinclair Lewis novels. George F. Babbitt (1922) is a smug small-town businessman; a Babbitt is a conformist."}
  },
  /* Thu */ {
    p: {t: "Pickwickian", h: "Not meant literally (said of an insult or a word).", c: "Charles Dickens", o: ["William Makepeace Thackeray", "Anthony Trollope", "Wilkie Collins"], n: "In The Pickwick Papers (1836–37), Mr Pickwick and a rival agree their insults were only meant ‘in a Pickwickian sense’."},
    x: {f: "words coined in fiction", w: ["Ruritanian", "Shangri-La", "Lilliputian"], odd: "guillotine", n: "Guillotine comes from a real man, Dr Joseph-Ignace Guillotin, who argued for a quicker, kinder execution."},
    m: [["Jekyll and Hyde", "Strange Case of Dr Jekyll and Mr Hyde"], ["Svengali", "Trilby"], ["terraforming", "Collision Orbit"], ["Pickwickian", "The Pickwick Papers"]],
    q: {ask: "Oldest to newest science fiction coinage", i: [["credit card", "1888"], ["robot", "1920"], ["terraforming", "1942"], ["cyberspace", "1982"]], n: "Robot comes from Czech robota, ‘forced labour’."},
    s: {t: "Man Friday", c: "Robinson Crusoe", o: ["Moll Flanders", "Gulliver's Travels", "Treasure Island"], n: "Crusoe names his companion after the day they met. A man (or girl) Friday is a loyal helper."}
  },
  /* Fri */ {
    p: {t: "Panglossian", h: "Cheerful to the point of foolishness, whatever goes wrong.", c: "Voltaire", o: ["Jean-Jacques Rousseau", "Denis Diderot", "Molière"], n: "Dr Pangloss, in Candide (1759), insists all is for the best in the best of all possible worlds."},
    x: {f: "words coined in fiction", w: ["Stepford wife", "Walter Mitty", "Babbitt"], odd: "nicotine", n: "Nicotine comes from a real man, Jean Nicot, who sent tobacco to the French court in 1560."},
    m: [["Ruritanian", "The Prisoner of Zenda"], ["Pickwickian", "The Pickwick Papers"], ["newspeak", "Nineteen Eighty-Four"], ["Panglossian", "Candide"]],
    q: {ask: "Oldest to newest coinage", i: [["Don Juan", "1630"], ["Lothario", "1703"], ["Micawber", "1850"], ["Stepford wife", "1972"]], n: "Don Juan first appeared in a Spanish play, The Trickster of Seville, usually credited to Tirso de Molina."},
    s: {t: "Don Juan", c: "The Trickster of Seville", o: ["Life Is a Dream", "Fuenteovejuna", "The Dog in the Manger"], n: "Tirso de Molina's play (about 1630) introduced the legendary seducer. The other three are Spanish Golden Age plays too."}
  },
  /* Sat: science fiction */ {
    p: {t: "positronic", h: "Describing the artificial brain of a robot.", c: "Isaac Asimov", o: ["Arthur C. Clarke", "Robert A. Heinlein", "Philip K. Dick"], n: "Asimov's robots have positronic brains, from his stories of the early 1940s. Star Trek's Data has one too."},
    x: {f: "science fiction coinages", w: ["cyberspace", "terraforming", "robotics"], odd: "computer", n: "Computer goes back to the 1600s, when it meant a person who did calculations."},
    m: [["grok", "Stranger in a Strange Land"], ["metaverse", "Snow Crash"], ["cyberspace", "Burning Chrome"], ["robot", "R.U.R."]],
    q: {ask: "Oldest to newest science fiction coinage", i: [["robot", "1920"], ["robotics", "1941"], ["grok", "1961"], ["metaverse", "1992"]], n: "Neal Stephenson's Snow Crash (1992) gave us the metaverse, long before Facebook renamed itself Meta."},
    s: {t: "newspeak", c: "Nineteen Eighty-Four", o: ["Brave New World", "Fahrenheit 451", "We"], n: "Orwell's Newspeak shrinks the language every year. Yevgeny Zamyatin's We (1924) was one of his inspirations."}
  },
  /* Sun */ {
    p: {t: "Brobdingnagian", h: "Enormous.", c: "Jonathan Swift", o: ["Daniel Defoe", "Henry Fielding", "Laurence Sterne"], n: "Brobdingnag is the land of giants in Gulliver's Travels (1726), the opposite of tiny Lilliput."},
    x: {f: "words from Dickens's novels", w: ["Fagin", "Pecksniffian", "scrooge"], odd: "sideburns", n: "Sideburns come from a real man, the American Civil War general Ambrose Burnside, and his enormous whiskers."},
    m: [["Brobdingnagian", "Gulliver's Travels"], ["Fagin", "Oliver Twist"], ["Mrs Grundy", "Speed the Plough"], ["Don Juan", "The Trickster of Seville"]],
    q: {ask: "Oldest to newest coinage", i: [["Lilliputian", "1726"], ["Fagin", "1838"], ["Ruritanian", "1894"], ["Babbitt", "1922"]], n: "A Fagin is someone who trains others to steal, after the gang leader in Oliver Twist."},
    s: {t: "Jekyll and Hyde", c: "Strange Case of Dr Jekyll and Mr Hyde", o: ["Treasure Island", "Kidnapped", "The Master of Ballantrae"], n: "All four are Robert Louis Stevenson. His 1886 novella made the name a byword for a split personality."}
  },
  /* ---------- Week 3 ---------- */
  /* Mon */ {
    p: {t: "Mrs Grundy", h: "A prude, always worried what the neighbours will think.", c: "Thomas Morton", o: ["Richard Brinsley Sheridan", "Oliver Goldsmith", "John Gay"], n: "From his play Speed the Plough (1798). Mrs Grundy never appears: the characters keep asking ‘What will Mrs Grundy say?’"},
    x: {f: "words coined in fiction", w: ["Pickwickian", "pollyanna", "Mrs Grundy"], odd: "gremlin", n: "Gremlin was RAF slang before Roald Dahl wrote The Gremlins (1943). Popularised isn't coined."},
    m: [["Mrs Grundy", "Speed the Plough"], ["Svengali", "Trilby"], ["Lothario", "The Fair Penitent"], ["malapropism", "The Rivals"]],
    q: {ask: "Oldest to newest coinage", i: [["utopia", "1516"], ["Don Juan", "1630"], ["Mrs Grundy", "1798"], ["Peter Pan", "1902"]], n: "All four started on the page or the stage before they became everyday words."},
    s: {t: "Sherlock", c: "A Study in Scarlet", o: ["The Moonstone", "The Woman in White", "The Mystery of Edwin Drood"], n: "Holmes first appeared in Arthur Conan Doyle's A Study in Scarlet (1887). The other three are Victorian mysteries too."}
  },
  /* Tue */ {
    p: {t: "unperson", h: "Someone officially erased, as if they never existed.", c: "George Orwell", o: ["Aldous Huxley", "Arthur Koestler", "Anthony Burgess"], n: "In Nineteen Eighty-Four (1949), people who fall foul of the Party are vaporised and become unpersons."},
    x: {f: "words coined by Jonathan Swift", w: ["Brobdingnagian", "Houyhnhnm", "Lilliputian"], odd: "gargantuan", n: "Gargantuan is Rabelais's, from his giant Gargantua, nearly two centuries before Gulliver."},
    m: [["unperson", "Nineteen Eighty-Four"], ["Ruritanian", "The Prisoner of Zenda"], ["Pecksniffian", "Martin Chuzzlewit"], ["credit card", "Looking Backward"]],
    q: {ask: "Oldest to newest coinage", i: [["Tartuffe", "1664"], ["Panglossian", "1759"], ["Sherlock", "1887"], ["Catch-22", "1961"]], n: "Catch-22 is Joseph Heller's: you can't be excused flying if you're sane enough to ask."},
    s: {t: "Tartuffe", c: "Tartuffe", o: ["The Misanthrope", "The Miser", "The Imaginary Invalid"], n: "All four are Molière's. Tartuffe (1664) is a religious hypocrite; a tartuffe is a pious fraud."}
  },
  /* Wed */ {
    p: {t: "Babbitt", h: "A smug, conventional businessman.", c: "Sinclair Lewis", o: ["F. Scott Fitzgerald", "Sherwood Anderson", "Theodore Dreiser"], n: "From his 1922 novel Babbitt."},
    x: {f: "Dr Seuss's words", w: ["Oobleck", "grinch", "nerd"], odd: "mesmerise", n: "Mesmerise comes from a real man, Franz Mesmer, an 18th-century doctor who claimed to cure people with ‘animal magnetism’."},
    m: [["frabjous", "Through the Looking-Glass"], ["Brobdingnagian", "Gulliver's Travels"], ["Fagin", "Oliver Twist"], ["Shangri-La", "Lost Horizon"]],
    q: {ask: "Oldest to newest coinage", i: [["Man Friday", "1719"], ["Rip Van Winkle", "1819"], ["frabjous", "1871"], ["Oobleck", "1949"]], n: "Oobleck is the sticky green goo in Dr Seuss's Bartholomew and the Oobleck. Science teachers now use the name for cornflour and water."},
    s: {t: "Rip Van Winkle", c: "The Sketch Book", o: ["The Last of the Mohicans", "Moby-Dick", "The Scarlet Letter"], n: "Washington Irving's tale (1819) of a man who sleeps for twenty years. The Legend of Sleepy Hollow is in the same book."}
  },
  /* Thu */ {
    p: {t: "Peter Pan", h: "Someone who never wants to grow up.", c: "J. M. Barrie", o: ["Kenneth Grahame", "A. A. Milne", "E. Nesbit"], n: "Peter first appeared in Barrie's 1902 novel The Little White Bird, then flew to fame in the 1904 play."},
    x: {f: "words coined in fiction", w: ["Catch-22", "Big Brother", "Shangri-La"], odd: "factoid", n: "Factoid was coined by Norman Mailer in a 1973 book about Marilyn Monroe: a biography, not fiction."},
    m: [["Rip Van Winkle", "The Sketch Book"], ["Jekyll and Hyde", "Strange Case of Dr Jekyll and Mr Hyde"], ["Mrs Grundy", "Speed the Plough"], ["Oobleck", "Bartholomew and the Oobleck"]],
    q: {ask: "Oldest to newest coinage", i: [["yahoo", "1726"], ["scrooge", "1843"], ["Babbitt", "1922"], ["unperson", "1949"]], n: "Scrooge's ‘Bah! Humbug!’ is from A Christmas Carol (1843)."},
    s: {t: "Pecksniffian", c: "Martin Chuzzlewit", o: ["Nicholas Nickleby", "Dombey and Son", "Our Mutual Friend"], n: "Seth Pecksniff preaches virtue while serving himself. All four novels are Dickens's."}
  },
  /* Fri */ {
    p: {t: "Fagin", h: "Someone who trains others, especially children, to steal.", c: "Charles Dickens", o: ["Wilkie Collins", "Elizabeth Gaskell", "George Eliot"], n: "The gang leader in Oliver Twist (1838)."},
    x: {f: "words coined in fiction", w: ["Tartuffe", "Lothario", "Don Juan"], odd: "Casanova", n: "Casanova was a real man, Giacomo Casanova, whose memoirs made his name a byword for a seducer."},
    m: [["Don Juan", "The Trickster of Seville"], ["Panglossian", "Candide"], ["quixotic", "Don Quixote"], ["gargantuan", "Gargantua and Pantagruel"]],
    q: {ask: "Oldest to newest coinage", i: [["gargantuan", "1534"], ["pandemonium", "1667"], ["Brobdingnagian", "1726"], ["Pickwickian", "1836"]], n: "Rabelais's Gargantua (1534) is a giant who eats and drinks enormously."},
    s: {t: "Panglossian", c: "Candide", o: ["Zadig", "Micromégas", "L'Ingénu"], n: "All four are by Voltaire. Candide (1759) mocks the idea that this is the best of all possible worlds."}
  },
  /* Sat: science fiction */ {
    p: {t: "cyberpunk", h: "Science fiction about hackers, high tech and grimy streets.", c: "Bruce Bethke", o: ["William Gibson", "Bruce Sterling", "Neal Stephenson"], n: "It was the title of his short story, written in 1980 and published in 1983. Gibson's Neuromancer made the style famous."},
    x: {f: "science fiction coinages", w: ["metaverse", "terraforming", "positronic"], odd: "television", n: "Television was coined by a Russian scientist, Constantin Perskyi, at the 1900 Paris World's Fair."},
    m: [["terraforming", "Collision Orbit"], ["credit card", "Looking Backward"], ["waldo", "Waldo"], ["unperson", "Nineteen Eighty-Four"]],
    q: {ask: "Oldest to newest science fiction coinage", i: [["credit card", "1888"], ["positronic", "1941"], ["cyberpunk", "1983"], ["metaverse", "1992"]], n: "Bethke wrote his story in 1980, but it wasn't published until 1983."},
    s: {t: "robot", c: "R.U.R.", o: ["The War with the Newts", "The Makropulos Affair", "The White Disease"], n: "All four are Karel Čapek's. His brother Josef suggested robot, from Czech robota, ‘forced labour’."}
  },
  /* Sun */ {
    p: {t: "Ruritanian", h: "Of a small, made-up kingdom full of uniforms and intrigue.", c: "Anthony Hope", o: ["H. Rider Haggard", "John Buchan", "Rudyard Kipling"], n: "From The Prisoner of Zenda (1894)."},
    x: {f: "words coined in fiction", w: ["Micawber", "Gradgrind", "Pecksniffian"], odd: "wellington", n: "Wellington boots are named after a real man, the 1st Duke of Wellington."},
    m: [["Micawber", "David Copperfield"], ["Gradgrind", "Hard Times"], ["scrooge", "A Christmas Carol"], ["Pickwickian", "The Pickwick Papers"]],
    q: {ask: "Oldest to newest coinage", i: [["Lothario", "1703"], ["Frankenstein", "1818"], ["Peter Pan", "1902"], ["Stepford wife", "1972"]], n: "Ira Levin's The Stepford Wives (1972) imagines a town of eerily perfect wives."},
    s: {t: "Gradgrind", c: "Hard Times", o: ["Bleak House", "Little Dorrit", "Great Expectations"], n: "Thomas Gradgrind wants ‘nothing but Facts’. A Gradgrind is someone cold who cares only about facts."}
  },
  /* ---------- Week 4 ---------- */
  /* Mon */ {
    p: {t: "runcible", h: "A nonsense word: a runcible spoon is now sold as a three-pronged fork with a cutting edge, but its inventor never said what it meant.", c: "Edward Lear", o: ["Lewis Carroll", "Hilaire Belloc", "A. A. Milne"], n: "“They dined on mince, and slices of quince, / Which they ate with a runcible spoon”, in The Owl and the Pussy-cat (1871). Lear also gave us a runcible hat and a runcible cat."},
    x: {f: "words coined in fiction", w: ["hobbit", "heffalump", "Munchkin"], odd: "quisling", n: "Quisling comes from a real man, Vidkun Quisling, who governed Norway for the Nazis."},
    m: [["Uriah Heep", "David Copperfield"], ["Simon Legree", "Uncle Tom's Cabin"], ["Lady Bountiful", "The Beaux' Stratagem"], ["Pooh-sticks", "The House at Pooh Corner"]],
    q: {ask: "Oldest to newest coinage", i: [["pander", "1385"], ["Goody Two-Shoes", "1765"], ["Knickerbocker", "1809"], ["Tarzan", "1912"]], n: "Pander comes from Pandarus, the go-between in Chaucer's Troilus and Criseyde, who came from Boccaccio before him."},
    s: {t: "portmanteau word", c: "Through the Looking-Glass", o: ["Alice's Adventures in Wonderland", "The Hunting of the Snark", "Sylvie and Bruno"], n: "Humpty Dumpty explains slithy to Alice: “it's like a portmanteau—there are two meanings packed up into one word.” A portmanteau was a suitcase that opened into two halves."}
  },
  /* Tue */ {
    p: {t: "tintinnabulation", h: "The ringing and jingling of bells.", c: "Edgar Allan Poe", o: ["Herman Melville", "Nathaniel Hawthorne", "Walt Whitman"], n: "“To the tintinnabulation that so musically wells / From the bells”, in The Bells (1849), from Latin <i>tintinnabulum</i>, a bell."},
    x: {f: "words that came from fiction", w: ["Jeeves", "gruntled", "trilby"], odd: "blurb", n: "Blurb was coined in 1907 by the humorist Gelett Burgess, for a joke book jacket featuring a ‘Miss Belinda Blurb’. A real book launch, not a novel."},
    m: [["Miranda", "The Tempest"], ["Imogen", "Cymbeline"], ["Benedick", "Much Ado About Nothing"], ["Romeo", "Romeo and Juliet"]],
    q: {ask: "Oldest to newest coinage", i: [["Gilded Age", "1873"], ["superman", "1903"], ["hobbit", "1937"], ["droog", "1962"]], n: "The Gilded Age was the title of Mark Twain and Charles Dudley Warner's 1873 novel, before it named the era."},
    s: {t: "Wendy house", c: "Peter Pan", o: ["The Railway Children", "The Secret Garden", "Five Children and It"], n: "In J. M. Barrie's Peter Pan (1904), the Lost Boys build a little house around Wendy where she lies asleep."}
  },
  /* Wed */ {
    p: {t: "Vanessa", h: "A girl's name.", c: "Jonathan Swift", o: ["Alexander Pope", "Daniel Defoe", "Samuel Richardson"], n: "Swift made it up for Esther Vanhomrigh in his poem Cadenus and Vanessa (published 1726): Van from her surname, Essa from Esther."},
    x: {f: "names first made up by writers", w: ["Thelma", "Lorna", "Pamela"], odd: "Elizabeth", n: "Elizabeth is Hebrew, from Elisheba. Thelma was invented by Marie Corelli, Lorna by R. D. Blackmore and Pamela by Sir Philip Sidney."},
    m: [["vorpal", "Through the Looking-Glass"], ["runcible", "The Owl and the Pussy-cat"], ["tintinnabulation", "The Bells"], ["heffalump", "Winnie-the-Pooh"]],
    q: {ask: "Oldest to newest coinage", i: [["Pantagruel", "1532"], ["Romeo", "1597"], ["Lady Bountiful", "1707"], ["Little Lord Fauntleroy", "1886"]], n: "A Romeo is any ardent lover; a Little Lord Fauntleroy a boy in velvet and lace; a Lady Bountiful a showily generous woman."},
    s: {t: "mentor", c: "The Odyssey", o: ["The Iliad", "The Aeneid", "Beowulf"], n: "Mentor is the old friend Athena disguises herself as to guide Odysseus's son. A French novel by Fénelon (1699) made mentor an everyday word."}
  },
  /* Thu */ {
    p: {t: "time machine", h: "A machine for travelling through time.", c: "H. G. Wells", o: ["Jules Verne", "Arthur Conan Doyle", "Edgar Rice Burroughs"], n: "The Time Machine (1895). Wells had his Time Traveller go 800,000 years ahead."},
    x: {f: "characters whose names became everyday words", w: ["Tarzan", "Uriah Heep", "Simon Legree"], odd: "leotard", n: "Leotard comes from a real man, the French trapeze artist Jules Léotard."},
    m: [["triffid", "The Day of the Triffids"], ["droog", "A Clockwork Orange"], ["Munchkin", "The Wonderful Wizard of Oz"], ["superman", "Man and Superman"]],
    q: {ask: "Oldest to newest name", i: [["Pamela", "1590"], ["Vanessa", "1726"], ["Lorna", "1869"], ["Thelma", "1887"]], n: "Pamela first appeared in Sidney's Arcadia. Samuel Richardson's novel Pamela (1740) made it popular."},
    s: {t: "atomic bomb", c: "The World Set Free", o: ["The War of the Worlds", "The Invisible Man", "The Shape of Things to Come"], n: "H. G. Wells imagined atomic bombs in The World Set Free (1914), three decades before Hiroshima. The physicist Leo Szilard read it, and it stayed with him."}
  },
  /* Fri */ {
    p: {t: "pantagruelian", h: "Enormous, especially of appetite; or hugely, coarsely funny.", c: "François Rabelais", o: ["Miguel de Cervantes", "Voltaire", "Jonathan Swift"], n: "From the giant Pantagruel in Rabelais's books (from 1532). His father Gargantua gave us gargantuan."},
    x: {f: "words first used in poems", w: ["vorpal", "runcible", "tintinnabulation"], odd: "dystopia", n: "Dystopia was used in a real speech in Parliament, by John Stuart Mill in 1868."},
    m: [["gruntled", "The Code of the Woosters"], ["Knickerbocker", "A History of New York"], ["Uriah Heep", "David Copperfield"], ["Simon Legree", "Uncle Tom's Cabin"]],
    q: {ask: "Oldest to newest coinage", i: [["Munchkin", "1900"], ["Wendy house", "1904"], ["heffalump", "1926"], ["Pooh-sticks", "1928"]], n: "Pooh-sticks comes from The House at Pooh Corner (1928): drop sticks off one side of a bridge and see whose comes out first."},
    s: {t: "pander", c: "Troilus and Criseyde", o: ["The Canterbury Tales", "The Book of the Duchess", "The House of Fame"], n: "Pandarus helps Troilus win Criseyde in Chaucer's poem (c. 1385), a story he borrowed from Boccaccio."}
  },
  /* Sat */ {
    p: {t: "triffid", h: "A tall, walking, stinging plant; now any plant that grows out of control.", c: "John Wyndham", o: ["H. G. Wells", "Arthur C. Clarke", "John Christopher"], n: "The Day of the Triffids (1951): the triffids take over when most people are blinded by a strange meteor shower."},
    x: {f: "words coined in fiction", w: ["time machine", "atomic bomb", "droog"], odd: "gobbledygook", n: "Gobbledygook was coined in 1944 by a real Texas congressman, Maury Maverick, fed up with officials' jargon."},
    m: [["Pooh-sticks", "The House at Pooh Corner"], ["heffalump", "Winnie-the-Pooh"], ["Wendy house", "Peter Pan"], ["Munchkin", "The Wonderful Wizard of Oz"]],
    q: {ask: "Oldest to newest coinage", i: [["Goody Two-Shoes", "1765"], ["Uriah Heep", "1850"], ["Dorian Gray", "1890"], ["Jeeves", "1915"]], n: "A Dorian Gray is someone who never seems to age, after Oscar Wilde's hero and his ageing portrait."},
    s: {t: "superman", c: "Man and Superman", o: ["Pygmalion", "Major Barbara", "Saint Joan"], n: "George Bernard Shaw's 1903 play gave English superman, his translation of Nietzsche's <i>Übermensch</i>. The comic-book hero followed in 1938."}
  },
  /* Sun */ {
    p: {t: "gruntled", h: "Pleased, satisfied: the opposite of disgruntled.", c: "P. G. Wodehouse", o: ["Evelyn Waugh", "Jerome K. Jerome", "Saki"], n: "In The Code of the Woosters (1938) Bertie Wooster notes that someone, ‘if not actually disgruntled’, was ‘far from being gruntled’."},
    x: {f: "names from fiction for types of people", w: ["Romeo", "Little Lord Fauntleroy", "Lady Bountiful"], odd: "shrapnel", n: "Shrapnel is named after a real man, Henry Shrapnel, the British army officer who invented the exploding shell."},
    m: [["Jessica", "The Merchant of Venice"], ["Vanessa", "Cadenus and Vanessa"], ["Pamela", "Arcadia"], ["mentor", "The Odyssey"]],
    q: {ask: "Oldest to newest coinage", i: [["tintinnabulation", "1849"], ["Gilded Age", "1873"], ["trilby", "1894"], ["triffid", "1951"]], n: "The trilby hat is named after the heroine of George du Maurier's novel Trilby (1894), who wore one on stage."},
    s: {t: "Knickerbocker", c: "A History of New York", o: ["The Legend of Sleepy Hollow", "Rip Van Winkle", "The Last of the Mohicans"], n: "Washington Irving published his comic history (1809) as the work of an imaginary old Dutchman, Diedrich Knickerbocker. New Yorkers became Knickerbockers, and so did baggy Dutch-style breeches."}
  },
  /* ---------- Week 5 (first plays 21 Dec 2026) ---------- */
  /* Mon */ {
    p: {t: "heffalump", h: "A child's word for an elephant, or an imaginary beast.", c: "A. A. Milne", o: ["Beatrix Potter", "Kenneth Grahame", "Enid Blyton"], n: "In Winnie-the-Pooh (1926), Pooh and Piglet dig a trap to catch one."},
    x: {f: "words coined in fiction", w: ["heffalump", "trilby", "Wendy house"], odd: "teddy bear", n: "Teddy bears are named after a real man, US President Theodore Roosevelt."},
    m: [["Wendy house", "Peter Pan"], ["trilby", "Trilby"], ["Oompa-Loompa", "Charlie and the Chocolate Factory"], ["Quidditch", "Harry Potter and the Philosopher's Stone"]],
    q: {ask: "Oldest to newest coinage", i: [["Wendy house", "1904"], ["heffalump", "1926"], ["Oompa-Loompa", "1964"], ["Quidditch", "1997"]], n: "In Peter Pan, the Lost Boys build a little house around Wendy. Barrie also made Wendy a popular name."},
    s: {t: "trilby (the hat)", c: "Trilby", o: ["The Prisoner of Zenda", "Little Lord Fauntleroy", "Three Men in a Boat"], n: "George du Maurier's 1894 novel. In the stage version the heroine wore a soft felt hat, and the hat took her name."}
  },
  /* Tue */ {
    p: {t: "time machine", h: "A device for travelling through time.", c: "H. G. Wells", o: ["Jules Verne", "Arthur Conan Doyle", "Mary Shelley"], n: "The Time Machine (1895). Others had imagined travelling in time, but Wells gave us the machine."},
    x: {f: "science fiction coinages", w: ["ansible", "heat-ray", "Babel fish"], odd: "laser", n: "Laser was named by real physicists: light amplification by stimulated emission of radiation."},
    m: [["ansible", "Rocannon's World"], ["Babel fish", "The Hitchhiker's Guide to the Galaxy"], ["heat-ray", "The War of the Worlds"], ["atomic bomb", "The World Set Free"]],
    q: {ask: "Oldest to newest science fiction coinage", i: [["heat-ray", "1898"], ["atomic bomb", "1914"], ["ansible", "1966"], ["Babel fish", "1978"]], n: "Ursula K. Le Guin's ansible lets people talk across light years instantly. Plenty of later writers borrowed it."},
    s: {t: "atomic bomb", c: "The World Set Free", o: ["The War in the Air", "The Shape of Things to Come", "The First Men in the Moon"], n: "H. G. Wells, 1914, thirty years before the real thing. The physicist Leo Szilard read it in 1932, and soon after came up with the idea of a nuclear chain reaction."}
  },
  /* Wed */ {
    p: {t: "Bunburying", h: "Inventing an imaginary friend or relative as an excuse to get out of things.", c: "Oscar Wilde", o: ["George Bernard Shaw", "Noël Coward", "W. S. Gilbert"], n: "In The Importance of Being Earnest (1895), Algernon invents a sickly friend called Bunbury whenever he wants to escape."},
    x: {f: "words coined in fiction", w: ["Bunburying", "Pooterish", "Lady Bountiful"], odd: "busybody", n: "Busybody is just busy + body, in English since the 1500s."},
    m: [["Pooterish", "The Diary of a Nobody"], ["Lady Bountiful", "The Beaux' Stratagem"], ["bumbledom", "Oliver Twist"], ["Fauntleroy", "Little Lord Fauntleroy"]],
    q: {ask: "Oldest to newest, by when the book or play appeared", i: [["Lady Bountiful", "1707"], ["Fauntleroy", "1886"], ["Pooterish", "1892"], ["Bunburying", "1895"]], n: "Some of these words caught on a few years after the characters did."},
    s: {t: "Pooterish", c: "The Diary of a Nobody", o: ["Three Men in a Boat", "The Pickwick Papers", "Diary of a Provincial Lady"], n: "Charles Pooter is the self-important clerk in George and Weedon Grossmith's comic novel (1892)."}
  },
  /* Thu */ {
    p: {t: "droog", h: "A gang member or thug.", c: "Anthony Burgess", o: ["George Orwell", "Aldous Huxley", "Alan Sillitoe"], n: "A Clockwork Orange (1962). Alex and his gang speak Nadsat, a slang built from Russian, where <i>drug</i> means friend."},
    x: {f: "words coined in fiction", w: ["droog", "granfalloon", "Mary Sue"], odd: "groupie", n: "Groupie came out of the 1960s music scene, not a story."},
    m: [["droog", "A Clockwork Orange"], ["granfalloon", "Cat's Cradle"], ["Mary Sue", "A Trekkie's Tale"], ["genetic engineering", "Dragon's Island"]],
    q: {ask: "Oldest to newest coinage", i: [["genetic engineering", "1951"], ["droog", "1962"], ["granfalloon", "1963"], ["Mary Sue", "1973"]], n: "Mary Sue comes from a 1973 Star Trek fan story that mocked too-perfect heroines."},
    s: {t: "granfalloon", c: "Cat's Cradle", o: ["Slaughterhouse-Five", "Breakfast of Champions", "Catch-22"], n: "Kurt Vonnegut (1963): a proud but meaningless group, like people who happen to come from the same place."}
  },
  /* Fri */ {
    p: {t: "Dulcinea", h: "A sweetheart, especially an idealised one.", c: "Miguel de Cervantes", o: ["François Rabelais", "Lope de Vega", "Giovanni Boccaccio"], n: "Don Quixote's lady love: in fact a farm girl he has hardly met."},
    x: {f: "words from Don Quixote", w: ["quixotic", "Dulcinea", "Rosinante"], odd: "picaresque", n: "Picaresque comes from Spanish <i>pícaro</i>, a rogue, and the old Spanish tales about rogues, not from Cervantes's novel."},
    m: [["Dulcinea", "Don Quixote"], ["cloud-cuckoo-land", "The Birds"], ["Laputan", "Gulliver's Travels"], ["Pantagruelian", "Pantagruel"]],
    q: {ask: "Oldest to newest, by when the book or play appeared", i: [["cloud-cuckoo-land", "414 BC"], ["Pantagruelian", "1532"], ["Dulcinea", "1605"], ["Laputan", "1726"]], n: "Laputa is Swift's flying island of dreamy, impractical scientists."},
    s: {t: "cloud-cuckoo-land", c: "The Birds", o: ["The Frogs", "Lysistrata", "The Clouds"], n: "Aristophanes' comedy (414 BC): two Athenians persuade the birds to build a city in the sky."}
  },
  /* Sat */ {
    p: {t: "worm (in computing)", h: "A program that copies itself from computer to computer across a network.", c: "John Brunner", o: ["William Gibson", "Philip K. Dick", "J. G. Ballard"], n: "In The Shockwave Rider (1975) a hero sets loose a self-copying ‘tapeworm’. Real computer worms followed in the 1980s."},
    x: {f: "science fiction coinages (books, radio and film)", w: ["Babel fish", "lightsaber", "droid"], odd: "satellite", n: "Satellite is from Latin <i>satelles</i>, an attendant. Kepler used it for Jupiter's moons in 1611."},
    m: [["worm", "The Shockwave Rider"], ["droid", "Star Wars"], ["time machine", "The Time Machine"], ["Nadsat", "A Clockwork Orange"]],
    q: {ask: "Oldest to newest science fiction coinage", i: [["time machine", "1895"], ["worm", "1975"], ["droid", "1977"], ["Babel fish", "1978"]], n: "Droid is short for android, a word that is much older."},
    s: {t: "lightsaber", c: "Star Wars", o: ["Star Trek", "Flash Gordon", "Dune"], n: "George Lucas's 1977 film. Early drafts of the script called it a laser sword."}
  },
  /* Sun */ {
    p: {t: "Jeeves", h: "A perfect manservant who always knows best.", c: "P. G. Wodehouse", o: ["Evelyn Waugh", "Agatha Christie", "E. F. Benson"], n: "Bertie Wooster's valet first appeared in 1915. Today a brilliant butler or fixer is a Jeeves."},
    x: {f: "words coined in fiction", w: ["Jeeves", "Eeyorish", "whizzpopper"], odd: "dogsbody", n: "Dogsbody was Royal Navy slang for a junior officer who did the dull jobs."},
    m: [["Jeeves", "My Man Jeeves"], ["whizzpopper", "The BFG"], ["Eeyorish", "Winnie-the-Pooh"], ["mithril", "The Fellowship of the Ring"]],
    q: {ask: "Oldest to newest coinage", i: [["Jeeves", "1915"], ["Eeyorish", "1926"], ["mithril", "1954"], ["whizzpopper", "1982"]], n: "Eeyore, Pooh's gloomy donkey friend, made his debut in 1926. Eeyorish came later."},
    s: {t: "whizzpopper", c: "The BFG", o: ["Matilda", "The Twits", "George's Marvellous Medicine"], n: "Roald Dahl (1982): a whizzpopper is a fart, and in giant country it's perfectly polite."}
  },
  /* ---------- Week 6 (first plays 28 Dec 2026) ---------- */
  /* Mon: Dickens */ {
    p: {t: "gamp", h: "An umbrella, especially a big, baggy one.", c: "Charles Dickens", o: ["Wilkie Collins", "Anthony Trollope", "Elizabeth Gaskell"], n: "After Mrs Sarah Gamp, the gin-loving nurse in Martin Chuzzlewit (1844), who never went anywhere without hers."},
    x: {f: "words from Dickens's novels", w: ["gamp", "bumbledom", "Pecksniffian"], odd: "Dickensian", n: "Dickensian was coined by critics and readers, not by Dickens himself."},
    m: [["gamp", "Martin Chuzzlewit"], ["Micawberish", "David Copperfield"], ["Gradgrind", "Hard Times"], ["scrooge", "A Christmas Carol"]],
    q: {ask: "Oldest to newest coinage, by the book's date", i: [["Pickwickian", "1836"], ["bumbledom", "1838"], ["scrooge", "1843"], ["gamp", "1844"]], n: "Dickens published most of his novels in monthly parts, so a word could catch on before the book was finished."},
    s: {t: "Artful Dodger", c: "Oliver Twist", o: ["Great Expectations", "Bleak House", "Our Mutual Friend"], n: "Jack Dawkins, Fagin's best pickpocket. Now any slippery character."}
  },
  /* Tue: children's books */ {
    p: {t: "golden ticket", h: "A rare, much-wanted ticket or chance.", c: "Roald Dahl", o: ["Enid Blyton", "C. S. Lewis", "J. K. Rowling"], n: "Charlie and the Chocolate Factory (1964): five golden tickets, hidden in Wonka bars."},
    x: {f: "words from Roald Dahl", w: ["gobblefunk", "snozzcumber", "Oompa-Loompa"], odd: "Womble", n: "Wombles are fiction too, but Elisabeth Beresford's (1968), not Dahl's."},
    m: [["golden ticket", "Roald Dahl"], ["Womble", "Elisabeth Beresford"], ["hard stare", "Michael Bond"], ["Woozle", "A. A. Milne"]],
    q: {ask: "Oldest to newest coinage", i: [["Woozle", "1926"], ["hard stare", "1958"], ["golden ticket", "1964"], ["Womble", "1968"]], n: "Paddington's hard stare has silenced many a rude grown-up since 1958."},
    s: {t: "Woozle effect", c: "Winnie-the-Pooh", o: ["The Wind in the Willows", "Peter Pan", "Alice in Wonderland"], n: "Pooh and Piglet track a Woozle round a spinney, following their own footprints. Researchers use the name for a claim that gets repeated until it seems proven."}
  },
  /* Wed: Kipling */ {
    p: {t: "just-so story", h: "A neat explanation of how something came to be, which can't be proved.", c: "Rudyard Kipling", o: ["Robert Louis Stevenson", "H. Rider Haggard", "Arthur Conan Doyle"], n: "From his Just So Stories (1902): How the Leopard Got His Spots, How the Camel Got His Hump."},
    x: {f: "phrases coined by Kipling", w: ["just-so story", "Kim's game", "the female of the species"], odd: "the Great Game", n: "Kipling made the Great Game famous in Kim, but an army officer, Arthur Conolly, used it first."},
    m: [["Kim's game", "Kim"], ["just-so story", "Just So Stories"], ["Mowgli", "The Jungle Book"], ["the female of the species", "a poem of 1911"]],
    q: {ask: "Oldest to newest", i: [["The Jungle Book", "1894"], ["Kim", "1901"], ["Just So Stories", "1902"], ["The Female of the Species", "1911"]], n: "The poem's full line says the female is 'more deadly than the male'."},
    s: {t: "Kim's game", c: "Kim", o: ["The Jungle Book", "Stalky & Co.", "Captains Courageous"], n: "Kim trains his memory by studying a tray of objects, then naming them. Scouts, and spies, took the game up."}
  },
  /* Thu: fantasy */ {
    p: {t: "mathom", h: "Anything you have no use for but can't bear to throw away.", c: "J. R. R. Tolkien", o: ["C. S. Lewis", "Terry Pratchett", "T. H. White"], n: "A hobbit word in The Lord of the Rings. Ideal for unwanted Christmas presents."},
    x: {f: "words from Tolkien", w: ["mathom", "hobbit", "mithril"], odd: "Narnia", n: "Narnia is C. S. Lewis's. He took the name from a real Roman town, Narnia, now Narni in Italy."},
    m: [["mathom", "J. R. R. Tolkien"], ["Narnia", "C. S. Lewis"], ["Discworld", "Terry Pratchett"], ["muggle", "J. K. Rowling"]],
    q: {ask: "Oldest to newest", i: [["hobbit", "1937"], ["Narnia", "1950"], ["Discworld", "1983"], ["muggle", "1997"]], n: "Tolkien and Lewis were friends, and both members of an Oxford writers' group called the Inklings."},
    s: {t: "He Who Must Not Be Named", c: "Harry Potter", o: ["The Lord of the Rings", "The Chronicles of Narnia", "His Dark Materials"], n: "Lord Voldemort. Now a joke name for anyone people would rather not mention."}
  },
  /* Fri: science fiction */ {
    p: {t: "feelies", h: "Films you can feel as well as see and hear.", c: "Aldous Huxley", o: ["George Orwell", "H. G. Wells", "Ray Bradbury"], n: "Brave New World (1932). Huxley's 'talkies' with touch. Happy New Year."},
    x: {f: "words from science fiction", w: ["feelies", "tractor beam", "gas giant"], odd: "black hole", n: "Black hole came from physicists in the 1960s, not from a story."},
    m: [["feelies", "Aldous Huxley"], ["tractor beam", "E. E. 'Doc' Smith"], ["gas giant", "James Blish"], ["karass", "Kurt Vonnegut"]],
    q: {ask: "Oldest to newest coinage", i: [["tractor beam", "1931"], ["feelies", "1932"], ["gas giant", "1952"], ["karass", "1963"]], n: "Astronomers took gas giant from Blish's story and now use it for Jupiter and Saturn."},
    s: {t: "karass", c: "Cat's Cradle", o: ["Slaughterhouse-Five", "Brave New World", "Catch-22"], n: "Vonnegut (1963): a group of people linked by fate without knowing it. A granfalloon is a false one."}
  },
  /* Sat: names */ {
    p: {t: "Fiona", h: "A girl's name that was rare or unknown before a poet used it.", c: "James Macpherson", o: ["Walter Scott", "Robert Burns", "J. M. Barrie"], n: "His Ossian poems of the 1760s made it a name. It's from Gaelic fionn, fair."},
    x: {f: "names made popular by books", w: ["Wendy", "Fiona", "Cedric"], odd: "Margaret", n: "Margaret is centuries older than any of them."},
    m: [["Wendy", "J. M. Barrie"], ["Cedric", "Walter Scott"], ["Fiona", "James Macpherson"], ["Coraline", "Neil Gaiman"]],
    q: {ask: "Oldest to newest", i: [["Fiona", "1760s"], ["Cedric", "1819"], ["Wendy", "1904"], ["Coraline", "2002"]], n: "Gaiman has said Coraline began as a typing slip for Caroline."},
    s: {t: "Cedric", c: "Ivanhoe", o: ["Rob Roy", "Waverley", "Kenilworth"], n: "Scott probably mangled Cerdic, an early Saxon king. Little Lord Fauntleroy (whose name was Cedric) made it fashionable."}
  },
  /* Sun: comic coinages */ {
    p: {t: "oojah-cum-spiff", h: "All right, splendid, in fine order.", c: "P. G. Wodehouse", o: ["Evelyn Waugh", "Noël Coward", "E. F. Benson"], n: "Wodehouse's characters declare everything 'oojah-cum-spiff' when all is well."},
    x: {f: "words from Lewis Carroll", w: ["chortle", "galumph", "mimsy"], odd: "gruntled", n: "Gruntled (pleased) is Wodehouse's joke on disgruntled."},
    m: [["mimsy", "Lewis Carroll"], ["oojah-cum-spiff", "P. G. Wodehouse"], ["Pooh-Bah", "W. S. Gilbert"], ["Mrs Malaprop", "Richard Brinsley Sheridan"]],
    q: {ask: "Oldest to newest", i: [["Mrs Malaprop", "1775"], ["mimsy", "1871"], ["Pooh-Bah", "1885"], ["Jeeves", "1915"]], n: "Sheridan's The Rivals, Through the Looking-Glass, The Mikado, then Wodehouse."},
    s: {t: "mimsy", c: "Through the Looking-Glass", o: ["Alice's Adventures in Wonderland", "The Hunting of the Snark", "Sylvie and Bruno"], n: "From Jabberwocky. Humpty Dumpty explains that mimsy is flimsy and miserable."}
  }
];
