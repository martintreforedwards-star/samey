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
      why:"People said a child was 'the very spit of' a parent, then 'the spit and image'. By the 1900s, said quickly, it was heard and written as 'spitting image'." } }
];
