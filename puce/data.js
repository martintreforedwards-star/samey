// Puce: a daily game of colour words, from the shade itself to the stories behind the names.
// Named after puce, the brownish purple said to be the colour of a flea.
// 5 rounds a day: name the shade, what's in a name?, around the world, colourful phrases, pigment stories.
// DAYS run Monday first; WD in index.html lines them up with the real weekday.
// Mon-Wed gentle, Thu-Sat trickier, Sunday = boss day.
// Round fields: k = category, q = question, ask = question shown under q, sw = a colour swatch to show,
// o = options (answer first; shuffled per day), also = other options that also score, why = shown after answering.

const SQ = "Which colour is this?";

const DAYS = [
  // ===== Week 1 =====
  // Mon
  [ {k:"Name the shade", sw:"#e34234", q:SQ, o:["Vermilion","Sage","Navy","Taupe"], why:"A bright orange-red, first made from the mineral cinnabar and later from mercury and sulphur."},
    {k:"What's in a name?", q:"Turquoise, the blue-green stone and the colour, means…", o:["Turkish","turtle-coloured","tower stone","twisted"], why:"The stone came from Persia, but Europeans got it from Turkish traders, so it was called the Turkish stone."},
    {k:"Around the world", q:"In Japan, the green 'go' traffic light is called ao, which usually means…", o:["blue","yellow","safe","forward"], why:"Old Japanese used ao for blues and greens alike, and the name stuck. Japanese traffic lights were later made a bluer green to match."},
    {k:"Colourful phrases", q:"Jealousy is 'the green-eyed monster' in Shakespeare's…", o:["Othello","Macbeth","Hamlet","King Lear"], why:"Iago warns Othello to beware of it, while doing all he can to make him jealous."},
    {k:"Pigment stories", q:"Mummy brown, a paint used by Victorian artists, was made from…", o:["ground-up Egyptian mummies","peat from bogs","burnt coffee","river mud"], why:"It really was. The painter Edward Burne-Jones is said to have given his tube a funeral in the garden when he found out."} ],
  // Tue
  [ {k:"Name the shade", sw:"#2a7fbf", q:SQ, o:["Cerulean","Puce","Ochre","Chartreuse"], why:"A clear sky blue, from the Latin caeruleus, linked to caelum, the sky."},
    {k:"What's in a name?", q:"Khaki, the colour of army uniforms, comes from the Urdu and Persian for…", o:["dust","soldier","olive","sand-coloured tea"], why:"British troops in India first dyed their white uniforms dust-coloured in the 1840s, to be harder to see."},
    {k:"Around the world", q:"In China, the traditional colour for a bride to wear is…", o:["red","white","gold","green"], why:"Red stands for luck and joy. White has long been the colour of mourning."},
    {k:"Colourful phrases", q:"A red herring is red because it has been…", o:["smoked","dyed","painted","pickled in wine"], why:"Smoking and salting turns herring a reddish brown and makes it smell strong. The story goes that one dragged across a trail could throw hounds off the scent."},
    {k:"Pigment stories", q:"Woad, the blue dye the ancient Britons are said to have painted themselves with, comes from…", o:["a plant","a stone","sea snails","beetles"], why:"Isatis tinctoria, a yellow-flowered plant of the cabbage family. Its leaves give the same blue as indigo."} ],
  // Wed
  [ {k:"Name the shade", sw:"#c4007a", q:SQ, o:["Magenta","Sage","Umber","Teal"], why:"A purplish red. The dye was invented in 1859 and named after a battle fought that year."},
    {k:"What's in a name?", q:"Puce, a brownish purple, is French for…", o:["flea","plum","bruise","mushroom"], why:"The story goes that Louis XVI looked at one of Marie Antoinette's dresses and called it couleur de puce, flea colour, and the court took it up."},
    {k:"Around the world", q:"Russian has two everyday colour words where English has one, for…", o:["blue","red","green","grey"], why:"Siniy is dark blue and goluboy is light blue. To a Russian speaker they're as different as red and pink."},
    {k:"Colourful phrases", q:"Red tape, for slow official rules, comes from…", o:["the ribbon used to tie up legal papers","the colour of tax forms","a Roman rule on scrolls","a line painted at border posts"], why:"Lawyers and government offices tied documents with red or pink ribbon, so getting at anything meant cutting through it."},
    {k:"Pigment stories", q:"Cochineal, a crimson dye still used in sweets and lipstick, is made from…", o:["crushed insects","beetroot","sea snails","red clay"], why:"Tiny bugs that live on prickly pear cacti. On food labels it's E120 or carmine."} ],
  // Thu
  [ {k:"Name the shade", sw:"#cc7722", q:SQ, o:["Ochre","Lilac","Cerulean","Viridian"], why:"An earthy yellow-brown, from iron oxide in clay. Heat it and it turns red."},
    {k:"What's in a name?", q:"Sepia, the brown of old photographs, is named after…", o:["the cuttlefish","an Italian town","a saint","a kind of tea"], why:"Sepia is Greek for cuttlefish, whose brown ink was used for drawing. Old photographs were toned a similar brown, partly to make them last, and the name went with the colour."},
    {k:"Around the world", q:"The Welsh word glas can describe…", o:["the sea, grass and a grey sky","only the sky","only the sea","only grass"], why:"Glas covers blues, many greens and silvery greys. Modern Welsh uses gwyrdd for most greens, but grass is still often glas."},
    {k:"Colourful phrases", q:"If a German says 'Ich bin blau' (I am blue), they are…", o:["drunk","sad","cold","broke"], why:"Blau sein means to be drunk. 'Blue' for sad in English comes from the blue devils, an old name for low spirits."},
    {k:"Pigment stories", q:"In 1856, an 18-year-old chemist trying to make quinine, a malaria drug, made the first synthetic dye instead. It was…", o:["mauve","indigo","scarlet","Prussian blue"], why:"William Perkin's purple was a hit. By 1859 Punch was joking that London had caught 'mauve measles'."} ],
  // Fri
  [ {k:"Name the shade", sw:"#8b7d6b", q:SQ, o:["Taupe","Fuchsia","Ultramarine","Chartreuse"], why:"A greyish brown, from the French for mole."},
    {k:"What's in a name?", q:"Fuchsia, the hot pink, is named after…", o:["a German botanist","a fox","a Roman goddess","a Venetian dye-maker"], why:"Leonhart Fuchs, a 16th-century plant expert. The flower was named after him, and the colour after the flower."},
    {k:"Around the world", q:"The robin is a 'redbreast' though its breast is orange, because…", o:["English had no colour word 'orange' yet","the name came from a red bird in France","robins were redder then","red meant 'bright'"], why:"The fruit gave its name to the colour in the 1500s. Before that, orange things were called red or yellow-red, which is why there are red foxes and red squirrels too."},
    {k:"Colourful phrases", q:"The 'mail' in blackmail once meant…", o:["rent or tribute","letters","armour","a bag of coins"], why:"On the Scottish borders, chiefs made farmers pay 'black mail' to be left alone. Rent paid in silver was white mail."},
    {k:"Pigment stories", q:"Prussian blue, the first modern synthetic pigment, was made by accident in the early 1700s in…", o:["Berlin","Paris","Venice","London"], why:"A dye-maker named Diesbach was trying to make a red. A tainted batch of potash turned it deep blue."} ],
  // Sat
  [ {k:"Name the shade", sw:"#40826d", q:SQ, o:["Viridian","Puce","Sienna","Cerise"], why:"A deep blue-green, from the Latin viridis, green. It's also the root of verdant."},
    {k:"What's in a name?", q:"Gamboge, a deep yellow pigment from tree resin, is named after…", o:["Cambodia","the Gambia","Gabon","Gambier, an island in the Pacific"], why:"Cambodia was once Camboja in Latin, and the resin was shipped from there."},
    {k:"Around the world", q:"Which British prime minister wrote that Homer never calls the sea or the sky blue?", o:["William Gladstone","Benjamin Disraeli","Robert Peel","Lord Palmerston"], why:"Gladstone was a Homer scholar. In his 1858 study he wondered whether the ancient Greeks saw colour differently."},
    {k:"Colourful phrases", q:"In Italy, a crime thriller is called a giallo, which means…", o:["yellow","black","blood","knife"], why:"From the yellow covers of the crime paperbacks a Milan publisher began selling in 1929."},
    {k:"Pigment stories", q:"Ultramarine, the blue painters saved for the Virgin Mary's robe, was ground from lapis lazuli brought from…", o:["Afghanistan","Spain","Egypt","Cornwall"], why:"From mines in the mountains of Badakhshan, 'beyond the sea' to Europeans. It could cost more than gold."} ],
  // Sun
  [ {k:"Sunday boss", q:"Before it meant a colour, scarlet was…", o:["a fine woollen cloth","a red dye from snails","a bird","a kind of cherry"], why:"Scarlet cloth was costly and was often dyed red, and the colour took the name. In the Middle Ages you could buy blue or green scarlet."},
    {k:"Sunday boss", q:"Crimson and carmine both come from the Arabic qirmiz, a word for…", o:["an insect used for dye","a rose","a ruby","blood"], why:"The kermes insect, crushed for red dye long before cochineal came from the Americas."},
    {k:"Sunday boss", q:"Isabelline is a pale greyish yellow. The story that Queen Isabella swore not to change her underwear until a siege ended is…", o:["a myth","true","true, but of a different Isabella","true, and the siege lasted 40 years"], why:"The word is recorded in 1600, in a list of Elizabeth I's clothes, before the siege of Ostend that the best-known version is pinned on."},
    {k:"Sunday boss", q:"A 'purple patch' of over-written prose comes from the Roman poet…", o:["Horace","Virgil","Ovid","Catullus"], why:"In his Art of Poetry, Horace mocks writers who sew a showy purple patch onto a plain poem."},
    {k:"Sunday boss", q:"Prussian blue is still used as a medicine, to…", o:["clear radioactive caesium and thallium from the body","treat malaria","stop bleeding","cure scurvy"], why:"Taken as capsules, it traps these metals in the gut so they leave the body instead of being absorbed again."} ],

  // ===== Week 2 =====
  // Mon
  [ {k:"Name the shade", sw:"#9b5fa8", q:SQ, o:["Mauve","Ochre","Viridian","Vermilion"], why:"A soft purple, named after the mallow flower (mauve in French)."},
    {k:"What's in a name?", q:"Indigo comes from the Greek indikon, meaning…", o:["from India","deep","night","dye"], why:"The dye came to Greece and Rome from India, made from the leaves of the indigo plant."},
    {k:"Around the world", q:"Pink takes its name from…", o:["a flower","a bird","the little finger","a French wine"], why:"Pinks are garden flowers with frilly, zigzag-edged petals, as if cut with pinking shears. The colour was named after them."},
    {k:"Colourful phrases", q:"Spanish speakers dream of a príncipe azul, a 'blue prince'. In English he's…", o:["Prince Charming","a blue blood","Bluebeard","a prince of the sea"], why:"The perfect man who sweeps you off your feet. French has a prince charmant, and Italian a principe azzurro."},
    {k:"Pigment stories", q:"Tyrian purple, the colour of Roman emperors, was made from…", o:["sea snails","mulberries","beetles","violets"], why:"Thousands of murex snails were needed for a gram of dye, made in the city of Tyre. Purple stayed the royal colour, as in 'born to the purple'."} ],
  // Tue
  [ {k:"Name the shade", sw:"#c6d32a", q:SQ, o:["Chartreuse","Magenta","Taupe","Cobalt"], why:"A sharp yellow-green, named after a liqueur."},
    {k:"What's in a name?", q:"Cerise is French for…", o:["cherry","silk","wax","rose"], why:"A deep pinkish red, like a ripe cherry."},
    {k:"Around the world", q:"Italy's national football team are the Azzurri, named after…", o:["the blue of Italy's old royal family","the sky over Rome","the Mediterranean","the first kit sponsor"], why:"Savoy blue was the colour of the House of Savoy, Italy's kings until 1946. The team first wore it in 1911."},
    {k:"Colourful phrases", q:"In French, 'une peur bleue', a blue fear, is…", o:["a terrible fright","a fear of water","a small worry","stage fright"], why:"'J'ai eu une peur bleue' means 'I was scared stiff'."},
    {k:"Pigment stories", q:"Scheele's green, a popular colour for Victorian wallpaper, contained…", o:["arsenic","lead","mercury","cyanide"], why:"Copper arsenite. Damp rooms could give off arsenic fumes, and some think it played a part in Napoleon's death on St Helena, though that's disputed."} ],
  // Wed
  [ {k:"Name the shade", sw:"#a0607a", q:SQ, o:["Puce","Cerulean","Lime","Saffron"], why:"This game's colour: a brownish purple-pink."},
    {k:"What's in a name?", q:"Taupe, the greyish brown, is French for…", o:["mole","mouse","mud","pebble"], why:"The colour of a mole's fur. Mouse's Back is another paint name for much the same shade."},
    {k:"Around the world", q:"Homer's famous description of the sea in the Iliad and the Odyssey is…", o:["wine-dark","sky-blue","blue-green","silver-grey"], why:"Oinops pontos, the wine-faced sea. Nobody is quite sure what colour he meant."},
    {k:"Colourful phrases", q:"A white elephant, something costly and useless, comes from the story that the kings of Siam…", o:["gave sacred white elephants to courtiers they wanted to ruin","painted elephants white for parades","kept a white elephant as a pet","sent white elephants to Queen Victoria"], why:"A sacred elephant couldn't be worked or got rid of, but still had to be fed. That's the story, anyway."},
    {k:"Pigment stories", q:"The oldest pigment people have used, found in caves from tens of thousands of years ago, is…", o:["ochre","charcoal ink","woad","indigo"], why:"Red and yellow earth coloured by iron. Pieces with patterns scratched into them have been found in South Africa's Blombos Cave."} ],
  // Thu
  [ {k:"Name the shade", sw:"#2a3fa8", q:SQ, o:["Ultramarine","Sienna","Chartreuse","Puce"], why:"A deep, slightly violet blue, once ground from lapis lazuli."},
    {k:"What's in a name?", q:"Magenta, the dye, is named after…", o:["a battle","a saint","a chemist","a flower"], why:"The Battle of Magenta, near Milan, in 1859, the same year the dye was invented."},
    {k:"Around the world", q:"Hungarian has two basic words for…", o:["red","blue","green","yellow"], why:"Piros and vörös. Roughly, piros is a lighter, brighter red and vörös a deeper one, as in vörösbor, red wine."},
    {k:"Colourful phrases", q:"In China, a man 'wearing a green hat' is…", o:["a man whose wife is cheating on him","a lucky man","a government official","a new father"], why:"Dài lǜ màozi. It's why you rarely see a Chinese man in a green hat."},
    {k:"Pigment stories", q:"Mauve was so fashionable in 1859 that Punch magazine joked London had caught…", o:["mauve measles","purple fever","the lilac plague","violet pox"], why:"Queen Victoria wore it to her daughter's wedding in 1858, and everyone followed."} ],
  // Fri
  [ {k:"Name the shade", sw:"#c3d6b0", q:SQ, o:["Eau de nil","Vermilion","Indigo","Umber"], why:"A pale green, 'water of the Nile' in French. It was a favourite of Victorian decorators."},
    {k:"What's in a name?", q:"Chartreuse is named after…", o:["a liqueur made by monks","a French castle","a cabbage","a racehorse"], why:"The Carthusian monks of La Grande Chartreuse, near Grenoble, make a yellow-green liqueur from herbs."},
    {k:"Around the world", q:"Linguists Berlin and Kay found in 1969 that if a language has only three colour words, they are usually black, white and…", o:["red","blue","green","yellow"], why:"Their study of many languages found that green or yellow usually comes next, and blue later still."},
    {k:"Colourful phrases", q:"Calling noble families 'blue-blooded' comes from…", o:["the Spanish sangre azul","an old belief about kings","the blue of royal flags","a Greek myth"], why:"Spanish nobles who stayed out of the sun were so pale the blue veins showed on their wrists, a sign they'd never done field work."},
    {k:"Pigment stories", q:"International Klein Blue, a deep ultramarine registered in 1960, is named after…", o:["the French artist Yves Klein","a German chemist","a Dutch paint firm","a Swiss bank"], why:"Klein painted canvases in nothing else. He found a binder that kept the powder as bright as it looks dry."} ],
  // Sat
  [ {k:"Name the shade", sw:"#a0462a", q:SQ, o:["Burnt sienna","Cerulean","Eau de nil","Mauve"], why:"A reddish brown, made by roasting raw sienna earth from around the Italian city of Siena."},
    {k:"What's in a name?", q:"Vermilion comes from the Latin vermiculus, meaning…", o:["little worm","red earth","dragon's blood","fire"], why:"It once named the red kermes insect, thought to be a grub. The word then moved to the mineral red."},
    {k:"Around the world", q:"Chlorine is named after the Greek chlōros, a word for…", o:["pale green","salt","poison","bleach"], why:"Humphry Davy named the gas after its yellowish-green colour. Chlorophyll comes from the same word."},
    {k:"Colourful phrases", q:"Yellow journalism, for sensational news, is named after…", o:["a comic-strip character","yellow newsprint","a newspaper called The Yellow","a cheap ink"], why:"The Yellow Kid, a comic-strip boy in a yellow nightshirt, ran in two rival New York papers in the 1890s, both famous for scare stories."},
    {k:"Pigment stories", q:"Hooker's green, a watercolour green, is named after…", o:["a botanical artist","a London street","an admiral","a racehorse"], why:"William Hooker, who painted fruit in the early 1800s, mixed it for leaves."} ],
  // Sun
  [ {k:"Sunday boss", q:"YInMn blue, the first new blue pigment in about 200 years, was found by accident in 2009 at…", o:["a university in Oregon","a paint factory in Germany","a NASA lab","a Japanese car maker"], why:"Chemists at Oregon State University were testing materials for electronics. The name comes from yttrium, indium and manganese."},
    {k:"Sunday boss", q:"'In the pink', meaning in fine form, goes back to Romeo and Juliet, where someone says 'I am the very pink of courtesy'. Who?", o:["Mercutio","Romeo","the Nurse","Friar Laurence"], why:"Pink meant the finest example of something. Mercutio is teasing Romeo."},
    {k:"Sunday boss", q:"Lincoln green, worn by Robin Hood's men, was cloth dyed blue with woad and then dyed again with…", o:["weld, a yellow dye plant","walnut husks","saffron","nettles"], why:"Blue over yellow makes green. Lincoln was famous for its dyers in the Middle Ages."},
    {k:"Sunday boss", q:"After Anish Kapoor got sole rights to use Vantablack in art, Stuart Semple made 'the pinkest pink' and sold it to everyone except…", o:["Anish Kapoor","other artists","the Tate","Vantablack's makers"], why:"Buyers had to promise it wouldn't reach Kapoor. He got some anyway and posted a photo of his middle finger dipped in it."},
    {k:"Sunday boss", q:"Isaac Newton gave the rainbow seven colours, to match the seven notes of a musical scale, by adding orange and…", o:["indigo","violet","turquoise","cyan"], why:"He first counted five. Indigo has been argued about ever since."} ],
  // ===== Week 3 =====
  // Mon
  [ {k:"Name the shade", sw:"#00807f", q:SQ, o:["Teal","Maroon","Lilac","Mustard"], why:"A deep blue-green, named after a duck."},
    {k:"What's in a name?", q:"Orange, the fruit and the colour, used to start with an extra letter:", o:["n","h","g","s"], why:"It came from Sanskrit nāraṅga, through Persian and Arabic. On the way into French and English the n was heard as part of the word for 'a' and dropped off. Spanish still says naranja."},
    {k:"Around the world", q:"Which Hindu spring festival is famous for throwing coloured powder?", o:["Holi","Diwali","Navratri","Onam"], why:"Holi celebrates spring and the triumph of good over evil. People throw gulal, bright coloured powder, at friends and strangers alike."},
    {k:"Colourful phrases", q:"A red-letter day is a special one because…", o:["church calendars printed feast days in red","Roman generals wore red to celebrate","red ink was saved for good news","post on holidays came in red envelopes"], why:"Saints' days and festivals were picked out in red ink, the rest of the calendar in black."},
    {k:"Pigment stories", q:"Bone black, a deep black paint, was made by…", o:["burning animal bones","grinding coal","boiling squid ink","burning old books"], why:"Bones were charred without air to make the pigment. Ivory black was first made the same way from ivory."} ],
  // Tue
  [ {k:"Name the shade", sw:"#f4c430", q:SQ, o:["Saffron","Navy","Plum","Sage"], why:"A warm golden yellow, the colour of the spice."},
    {k:"What's in a name?", q:"Maroon, the brownish red, comes from the French for…", o:["chestnut","sailor","brick","wine"], why:"Marron means chestnut. Marrons glacés are candied chestnuts."},
    {k:"Around the world", q:"Dutch fans and royals wear orange because…", o:["the royal family is the House of Orange","tulips were first orange","it's the colour of Dutch cheese","orange was the cheapest dye"], why:"The royal House of Orange-Nassau goes back to William of Orange. The Dutch flag itself was once orange, white and blue."},
    {k:"Colourful phrases", q:"If your bank account is 'in the red', it's overdrawn because…", o:["losses were written in red ink","banks used red warning letters","red was the colour of debt in Roman law","overdrawn accounts got a red stamp"], why:"Book-keepers wrote debts and losses in red and profits in black. Hence 'in the black' for the good news."},
    {k:"Pigment stories", q:"Verdigris, the green that forms on copper, was made for painters by…", o:["leaving copper in vinegar fumes","burning seaweed","crushing beetles","boiling nettles"], why:"Its name comes from the Old French vert de Grèce, the green of Greece."} ],
  // Wed
  [ {k:"Name the shade", sw:"#e2725b", q:SQ, o:["Terracotta","Cobalt","Mint","Lavender"], why:"An earthy orange-red, the colour of baked clay. Terracotta is Italian for baked earth."},
    {k:"What's in a name?", q:"Teal, the blue-green, is named after…", o:["a duck","a Scottish loch","a moth","a tea plant"], why:"The teal is a small duck. The drake has a blue-green streak on its head."},
    {k:"Around the world", q:"After Prince Albert died in 1861, Queen Victoria wore mourning black for…", o:["the rest of her life","a year and a day","seven years","ten years"], why:"Almost forty years. Victorian mourning had strict rules about how long to wear black, and she kept it up until she died in 1901."},
    {k:"Colourful phrases", q:"One story says 'painting the town red' began when the Marquess of Waterford and his friends…", o:["painted the tollgates and doors of a Leicestershire town red in 1837","spilled red wine all over London","set fire to a theatre","wore red coats to a ball"], why:"After a night out in Melton Mowbray. It's a good story, though nobody can prove the phrase began there."},
    {k:"Pigment stories", q:"Dragon's blood, a red used in varnish and paint, comes from…", o:["the resin of certain trees","crushed rubies","an iron-rich clay","a kind of red seaweed"], why:"Dragon trees, such as those on the island of Socotra, bleed a dark red resin when cut."} ],
  // Thu
  [ {k:"Name the shade", sw:"#0047ab", q:SQ, o:["Cobalt","Olive","Coral","Mustard"], why:"A strong, deep blue, made with the metal cobalt."},
    {k:"What's in a name?", q:"Azure, the clear sky blue, shares its origin with…", o:["lapis lazuli","the Azores","azaleas","Lake Como"], why:"Both come from Persian lāzhward, a place where the blue stone was mined."},
    {k:"Around the world", q:"In Thailand each day of the week has its own colour. Monday's is…", o:["yellow","white","blue","green"], why:"King Bhumibol was born on a Monday, so Thais wore yellow shirts to honour him. Friday's colour is blue."},
    {k:"Colourful phrases", q:"A 'bluestocking', an educated woman, comes from an 18th-century society where…", o:["a botanist turned up in everyday blue wool stockings","members wore blue stockings as a badge","only women in blue were allowed in","the hostess dyed her stockings with ink"], why:"Benjamin Stillingfleet wore plain blue stockings instead of formal black silk to the Blue Stockings Society's gatherings. The name stuck to its learned women."},
    {k:"Pigment stories", q:"Egyptian blue, one of the first man-made pigments, can be spotted on ancient statues because it…", o:["glows under infrared light","smells of copper","turns green in sunlight","sparkles under a magnifying glass"], why:"It gives off infrared light, so traces too faint to see show up brightly on a special camera."} ],
  // Fri
  [ {k:"Name the shade", sw:"#c8a2c8", q:SQ, o:["Lilac","Bottle green","Rust","Navy"], why:"A pale purple, like the flowers of the lilac bush."},
    {k:"What's in a name?", q:"Saffron, the spice and the colour, comes from…", o:["Arabic","Greek","Latin","Hindi"], why:"Arabic za'farān. The spice is the dried threads of a crocus flower."},
    {k:"Around the world", q:"Brides in Britain wear white largely because of…", o:["Queen Victoria's wedding in 1840","a Roman custom","an Act of Parliament","a 1920s film"], why:"Victoria married Albert in white silk and lace, and brides copied her."},
    {k:"Colourful phrases", q:"An éminence grise, a grey eminence, is…", o:["a powerful adviser behind the scenes","an ageing star","a retired judge","a dull speech"], why:"First said of Père Joseph, the grey-robed friar who advised Cardinal Richelieu, the red eminence."},
    {k:"Pigment stories", q:"Lead white was used for centuries in paint. Elizabeth I is said to have used it…", o:["on her face","in her ink","to whiten her teeth","to bleach her ruffs"], why:"A lead make-up called ceruse gave the fashionable pale look, and slowly poisoned the people who wore it."} ],
  // Sat
  [ {k:"Name the shade", sw:"#7a7a1f", q:SQ, o:["Olive","Fuchsia","Cerulean","Salmon"], why:"A dull yellowish green, like an unripe olive."},
    {k:"What's in a name?", q:"Lilac comes, through Arabic, from the Persian word for…", o:["bluish","flower","spring","perfume"], why:"Persian līlak, from nīlak, bluish, from nīl, indigo."},
    {k:"Around the world", q:"In 1918 an American trade magazine said pink was the right colour for…", o:["boys","girls","weddings","funerals"], why:"It called pink stronger and more decided, and blue daintier, so better for girls. The pink-for-girls rule only settled in the mid-1900s."},
    {k:"Colourful phrases", q:"A German who is 'green behind the ears' (grün hinter den Ohren) is…", o:["inexperienced","jealous","seasick","rich"], why:"Much like the English 'wet behind the ears'."},
    {k:"Pigment stories", q:"Payne's grey, a favourite of watercolour painters, is named after…", o:["the painter William Payne","a London street","a type of slate","a Welsh quarry"], why:"William Payne was an English watercolour painter of the late 1700s who used this blue-grey for shadows and distant hills."} ],
  // Sun
  [ {k:"Sunday boss", q:"Indian yellow is said to have been made from the urine of cows fed only on…", o:["mango leaves","turmeric","marigolds","saffron"], why:"The story comes from an 1883 letter and is still debated. The pigment fell out of use in the early 1900s."},
    {k:"Sunday boss", q:"Beige first meant the colour of…", o:["undyed wool","sand","milky tea","oatmeal"], why:"It's French for natural wool that hasn't been bleached or dyed."},
    {k:"Sunday boss", q:"Drab, meaning dull, first meant…", o:["a kind of cloth","a muddy pond","a beggar","an old horse"], why:"From the French drap, cloth. Undyed cloth was a dull greyish brown, and the word went with it."},
    {k:"Sunday boss", q:"Pantone's first Colour of the Year, for 2000, was…", o:["Cerulean","Tangerine","Emerald","Marsala"], why:"A calm sky blue for the new millennium. Tangerine Tango, Emerald and Marsala came later."},
    {k:"Sunday boss", q:"Surveys across many countries keep finding that the world's favourite colour is…", o:["blue","red","green","purple"], why:"YouGov's surveys in ten countries in 2015 found blue on top everywhere."} ]
];
