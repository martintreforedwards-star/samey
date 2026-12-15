#!/usr/bin/env python3
"""Builds snug/data.js and checks every board.

KNOWN: every real "X and Y" pub name we have a source for. Victorian ones come from
'Pubs: A Collection of Hotel, Inn, and Tavern Signs in Great Britain and Ireland' (Project Gutenberg 45077);
modern ones from Wikipedia's Pub names article, CAMRA, Historic England and pub histories.
A board passes only if its 16 tiles can be paired into 8 known pubs in exactly one way.
"""
import json, itertools, sys, re

VICTORIAN = """Plough and Fleece|Plough and Sickle|Plough and Harrow|Dog and Crook|Cow and Pail|Waggon and Horses|Cart and Horses|Dray and Horses|Horse and Sacks|Horse and Dorsers|Horse and Chains|Horse and Gear|Horse and Farrier|Horse and Harrow|Horse and Drill|Bushel and Strike|Hand and Cleaver|Hand and Crown|Hand and Flower|Hand and Glove|Hand and Marigold|Hand and Mace|Hand and Racquet|Hand and Shears|Hand and Spear|Hand and Shuttle|Hand and Sceptre|Heart and Hand|Dog and Badger|Dog and Bull|Dog and Fox|Fox and Pony|Fox and Cubs|Cat and Lion|Cat and Tiger|Bull and Dog|Lion and Unicorn|Lion and Lamb|Buck and Dog|Lamb and Hare|Swan and Nest|Cock and Magpie|Cock and Pye|Hen and Chickens|Oak and Acorn|Oak and Ivy|Rose and Shamrock|Rose and Thistle|Rose and Lily|Vine and Ivy|Malt and Hops|Hat and Feather|Hat and Feathers|Cap and Feathers|Boot and Shoe|Boot and Slipper|Bell and Anchor|Bell and Birdcage|Bell and Crown|Bell and Feathers|Bell and Horns|Bell and Mackerel|Bell and Oak|Bell and Swan|Crown and Anchor|Crown and Anvil|Crown and Angel|Crown and Cushion|Crown and Column|Crown and Castle|Crown and Compasses|Crown and Dolphin|Crown and Falcon|Crown and Glove|Crown and Grapes|Crown and Harp|Crown and Horns|Crown and Horseshoe|Crown and Horseshoes|Crown and Leek|Crown and Liver|Crown and Mitre|Crown and Punchbowl|Crown and Raven|Crown and Shears|Crown and Shuttle|Crown and Stirrup|Crown and Sugarloaf|Crown and Sceptre|Crown and Thistle|Crown and Woolpack|Anchor and Hope|Boy and Barrel|Barn and Barrel|Barrel and Grapes|Buck and Bell|Bird and Gate|Bell and Bowl|Boat and Gun|Bull and Anchor|Bull and Bell|Bull and Butcher|Bull and Chain|Bull and Gate|Bull and Horseshoes|Bull and Last|Bull and Mouth|Bull and Pump|Bull and Stars|Bull and Swan|Bull and Stirrup|Bear and Bells|Bear and Billet|Bear and Crown|Bear and Cross|Bear and Pole|Bear and Rummer|Cow and Snuffers|Castle and Plough|Castle and Ball|Castle and Falcon|Castle and Anchor|Castle and Keys|Cat and Fiddle|Cat and Mutton|Cat and Bagpipes|Cat and Wheel|Cat and Cage|Coach and Dogs|Coach and Bell|Cock and Anchor|Cock and Bell|Cock and Bull|Cock and Bottle|Cock and Castle|Cock and Hoop|Cock and Lion|Cock and Neptune|Cock and Woolpack|Dog and Pot|Dog and Bell|Donkey and Buskins|Drum and Monkey|Elephant and Castle|Eagle and Child|Eagle and Lamb|Eagle and Wheatsheaf|Fish and Anchor|Fish and Duck|Fish and Ring|Feathers and Exchange|Fountain and Star|Fox and Anchor|Fox and Ball|Fox and Barrel|Fox and Crown|Fox and Pheasant|Goat and Boot|Goat and Compasses|George and Angel|George and Vulture|George and Horn|George and Devonshire|George and Gate|George and Guy|Gun and Magpie|Grapes and Anchor|Globe and Engine|Hare and Billet|Hare and Bell|Hog and Chequers|Horns and Chequers|Horns and Horseshoes|Hope and Anchor|Hat and Tun|Hoop and Grapes|Horse and Gate|Horse and Dolphin|Horse and Trumpet|Horse and Wells|Horseshoe and Colt|Horseshoe and Castle|Horseshoe and Magpie|Horseshoe and Wheatsheaf|Key and Castle|Kings and Keys|King and Tinker|Lamb and Lark|Lamb and Lion|Lamb and Flag|Lamb and Star|Lion and Castle|Lion and Crown|Lion and Fiddle|Lion and Snake|Lion and Swan|Lion and Wheatsheaf|Maund and Bush|Mermaid and Fountain|Maid and Magpie|Magpie and Stump|Magpie and Crown|Magpie and Punchbowl|Plough and Sail|Plough and Shuttle|Plough and Duck|Parrot and Punchbowl|Pig and Whistle|Peacock and Royal|Queen and Artichoke|Raven and Sun|Rose and Crown|Rose and Portcullis|Royal Oak and Railway|Ram and Magpie|Ram and Teazle|Still and Star|Ship and Star|Ship and Castle|Ship and Horns|Ship and Shovel|Stork and Castle|Swan and Castle|Swan and Mitre|Swan and Bottle|Swan and Pyramids|Swan and Sugarloaf|Serpent and Eagle|Stag and Pheasant|Salmon and Ball|Salmon and Compasses|Sun and Anchor|Sun and York|Sun and Woolpack|Sun and Whalebone|Star and Garter|Star and Fleece|Star and Anchor|Star and Windmill|Thistle and Crown|Talbot and Falcon|Woman and Trumpet|Wheelbarrow and Castle|Wheel and Compass|Wagon and Lamb|Windmill and Bells|Angel and Trumpet|George and Dragon|Bel and Dragon|Adam and Eve|Rainbow and Dove|Samson and Lion|First and Last|Slow and Easy|Peace and Plenty|Fox and Goose|Fox and Duck|Fox and Pelican|Fox and Goat|Fox and Grapes|Cow and Hare|Fish and Eels|Crab and Lobster|Cod and Lobster|Otter and Fish|Butt and Oyster|Pike and Eel|Oxford and Cambridge|Leeds and Liverpool|Stanhope and Tyne|Aire and Calder|Kent and Essex|Brick and Tile|Lock and Key|Pot and Glass|Jug and Glass|Bottle and Glass|Punchbowl and Ladle|Knife and Steel|Bubble and Squeak|Brewer and Baker|Baker and Basket|Maltman and Shovel|Crispin and Crispianus|Axe and Anvil|Axe and Saw|Axe and Compass|Axe and Cleaver|Spade and Becket|Spade and Sprocket|Crook and Shears|Well and Bucket|Hammer and Smithy|Pick and Hammer|Trowel and Hammer|Butcher and Beast|Stars and Stripes|Gun and Tent|Horn and Trumpet|Boat and Anchor|Keel and Wherry|Ship and Lobster|Ship and Lighter|Ship and Pilot|Ship and Sailor|Ship and Turtle|Ship and Whale|Shannon and Chesapeake|Pitt and Nelson|Rodney and Hood|Cupid and Bow|Dog and Gun|Dog and Duck|Dog and Pheasant|Dog and Partridge|Duck and Dog|Bat and Ball|Horse and Jockey|Horse and Groom|Man and Horse|Man and Saddle|Fox and Hounds|Stag and Hounds|Stag and Hunt|Stag and Hunters|Huntsman and Hounds|Hare and Hounds|Coach and Horses|Chaise and Horses|Chaise and Pair|Whip and Nag|Whip and Collar|Pin and Bowl|Coat and Badge|Hoop and Toy|Valentine and Orson|Darby and Joan|King and Queen|Engine and Tender"""

MODERN = """Hoop and Grapes|Cock and Bottle|Bull and Bush|Hand and Flower|Lion and Lamb|Drum and Monkey|Moon and Sixpence|Slug and Lettuce|Frog and Firkin|Tap and Spile|Cat and Custard Pot|Bell and Neat's Tongue|Whale and Cow|Shovel and Boot|Crown and Anchor|Angel and Crown|Crown and Cushion|Crown and Glove|Fox and Grapes|Ship and Shovell|Bell and Crown|Hope and Anchor|Fox and Anchor|Swan with Two Necks|Plough and Harrow"""

def words(name):
    m = re.match(r"^(.+?) and (.+)$", name)
    return (m.group(1).strip(), m.group(2).strip()) if m else None

KNOWN = {}
for src in (VICTORIAN, MODERN):
    for n in src.split("|"):
        w = words(n)
        if w and " " not in w[0] and " " not in w[1]:
            KNOWN.setdefault(frozenset(w), n)

# Each solution pair: (word, word, display name, story). Stories only say what a source supports.
P = {
 "rose crown": ("The Rose and Crown", "The Tudor rose under the royal crown. It's one of the 20 commonest pub names in Britain."),
 "crown anchor": ("The Crown and Anchor", "The badge of the Lord High Admiral, and of petty officers in the Royal Navy."),
 "angel crown": ("The Angel and Crown", "A reminder that the monarch reigns in God's name."),
 "crown cushion": ("The Crown and Cushion", "The cushion the crown is carried on at a coronation."),
 "fox hounds": ("The Fox and Hounds", "A sign of hunting country nearby."),
 "hare hounds": ("The Hare and Hounds", "Another hunting sign: hares were hunted with hounds too."),
 "coach horses": ("The Coach and Horses", "Marked a coaching inn, where tired horses were changed on long journeys."),
 "horse groom": ("The Horse and Groom", "A common sight on 18th-century roads."),
 "waggon horses": ("The Waggon and Horses", "Another roadside sign from the days of carriers' waggons."),
 "cat fiddle": ("The Cat and Fiddle", "In 1711 The Spectator mocked silly paired pub names, but let this one pass."),
 "lamb flag": ("The Lamb and Flag", "The Lamb of God carrying a banner, a sign traced back to the Crusades."),
 "pig whistle": ("The Pig and Whistle", "Nobody's sure why. One idea: a pig was an earthenware drinking pot. There were only about 10 in the 1980s."),
 "plough harrow": ("The Plough and Harrow", "Two farm tools, for a farming village."),
 "hope anchor": ("The Hope and Anchor", "Islington's Hope and Anchor was a punk venue. The Stranglers recorded a live album there in 1977."),
 "fox anchor": ("The Fox and Anchor", "Smithfield's Fox and Anchor has long opened early to feed the meat-market porters breakfast."),
 "goat compasses": ("The Goat and Compasses", "Often said to come from 'God encompasseth us'. Experts doubt it: no pub is known to have had that name."),
 "eagle child": ("The Eagle and Child", "From the arms of the Earls of Derby. Oxford's was where Tolkien and C. S. Lewis's Inklings met."),
 "hand shears": ("The Hand and Shears", "Smithfield tailors gathered there and waved their shears to open Bartholomew Fair."),
 "bull bush": ("The Bull and Bush", "Hampstead's Old Bull and Bush inspired a 1903 music-hall song."),
 "hoop grapes": ("The Hoop and Grapes", "Once the Hops and Grapes: beer and wine sold here."),
 "cock bottle": ("The Cock and Bottle", "The cock is the tap on a barrel, so: beer from the barrel and from the bottle."),
 "bat ball": ("The Bat and Ball", "A sign that cricket was played nearby."),
 "dog duck": ("The Dog and Duck", "Named for duck-baiting, a cruel sport in which dogs chased ducks on a pond."),
 "lion lamb": ("The Lion and Lamb", "Christ as both lion and lamb: the lion for the resurrection, the lamb for the sacrifice."),
 "drum monkey": ("The Drum and Monkey", "Glasgow's is named after showmen whose monkey beat a drum."),
 "trowel hammer": ("The Trowel and Hammer", "Honours the bricklayers who drank there."),
 "spade becket": ("The Spade and Becket", "A becket is a spade for cutting peat in the Fens. Chatteris has one."),
 "moon sixpence": ("The Moon and Sixpence", "Wetherspoon pubs named after Somerset Maugham's 1919 novel."),
 "slug lettuce": ("The Slug and Lettuce", "A pub chain name meant to make you smile."),
 "george dragon": ("The George and Dragon", "St George and his dragon: another of the 20 commonest names."),
 "ship shovell": ("The Ship and Shovell", "After Admiral Sir Cloudesley Shovell, wrecked in 1707. The Charing Cross pub is two buildings joined by a cellar."),
 "bell crown": ("The Bell and Crown", "Chiswick's was licensed as the Bell in 1751 and became the Bell and Crown in 1787."),
 "elephant castle": ("The Elephant and Castle", "An elephant carrying a castle on its back. The 'Infanta of Castile' story is a myth."),
 "fox grapes": ("The Fox and Grapes", "Aesop's fox, who can't reach the grapes and decides they're sour anyway."),
 "star garter": ("The Star and Garter", "The star and garter of the Order of the Garter. Pall Mall had one."),
 "lion unicorn": ("The Lion and Unicorn", "The two beasts holding up the royal coat of arms."),
 "rose thistle": ("The Rose and Thistle", "England's rose and Scotland's thistle."),
 "king queen": ("The King and Queen", "A loyal sign. Highworth, in Wiltshire, had one in Victorian times."),
 "adam eve": ("The Adam and Eve", "Recorded at Eton in a Victorian collection of inn signs."),
 "dog partridge": ("The Dog and Partridge", "A shooting sign: a gundog and its quarry."),
 "dog gun": ("The Dog and Gun", "Another shooting sign."),
 "fox goose": ("The Fox and Goose", "Recorded at Fressingfield in Suffolk in a Victorian collection."),
 "horse jockey": ("The Horse and Jockey", "A racing sign. Oxford had one in Victorian times."),
 "hen chickens": ("The Hen and Chickens", "A Victorian collection records one in Canterbury."),
 "malt hops": ("The Malt and Hops", "What beer is made of. Soham had one."),
 "crab lobster": ("The Crab and Lobster", "A seaside sign. Ventnor on the Isle of Wight had one."),
 "butt oyster": ("The Butt and Oyster", "The riverside pub at Pin Mill, on the Orwell in Suffolk. A butt is a flatfish."),
 "pike eel": ("The Pike and Eel", "A river sign. Chesterton, by Cambridge, had one."),
 "cat mutton": ("The Cat and Mutton", "A London Fields pub, recorded in Victorian times."),
 "hare billet": ("The Hare and Billet", "Recorded at Blackheath in Victorian times."),
 "bull gate": ("The Bull and Gate", "Kentish Town's Bull and Gate, recorded in Victorian times as Camden Town."),
 "lock key": ("The Lock and Key", "A Victorian collection records one in Smithfield."),
 "peace plenty": ("The Peace and Plenty", "A hopeful name, recorded at Yarmouth."),
 "jug glass": ("The Jug and Glass", "Two things to drink from."),
 "oak ivy": ("The Oak and Ivy", "Walmer, in Kent, had one."),
 "boot slipper": ("The Boot and Slipper", "From the old custom of hanging an object outside as a sign."),
 "cock bull": ("The Cock and Bull", "As in a cock-and-bull story. A Victorian collection records one."),
 "plough sail": ("The Plough and Sail", "Snape's, near the Maltings in Suffolk."),
 "crown compasses": ("The Crown and Compasses", "Cambridge had one in Victorian times."),
}

def key(a, b): return frozenset((a.lower(), b.lower()))
KN = {frozenset(w.lower() for w in k): v for k, v in KNOWN.items()}
for k in P:
    a, b = k.split()
    assert key(a, b) in KN, ("solution not in KNOWN", k)

BOARDS = [
 # week 1
 ["rose crown","fox hounds","coach horses","cat fiddle","lamb flag","pig whistle","george dragon","dog duck"],
 ["crown anchor","hare hounds","horse groom","plough harrow","eagle child","bull bush","lion lamb","bat ball"],
 ["hope anchor","goat compasses","hand shears","cock bottle","dog partridge","waggon horses","rose thistle","king queen"],
 ["fox anchor","hoop grapes","ship shovell","drum monkey","angel crown","elephant castle","trowel hammer","moon sixpence"],
 ["bell crown","spade becket","slug lettuce","crab lobster","star garter","lion unicorn","malt hops","bull gate"],
 ["hare billet","cat mutton","fox goose","horse jockey","dog gun","hen chickens","pike eel","butt oyster"],
 None,
 # week 2
 ["rose crown","fox grapes","horse groom","lamb flag","adam eve","lock key","peace plenty","jug glass"],
 ["george dragon","hope anchor","dog duck","coach horses","cat fiddle","boot slipper","oak ivy","cock bull"],
 ["crown cushion","fox hounds","ship shovell","bull bush","eagle child","hen chickens","malt hops","bat ball"],
 ["goat compasses","crown anchor","hand shears","lion lamb","pig whistle","cock bottle","star garter","plough sail"],
 ["hoop grapes","elephant castle","drum monkey","bell crown","trowel hammer","fox goose","horse jockey","spade becket"],
 ["hare hounds","dog partridge","waggon horses","crab lobster","butt oyster","cat mutton","moon sixpence","lion unicorn"],
 None,
]

def matchings(tiles, edges):
    tiles = list(tiles)
    if not tiles: return 1
    a = tiles[0]; n = 0
    for b in tiles[1:]:
        if frozenset((a, b)) in edges:
            rest = [t for t in tiles if t not in (a, b)]
            n += matchings(rest, edges)
    return n

days = []
problems = 0
for di, b in enumerate(BOARDS):
    if b is None: days.append(None); continue
    tiles = []
    for k in b: tiles += k.split()
    assert len(set(tiles)) == 16, (di, "repeated word", tiles)
    edges = {e for e in KN if len(e) == 2 and all(x in tiles for x in e)}
    m = matchings(tiles, edges)
    sol = {frozenset(k.split()) for k in b}
    traps = [KN[e] for e in edges if e not in sol]
    print(f"day {di+1}: matchings={m} traps={len(traps)}: {', '.join(sorted(traps))}")
    if m != 1: problems += 1
    days.append(b)

if problems: sys.exit(f"{problems} board(s) not unique")

# ---- order boards by difficulty within each week ----
W1 = [BOARDS[i] for i in (2, 0, 1, 4, 3, 5)]
W2 = [BOARDS[i] for i in (7, 8, 9, 11, 10, 12)]
# week 3, easiest first
W3 = [
 ["george dragon","hare hounds","horse groom","plough harrow","king queen","bat ball","lock key","jug glass"],
 ["lamb flag","crown cushion","dog gun","hoop grapes","pig whistle","adam eve","malt hops","oak ivy"],
 ["fox goose","rose thistle","bull gate","hand shears","eagle child","cock bottle","peace plenty","star garter"],
 ["crown compasses","hope anchor","dog partridge","drum monkey","ship shovell","boot slipper","horse jockey","hen chickens"],
 ["bell crown","fox grapes","lion unicorn","cock bull","spade becket","cat mutton","butt oyster","goat compasses"],
 ["hare billet","pike eel","crab lobster","plough sail","moon sixpence","trowel hammer","elephant castle","angel crown"],
]
for di, b in enumerate(W3):
    tiles = [w for k in b for w in k.split()]
    assert len(set(tiles)) == 16, ("week 3 repeated word", di, tiles)
    edges = {e for e in KN if len(e) == 2 and all(x in tiles for x in e)}
    m = matchings(tiles, edges)
    print(f"week 3 day {di+1}: matchings={m}")
    assert m == 1

# ---- Sunday crawls: start, end, number of pubs, pool of words ----
CRAWLS = [
 dict(start="Rose", end="Hounds", pubs=4, pool=["Crown","Anchor","Fox","Lamb","Grapes","Shears","Castle","Bell"]),
 dict(start="Cat", end="Compasses", pubs=4, pool=["Fiddle","Lion","Crown","Mutton","Lamb","Unicorn","Anchor","Goat","Shears"]),
 dict(start="Lamb", end="Anchor", pubs=4, pool=["Lion","Crown","Fox","Hare","Star","Grapes","Bell","Castle","Flag"]),
]
def routes(c):
    words = [c["start"]] + c["pool"] + [c["end"]]
    out = []
    def walk(path):
        if len(path) == c["pubs"] + 1:
            if path[-1] == c["end"]: out.append(path)
            return
        for w in words:
            if w in path or w == c["start"]: continue
            if w == c["end"] and len(path) != c["pubs"]: continue
            if key(path[-1], w) in KN: walk(path + [w])
    walk([c["start"]])
    return out
for c in CRAWLS:
    r = routes(c)
    print(c["start"], "->", c["end"], len(r), "routes:", [" > ".join(x) for x in r])
    assert r

# ---- "The name's the clue": where is this pub? (answer first) ----
NAMES = {
 "ingoldsby": dict(pub="The Thomas Ingoldsby", o=["Canterbury","Whitstable","Rochester","Dover"], hint="Thomas Ingoldsby was the pen name of a writer born across the road in 1788.",
   why="Richard Harris Barham was born at 61 Burgate in 1788. As Thomas Ingoldsby he wrote The Ingoldsby Legends, first published in 1840 in a magazine edited by Charles Dickens."),
 "hornby": dict(pub="The Frank Hornby", o=["Maghull","Southport","Crewe","Derby"], hint="He began making toys for his sons in 1899: Meccano, model railways and Dinky Toys.",
   why="Frank Hornby was born in Maghull, near Liverpool, in 1863, lived there and died there in 1936."),
 "cushing": dict(pub="The Peter Cushing", o=["Whitstable","Margate","Folkestone","Hastings"], hint="The Hammer Horror actor retired to a seaside town known for its oysters.",
   why="Cushing lived in Whitstable from 1959 until he died in 1994. The pub is a former cinema, and a seafront spot is called Cushing's View."),
 "segrave": dict(pub="The Sir Henry Segrave", o=["Southport","Pendine","Skegness","Brighton"], hint="In 1926 he raised the land speed record to 152 mph on a nearby beach.",
   why="Segrave set the record on Birkdale Sands in his Sunbeam. Southport was a big motor-racing venue in the early 1900s."),
 "phillips": dict(pub="The Jack Phillips", o=["Godalming","Southampton","Belfast","Liverpool"], hint="The chief wireless operator on the Titanic grew up here and learned Morse code at the post office.",
   why="Jack Phillips was born in Farncombe, Godalming, in 1887. The Phillips Memorial Cloister is right behind the pub."),
 "scotts": dict(pub="The Three John Scotts", o=["Hull","York","Grimsby","Leeds"], hint="Three vicars of the same city, all called John Scott.",
   why="The pub is in part of Hull's old General Post Office."),
 "moon": dict(pub="The Moon Under Water", ask="More than a dozen Wetherspoons have this name. Where does it come from?",
   o=["George Orwell's essay on his ideal pub","Dylan Thomas's Under Milk Wood","A Lancashire folk song","A Dickens novel"], hint="It's a 1946 newspaper essay.",
   why="Orwell described his perfect, imaginary pub in the Evening Standard on 9 February 1946. Wigan's Moon Under Water has a panel on The Road to Wigan Pier."),
 "eagle": dict(pub="The Eagle and Child where Tolkien and C. S. Lewis met", ask="Which city is it in?", o=["Oxford","Cambridge","Birmingham","Bath"], hint="The Inklings were a group of writers at a university.",
   why="The Inklings, including J. R. R. Tolkien and C. S. Lewis, met at Oxford's Eagle and Child. Its name comes from the arms of the Earls of Derby."),
 "wells": dict(pub="The Herbert Wells", o=["Woking","Reading","Guildford","Maidstone"], hint="Herbert's Martians landed on a common near this Surrey town.",
   why="H. G. Wells lived in Woking and set the Martian landing of The War of the Worlds on nearby Horsell Common."),
 "hope": dict(pub="The Hope and Anchor where the Stranglers recorded a live album in 1977", ask="Which part of London is it in?", o=["Islington","Camden","Brixton","Hackney"], hint="It's on Upper Street.",
   why="The Hope and Anchor on Upper Street, Islington, was one of the first pubs to take up pub rock and then punk. The Damned's New Rose video was shot there too."),
 "lloyd": dict(pub="The Thomas Lloyd", o=["Warwick","Coventry","Birmingham","Stratford-upon-Avon"], hint="A son of the banking family who supported the town's jail, asylum and schools.",
   why="The pub is a former Lloyds bank on Warwick's Market Square."),
 "brodrick": dict(pub="The Cuthbert Brodrick", o=["Leeds","Bradford","York","Scarborough"], hint="He was the architect of the city's town hall.",
   why="Cuthbert Brodrick designed Leeds Town Hall, which opened in 1858, and the Leeds Corn Exchange."),
 "chimneys": dict(pub="The Six Chimneys", o=["Wakefield","Halifax","Huddersfield","Pontefract"], hint="Named after a Tudor mansion that stood nearby until it collapsed in 1941.",
   why="The Six Chimneys was a Tudor mansion and a Wakefield landmark until it fell down in 1941."),
 "foxanchor": dict(pub="The Fox and Anchor, famous for breakfasts", ask="Which London market is it beside?", o=["Smithfield","Billingsgate","Covent Garden","Spitalfields"], hint="The porters there handle meat.",
   why="It has fed Smithfield's meat-market porters early in the morning for over a century. The building dates from 1897-9."),
}
# Bonus rounds by weekday: Mon, Wed, Fri and Sun are "the name's the clue"; Tue, Thu and Sat are "read the sign".
import os, sys as _sys
_sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from signs import SIGNS
BONUS = [["name:ingoldsby","sign:crown anchor","name:cushing","sign:hat tun","name:phillips","sign:swan necks","name:moon"],
         ["name:eagle","sign:world upside","name:hope","sign:five alls","name:brodrick","sign:cat fiddle","name:foxanchor"],
         ["name:hornby","sign:elephant castle","name:wells","sign:lamb flag","name:segrave","sign:fox grapes","name:scotts"]]
# kept for later weeks: names lloyd, chimneys
def bonus(wk, d):
    kind, k = BONUS[wk][d].split(":")
    if kind == "name": return NAMES[k]
    sg = SIGNS[k]
    return dict(sign=sg["svg"], pub=sg["pub"], ask="Which pub does this sign stand for?", o=sg["o"], hint=sg["hint"], why=sg["why"])

# ---- spare words: two per board that make real pubs with some tiles but belong to none of today's ----
FAMILIAR = """Crown Anchor Bell Fox Lion Swan Castle Star Horse Dog Bull Ship Lamb Hare Cock Rose Plough Grapes Compasses
Bottle Glass Barrel Shears Feathers Hat Boot Key Duck Goose Pheasant Magpie Punchbowl Woolpack Wheatsheaf Mitre Harp
Sceptre Thistle Horns Gate Sun Oak Ivy Unicorn Dragon Angel Eagle Hounds Horses Groom Fiddle Flag Harrow Ball Hope
Chequers Falcon Trumpet Dolphin Leek Cushion Glove Hammer Partridge Gun Chickens Lobster Eel Pike Sail Hops Malt Acorn""".split()
def perfect(tiles, edges):
    tiles = list(tiles)
    if not tiles: return 1
    a = tiles[0]; n = 0
    for b in tiles[1:]:
        if frozenset((a, b)) in edges:
            n += perfect([t for t in tiles if t not in (a, b)], edges)
    return n
def eight_matchings(tiles, edges):
    return sum(perfect([t for t in tiles if t not in s], edges) for s in itertools.combinations(tiles, 2))
def choose_spares(b, seed):
    tiles = [w for k in b for w in k.split()]
    cands = [w.lower() for w in FAMILIAR if w.lower() not in tiles]
    def tempt(w): return sum(1 for t in tiles if frozenset((w, t)) in KN)
    cands = sorted((w for w in cands if tempt(w) >= 1), key=lambda w: (-tempt(w), w))
    best = None
    for x, y in itertools.combinations(cands, 2):
        if frozenset((x, y)) in KN: continue
        # Each spare makes a real pub with at least one of today's words, so it looks as if it belongs.
        # Pairing it is answered "real, but not one of today's", like any other trap.
        # tempting, but spread out: a word already used as a spare loses points each time
        score = min(tempt(x), 3) + min(tempt(y), 3) - 4 * (USED.get(x, 0) + USED.get(y, 0))
        if best is None or score > best[0]: best = (score, [x, y])
    assert best, ("no spares found", b)
    for w in best[1]: USED[w] = USED.get(w, 0) + 1
    return best[1]
USED = {}

DAYS_OUT = []
for wk, boards in enumerate((W1, W2, W3)):
    for d in range(7):
        nm = bonus(wk, d)
        if d < 6:
            b = boards[d]
            tiles = [w for k in b for w in k.split()]
            # the name round mustn't give away a pair on the same day's board
            for k in b:
                assert P[k][0].lower() not in nm["pub"].lower(), (wk, d, k)
                assert nm["pub"].lower() != P[k][0].lower(), (wk, d, k)
            spares = choose_spares(b, wk * 7 + d)
            tiles = tiles + spares
            print(f"week {wk+1} day {d+1}: spares {spares}")
            pairs = [dict(a=k.split()[0].capitalize(), b=k.split()[1].capitalize(), name=P[k][0], why=P[k][1]) for k in b]
            edges = {e for e in KN if all(x in tiles for x in e)}
            sol = {frozenset(k.split()) for k in b}
            real = sorted((dict(w=sorted(x.capitalize() for x in e), name="The " + KN[e]) for e in edges if e not in sol), key=lambda r: r["name"])
            DAYS_OUT.append(dict(type="board", pairs=pairs, spares=[w.capitalize() for w in spares], real=real, name=nm))
        else:
            c = CRAWLS[wk]
            words = [c["start"]] + c["pool"] + [c["end"]]
            links = sorted((dict(w=sorted(x.capitalize() for x in e), name="The " + KN[e]) for e in KN
                     if all(x in [w.lower() for w in words] for x in e)), key=lambda r: r["name"])
            DAYS_OUT.append(dict(type="crawl", start=c["start"], end=c["end"], pubs=c["pubs"], pool=c["pool"], links=links, name=nm))

with open(__import__("os").path.join(__import__("os").path.dirname(__file__), "..", "..", "snug", "data.js"), "w") as f:
    f.write("// Snug: a daily pub-names puzzle. Generated by a script that checks each board has exactly one solution\n")
    f.write("// among every real 'X and Y' pub name we have a source for. DAYS run Monday first; Sunday is the pub crawl.\n")
    f.write("// board: pairs = today's 8 pubs; real = other real pubs hiding in the tiles (no penalty, but not today's).\n")
    f.write("// crawl: links = every real pub joining two of the day's words. name = the 'name's the clue' round.\n")
    f.write("const DAYS = " + json.dumps(DAYS_OUT, ensure_ascii=False, indent=1) + ";\n")
print("wrote", len(DAYS_OUT), "days")
