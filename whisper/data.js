// Whisper: a daily game of Chinese whispers (the party game Americans call Telephone).
// A well-known phrase has been whispered down a line and come out garbled. The player sees the last line
// and has 5 goes to say what was first whispered. Every wrong guess (or pass) reveals the line before.
// DAYS run Monday first and get harder through the week; Sunday adds a "Real whispers" bonus question
// about a phrase that really did drift over the years.
//
// c   = the chain, first whispered line first, last (shown) line last. Six lines: original + 5 whispers.
//       Each step swaps one or two words, or moves the gaps between words, for something that sounds close.
// alt = other wordings of the original that also count (punctuation, case and apostrophes are ignored anyway).
// why = where the original comes from, shown at the end.
// bonus (Sunday only) = {q, o, why}: one-go multiple choice, answer first in o (the game shuffles them).
//
// Sourcing: the originals are proverbs, nursery rhymes and the King James Bible, all long out of copyright.
// Notes on where they come from were checked against standard phrase dictionaries; the reinforcements story
// is a legend and the note says so.

const DAYS = [
  // ===== Week 1 =====
  // Mon (gentlest)
  { c:["Humpty Dumpty sat on a wall",
       "Humpty Dumpty sat on a ball",
       "Lumpy Dumpty sat on a ball",
       "Lumpy Dumpty spat on a bowl",
       "Lumpy dump tea spat in a bowl",
       "Plum pie, dump tea, spat in a bowl"],
    alt:[],
    why:"The nursery rhyme has been in print since the late 1700s. Lewis Carroll made Humpty a character in Through the Looking-Glass (1871)." },

  // Tue
  { c:["Every cloud has a silver lining",
       "Every clown has a silver lining",
       "Every clown has a sliver lining",
       "Every clown has a sliver lighting",
       "Heavy clowns have a sliver lighting",
       "Heavy clowns hassle the lightning"],
    alt:["Every cloud's got a silver lining"],
    why:"The silver lining comes from Milton's masque Comus (1634), where a 'sable cloud' turns 'her silver lining on the night'. The proverb grew from it in the 1800s." },

  // Wed
  { c:["Birds of a feather flock together",
       "Birds of a feather flock to Heather",
       "Nerds of a feather flock to Heather",
       "Nerds in a sweater flock to Heather",
       "Nerds in a sweater mock the weather",
       "Nerds in a sweat or mock leather"],
    alt:["Birds of a feather"],
    why:"In print since the 1500s: people who are alike stick together, as birds of one kind do." },

  // Thu
  { c:["Don't count your chickens before they're hatched",
       "Don't count your kitchens before they're hatched",
       "Don't count your kitchens before they're matched",
       "Doughnut count your kitchens before the match",
       "Doughnut Countess kitchens before the match",
       "Doughnut Countess itches before the match"],
    alt:["Don't count your chickens before they hatch","Don't count your chickens before they are hatched","Do not count your chickens before they are hatched","Don't count your chickens"],
    why:"In English since the 1500s ('Counte not thy Chickens that unhatched be', 1570), and the idea goes back to Aesop's milkmaid daydreaming about her pail." },

  // Fri
  { c:["Absence makes the heart grow fonder",
       "Absence makes the hard grow fonder",
       "A bee's sense makes the hard grow fonder",
       "A bee's sense makes the yard grow fonder",
       "A beast's tents make the yard grow blonder",
       "Beast tents bake the yard blonder"],
    alt:[],
    why:"Made famous by Thomas Haynes Bayly's song Isle of Beauty (1844), though the Roman poet Propertius said much the same 1,900 years earlier." },

  // Sat
  { c:["For the love of money is the root of all evil",
       "For the love of honey is the root of all evil",
       "For the glove of honey is the root of all evil",
       "For the glove of honey is the route of all weevils",
       "For the glove of a bunny is the route of all weevils",
       "Four gloves of bunnies root out all weevils"],
    alt:["The love of money is the root of all evil","Love of money is the root of all evil"],
    why:"1 Timothy 6:10 in the King James Bible (1611). It's often whispered down to 'money is the root of all evil', but the original blames the love of it." },

  // Sun (hardest, with the Real whispers bonus)
  { c:["Send reinforcements, we're going to advance",
       "Send reinforcements, we're going to a dance",
       "Send three and fourpence, we're going to a dance",
       "Spend three and fourpence, we're going to a dance",
       "Spend three and four pints, we're going to a dance",
       "Spent free on four pints, we're glowing at a dance"],
    alt:["Send reinforcements, we are going to advance","Send reinforcements we're going to advance"],
    why:"The classic Chinese whispers story, usually set in the trenches of the First World War, with the message reaching HQ as 'Send three and fourpence, we're going to a dance'. Nobody has found the real message, so it's probably an old army joke.",
    bonus:{ q:"Real whispers: 'the spitting image' started out as something else. What?",
      o:["The spit and image","The splitting image","The spitten image","The spirit and image"],
      why:"People said a child was 'the very spit of' a parent, then 'the spit and image'. By the 1900s, said quickly, it was heard and written as 'spitting image'." } },
  // ===== Week 2 (from 15 Dec 2026) =====
  // Mon
  { c:["Twinkle, twinkle, little star",
       "Twinkle, twinkle, little car",
       "Sprinkle, sprinkle, little car",
       "Sprinkle, sprinkle, pickled car",
       "Sprinkle sprinkles, pickled jar",
       "Sprinkled sprinkles in a pickle jar"],
    alt:["Twinkle twinkle little star"],
    why:"Jane Taylor's poem The Star (1806). It's sung to an old French tune, Ah! vous dirai-je, maman, that Mozart wrote a set of variations on." },

  // Tue
  { c:["The early bird catches the worm",
       "The early bird catches the germ",
       "The curly bird catches the germ",
       "The curly bird scratches the germ",
       "The curly beard scratches the germ",
       "The surly beard scratches its perm"],
    alt:["Early bird catches the worm","The early bird gets the worm","Early bird gets the worm"],
    why:"In John Ray's collection of English proverbs (1670) as 'The early bird catcheth the worm'." },

  // Wed
  { c:["Mary had a little lamb",
       "Mary had a little jam",
       "Mary hid a little jam",
       "Marry, hid a little ham",
       "Merry kid, a little ham",
       "Merry kid, a lid of ham"],
    alt:[],
    why:"Sarah Josepha Hale's poem, published in Boston in 1830. It's said to be based on a real lamb that followed a girl called Mary Sawyer to school." },

  // Thu
  { c:["A stitch in time saves nine",
       "A stitch in thyme saves nine",
       "A witch in thyme saves nine",
       "A witch in thyme saves wine",
       "A twitch in thyme shaves wine",
       "A twitch in time shaves swine"],
    alt:["A stitch in time saves 9","Stitch in time saves nine"],
    why:"In print by 1732, in Thomas Fuller's Gnomologia: mend a small tear now and you won't have nine to mend later." },

  // Fri
  { c:["People who live in glass houses shouldn't throw stones",
       "People who live in grass houses shouldn't throw stones",
       "People who live in grass houses shouldn't grow stones",
       "Purple who live in grass houses shouldn't grow scones",
       "Purple ewes live in grass houses, shouldn't grow scones",
       "Purple ewes live in brass blouses, shouldn't grow scones"],
    alt:["People in glass houses shouldn't throw stones","Those who live in glass houses shouldn't throw stones","People who live in glass houses should not throw stones","People in glass houses"],
    why:"Chaucer has an early version in Troilus and Criseyde (about 1385): anyone with a head of glass should beware of flying stones." },

  // Sat
  { c:["The meek shall inherit the earth",
       "The meek shall inherit the Perth",
       "The beak shall inherit the Perth",
       "The beak shall in her hit the Perth",
       "The beak shell in her hit the purse",
       "The bike shed in her kit, the purse"],
    alt:["Blessed are the meek, for they shall inherit the earth","The meek will inherit the earth"],
    why:"Psalm 37:11 in the King James Bible (1611). Jesus repeats it in the Sermon on the Mount (Matthew 5:5)." },

  // Sun
  { c:["All that glisters is not gold",
       "All that glistens is not gold",
       "All that glistens is not cold",
       "Owl that listens is not cold",
       "Owls that listen are not old",
       "Owls that lisp in hats are old"],
    alt:["All that glitters is not gold","All that glistens is not gold","All that glisters isn't gold","All that glitters isn't gold"],
    why:"Shakespeare, The Merchant of Venice (about 1596): the scroll inside the gold casket. Most people now say 'glitters'.",
    bonus:{ q:"Real whispers: 'curry favour' started out as something else. What?",
      o:["Curry Favel","Carry favour","Hurry favour","Cure the fever"],
      why:"Fauvel (Favel in English) was a chestnut horse in a French satire of the early 1300s, a symbol of trickery. To curry (groom) Favel was to flatter. English speakers heard Favel as 'favour'." } },

  // ===== Week 3 =====
  // Mon
  { c:["Jack and Jill went up the hill",
       "Jack and Jill went up the mill",
       "Jack and Bill went up the mill",
       "Jack and Bill went up the till",
       "Jacket and bill went up the till",
       "Jacket and bill went in the till"],
    alt:[],
    why:"In print by the 1760s, in Mother Goose's Melody. Nobody knows for sure who Jack and Jill were, though plenty of towns claim them." },

  // Tue
  { c:["Too many cooks spoil the broth",
       "Too many crooks spoil the broth",
       "Too many crooks spoil the moth",
       "Too many crooks boil the moth",
       "Tummy crooks boil the cloth",
       "Tummy crooks bowl the cloth"],
    alt:["Too many cooks"],
    why:"Around since the 1500s, when it was 'the more cooks, the worse potage'." },

  // Wed
  { c:["Hey diddle diddle, the cat and the fiddle",
       "Hey diddle diddle, the cat in the middle",
       "Hey fiddle diddle, the cat in the middle",
       "Hay fiddled a little, the cat in the middle",
       "Hay fiddled a little, the hat in the middle",
       "A fiddler little, the hat in the riddle"],
    alt:["Hey diddle diddle"],
    why:"In print from the 1760s. The cow that jumped over the moon comes next." },

  // Thu
  { c:["Don't put all your eggs in one basket",
       "Don't put all your legs in one basket",
       "Don't put all your legs in one casket",
       "Don't putt all your legs in one casket",
       "Doughnut, all your legs in one casket",
       "Doughnut, all you leg in one gasket"],
    alt:["Don't put all your eggs in the one basket","Do not put all your eggs in one basket","Never put all your eggs in one basket"],
    why:"In English since the 1600s. Mark Twain turned it round in Pudd'nhead Wilson (1894): put all your eggs in the one basket, and watch that basket." },

  // Fri
  { c:["Rome wasn't built in a day",
       "Rome wasn't built in a bay",
       "Roam wasn't built in a bay",
       "Roam was in Bill in a bay",
       "Roam was in Bill in a sleigh",
       "Romeo's in Bill's sleigh"],
    alt:["Rome was not built in a day"],
    why:"A medieval French proverb (about 1190), in English by 1546 in John Heywood's book of proverbs." },

  // Sat
  { c:["Pride goeth before destruction",
       "Pride goes before destruction",
       "Bride goes before destruction",
       "Bride goes before construction",
       "Bride's toes before construction",
       "Bride's toes before conductors"],
    alt:["Pride goes before destruction","Pride comes before a fall","Pride goes before a fall","Pride goeth before a fall","Pride comes before destruction"],
    why:"Proverbs 16:18 in the King James Bible: 'Pride goeth before destruction, and an haughty spirit before a fall.' Everyday English squeezed it to 'pride comes before a fall'." },

  // Sun
  { c:["Friends, Romans, countrymen, lend me your ears",
       "Friends, Romans, countrymen, lend me your beers",
       "Friends, Romans, cunning men, lend me your beers",
       "French Romans, cunning men, lend me your beards",
       "French roamin' cunning men, lend me their beards",
       "Fresh roaming cunning men end with their beards"],
    alt:["Friends Romans countrymen","Friends, Romans, countrymen"],
    why:"Mark Antony's speech at Caesar's funeral in Shakespeare's Julius Caesar (1599).",
    bonus:{ q:"Real whispers: 'an apron' was once 'a napron'. Which other word lost its n in the same way?",
      o:["Adder","Apple","Arrow","Anchor"],
      why:"The snake was a 'nadder' (Old English nædre). 'A nadder' was heard as 'an adder', just as 'a napron' became 'an apron'. Umpire (from noumpere) went the same way." } },

  // ===== Week 4 =====
  // Mon
  { c:["Old King Cole was a merry old soul",
       "Old King Cole was a merry old sole",
       "Old King Coal was a merry old sole",
       "Old King Coal was a hairy old sole",
       "Old Kink Coal was a hairy old mole",
       "Holed kink coal was a hairy mole"],
    alt:["Old King Cole"],
    why:"In print from 1708. Several real kings have been suggested as the merry old soul, but nobody knows." },

  // Tue
  { c:["Look before you leap",
       "Look before you sleep",
       "Cook before you sleep",
       "Cook before you sweep",
       "Cook a fork, you sweep",
       "Cuckoo forks, you sweep"],
    alt:[],
    why:"In English since the Middle Ages, when it was 'look ere thou leap'." },

  // Wed
  { c:["Hickory dickory dock, the mouse ran up the clock",
       "Hickory dickory dock, the mouse ran up the block",
       "Hickory dickory dock, the moose ran up the block",
       "Hickory Dickory's dog, the moose ran up the bog",
       "Hick or Dick or his dog, the moose ran up the bog",
       "Ick or Rick or his dog, the moose wrangled a log"],
    alt:["Hickory dickory dock","Hickory dickory dock the mouse ran up the clock"],
    why:"In print in 1744, in Tommy Thumb's Pretty Song Book. 'Hickory dickory' may come from an old way of counting." },

  // Thu
  { c:["Better late than never",
       "Butter late than never",
       "Butter plate than never",
       "Butter plate than ever",
       "Butter plate the heifer",
       "But a plate, the heifer"],
    alt:[],
    why:"The Roman historian Livy has it in Latin, and Chaucer has it in English in The Canterbury Tales: 'for bet than never is late'." },

  // Fri
  { c:["Beauty is in the eye of the beholder",
       "Beauty is in the eye of the bee holder",
       "Booty is in the eye of the bee holder",
       "Booty is in the pie of the bee holder",
       "Booty's in the pie of the bees older",
       "Boots in the pie of the bees' shoulder"],
    alt:["Beauty's in the eye of the beholder","Beauty is in the eyes of the beholder"],
    why:"In these words in Margaret Wolfe Hungerford's novel Molly Bawn (1878), though the idea is far older." },

  // Sat
  { c:["Spare the rod and spoil the child",
       "Spare the rod and spoil the chives",
       "Spare the cod and spoil the chives",
       "Spare the cod and boil the chives",
       "Pear, the cod and boiled chives",
       "Pear, the cod and boiled hives"],
    alt:["Spare the rod, spoil the child"],
    why:"The wording comes from Samuel Butler's poem Hudibras (1663), drawing on Proverbs 13:24: 'He that spareth his rod hateth his son.'" },

  // Sun
  { c:["Now is the winter of our discontent",
       "Now is the winter of our disc content",
       "Now is the window of our disc content",
       "Now is the window of our disco tent",
       "Gnaw is the window of our disco tent",
       "Gnaws the wind, oh, of our disco tent"],
    alt:["The winter of our discontent"],
    why:"The opening line of Shakespeare's Richard III (about 1592). It goes on 'made glorious summer by this sun of York', so the winter is ending, not starting.",
    bonus:{ q:"Real whispers: a nickname was once 'an ekename'. What did eke mean?",
      o:["Also, extra","Small","Silly","Secret"],
      why:"An ekename was an extra name (eke = also, as in 'eke out'). 'An ekename' was heard as 'a nekename', and the n stuck." } },

  // ===== Week 5 =====
  // Mon
  { c:["Little Bo Peep has lost her sheep",
       "Little Bo Peep has lost her sleep",
       "Little Bo Peep has tossed her sleep",
       "Little Bo Peep has tossed her sheet",
       "Little Bowie has tossed a sheet",
       "Lid of Bowie has tossed a sweet"],
    alt:["Little Bo Peep","Little Bo Peep has lost her sheep"],
    why:"The rhyme is in print from about 1805, but bo-peep (peekaboo) was a children's game as far back as the 1500s." },

  // Tue
  { c:["Actions speak louder than words",
       "Actions speak louder than birds",
       "Auctions speak louder than birds",
       "Auctions squeak louder than birds",
       "Auctions squeak, cloud of the birds",
       "Ox shun squeak, cloud of the birds"],
    alt:[],
    why:"In this form since at least the 1700s; earlier writers said that deeds count for more than words." },

  // Wed
  { c:["Ring-a-ring o' roses, a pocket full of posies",
       "Ring-a-ring o' noses, a pocket full of posies",
       "Ring-a-ring o' noses, a pocket full of poses",
       "Bring a ring o' noses, a rocket full of poses",
       "Bring a ring, no says, a rocket full of poses",
       "Bring her ring, no sir, a rocket full of poses"],
    alt:["Ring a ring of roses","Ring a ring o roses","Ring a ring of roses a pocket full of posies","Ring around the rosie, a pocket full of posies","Ring around the rosy"],
    why:"In print from 1881 (Kate Greenaway). The story that it's about the Great Plague only turned up in the mid-1900s, and folklorists reject it." },

  // Thu
  { c:["When in Rome, do as the Romans do",
       "When in Rome, do as the roamers do",
       "When in Rome, do as the rowers do",
       "When in rooms, do as the rowers do",
       "Wedding rooms, dew as the rowers do",
       "Wedding rooms, dew on the roses too"],
    alt:["When in Rome do as the Romans","When in Rome"],
    why:"Goes back to advice St Ambrose is said to have given St Augustine around 390: follow the local custom on fasting days." },

  // Fri
  { c:["Necessity is the mother of invention",
       "Necessity is the mother of intention",
       "Necessity is the other of intention",
       "Nest city is the other of intention",
       "Nest city is the udder of attention",
       "Nest city's an udder of attention"],
    alt:[],
    why:"The idea goes back to Plato's Republic; the English wording was settled by the 1600s." },

  // Sat
  { c:["Man shall not live by bread alone",
       "Man shall not live by bread and scone",
       "Man shall not give by bread and scone",
       "Man's shawl not given by bread and stone",
       "Man's shawl knotted by red and stone",
       "Mansion knotted by red sandstone"],
    alt:["Man does not live by bread alone","Man cannot live by bread alone","Man can't live by bread alone"],
    why:"Jesus answering the devil in Matthew 4:4 (King James Bible), quoting Deuteronomy 8:3." },

  // Sun
  { c:["To be, or not to be, that is the question",
       "To bee, or not to bee, that is the question",
       "Two bees or not two bees, that is the question",
       "Two bees or knot two bees, that is the quest, Sean",
       "Two bees, a knot, two peas, that is the quest, Sean",
       "Tubby's a knot, two peas, at his quest, Sean"],
    alt:["To be or not to be"],
    why:"Hamlet, Act 3, Scene 1 (about 1600), as Hamlet weighs up whether to go on living.",
    bonus:{ q:"Real whispers: Hamlet's 'to the ___ born' is now often written another way, helped by a TV sitcom. What did Shakespeare write?",
      o:["Manner","Manor","Mannered","Mainer"],
      why:"Hamlet says he is 'to the manner born': used to the custom since birth. The BBC sitcom To the Manor Born (1979) helped the pun take over." } }
];
