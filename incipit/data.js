// Incipit days. One day per puzzle (preview cycles through these in order).
// Every book here was first published before 1929, and every author (and translator) died before 1956,
// so the lines are out of copyright in both the UK and the US.
//
// q = four "Which book?" rounds, easiest first:
//       l = the opening line (a trailing … means it's been cut short)
//       t = the right title, a = author, y = year first published, tr (optional) = translator
//       o = three wrong titles shown alongside it
// f = the "Finish the line" round:
//       s = the start of the line, e = the real ending, x = two fake endings
//       t, a, y, tr as above
const DAYS = [
  {
    q: [
      {l: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.", t: "Pride and Prejudice", a: "Jane Austen", y: 1813, o: ["Emma", "Jane Eyre", "Middlemarch"]},
      {l: "Marley was dead: to begin with.", t: "A Christmas Carol", a: "Charles Dickens", y: 1843, o: ["Oliver Twist", "Bleak House", "The Pickwick Papers"]},
      {l: "The Mole had been working very hard all the morning, spring-cleaning his little home.", t: "The Wind in the Willows", a: "Kenneth Grahame", y: 1908, o: ["The Tale of Peter Rabbit", "The Jungle Book", "Black Beauty"]},
      {l: "No one who had ever seen Catherine Morland in her infancy would have supposed her born to be an heroine.", t: "Northanger Abbey", a: "Jane Austen", y: 1817, o: ["Persuasion", "Sense and Sensibility", "Cranford"]}
    ],
    f: {s: "It was the best of times, it was the worst of times,", e: "it was the age of wisdom, it was the age of foolishness,", x: ["it was the season of plenty, it was the season of want,", "it was the hour of hope, it was the hour of despair,"], t: "A Tale of Two Cities", a: "Charles Dickens", y: 1859}
  },
  {
    q: [
      {l: "Call me Ishmael.", t: "Moby-Dick", a: "Herman Melville", y: 1851, o: ["Treasure Island", "Robinson Crusoe", "Twenty Thousand Leagues Under the Sea"]},
      {l: "{Alice} was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do:", t: "Alice's Adventures in Wonderland", a: "Lewis Carroll", y: 1865, o: ["Peter Pan", "The Secret Garden", "The Railway Children"]},
      {l: "Mr. Utterson the lawyer was a man of a rugged countenance that was never lighted by a smile;", t: "Strange Case of Dr Jekyll and Mr Hyde", a: "Robert Louis Stevenson", y: 1886, o: ["The Picture of Dorian Gray", "Dracula", "The Hound of the Baskervilles"]},
      {l: "Miss Brooke had that kind of beauty which seems to be thrown into relief by poor dress.", t: "Middlemarch", a: "George Eliot", y: 1871, o: ["Persuasion", "North and South", "The Mill on the Floss"]}
    ],
    f: {s: "Happy families are all alike;", e: "every unhappy family is unhappy in its own way.", x: ["every unhappy family keeps its own secret.", "unhappy ones each make a story worth telling."], t: "Anna Karenina", a: "Leo Tolstoy", y: 1878, tr: "Constance Garnett"}
  },
  {
    q: [
      {l: "There was no possibility of taking a walk that day.", t: "Jane Eyre", a: "Charlotte Brontë", y: 1847, o: ["Wuthering Heights", "Agnes Grey", "Villette"]},
      {l: "‘Christmas won't be Christmas without any presents,’ grumbled Jo, lying on the rug.", t: "Little Women", a: "Louisa May Alcott", y: 1868, o: ["What Katy Did", "Anne of Green Gables", "Heidi"]},
      {l: "No one would have believed in the last years of the nineteenth century that this world was being watched keenly and closely by intelligences greater than man's…", t: "The War of the Worlds", a: "H. G. Wells", y: 1898, o: ["The Time Machine", "The Lost World", "Journey to the Centre of the Earth"]},
      {l: "Stately, plump Buck Mulligan came from the stairhead, bearing a bowl of lather on which a mirror and a razor lay crossed.", t: "Ulysses", a: "James Joyce", y: 1922, o: ["Dubliners", "Mrs Dalloway", "Sons and Lovers"]}
    ],
    f: {s: "Whether I shall turn out to be the hero of my own life,", e: "or whether that station will be held by anybody else, these pages must show.", x: ["or merely a witness to the lives of better men, I cannot yet say.", "or only its most patient spectator, the reader alone shall judge."], t: "David Copperfield", a: "Charles Dickens", y: 1850}
  },
  {
    q: [
      {l: "All children, except one, grow up.", t: "Peter Pan", a: "J. M. Barrie", y: 1911, o: ["The Secret Garden", "The Water-Babies", "The Railway Children"]},
      {l: "You don't know about me without you have read a book by the name of The Adventures of Tom Sawyer; but that ain't no matter.", t: "Adventures of Huckleberry Finn", a: "Mark Twain", y: 1884, o: ["The Adventures of Tom Sawyer", "Little Women", "The Call of the Wild"]},
      {l: "Mr. Sherlock Holmes, who was usually very late in the mornings, save upon those not infrequent occasions when he was up all night, was seated at the breakfast table.", t: "The Hound of the Baskervilles", a: "Arthur Conan Doyle", y: 1902, o: ["A Study in Scarlet", "The Sign of the Four", "The Valley of Fear"]},
      {l: "The Nellie, a cruising yawl, swung to her anchor without a flutter of the sails, and was at rest.", t: "Heart of Darkness", a: "Joseph Conrad", y: 1899, o: ["Lord Jim", "Kidnapped", "Treasure Island"]}
    ],
    f: {s: "In my younger and more vulnerable years my father gave me some advice", e: "that I've been turning over in my mind ever since.", x: ["that I have spent the rest of my life ignoring.", "that I only understood the summer I came East."], t: "The Great Gatsby", a: "F. Scott Fitzgerald", y: 1925}
  },
  {
    q: [
      {l: "1801.—I have just returned from a visit to my landlord—the solitary neighbour that I shall be troubled with.", t: "Wuthering Heights", a: "Emily Brontë", y: 1847, o: ["Jane Eyre", "The Tenant of Wildfell Hall", "Silas Marner"]},
      {l: "When Mary Lennox was sent to Misselthwaite Manor to live with her uncle everybody said she was the most disagreeable-looking child ever seen.", t: "The Secret Garden", a: "Frances Hodgson Burnett", y: 1911, o: ["A Little Princess", "Heidi", "Pollyanna"]},
      {l: "The family of Dashwood had long been settled in Sussex.", t: "Sense and Sensibility", a: "Jane Austen", y: 1811, o: ["Mansfield Park", "Persuasion", "Cranford"]},
      {l: "On an exceptionally hot evening early in July a young man came out of the garret in which he lodged in S. Place and walked slowly, as though in hesitation, towards K. bridge.", t: "Crime and Punishment", a: "Fyodor Dostoevsky", y: 1866, tr: "Constance Garnett", o: ["The Brothers Karamazov", "Anna Karenina", "Fathers and Sons"]}
    ],
    f: {s: "Now, what I want is, Facts.", e: "Teach these boys and girls nothing but Facts.", x: ["Give me figures, sir, and keep your fancies.", "Bring me nothing that cannot be counted."], t: "Hard Times", a: "Charles Dickens", y: 1854}
  },
  {
    q: [
      {l: "Dorothy lived in the midst of the great Kansas prairies, with Uncle Henry, who was a farmer, and Aunt Em, who was the farmer's wife.", t: "The Wonderful Wizard of Oz", a: "L. Frank Baum", y: 1900, o: ["Anne of Green Gables", "Rebecca of Sunnybrook Farm", "Pollyanna"]},
      {l: "Buck did not read the newspapers, or he would have known that trouble was brewing…", t: "The Call of the Wild", a: "Jack London", y: 1903, o: ["White Fang", "Black Beauty", "The Jungle Book"]},
      {l: "It was a dark and stormy night;", t: "Paul Clifford", a: "Edward Bulwer-Lytton", y: 1830, o: ["Frankenstein", "The Castle of Otranto", "Wuthering Heights"]},
      {l: "For a long time I used to go to bed early.", t: "Swann's Way", a: "Marcel Proust", y: 1913, tr: "C. K. Scott Moncrieff", o: ["Madame Bovary", "The Count of Monte Cristo", "Les Misérables"]}
    ],
    f: {s: "Once upon a time there were four little Rabbits, and their names were—", e: "Flopsy, Mopsy, Cotton-tail, and Peter.", x: ["Flopsy, Mopsy, Benjamin, and Peter.", "Peter, Flopsy, Mopsy, and Tom."], t: "The Tale of Peter Rabbit", a: "Beatrix Potter", y: 1902}
  },
  {
    q: [
      {l: "My father's family name being Pirrip, and my Christian name Philip, my infant tongue could make of both names nothing longer or more explicit than Pip.", t: "Great Expectations", a: "Charles Dickens", y: 1861, o: ["David Copperfield", "Oliver Twist", "Little Dorrit"]},
      {l: "The studio was filled with the rich odour of roses…", t: "The Picture of Dorian Gray", a: "Oscar Wilde", y: 1890, o: ["The Portrait of a Lady", "The Turn of the Screw", "Vanity Fair"]},
      {l: "3 May. Bistritz.—Left Munich at 8:35 P. M., on 1st May, arriving at Vienna early next morning…", t: "Dracula", a: "Bram Stoker", y: 1897, o: ["Carmilla", "The Woman in White", "Frankenstein"]},
      {l: "A Saturday afternoon in November was approaching the time of twilight…", t: "The Return of the Native", a: "Thomas Hardy", y: 1878, o: ["Far from the Madding Crowd", "The Mayor of Casterbridge", "Silas Marner"]}
    ],
    f: {s: "Emma Woodhouse, handsome, clever, and rich, with a comfortable home and happy disposition,", e: "seemed to unite some of the best blessings of existence;", x: ["had never once been told that she was wrong;", "was the envy of every family in Highbury;"], t: "Emma", a: "Jane Austen", y: 1815}
  },
  {
    q: [
      {l: "The first place that I can well remember was a large pleasant meadow with a pond of clear water in it.", t: "Black Beauty", a: "Anna Sewell", y: 1877, o: ["The Call of the Wild", "White Fang", "The Wind in the Willows"]},
      {l: "I will begin the story of my adventures with a certain morning early in the month of June, the year of grace 1751, when I took the key for the last time out of the door of my father's house.", t: "Kidnapped", a: "Robert Louis Stevenson", y: 1886, o: ["Treasure Island", "Rob Roy", "The Count of Monte Cristo"]},
      {l: "About thirty years ago Miss Maria Ward, of Huntingdon, with only seven thousand pounds, had the good luck to captivate Sir Thomas Bertram…", t: "Mansfield Park", a: "Jane Austen", y: 1814, o: ["Persuasion", "Emma", "Cranford"]},
      {l: "He sat, in defiance of municipal orders, astride the gun Zam-Zammeh on her brick platform opposite the old Ajaib-Gher…", t: "Kim", a: "Rudyard Kipling", y: 1901, o: ["The Jungle Book", "A Passage to India", "Lord Jim"]}
    ],
    f: {s: "They were not railway children", e: "to begin with.", x: ["for very long.", "at first, nor did they wish to be."], t: "The Railway Children", a: "E. Nesbit", y: 1906}
  },
  {
    q: [
      {l: "There were four of us—George, and William Samuel Harris, and myself, and Montmorency.", t: "Three Men in a Boat", a: "Jerome K. Jerome", y: 1889, o: ["Three Men on the Bummel", "The Diary of a Nobody", "The Pickwick Papers"]},
      {l: "While the present century was in its teens, and on one sunshiny morning in June, there drove up to the great iron gate of Miss Pinkerton's academy for young ladies, on Chiswick Mall, a large family coach…", t: "Vanity Fair", a: "William Makepeace Thackeray", y: 1848, o: ["Cranford", "Middlemarch", "The Pickwick Papers"]},
      {l: "I returned from the City about three o'clock on that May afternoon pretty well disgusted with life.", t: "The Thirty-Nine Steps", a: "John Buchan", y: 1915, o: ["The Riddle of the Sands", "The Prisoner of Zenda", "The Secret Agent"]},
      {l: "This is the story of what a Woman's patience can endure, and what a Man's resolution can achieve.", t: "The Woman in White", a: "Wilkie Collins", y: 1860, o: ["The Moonstone", "Lady Audley's Secret", "East Lynne"]}
    ],
    f: {s: "Mrs. Dalloway said", e: "she would buy the flowers herself.", x: ["she would not go to the party after all.", "she would walk to Bond Street alone."], t: "Mrs Dalloway", a: "Virginia Woolf", y: 1925}
  },
  {
    q: [
      {l: "I was born in the Year 1632, in the City of York, of a good Family, though not of that Country…", t: "Robinson Crusoe", a: "Daniel Defoe", y: 1719, o: ["Gulliver's Travels", "Tom Jones", "Moll Flanders"]},
      {l: "It was seven o'clock of a very warm evening in the Seeonee hills when Father Wolf woke up from his day's rest…", t: "The Jungle Book", a: "Rudyard Kipling", y: 1894, o: ["Just So Stories", "Kim", "The Call of the Wild"]},
      {l: "In the days when the spinning-wheels hummed busily in the farmhouses…", t: "Silas Marner", a: "George Eliot", y: 1861, o: ["Adam Bede", "Far from the Madding Crowd", "Cranford"]},
      {l: "‘The Bottoms’ succeeded to ‘Hell Row’.", t: "Sons and Lovers", a: "D. H. Lawrence", y: 1913, o: ["Women in Love", "The Rainbow", "Jude the Obscure"]}
    ],
    f: {s: "The Time Traveller (for so it will be convenient to speak of him)", e: "was expounding a recondite matter to us.", x: ["was late for dinner again that Thursday.", "had invited six of us to his house that evening."], t: "The Time Machine", a: "H. G. Wells", y: 1895}
  },
  {
    q: [
      {l: "Mrs. Rachel Lynde lived just where the Avonlea main road dipped down into a little hollow…", t: "Anne of Green Gables", a: "L. M. Montgomery", y: 1908, o: ["Pollyanna", "Little Women", "What Katy Did"]},
      {l: "My Father had a small Estate in Nottinghamshire; I was the Third of five Sons.", t: "Gulliver's Travels", a: "Jonathan Swift", y: 1726, o: ["Robinson Crusoe", "Tristram Shandy", "Candide"]},
      {l: "You will rejoice to hear that no disaster has accompanied the commencement of an enterprise which you have regarded with such evil forebodings.", t: "Frankenstein", a: "Mary Shelley", y: 1818, o: ["Dracula", "The Vampyre", "Wuthering Heights"]},
      {l: "On an evening in the latter part of May a middle-aged man was walking homeward from Shaston to the village of Marlott…", t: "Tess of the d'Urbervilles", a: "Thomas Hardy", y: 1891, o: ["Jude the Obscure", "The Woodlanders", "Adam Bede"]}
    ],
    f: {s: "Once upon a time and a very good time it was", e: "there was a moocow coming down along the road", x: ["there lived a boy in a house by the sea", "a king's son went walking in the green wood"], t: "A Portrait of the Artist as a Young Man", a: "James Joyce", y: 1916}
  },
  {
    q: [
      {l: "Once on a dark winter's day, when the yellow fog hung so thick and heavy in the streets of London that the lamps were lighted…", t: "A Little Princess", a: "Frances Hodgson Burnett", y: 1905, o: ["The Secret Garden", "A Christmas Carol", "Oliver Twist"]},
      {l: "Among other public buildings in a certain town, which for many reasons it will be prudent to refrain from mentioning…", t: "Oliver Twist", a: "Charles Dickens", y: 1838, o: ["Nicholas Nickleby", "Little Dorrit", "Hard Times"]},
      {l: "‘Edith!’ said Margaret, gently, ‘Edith!’", t: "North and South", a: "Elizabeth Gaskell", y: 1855, o: ["Cranford", "Mary Barton", "Persuasion"]},
      {l: "Well, Prince, so Genoa and Lucca are now just family estates of the Buonapartes.", t: "War and Peace", a: "Leo Tolstoy", y: 1869, tr: "Louise and Aylmer Maude", o: ["Anna Karenina", "Crime and Punishment", "Dead Souls"]}
    ],
    f: {s: "London. Michaelmas term lately over,", e: "and the Lord Chancellor sitting in Lincoln's Inn Hall.", x: ["and the courts as idle as the river.", "and the lawyers gone home to their dinners."], t: "Bleak House", a: "Charles Dickens", y: 1853}
  },
  {
    q: [
      {l: "The cold passed reluctantly from the earth, and the retiring fogs revealed an army stretched out on the hills, resting.", t: "The Red Badge of Courage", a: "Stephen Crane", y: 1895, o: ["The Last of the Mohicans", "Uncle Tom's Cabin", "The Call of the Wild"]},
      {l: "Sir Walter Elliot, of Kellynch Hall, in Somersetshire, was a man who, for his own amusement, never took up any book but the Baronetage;", t: "Persuasion", a: "Jane Austen", y: 1817, o: ["Mansfield Park", "Vanity Fair", "Northanger Abbey"]},
      {l: "Mr. Phileas Fogg lived, in 1872, at No. 7, Saville Row, Burlington Gardens, the house in which Sheridan died in 1814.", t: "Around the World in Eighty Days", a: "Jules Verne", y: 1872, tr: "George Makepeace Towle", o: ["Twenty Thousand Leagues Under the Sea", "The Thirty-Nine Steps", "Journey to the Centre of the Earth"]},
      {l: "I am a sick man.... I am a spiteful man.", t: "Notes from Underground", a: "Fyodor Dostoevsky", y: 1864, tr: "Constance Garnett", o: ["Crime and Punishment", "The Idiot", "Dead Souls"]}
    ],
    f: {s: "Squire Trelawney, Dr. Livesey, and the rest of these gentlemen having asked me to write down", e: "the whole particulars about Treasure Island,", x: ["the true history of the Hispaniola,", "my account of Captain Flint's gold,"], t: "Treasure Island", a: "Robert Louis Stevenson", y: 1883}
  },
  {
    q: [
      {l: "The schoolmaster was leaving the village, and everybody seemed sorry.", t: "Jude the Obscure", a: "Thomas Hardy", y: 1895, o: ["Tess of the d'Urbervilles", "Adam Bede", "The Mill on the Floss"]},
      {l: "There was no hope for him this time: it was the third stroke.", t: "Dubliners", a: "James Joyce", y: 1914, o: ["Ulysses", "Sons and Lovers", "Mrs Dalloway"]},
      {l: "The story had held us, round the fire, sufficiently breathless…", t: "The Turn of the Screw", a: "Henry James", y: 1898, o: ["The Woman in White", "Dracula", "The Portrait of a Lady"]},
      {l: "He was an inch, perhaps two, under six feet, powerfully built…", t: "Lord Jim", a: "Joseph Conrad", y: 1900, o: ["Heart of Darkness", "Kim", "The Secret Agent"]}
    ],
    f: {s: "As I walk'd through the wilderness of this world,", e: "I lighted on a certain place where was a Den;", x: ["I came upon a narrow gate that stood ajar;", "I heard a voice that called me by my name;"], t: "The Pilgrim's Progress", a: "John Bunyan", y: 1678}
  },
  {
    q: [
      {l: "‘{Tom}!’ No answer.", t: "The Adventures of Tom Sawyer", a: "Mark Twain", y: 1876, o: ["Adventures of Huckleberry Finn", "Little Women", "What Katy Did"]},
      {l: "In the year 1878 I took my degree of Doctor of Medicine of the University of London, and proceeded to Netley to go through the course prescribed for surgeons in the army.", t: "A Study in Scarlet", a: "Arthur Conan Doyle", y: 1887, o: ["The Sign of the Four", "The Valley of Fear", "The Lost World"]},
      {l: "My godmother lived in a handsome house in the clean and ancient town of Bretton.", t: "Villette", a: "Charlotte Brontë", y: 1853, o: ["Shirley", "The Professor", "Agnes Grey"]},
      {l: "One evening of late summer, before the nineteenth century had reached one-third of its span, a young man and woman, the latter carrying a child, were approaching the large village of Weydon-Priors…", t: "The Mayor of Casterbridge", a: "Thomas Hardy", y: 1886, o: ["Far from the Madding Crowd", "The Woodlanders", "Under the Greenwood Tree"]}
    ],
    f: {s: "One thing was certain, that the white kitten had had nothing to do with it:", e: "it was the black kitten's fault entirely.", x: ["it was Dinah's fault from the very beginning.", "it was the Red Queen's doing all along."], t: "Through the Looking-Glass", a: "Lewis Carroll", y: 1871}
  },
  {
    q: [
      {l: "There was once a {velveteen} rabbit, and in the beginning he was really splendid.", t: "The Velveteen Rabbit", a: "Margery Williams", y: 1922, o: ["The Tale of Peter Rabbit", "The Story of Doctor Dolittle", "The Wind in the Willows"]},
      {l: "‘I wonder when in the world you're going to do anything, Rudolf?’ said my brother's wife.", t: "The Prisoner of Zenda", a: "Anthony Hope", y: 1894, o: ["The Scarlet Pimpernel", "King Solomon's Mines", "Kidnapped"]},
      {l: "A wide plain, where the broadening {Floss} hurries on between its green banks to the sea…", t: "The Mill on the Floss", a: "George Eliot", y: 1860, o: ["Adam Bede", "Felix Holt", "Daniel Deronda"]},
      {l: "‘Yes, of course, if it's fine tomorrow,’ said Mrs Ramsay.", t: "To the Lighthouse", a: "Virginia Woolf", y: 1927, o: ["Mrs Dalloway", "Orlando", "The Waves"]}
    ],
    f: {s: "Night is generally", e: "my time for walking.", x: ["the best time for thinking.", "when London tells its secrets."], t: "The Old Curiosity Shop", a: "Charles Dickens", y: 1841}
  },
  {
    q: [
      {l: "Once upon a time, many years ago—when our grandfathers were little children—there was a doctor; and his name was {Dolittle}…", t: "The Story of Doctor Dolittle", a: "Hugh Lofting", y: 1920, o: ["The Jungle Book", "Peter Pan", "The Wind in the Willows"]},
      {l: "A surging, seething, murmuring crowd of beings that are human only in name…", t: "The Scarlet Pimpernel", a: "Baroness Orczy", y: 1905, o: ["A Tale of Two Cities", "The Prisoner of Zenda", "The Three Musketeers"]},
      {l: "You must go back with me to the autumn of 1827.", t: "The Tenant of Wildfell Hall", a: "Anne Brontë", y: 1848, o: ["Agnes Grey", "Wuthering Heights", "Villette"]},
      {l: "Mr Verloc, going out in the morning, left his shop nominally in charge of his brother-in-law.", t: "The Secret Agent", a: "Joseph Conrad", y: 1907, o: ["Lord Jim", "Nostromo", "Under Western Eyes"]}
    ],
    f: {s: "Once upon a time there was a little chimney-sweep,", e: "and his name was Tom.", x: ["and he had never once been clean.", "who lived at the top of a very tall house."], t: "The Water-Babies", a: "Charles Kingsley", y: 1863}
  },
  {
    q: [
      {l: "Miss Polly Harrington entered her kitchen a little hurriedly this June morning.", t: "Pollyanna", a: "Eleanor H. Porter", y: 1913, o: ["Anne of Green Gables", "Rebecca of Sunnybrook Farm", "Little Women"]},
      {l: "Dark spruce forest frowned on either side the frozen waterway.", t: "White Fang", a: "Jack London", y: 1906, o: ["The Call of the Wild", "The Sea-Wolf", "Martin Eden"]},
      {l: "There once lived, in a sequestered part of the county of Devonshire, one Mr Godfrey {Nickleby}…", t: "Nicholas Nickleby", a: "Charles Dickens", y: 1839, o: ["Martin Chuzzlewit", "Barnaby Rudge", "The Old Curiosity Shop"]},
      {l: "On a January evening of the early seventies, Christine Nilsson was singing in Faust at the Academy of Music in New York.", t: "The Age of Innocence", a: "Edith Wharton", y: 1920, o: ["The House of Mirth", "Ethan Frome", "The Custom of the Country"]}
    ],
    f: {s: "When Farmer Oak smiled, the corners of his mouth spread", e: "till they were within an unimportant distance of his ears,", x: ["until they almost met at the back of his head,", "as wide as a barn door at harvest time,"], t: "Far from the Madding Crowd", a: "Thomas Hardy", y: 1874}
  },
  {
    q: [
      {l: "The house was three miles from the station, but, before the dusty hired hack had rattled along for five minutes, the children began to put their heads out of the carriage window and say, ‘Aren't we nearly there?’", t: "Five Children and It", a: "E. Nesbit", y: 1902, o: ["The Railway Children", "The Story of the Treasure Seekers", "The Phoenix and the Carpet"]},
      {l: "I had this story from one who had no business to tell it to me, or to any other.", t: "Tarzan of the Apes", a: "Edgar Rice Burroughs", y: 1912, o: ["The Lost World", "King Solomon's Mines", "The Jungle Book"]},
      {l: "I address these lines—written in India—to my relatives in England.", t: "The Moonstone", a: "Wilkie Collins", y: 1868, o: ["The Woman in White", "No Name", "Armadale"]},
      {l: "He—for there could be no doubt of his sex, though the fashion of the time did something to disguise it—was in the act of slicing at the head of a Moor which swung from the rafters.", t: "Orlando", a: "Virginia Woolf", y: 1928, o: ["To the Lighthouse", "Jacob's Room", "The Voyage Out"]}
    ],
    f: {s: "It is a curious thing that at my age—fifty-five last birthday—", e: "I should find myself taking up a pen to try and write a history.", x: ["I should still be dreaming of diamonds.", "I should be setting out for Africa once more."], t: "King Solomon's Mines", a: "H. Rider Haggard", y: 1885}
  },
  {
    q: [
      {l: "Cedric himself knew nothing whatever about it.", t: "Little Lord Fauntleroy", a: "Frances Hodgson Burnett", y: 1886, o: ["A Little Princess", "The Secret Garden", "Little Women"]},
      {l: "In that pleasant district of merry England which is watered by the river Don, there extended in ancient times a large forest…", t: "Ivanhoe", a: "Walter Scott", y: 1819, o: ["Rob Roy", "Waverley", "The Talisman"]},
      {l: "I had the story, bit by bit, from various people, and, as generally happens in such cases, each time it was a different story.", t: "Ethan Frome", a: "Edith Wharton", y: 1911, o: ["The Age of Innocence", "Summer", "The House of Mirth"]},
      {l: "With a single drop of ink for a mirror, the Egyptian sorcerer undertakes to reveal to any chance comer far-reaching visions of the past.", t: "Adam Bede", a: "George Eliot", y: 1859, o: ["Silas Marner", "Middlemarch", "Romola"]}
    ],
    f: {s: "In the first place, Cranford is in possession of the Amazons;", e: "all the holders of houses above a certain rent are women.", x: ["no gentleman may stay in the town after nine o'clock.", "every husband is either at sea or in the churchyard."], t: "Cranford", a: "Elizabeth Gaskell", y: 1853}
  },
  {
    q: [
      {l: "The old stage coach was rumbling along the dusty road that runs from Maplewood to Riverboro.", t: "Rebecca of Sunnybrook Farm", a: "Kate Douglas Wiggin", y: 1903, o: ["Pollyanna", "Anne of Green Gables", "What Katy Did"]},
      {l: "It was a feature peculiar to the colonial wars of North America, that the toils and dangers of the wilderness were to be encountered before the adverse hosts could meet.", t: "The Last of the Mohicans", a: "James Fenimore Cooper", y: 1826, o: ["The Deerslayer", "The Pathfinder", "The Prairie"]},
      {l: "Selden paused in surprise.", t: "The House of Mirth", a: "Edith Wharton", y: 1905, o: ["The Age of Innocence", "The Portrait of a Lady", "The Awakening"]},
      {l: "In these times of ours, though concerning the exact year there is no need to be precise, a boat of dirty and disreputable appearance, with two figures in it, floated on the Thames…", t: "Our Mutual Friend", a: "Charles Dickens", y: 1865, o: ["Bleak House", "Little Dorrit", "Dombey and Son"]}
    ],
    f: {s: "The stranger came early in February, one wintry day,", e: "through a biting wind and a driving snow,", x: ["when the whole village was fast asleep,", "with nothing but a lantern and a black bag,"], t: "The Invisible Man", a: "H. G. Wells", y: 1897}
  },
  {
    q: [
      {l: "{Dombey} sat in the corner of the darkened room in the great arm-chair by the bedside, and {Son} lay tucked up warm in a little basket bedstead…", t: "Dombey and Son", a: "Charles Dickens", y: 1848, o: ["Martin Chuzzlewit", "Hard Times", "Our Mutual Friend"]},
      {l: "All true histories contain instruction; though, in some, the treasure may be hard to find…", t: "Agnes Grey", a: "Anne Brontë", y: 1847, o: ["The Tenant of Wildfell Hall", "Jane Eyre", "Shirley"]},
      {l: "On a hill by the Mississippi where Chippewas camped two generations ago, a girl stood in relief against the cornflower blue of Northern sky.", t: "Main Street", a: "Sinclair Lewis", y: 1920, o: ["Babbitt", "Elmer Gantry", "Arrowsmith"]},
      {l: "I was ever of opinion, that the honest man who married and brought up a large family, did more service than he who continued single…", t: "The Vicar of Wakefield", a: "Oliver Goldsmith", y: 1766, o: ["Tom Jones", "Tristram Shandy", "Joseph Andrews"]}
    ],
    f: {s: "Thirty years ago, Marseilles", e: "lay burning in the sun, one day.", x: ["was a city of thieves and sailors.", "lay shivering under a winter sky."], t: "Little Dorrit", a: "Charles Dickens", y: 1857}
  },
  {
    q: [
      {l: "The towers of Zenith aspired above the morning mist…", t: "Babbitt", a: "Sinclair Lewis", y: 1922, o: ["Main Street", "Arrowsmith", "The Great Gatsby"]},
      {l: "One January day, thirty years ago, the little town of Hanover, anchored on a windy Nebraska tableland, was trying not to be blown away.", t: "O Pioneers!", a: "Willa Cather", y: 1913, o: ["My Ántonia", "The Song of the Lark", "Main Street"]},
      {l: "Those privileged to be present at a family festival of the Forsytes have seen that charming and instructive sight—an upper middle-class family in full plumage.", t: "The Man of Property", a: "John Galsworthy", y: 1906, o: ["In Chancery", "To Let", "The Old Wives' Tale"]},
      {l: "The Rev. Septimus Harding was, a few years since, a beneficed clergyman residing in the cathedral town of ——; let us call it Barchester.", t: "The Warden", a: "Anthony Trollope", y: 1855, o: ["Barchester Towers", "Middlemarch", "Cranford"]}
    ],
    f: {s: "Under certain circumstances there are few hours in life more agreeable than", e: "the hour dedicated to the ceremony known as afternoon tea.", x: ["the hour before a long journey begins.", "the last hour of a summer evening."], t: "The Portrait of a Lady", a: "Henry James", y: 1881}
  },
  {
    q: [
      {l: "‘So of course,’ wrote Betty Flanders, pressing her heels rather deeper in the sand, ‘there was nothing for it but to leave.’", t: "Jacob's Room", a: "Virginia Woolf", y: 1922, o: ["Mrs Dalloway", "Night and Day", "The Voyage Out"]},
      {l: "Was she beautiful or not beautiful?", t: "Daniel Deronda", a: "George Eliot", y: 1876, o: ["Middlemarch", "Romola", "Felix Holt"]},
      {l: "When Caroline Meeber boarded the afternoon train for Chicago, her total outfit consisted of a small trunk, a cheap imitation alligator-skin satchel…", t: "Sister Carrie", a: "Theodore Dreiser", y: 1900, o: ["An American Tragedy", "The House of Mirth", "Main Street"]},
      {l: "To dwellers in a wood almost every species of tree has its voice as well as its feature.", t: "Under the Greenwood Tree", a: "Thomas Hardy", y: 1872, o: ["The Woodlanders", "Far from the Madding Crowd", "A Pair of Blue Eyes"]}
    ],
    f: {s: "This is the saddest story", e: "I have ever heard.", x: ["ever told in Paris.", "that never really happened."], t: "The Good Soldier", a: "Ford Madox Ford", y: 1915}
  },
  {
    q: [
      {l: "Sherlock Holmes took his bottle from the corner of the mantel-piece and his hypodermic syringe from its neat morocco case.", t: "The Sign of Four", a: "Arthur Conan Doyle", y: 1890, o: ["A Study in Scarlet", "The Valley of Fear", "The Lost World"]},
      {l: "In the ancient city of London, on a certain autumn day in the second quarter of the sixteenth century, a boy was born to a poor family of the name of Canty, who did not want him.", t: "The Prince and the Pauper", a: "Mark Twain", y: 1881, o: ["A Connecticut Yankee in King Arthur's Court", "Oliver Twist", "Kidnapped"]},
      {l: "In the latter days of July in the year 185‑, a most important question was for ten days hourly asked in the cathedral city of {Barchester}…", t: "Barchester Towers", a: "Anthony Trollope", y: 1857, o: ["The Warden", "Middlemarch", "Cranford"]},
      {l: "Ours is essentially a tragic age, so we refuse to take it tragically.", t: "Lady Chatterley's Lover", a: "D. H. Lawrence", y: 1928, o: ["Sons and Lovers", "Mrs Dalloway", "The Good Soldier"]}
    ],
    f: {s: "In the sea, once upon a time, O my Best Beloved,", e: "there was a Whale, and he ate fishes.", x: ["there lived a very curious Crab.", "there was an Island with no name."], t: "Just So Stories", a: "Rudyard Kipling", y: 1902}
  },
  {
    q: [
      {l: "Late in the afternoon of a chilly day in February, two gentlemen were sitting alone over their wine, in a well-furnished dining parlor, in the town of P——, in Kentucky.", t: "Uncle Tom's Cabin", a: "Harriet Beecher Stowe", y: 1852, o: ["Little Women", "The Last of the Mohicans", "The Scarlet Letter"]},
      {l: "Mr. Hungerton, her father, really was the most tactless person upon earth,—a fluffy, feathery, untidy cockatoo of a man, perfectly good-natured, but absolutely centred upon his own silly self.", t: "The Lost World", a: "Arthur Conan Doyle", y: 1912, o: ["The Hound of the Baskervilles", "King Solomon's Mines", "The Time Machine"]},
      {l: "The {Browns} have become illustrious by the pen of Thackeray and the pencil of Doyle, within the memory of the young gentlemen who are now matriculating at the universities.", t: "Tom Brown's School Days", a: "Thomas Hughes", y: 1857, o: ["Stalky & Co.", "Vanity Fair", "Eric, or, Little by Little"]},
      {l: "A girl came out of lawyer Royall's house, at the end of the one street of North Dormer, and stood on the doorstep.", t: "Summer", a: "Edith Wharton", y: 1917, o: ["Ethan Frome", "Main Street", "O Pioneers!"]}
    ],
    f: {s: "This is a Tale about a tail—", e: "a tail that belonged to a little red squirrel, and his name was Nutkin.", x: ["a tail that was far too bushy for its own good.", "a tail that went missing one autumn morning."], t: "The Tale of Squirrel Nutkin", a: "Beatrix Potter", y: 1903}
  },
  {
    q: [
      {l: "The first ray of light which illumines the gloom, and converts into a dazzling brilliancy that obscurity in which the earlier history of the public career of the immortal {Pickwick} would appear to be involved…", t: "The Pickwick Papers", a: "Charles Dickens", y: 1837, o: ["Nicholas Nickleby", "Oliver Twist", "Sketches by Boz"]},
      {l: "When Mr. Hiram B. Otis, the American Minister, bought {Canterville} Chase, every one told him he was doing a very foolish thing, as there was no doubt at all that the place was haunted.", t: "The Canterville Ghost", a: "Oscar Wilde", y: 1887, o: ["The Picture of Dorian Gray", "The Turn of the Screw", "The Woman in White"]},
      {l: "Ursula and Gudrun Brangwen sat one morning in the window-bay of their father's house in Beldover, working and talking.", t: "Women in Love", a: "D. H. Lawrence", y: 1920, o: ["Sons and Lovers", "Lady Chatterley's Lover", "Howards End"]},
      {l: "Those two girls, Constance and Sophia Baines, paid no heed to the manifold interest of their situation, of which, indeed, they had never been conscious.", t: "The Old Wives' Tale", a: "Arnold Bennett", y: 1908, o: ["Anna of the Five Towns", "Little Women", "Middlemarch"]}
    ],
    f: {s: "To Sherlock Holmes", e: "she is always the woman.", x: ["the game was always afoot.", "the truth was always elementary."], t: "The Adventures of Sherlock Holmes", a: "Arthur Conan Doyle", y: 1892}
  },
  {
    q: [
      {l: "Whoever has made a voyage up the Hudson must remember the Kaatskill mountains.", t: "Rip Van Winkle", a: "Washington Irving", y: 1819, o: ["The Legend of Sleepy Hollow", "The Last of the Mohicans", "Moby-Dick"]},
      {l: "This is the story of the different ways we looked for {treasure}, and I think when you have read it you will see that we were not lazy about the looking.", t: "The Story of the Treasure Seekers", a: "E. Nesbit", y: 1899, o: ["The Railway Children", "Five Children and It", "Treasure Island"]},
      {l: "The Brangwens had lived for generations on the Marsh Farm, in the meadows where the Erewash twisted sluggishly through alder trees, separating Derbyshire from Nottinghamshire.", t: "The Rainbow", a: "D. H. Lawrence", y: 1915, o: ["Women in Love", "Sons and Lovers", "Adam Bede"]},
      {l: "Let the reader be introduced to Lady Carbury, upon whose character and doings much will depend of whatever interest these pages may have, as she sits at her writing-table in her own room in her own house in Welbeck Street.", t: "The Way We Live Now", a: "Anthony Trollope", y: 1875, o: ["Vanity Fair", "The Warden", "Can You Forgive Her?"]}
    ],
    f: {s: "To begin with", e: "the old rigmarole of childhood.", x: ["the day the doctor came to call.", "a word about the weather."], t: "Wives and Daughters", a: "Elizabeth Gaskell", y: 1866}
  },
  {
    q: [
      {l: "An ancient English Cathedral Town?", t: "The Mystery of Edwin Drood", a: "Charles Dickens", y: 1870, o: ["Barchester Towers", "Great Expectations", "The Moonstone"]},
      {l: "It began with the day when it was almost the Fifth of November, and a doubt arose in some breast—Robert's, I fancy—as to the quality of the fireworks laid in for the Guy Fawkes celebration.", t: "The Phoenix and the Carpet", a: "E. Nesbit", y: 1904, o: ["Five Children and It", "The Railway Children", "The Enchanted Castle"]},
      {l: "The weather door of the smoking-room had been left open to the North Atlantic fog, as the big liner rolled and lifted, whistling to warn the fishing-fleet.", t: "Captains Courageous", a: "Rudyard Kipling", y: 1897, o: ["Moby-Dick", "Treasure Island", "Kim"]},
      {l: "Amory Blaine inherited from his mother every trait, except the stray inexpressible few, that made him worth while.", t: "This Side of Paradise", a: "F. Scott Fitzgerald", y: 1920, o: ["The Great Gatsby", "Babbitt", "The Age of Innocence"]}
    ],
    f: {s: "The suburb of Saffron Park lay on the sunset side of London,", e: "as red and ragged as a cloud of sunset.", x: ["as quiet and grey as a sleeping cat.", "where the trains ran late and the gardens ran wild."], t: "The Man Who Was Thursday", a: "G. K. Chesterton", y: 1908}
  },
  {
    q: [
      {l: "‘I am inclined to think—’ said I. ‘I should do so,’ Sherlock Holmes remarked impatiently.", t: "The Valley of Fear", a: "Arthur Conan Doyle", y: 1915, o: ["A Study in Scarlet", "The Hound of the Baskervilles", "The Moonstone"]},
      {l: "Half-way down a by-street of one of our New England towns stands a rusty wooden house, with {seven} acutely peaked {gables}, facing towards various points of the compass, and a huge, clustered chimney in the midst.", t: "The House of the Seven Gables", a: "Nathaniel Hawthorne", y: 1851, o: ["The Scarlet Letter", "Little Women", "Uncle Tom's Cabin"]},
      {l: "It was a Sunday evening in October, and in common with many other young ladies of her class, Katharine Hilbery was pouring out tea.", t: "Night and Day", a: "Virginia Woolf", y: 1919, o: ["Mrs Dalloway", "Howards End", "The Age of Innocence"]},
      {l: "An author ought to consider himself, not as a gentleman who gives a private or eleemosynary treat, but rather as one who keeps a public ordinary, at which all persons are welcome for their money.", t: "Tom Jones", a: "Henry Fielding", y: 1749, o: ["Joseph Andrews", "Clarissa", "Moll Flanders"]}
    ],
    f: {s: "I wish either my father or my mother, or indeed both of them, as they were in duty both equally bound to it,", e: "had minded what they were about when they begot me;", x: ["had told me the truth about the family fortune;", "had stayed in Yorkshire where they belonged;"], t: "Tristram Shandy", a: "Laurence Sterne", y: 1759}
  },
  {
    q: [
      {l: "It was four o'clock when the ceremony was over and the carriages began to arrive.", t: "The Jungle", a: "Upton Sinclair", y: 1906, o: ["Sister Carrie", "The Call of the Wild", "Main Street"]},
      {l: "In the year 1775, there stood upon the borders of Epping Forest, at a distance of about twelve miles from London…", t: "Barnaby Rudge", a: "Charles Dickens", y: 1841, o: ["A Tale of Two Cities", "Oliver Twist", "Lorna Doone"]},
      {l: "As the streets that lead from the Strand to the Embankment are very narrow, it is better not to walk down them arm-in-arm.", t: "The Voyage Out", a: "Virginia Woolf", y: 1915, o: ["To the Lighthouse", "A Room with a View", "Mrs Dalloway"]},
      {l: "Captain MacWhirr, of the steamer Nan-Shan, had a physiognomy that, in the order of material appearances, was the exact counterpart of his mind…", t: "Typhoon", a: "Joseph Conrad", y: 1902, o: ["Lord Jim", "Heart of Darkness", "Captains Courageous"]}
    ],
    f: {s: "Of late years", e: "an abundant shower of curates has fallen upon the north of England:", x: ["a great many mills have been built in the West Riding:", "the price of wool has troubled every family in Yorkshire:"], t: "Shirley", a: "Charlotte Brontë", y: 1849}
  },
  {
    q: [
      {l: "I scarcely know where to begin, though I sometimes facetiously place the cause of it all to Charley Furuseth's credit.", t: "The Sea-Wolf", a: "Jack London", y: 1904, o: ["The Call of the Wild", "White Fang", "Moby-Dick"]},
      {l: "Robert Bunting and Ellen his wife sat before their dully burning, carefully-banked-up fire.", t: "The Lodger", a: "Marie Belloc Lowndes", y: 1913, o: ["The Secret Agent", "The Thirty-Nine Steps", "The Moonstone"]},
      {l: "As no lady or gentleman, with any claims to polite breeding, can possibly sympathize with the {Chuzzlewit} Family without being first assured of the extreme antiquity of the race…", t: "Martin Chuzzlewit", a: "Charles Dickens", y: 1844, o: ["Dombey and Son", "Little Dorrit", "Our Mutual Friend"]},
      {l: "In 1913, when Anthony Patch was twenty-five, two years were already gone since irony, the Holy Ghost of this later day, had, theoretically at least, descended upon him.", t: "The Beautiful and Damned", a: "F. Scott Fitzgerald", y: 1922, o: ["The Great Gatsby", "Babbitt", "The House of Mirth"]}
    ],
    f: {s: "A green and yellow parrot, which hung in a cage outside the door,", e: "kept repeating over and over:", x: ["watched the ladies come and go:", "was the only one who knew the secret:"], t: "The Awakening", a: "Kate Chopin", y: 1899}
  },
  // ===== From 15 Dec 2026 (14 new days, Christmas Eve and Christmas Day included) =====
  {"q": [{"l": "High above the city, on a tall column, stood the statue of the {Happy Prince}.", "t": "The Happy Prince", "a": "Oscar Wilde", "y": 1888, "o": ["The Selfish Giant", "The Little Match Girl", "The Steadfast Tin Soldier"]}, {"l": "The year 1866 was signalised by a remarkable incident, a mysterious and puzzling phenomenon…", "t": "Twenty Thousand Leagues Under the Sea", "a": "Jules Verne", "y": 1870, "o": ["Journey to the Centre of the Earth", "Around the World in Eighty Days", "The Lost World"]}, {"l": "I am a rather elderly man.", "t": "Bartleby, the Scrivener", "a": "Herman Melville", "y": 1853, "o": ["Rip Van Winkle", "The Old Man and the Sea", "Silas Marner"]}, {"l": "It lay down in a hollow, rich with fine old timber and luxuriant pastures;…", "t": "Lady Audley's Secret", "a": "Mary Elizabeth Braddon", "y": 1862, "o": ["East Lynne", "The Woman in White", "Cranford"]}], "f": {"s": "In 1815, M. Charles-François-Bienvenu Myriel was Bishop of D——.", "e": "He was an old man of about seventy-five years of age;", "x": ["He had come to the see from Paris with his sister;", "He was a man of about sixty, and had once been a soldier;"], "t": "Les Misérables", "a": "Victor Hugo", "y": 1862, "tr": "Isabel F. Hapgood"}},
  {"q": [{"l": "One morning a little rabbit sat on a bank.", "t": "The Tale of Benjamin Bunny", "a": "Beatrix Potter", "y": 1904, "o": ["The Velveteen Rabbit", "The Tale of Mr. Tod", "Watership Down"]}, {"l": "In a village of {La Mancha}, the name of which I have no desire to call to mind…", "t": "Don Quixote", "a": "Miguel de Cervantes", "y": 1605, "o": ["Gil Blas", "Candide", "The Three Musketeers"], "tr": "John Ormsby"}, {"l": "It is very seldom that mere ordinary people like John and myself secure ancestral halls for the summer.", "t": "The Yellow Wallpaper", "a": "Charlotte Perkins Gilman", "y": 1892, "o": ["The Turn of the Screw", "Daisy Miller", "The Awakening"]}, {"l": "Major {Amberson} had ‘made a fortune’ in 1873, when other people were losing fortunes,…", "t": "The Magnificent Ambersons", "a": "Booth Tarkington", "y": 1918, "o": ["The Age of Innocence", "Main Street", "The House of Mirth"]}], "f": {"s": "On the 24th of February, 1815, the look-out at Notre-Dame de la Garde", "e": "signalled the three-master, the Pharaon from Smyrna, Trieste, and Naples.", "x": ["sighted a black brig, the Marseille, from Algiers, Tunis, and Malta.", "rang the bell for the schooner Corsaire, home from Genoa and Livorno."], "t": "The Count of Monte Cristo", "a": "Alexandre Dumas", "y": 1844}},
  {"q": [{"l": "Every afternoon, as they were coming from school, the children used to go and play in the {Giant}'s garden.", "t": "The Selfish Giant", "a": "Oscar Wilde", "y": 1888, "o": ["The Happy Prince", "Jack and the Beanstalk", "The Secret Garden"]}, {"l": "On the first Monday of the month of April, 1625, the market town of Meung…", "t": "The Three Musketeers", "a": "Alexandre Dumas", "y": 1844, "o": ["The Count of Monte Cristo", "The Scarlet Pimpernel", "Les Misérables"]}, {"l": "A man stood upon a railroad bridge in northern Alabama, looking down into the swift water twenty feet below.", "t": "An Occurrence at Owl Creek Bridge", "a": "Ambrose Bierce", "y": 1890, "o": ["The Red Badge of Courage", "The Legend of Sleepy Hollow", "To Build a Fire"]}, {"l": "The village of {Moonfleet} lies half a mile from the sea…", "t": "Moonfleet", "a": "J. Meade Falkner", "y": 1898, "o": ["Jamaica Inn", "Treasure Island", "Kidnapped"]}], "f": {"s": "True!—nervous—very, very dreadfully nervous I had been and am;", "e": "but why will you say that I am mad?", "x": ["but I swear to you that I am calm now.", "and yet I tell you this story quite calmly."], "t": "The Tell-Tale Heart", "a": "Edgar Allan Poe", "y": 1843}},
  {"q": [{"l": "What a funny sight it is to see a brood of ducklings with a hen!", "t": "The Tale of Jemima Puddle-Duck", "a": "Beatrix Potter", "y": 1908, "o": ["The Ugly Duckling", "The Tale of Tom Kitten", "The Little Red Hen"]}, {"l": "The {Opera} ghost really existed.", "t": "The Phantom of the Opera", "a": "Gaston Leroux", "y": 1910, "o": ["The Canterville Ghost", "The Hunchback of Notre-Dame", "Dracula"], "tr": "Alexander Teixeira de Mattos"}, {"l": "Knowing that Mrs. Mallard was afflicted with a heart trouble, great care was taken to break to her as gently as possible the news of her husband's death.", "t": "The Story of an Hour", "a": "Kate Chopin", "y": 1894, "o": ["The Awakening", "The Yellow Wallpaper", "Ethan Frome"]}, {"l": "When I was a small boy at the beginning of the century I remember an old man who wore knee-breeches…", "t": "The Way of All Flesh", "a": "Samuel Butler", "y": 1903, "o": ["Erewhon", "Father and Son", "The Old Wives' Tale"]}], "f": {"s": "Why should I not publish my diary?", "e": "I have often seen reminiscences of people I have never even heard of,", "x": ["Everybody of any importance publishes theirs, and I am of some importance in Holloway.", "Carrie says it is the most sensible thing I have ever thought of."], "t": "The Diary of a Nobody", "a": "George and Weedon Grossmith", "y": 1892}},
  {"q": [{"l": "We were in class when the head-master came in, followed by a ‘new fellow,’ not wearing the school uniform,…", "t": "Madame Bovary", "a": "Gustave Flaubert", "y": 1857, "o": ["Tom Brown's School Days", "Sentimental Education", "Thérèse Raquin"], "tr": "Eleanor Marx-Aveling"}, {"l": "In the bosom of one of those spacious coves which indent the eastern shore of the Hudson…", "t": "The Legend of Sleepy Hollow", "a": "Washington Irving", "y": 1820, "o": ["The Last of the Mohicans", "The House of the Seven Gables", "Moby-Dick"]}, {"l": "Without, the night was cold and wet…", "t": "The Monkey's Paw", "a": "W. W. Jacobs", "y": 1902, "o": ["The Signal-Man", "The Turn of the Screw", "The Canterville Ghost"]}, {"l": "The Jebel es Zubleh is a mountain fifty miles and more in length, and so narrow that its tracery on the map…", "t": "Ben-Hur", "a": "Lew Wallace", "y": 1880, "o": ["Quo Vadis", "The Last Days of Pompeii", "King Solomon's Mines"]}], "f": {"s": "Roving has always been, and still is,", "e": "my ruling passion, the joy of my heart, the very sunshine of my existence.", "x": ["the dearest wish of every boy who was ever born near the sea.", "the trade of my family, as it was of my father and grandfather before me."], "t": "The Coral Island", "a": "R. M. Ballantyne", "y": 1857}},
  {"q": [{"l": "Once upon a time there was a very beautiful doll's-house; it was red brick with white windows,…", "t": "The Tale of Two Bad Mice", "a": "Beatrix Potter", "y": 1904, "o": ["The Tale of Mrs. Tittlemouse", "A Little Princess", "The Borrowers"]}, {"l": "On February the First 1887, the Lady Vain was lost by collision with a derelict when about the latitude 1° S. and longitude 107° W.", "t": "The Island of Doctor Moreau", "a": "H. G. Wells", "y": 1896, "o": ["Treasure Island", "The Coral Island", "Robinson Crusoe"]}, {"l": "Day had broken cold and gray, exceedingly cold and gray, when the man turned aside from the main Yukon trail…", "t": "To Build a Fire", "a": "Jack London", "y": 1908, "o": ["The Call of the Wild", "White Fang", "The Sea-Wolf"]}, {"l": "Ye who listen with credulity to the whispers of fancy, and pursue with eagerness the phantoms of hope;…", "t": "Rasselas", "a": "Samuel Johnson", "y": 1759, "o": ["Candide", "Gulliver's Travels", "The Vicar of Wakefield"]}], "f": {"s": "There was once a little princess", "e": "whose father was king over a great country full of mountains and valleys.", "x": ["who lived in a castle at the top of a hill, and never once went outside it.", "whose nurse was the crossest woman in all the kingdom."], "t": "The Princess and the Goblin", "a": "George MacDonald", "y": 1872}},
  {"q": [{"l": "‘She said that she would dance with me if I brought her red roses,’ cried the young Student;…", "t": "The Nightingale and the Rose", "a": "Oscar Wilde", "y": 1888, "o": ["The Happy Prince", "The Snow Queen", "The Secret Garden"]}, {"l": "Alexey Fyodorovitch {Karamazov} was the third son of Fyodor Pavlovitch {Karamazov}…", "t": "The Brothers Karamazov", "a": "Fyodor Dostoevsky", "y": 1880, "o": ["Fathers and Sons", "War and Peace", "Crime and Punishment"], "tr": "Constance Garnett"}, {"l": "If anybody cares to read a simple tale told simply, I, John Ridd, of the parish of Oare…", "t": "Lorna Doone", "a": "R. D. Blackmore", "y": 1869, "o": ["Westward Ho!", "Far from the Madding Crowd", "Under the Greenwood Tree"]}, {"l": "It was said that a new person had appeared on the sea-front: a {lady with a little dog}.", "t": "The Lady with the Dog", "a": "Anton Chekhov", "y": 1899, "o": ["The Cherry Orchard", "Daisy Miller", "Death in Venice"], "tr": "Constance Garnett"}], "f": {"s": "Manfred, Prince of {Otranto}, had one son and one daughter:", "e": "the latter, a most beautiful virgin, aged eighteen, was called Matilda.", "x": ["the former, a sickly youth, was the only hope of his house.", "the elder was promised to a knight, the younger to the Church."], "t": "The Castle of Otranto", "a": "Horace Walpole", "y": 1764}},
  {"q": [{"l": "Once upon a time there was a little girl called Lucie, who lived at a farm called Little-town.", "t": "The Tale of Mrs. Tiggy-Winkle", "a": "Beatrix Potter", "y": 1905, "o": ["Heidi", "The Tale of Jemima Puddle-Duck", "Little Women"]}, {"l": "During the whole of a dull, dark, and soundless day in the autumn of the year…", "t": "The Fall of the House of Usher", "a": "Edgar Allan Poe", "y": 1839, "o": ["Wuthering Heights", "The Turn of the Screw", "Bleak House"]}, {"l": "A sharp clip-clop of iron-shod hoofs deadened and died away, and clouds of yellow dust drifted from under the cottonwoods…", "t": "Riders of the Purple Sage", "a": "Zane Grey", "y": 1912, "o": ["The Virginian", "The Call of the Wild", "The Last of the Mohicans"]}, {"l": "Strether's first question, when he reached the hotel, was about his friend;…", "t": "The Ambassadors", "a": "Henry James", "y": 1903, "o": ["The Age of Innocence", "The Good Soldier", "Daisy Miller"]}], "f": {"s": "The first Wednesday in every month was a Perfectly Awful Day—", "e": "a day to be awaited with dread, endured with courage and forgotten with haste.", "x": ["a day of scrubbed floors, starched pinafores and visiting trustees.", "the day the orphans lined up in the hall to be looked over."], "t": "Daddy-Long-Legs", "a": "Jean Webster", "y": 1912}},
  {"q": [{"l": "In the time of swords and periwigs and full-skirted coats with flowered lappets…", "t": "The Tailor of Gloucester", "a": "Beatrix Potter", "y": 1903, "o": ["The Tale of Squirrel Nutkin", "The Three Musketeers", "Barnaby Rudge"]}, {"l": "‘My aunt will be down presently, Mr. Nuttel,’ said a very self-possessed young lady of fifteen;…", "t": "The Open Window", "a": "Saki", "y": 1914, "o": ["Sredni Vashtar", "The Importance of Being Earnest", "Lady Windermere's Fan"]}, {"l": "There were three of them—Jerry, Jimmy, and Kathleen.", "t": "The Enchanted Castle", "a": "E. Nesbit", "y": 1907, "o": ["Five Children and It", "The Railway Children", "Swallows and Amazons"]}, {"l": "Three hundred miles and more from Chimborazo, one hundred from the snows of Cotopaxi…", "t": "The Country of the Blind", "a": "H. G. Wells", "y": 1904, "o": ["The Lost World", "King Solomon's Mines", "Lost Horizon"]}], "f": {"s": "In a secluded and mountainous part of Stiria", "e": "there was in old time a valley of the most surprising and luxuriant fertility.", "x": ["there stood a castle so old that nobody remembered who had built it.", "there lived a miller who had more gold than any king."], "t": "The King of the Golden River", "a": "John Ruskin", "y": 1851}},
  {"q": [{"l": "The kettle began it!", "t": "The Cricket on the Hearth", "a": "Charles Dickens", "y": 1845, "o": ["A Christmas Carol", "The Chimes", "The Old Curiosity Shop"]}, {"l": "I have been asked to tell you about the {back of the north wind}.", "t": "At the Back of the North Wind", "a": "George MacDonald", "y": 1871, "o": ["The Snow Queen", "The Princess and the Goblin", "Peter Pan"]}, {"l": "‘Halloa! Below there!’", "t": "The Signal-Man", "a": "Charles Dickens", "y": 1866, "o": ["The Railway Children", "The Monkey's Paw", "The Thirty-Nine Steps"]}, {"l": "‘Yes,’ said the dealer, ‘our windfalls are of various kinds.’", "t": "Markheim", "a": "Robert Louis Stevenson", "y": 1885, "o": ["The Body Snatcher", "Silas Marner", "Our Mutual Friend"]}], "f": {"s": "’Twas the night before Christmas, when all through the house", "e": "Not a creature was stirring, not even a mouse;", "x": ["Each child was asleep in a bed warm and snug;", "The fire had burned low and the candles were out;"], "t": "A Visit from St. Nicholas", "a": "Clement Clarke Moore", "y": 1823}},
  {"q": [{"l": "It looked like a good thing: but wait till I tell you.", "t": "The Ransom of Red Chief", "a": "O. Henry", "y": 1907, "o": ["The Adventures of Tom Sawyer", "Just William", "The Prince and the Pauper"]}, {"l": "The thousand injuries of Fortunato I had borne as I best could, but when he ventured upon insult I vowed revenge.", "t": "The Cask of Amontillado", "a": "Edgar Allan Poe", "y": 1846, "o": ["The Count of Monte Cristo", "The Tell-Tale Heart", "Wuthering Heights"]}, {"l": "‘Hole!’ said Mr. {Polly}, and then for a change, and with greatly increased emphasis: ‘’Ole!’", "t": "The History of Mr Polly", "a": "H. G. Wells", "y": 1910, "o": ["Kipps", "The Diary of a Nobody", "Three Men in a Boat"]}, {"l": "{Young Goodman Brown} came forth at sunset into the street at Salem village;…", "t": "Young Goodman Brown", "a": "Nathaniel Hawthorne", "y": 1835, "o": ["The Scarlet Letter", "The Crucible", "Rip Van Winkle"]}], "f": {"s": "One dollar and eighty-seven cents.", "e": "That was all.", "x": ["It would never be enough.", "Not one cent more."], "t": "The Gift of the Magi", "a": "O. Henry", "y": 1905}},
  {"q": [{"l": "Brother to a Prince and fellow to a beggar if he be found worthy.", "t": "The Man Who Would Be King", "a": "Rudyard Kipling", "y": 1888, "o": ["The Prince and the Pauper", "Kim", "Lord Jim"]}, {"l": "It is a melancholy object to those who walk through this great town, or travel in the country…", "t": "A Modest Proposal", "a": "Jonathan Swift", "y": 1729, "o": ["Gulliver's Travels", "Oliver Twist", "Hard Times"]}, {"l": "In compliance with the request of a friend of mine, who wrote me from the East, I called on good-natured, garrulous old Simon Wheeler…", "t": "The Celebrated Jumping Frog of Calaveras County", "a": "Mark Twain", "y": 1865, "o": ["The Luck of Roaring Camp", "Life on the Mississippi", "Roughing It"]}, {"l": "Conradin was ten years old, and the doctor had pronounced his professional opinion that the boy would not live another five years.", "t": "Sredni Vashtar", "a": "Saki", "y": 1911, "o": ["The Rocking-Horse Winner", "The Secret Garden", "Kim"]}], "f": {"s": "He was born with a gift of laughter", "e": "and a sense that the world was mad.", "x": ["and a talent for getting into trouble.", "and a tongue that could talk him out of anything."], "t": "Scaramouche", "a": "Rafael Sabatini", "y": 1921}},
  {"q": [{"l": "And after all the weather was ideal.", "t": "The Garden Party", "a": "Katherine Mansfield", "y": 1922, "o": ["Mrs Dalloway", "A Room with a View", "The Age of Innocence"]}, {"l": "There was a woman who was beautiful, who started with all the advantages, yet she had no luck.", "t": "The Rocking-Horse Winner", "a": "D. H. Lawrence", "y": 1926, "o": ["Sons and Lovers", "The House of Mirth", "Vanity Fair"]}, {"l": "In the very olden time there lived a semi-barbaric king…", "t": "The Lady, or the Tiger?", "a": "Frank R. Stockton", "y": 1882, "o": ["The Man Who Would Be King", "The Prisoner of Zenda", "Ivanhoe"]}, {"l": "This could have occurred nowhere but in England, where men and sea interpenetrate, so to speak…", "t": "Youth", "a": "Joseph Conrad", "y": 1898, "o": ["Typhoon", "Captains Courageous", "Moby-Dick"]}], "f": {"s": "When I wrote the following pages, or rather the bulk of them,", "e": "I lived alone, in the woods, a mile from any neighbor,", "x": ["I was a clerk in Boston with little time to call my own,", "I had lately come home from two years at sea,"], "t": "Walden", "a": "Henry David Thoreau", "y": 1854}},
  {"q": [{"l": "The ‘{Red Death}’ had long devastated the country.", "t": "The Masque of the Red Death", "a": "Edgar Allan Poe", "y": 1842, "o": ["The Plague", "Journal of the Plague Year", "The Pit and the Pendulum"]}, {"l": "At the little town of Vevey, in Switzerland, there is a particularly comfortable hotel.", "t": "Daisy Miller", "a": "Henry James", "y": 1878, "o": ["A Room with a View", "Heidi", "The Ambassadors"]}, {"l": "I was sick—sick unto death with that long agony;…", "t": "The Pit and the Pendulum", "a": "Edgar Allan Poe", "y": 1842, "o": ["The Fall of the House of Usher", "Frankenstein", "The Monk"]}, {"l": "During a portion of the first half of the present century, and more particularly during the latter part of it, there flourished…", "t": "Washington Square", "a": "Henry James", "y": 1880, "o": ["The Age of Innocence", "The House of Mirth", "The Bostonians"]}], "f": {"s": "It was in Warwick Castle", "e": "that I came across the curious stranger whom I am going to talk about.", "x": ["that I first heard the old knight's story, told by the fire one winter night.", "that I lost my way among the tourists and found myself in another century."], "t": "A Connecticut Yankee in King Arthur's Court", "a": "Mark Twain", "y": 1889}},
  // ---- Added 14 Dec 2026 (second batch): short stories and tales ----
  {
    q: [
      {l: "Once upon a time there was a frog called Mr. Jeremy Fisher; he lived in a little damp house amongst the buttercups at the edge of a pond.", t: "The Tale of Mr. Jeremy Fisher", a: "Beatrix Potter", y: 1906, o: ["The Tale of Mrs. Tittlemouse", "The Wind in the Willows", "The Tale of Squirrel Nutkin"]},
      {l: "I had called upon my friend Sherlock Holmes upon the second morning after Christmas, with the intention of wishing him the compliments of the season.", t: "The Adventure of the Blue Carbuncle", a: "Arthur Conan Doyle", y: 1892, o: ["The Adventure of the Speckled Band", "The Sign of Four", "Silver Blaze"]},
      {l: "In the High and Far-Off Times the Elephant, O Best Beloved, had no trunk.", t: "The Elephant's Child", a: "Rudyard Kipling", y: 1902, o: ["How the Leopard Got His Spots", "The Jungle Book", "The Elephant Man"]},
      {l: "For the most wild, yet most homely narrative which I am about to pen, I neither expect nor solicit belief.", t: "The Black Cat", a: "Edgar Allan Poe", y: 1843, o: ["The Tell-Tale Heart", "The Murders in the Rue Morgue", "The Turn of the Screw"]}
    ],
    f: {s: "Once upon a time there was a little chimney-sweep,", e: "and his name was Tom.", x: ["and he lived in a cupboard under the stairs.", "and he was the dirtiest boy in all London."], t: "The Water-Babies", a: "Charles Kingsley", y: 1863}
  },
  {
    q: [
      {l: "Once upon a time there were three little kittens, and their names were Mittens, Tom Kitten, and Moppet.", t: "The Tale of Tom Kitten", a: "Beatrix Potter", y: 1907, o: ["The Tale of Two Bad Mice", "The Tale of Peter Rabbit", "The Owl and the Pussy-Cat"]},
      {l: "I had called upon my friend, Mr. Sherlock Holmes, one day in the autumn of last year,…", t: "The Red-Headed League", a: "Arthur Conan Doyle", y: 1891, o: ["A Scandal in Bohemia", "The Hound of the Baskervilles", "The Five Orange Pips"]},
      {l: "This is the story of the great war that Rikki-tikki-tavi fought single-handed, through the bath-rooms of the big bungalow in Segowlee cantonment.", t: "Rikki-Tikki-Tavi", a: "Rudyard Kipling", y: 1894, o: ["Kim", "The Man Who Would Be King", "Toomai of the Elephants"]},
      {l: "Many years ago, I contracted an intimacy with a Mr. William Legrand.", t: "The Gold-Bug", a: "Edgar Allan Poe", y: 1843, o: ["Treasure Island", "The Purloined Letter", "Bartleby, the Scrivener"]}
    ],
    f: {s: "Johnny Town-mouse was born in a cupboard.", e: "Timmy Willie was born in a garden.", x: ["Timmy Willie was born in a teapot.", "His cousin was born in a very fine hat."], t: "The Tale of Johnny Town-Mouse", a: "Beatrix Potter", y: 1918}
  },
  {
    q: [
      {l: "Once upon a time there was a village shop.", t: "Ginger and Pickles", a: "Beatrix Potter", y: 1909, o: ["Cranford", "The Tale of Mrs. Tiggy-Winkle", "The Old Curiosity Shop"]},
      {l: "“I am afraid, Watson, that I shall have to go,” said Holmes, as we sat down together to our breakfast one morning.", t: "Silver Blaze", a: "Arthur Conan Doyle", y: 1892, o: ["The Valley of Fear", "The Red-Headed League", "The Lost World"]},
      {l: "In the days when everybody started fair, Best Beloved, the Leopard lived in a place called the High Veldt.", t: "How the Leopard Got His Spots", a: "Rudyard Kipling", y: 1902, o: ["The Elephant's Child", "The Jungle Book", "King Solomon's Mines"]},
      {l: "At Paris, just after dark one gusty evening in the autumn of 18—,…", t: "The Purloined Letter", a: "Edgar Allan Poe", y: 1844, o: ["The Phantom of the Opera", "Les Misérables", "The Murders in the Rue Morgue"]}
    ],
    f: {s: "The King's son was going to be married,", e: "so there were general rejoicings.", x: ["so the whole palace was in a terrible fluster.", "but nobody had thought to tell the bride."], t: "The Remarkable Rocket", a: "Oscar Wilde", y: 1888}
  },
  {
    q: [
      {l: "Once upon a time there was a wood-mouse, and her name was Mrs. Tittlemouse.", t: "The Tale of Mrs. Tittlemouse", a: "Beatrix Potter", y: 1910, o: ["The Tale of Mr. Jeremy Fisher", "The Tale of Two Bad Mice", "The Borrowers"]},
      {l: "One morning the old Water-rat put his head out of his hole.", t: "The Devoted Friend", a: "Oscar Wilde", y: 1888, o: ["The Wind in the Willows", "The Happy Prince", "The Tale of Samuel Whiskers"]},
      {l: "Hear and attend and listen; for this befell and behappened and became and was, O my Best Beloved, when the Tame animals were wild.", t: "The Cat that Walked by Himself", a: "Rudyard Kipling", y: 1902, o: ["How the Camel Got His Hump", "The Jungle Book", "Puss in Boots"]},
      {l: "When I was twenty-seven years old, I was a mining-broker's clerk in San Francisco,…", t: "The £1,000,000 Bank-Note", a: "Mark Twain", y: 1893, o: ["The Gift of the Magi", "Roughing It", "The Call of the Wild"]}
    ],
    f: {s: "It was the birthday of the Infanta.", e: "She was just twelve years of age, and the sun was shining brightly in the gardens of the palace.", x: ["The whole of Spain had been invited, and nobody had been told why.", "The court dwarf had been practising his dance since dawn."], t: "The Birthday of the Infanta", a: "Oscar Wilde", y: 1891}
  },
  {
    q: [
      {l: "In a little district west of Washington Square the streets have run crazy and broken themselves into small strips called “places.”", t: "The Last Leaf", a: "O. Henry", y: 1907, o: ["Washington Square", "The Gift of the Magi", "The Age of Innocence"]},
      {l: "It was a hot afternoon, and the railway carriage was correspondingly sultry,…", t: "The Storyteller", a: "Saki", y: 1914, o: ["The Railway Children", "The Signal-Man", "The Thirty-Nine Steps"]},
      {l: "It was a chill, rain-washed afternoon of a late August day,…", t: "Tobermory", a: "Saki", y: 1911, o: ["Three Men in a Boat", "The Open Window", "Mrs Dalloway"]},
      {l: "On glancing over my notes of the seventy odd cases in which I have during the last eight years studied the methods of my friend Sherlock Holmes,…", t: "The Adventure of the Speckled Band", a: "Arthur Conan Doyle", y: 1892, o: ["A Study in Scarlet", "The Adventure of the Blue Carbuncle", "The Moonstone"]}
    ],
    f: {s: "Now this is the next tale,", e: "and it tells how the Camel got his big hump.", x: ["and it tells why the Rhinoceros has such a baggy skin.", "and it is the longest and the best of all."], t: "How the Camel Got His Hump", a: "Rudyard Kipling", y: 1902}
  }
];
