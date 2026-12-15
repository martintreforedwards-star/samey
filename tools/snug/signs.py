"""Pub signs for Snug's sign round, drawn as simple SVG on a hanging board. No words on any sign."""

D, GOLD, RED, BLUE, GREEN, CREAM, BROWN, WHITE = "#3a2414", "#e8b64c", "#b8323a", "#2f5d8a", "#3f7a3a", "#f6ecd6", "#9a5b2a", "#ffffff"

def frame(inner):
    return (f'<svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A pub sign">'
            f'<rect x="6" y="8" width="10" height="40" rx="2" fill="{D}"/>'
            f'<path d="M16 22H300" stroke="{D}" stroke-width="6" stroke-linecap="round"/>'
            f'<path d="M16 40 L60 22" stroke="{D}" stroke-width="4"/>'
            f'<path d="M80 22v28M240 22v28" stroke="{D}" stroke-width="3" stroke-dasharray="5 3"/>'
            f'<rect x="36" y="48" width="248" height="200" rx="12" fill="{D}"/>'
            f'<rect x="44" y="56" width="232" height="184" rx="8" fill="{CREAM}" stroke="{GOLD}" stroke-width="3"/>'
            f'{inner}</svg>')

def crown(x, y, s=1.0):
    return (f'<g transform="translate({x} {y}) scale({s})">'
            f'<path d="M-35 18V-8L-18 6 0-16 18 6 35-8V18Z" fill="{GOLD}" stroke="{D}" stroke-width="2.5" stroke-linejoin="round"/>'
            f'<rect x="-35" y="14" width="70" height="12" rx="2" fill="{RED}" stroke="{D}" stroke-width="2.5"/>'
            f'<circle cx="0" cy="-16" r="4" fill="{RED}" stroke="{D}" stroke-width="2"/><circle cx="-35" cy="-8" r="3.5" fill="{WHITE}" stroke="{D}" stroke-width="2"/><circle cx="35" cy="-8" r="3.5" fill="{WHITE}" stroke="{D}" stroke-width="2"/></g>')

def anchor(x, y, s=1.0):
    return (f'<g transform="translate({x} {y}) scale({s})" fill="none" stroke="{D}" stroke-width="8" stroke-linecap="round">'
            f'<circle cx="0" cy="-48" r="8" stroke-width="6"/><path d="M0-40V42M-24-26H24M-34 18Q0 62 34 18"/>'
            f'<path d="M-34 18l-6 12M-34 18l12 3M34 18l6 12M34 18l-12 3" stroke-width="6"/></g>')

SIGNS = {
 "crown anchor": dict(
   pub="The Crown and Anchor",
   o=["The Crown and Anchor", "The Rose and Crown", "The Anchor and Hope", "The Crown and Cushion"],
   hint="Think of the Navy.",
   why="The badge of the Lord High Admiral, and of petty officers in the Royal Navy. A sailors' pub sign.",
   svg=frame(crown(160, 92, 1.1) + anchor(160, 170, 0.95))),
 "hat tun": dict(
   pub="The Hat and Tun",
   o=["The Hat and Tun", "The Hat and Feathers", "The Barrel and Grapes", "The Cap and Feathers"],
   hint="A tun is a big barrel. The pub is in Hatton Garden.",
   why="A hat and a tun. It's on Hatton Wall in Hatton Garden, so the name is probably a pun on the street: Hat-tun. There's been a pub there since at least 1792.",
   svg=frame(
     f'<rect x="84" y="102" width="46" height="88" rx="4" fill="{D}"/><rect x="84" y="170" width="46" height="10" fill="{RED}"/>'
     f'<ellipse cx="107" cy="192" rx="42" ry="9" fill="{D}"/>'
     f'<path d="M180 104Q170 150 180 198H244Q254 150 244 104Z" fill="{BROWN}" stroke="{D}" stroke-width="3"/>'
     f'<ellipse cx="212" cy="104" rx="32" ry="8" fill="#c48a52" stroke="{D}" stroke-width="3"/>'
     f'<path d="M176 126H248M175 176H249M196 106V198M212 108V200M228 106V198" stroke="{D}" stroke-width="2.5" fill="none"/>'
     f'<path d="M176 126H248M175 176H249" stroke="{GOLD}" stroke-width="5"/>')),
 "swan necks": dict(
   pub="The Swan with Two Necks",
   o=["The Swan with Two Necks", "The Two Swans", "The Swan and Bottle", "The Black Swan"],
   hint="Count the necks.",
   why="Swans on the Thames were marked by nicks cut in their beaks, and the Vintners' Company marked its swans with two. 'Two nicks' is said to have become 'two necks'.",
   svg=frame(
     f'<path d="M70 214Q160 204 250 214" stroke="{BLUE}" stroke-width="4" fill="none"/><path d="M90 226Q160 218 230 226" stroke="{BLUE}" stroke-width="3" fill="none"/>'
     f'<path d="M148 170C136 132 150 102 134 88M170 168C182 128 194 106 208 94" stroke="{D}" stroke-width="15" stroke-linecap="round" fill="none"/>'
     f'<path d="M148 170C136 132 150 102 134 88M170 168C182 128 194 106 208 94" stroke="{WHITE}" stroke-width="10" stroke-linecap="round" fill="none"/>'
     f'<path d="M104 190Q112 160 168 162Q214 162 234 186Q204 212 142 206Q110 204 104 190Z" fill="{WHITE}" stroke="{D}" stroke-width="3"/>'
     f'<path d="M140 184Q172 170 214 182" stroke="{D}" stroke-width="2" fill="none"/>'
     f'<circle cx="132" cy="86" r="9" fill="{WHITE}" stroke="{D}" stroke-width="3"/><path d="M124 86l-13 4 13 3z" fill="#e8822c" stroke="{D}" stroke-width="1.5"/>'
     f'<circle cx="210" cy="92" r="9" fill="{WHITE}" stroke="{D}" stroke-width="3"/><path d="M218 92l13 3-13 4z" fill="#e8822c" stroke="{D}" stroke-width="1.5"/>'
     f'<circle cx="131" cy="83" r="1.8" fill="{D}"/><circle cx="212" cy="89" r="1.8" fill="{D}"/>')),
 "world upside": dict(
   pub="The World Turned Upside Down",
   o=["The World Turned Upside Down", "The Globe", "The Man in the Moon", "The Atlas"],
   hint="Look at where the man is standing.",
   why="The old sign of the Old Kent Road pub showed a man walking at the South Pole, upside down. That pub closed in 2009, but Reading has one too.",
   svg=frame(
     f'<circle cx="160" cy="124" r="56" fill="{BLUE}" stroke="{D}" stroke-width="3"/>'
     f'<path d="M126 96q14-12 30-4t22 14q-6 14-24 12t-30-6q-6-8 2-16zM170 130q16-4 22 8t-4 22q-12 6-18-6t0-24zM120 136q10 2 12 12t-8 14q-10-6-8-14t4-12z" fill="{GREEN}"/>'
     f'<ellipse cx="160" cy="124" rx="24" ry="56" fill="none" stroke="#9cc0e6" stroke-width="1.5"/><path d="M104 124H216" stroke="#9cc0e6" stroke-width="1.5"/>'
     f'<g stroke="{D}" stroke-width="4" stroke-linecap="round" fill="none"><path d="M160 180V204M160 180l-8 0M160 180l8 0"/>'
     f'<path d="M154 180l-2-0M160 186l-12 10M160 186l12 10"/><path d="M160 204l-8 14M160 204l8 14" transform="translate(0 0)"/></g>'
     f'<circle cx="160" cy="226" r="8" fill="#f2d4b8" stroke="{D}" stroke-width="3"/>'
     f'<path d="M151 232h18v6h-18z" fill="{D}"/>')),
 "five alls": dict(
   pub="The Five Alls",
   o=["The Five Alls", "The Four Alls", "The Jolly Farmers", "The Five Bells"],
   hint="Count them. Each one does something for all.",
   why="An old joke sign: the king rules all, the parson prays for all, the lawyer pleads for all, the soldier fights for all, and the farmer, John Bull, pays for all. The Four Alls leaves one out.",
   svg=frame("".join(
     f'<g transform="translate({x} 0)">'
     f'<path d="M-15 226V170Q-15 156 0 156Q15 156 15 170V226Z" fill="{body}" stroke="{D}" stroke-width="2.5"/>'
     f'<circle cx="0" cy="142" r="11" fill="#f2d4b8" stroke="{D}" stroke-width="2.5"/>{extra}</g>'
     for x, body, extra in [
       (78, RED, f'<path d="M-11 132v-12l5 6 6-9 6 9 5-6v12z" fill="{GOLD}" stroke="{D}" stroke-width="2"/><path d="M-4 160v66" stroke="{WHITE}" stroke-width="4"/>'),
       (119, D, f'<path d="M-16 131h32" stroke="{D}" stroke-width="5"/><path d="M-9 129q9-12 18 0" fill="{D}"/><path d="M-4 156h8v10h-8z" fill="{WHITE}"/>'),
       (160, D, f'<path d="M-13 134q0-14 13-14t13 14v14q-4 4-6-2v-10M13 134v14q4 4 6-2" fill="{WHITE}" stroke="{D}" stroke-width="1.5"/><path d="M-3 156h6v12h-6z" fill="{WHITE}"/>'),
       (201, RED, f'<rect x="-9" y="112" width="18" height="20" fill="{D}"/><path d="M16 166L34 210" stroke="#999" stroke-width="3"/><path d="M-15 196h30" stroke="{WHITE}" stroke-width="3"/>'),
       (242, "#d9cfb4", f'<ellipse cx="0" cy="132" rx="17" ry="4" fill="{BROWN}"/><path d="M-9 131q9-12 18 0" fill="{BROWN}"/><path d="M22 150V226M16 150v-10M22 150v-12M28 150v-10M16 150h12" stroke="{BROWN}" stroke-width="3" fill="none"/>'),
     ]))),
 "cat fiddle": dict(
   pub="The Cat and Fiddle",
   o=["The Cat and Fiddle", "The Cat and Bagpipes", "The Puss in Boots", "The Fiddler's Arms"],
   hint="Hey diddle diddle.",
   why="From the nursery rhyme. The sign often shows the cat playing the fiddle.",
   svg=frame(
     f'<path d="M110 222q-28-4-20-30t30-28" stroke="{D}" stroke-width="7" fill="none" stroke-linecap="round"/>'
     f'<ellipse cx="128" cy="186" rx="30" ry="40" fill="#6b6b6b" stroke="{D}" stroke-width="3"/>'
     f'<circle cx="128" cy="128" r="26" fill="#6b6b6b" stroke="{D}" stroke-width="3"/>'
     f'<path d="M108 112l-4-24 18 12zM148 112l4-24-18 12z" fill="#6b6b6b" stroke="{D}" stroke-width="3" stroke-linejoin="round"/>'
     f'<circle cx="119" cy="126" r="4" fill="{GOLD}"/><circle cx="137" cy="126" r="4" fill="{GOLD}"/><path d="M124 138q4 4 8 0" stroke="{D}" stroke-width="2" fill="none"/>'
     f'<g transform="rotate(-35 196 160)"><path d="M196 118q-16 0-16 16 0 8 6 12-8 6-8 18 0 20 18 20t18-20q0-12-8-18 6-4 6-12 0-16-16-16z" fill="{BROWN}" stroke="{D}" stroke-width="3"/>'
     f'<path d="M196 70V122" stroke="{D}" stroke-width="5"/><path d="M196 130V176" stroke="{GOLD}" stroke-width="2"/></g>'
     f'<path d="M150 108L240 196" stroke="{D}" stroke-width="3"/>'
     f'<path d="M152 176q18-6 30-24" stroke="#6b6b6b" stroke-width="10" stroke-linecap="round" fill="none"/>')),
 "elephant castle": dict(
   pub="The Elephant and Castle",
   o=["The Elephant and Castle", "The Castle", "The Elephant's Head", "The Jumbo"],
   hint="What's on its back?",
   why="An elephant carrying a castle on its back. The 'Infanta of Castile' story is a myth.",
   svg=frame(
     f'<rect x="132" y="82" width="56" height="44" fill="#b9a27f" stroke="{D}" stroke-width="3"/>'
     f'<path d="M132 82v-10h10v10M152 82v-10h12v10M174 82v-10h14v10" fill="#b9a27f" stroke="{D}" stroke-width="3"/><rect x="153" y="98" width="14" height="28" rx="7" fill="{D}"/>'
     f'<ellipse cx="160" cy="160" rx="62" ry="38" fill="#8f8f8f" stroke="{D}" stroke-width="3"/>'
     f'<rect x="112" y="186" width="18" height="38" fill="#8f8f8f" stroke="{D}" stroke-width="3"/><rect x="190" y="186" width="18" height="38" fill="#8f8f8f" stroke="{D}" stroke-width="3"/>'
     f'<circle cx="222" cy="148" r="26" fill="#8f8f8f" stroke="{D}" stroke-width="3"/>'
     f'<path d="M240 160q22 18 10 52" stroke="{D}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M240 160q22 18 10 52" stroke="#8f8f8f" stroke-width="8" fill="none" stroke-linecap="round"/>'
     f'<path d="M210 132q-22 6-14 34 12 4 22-6z" fill="#a3a3a3" stroke="{D}" stroke-width="2.5"/><circle cx="230" cy="142" r="3" fill="{D}"/>')),
}

SIGNS["lamb flag"] = dict(
   pub="The Lamb and Flag",
   o=["The Lamb and Flag", "The Lamb and Lion", "The Flag", "The Shepherd and Flock"],
   hint="A holy lamb carrying a banner.",
   why="The Lamb of God with a banner, a sign traced back to the Crusades. Oxford's Lamb and Flag is a famous one.",
   svg=frame(
     f'<path d="M206 72V200" stroke="{D}" stroke-width="5"/>'
     f'<path d="M208 74h52v36h-52z" fill="{WHITE}" stroke="{D}" stroke-width="2.5"/><path d="M226 74v36M208 90h52" stroke="{RED}" stroke-width="7"/>'
     f'<g fill="{WHITE}" stroke="{D}" stroke-width="2.5">'
     f'<circle cx="122" cy="168" r="20"/><circle cx="146" cy="160" r="22"/><circle cx="172" cy="166" r="20"/><circle cx="134" cy="184" r="18"/><circle cx="162" cy="186" r="18"/></g>'
     f'<path d="M126 196v26M140 198v26M160 198v26M174 196v26" stroke="{D}" stroke-width="6" stroke-linecap="round"/>'
     f'<ellipse cx="196" cy="150" rx="16" ry="13" fill="#f2e6cf" stroke="{D}" stroke-width="2.5"/>'
     f'<path d="M184 142q-10-4-14 4" stroke="{D}" stroke-width="2.5" fill="#f2e6cf"/><circle cx="200" cy="147" r="2" fill="{D}"/>'
     f'<circle cx="196" cy="150" r="24" fill="none" stroke="{GOLD}" stroke-width="2" stroke-dasharray="3 3"/>'))

SIGNS["fox grapes"] = dict(
   pub="The Fox and Grapes",
   o=["The Fox and Grapes", "The Fox and Hounds", "The Hoop and Grapes", "The Bunch of Grapes"],
   hint="Think of Aesop.",
   why="Aesop's fox, who can't reach the grapes and decides they were sour anyway.",
   svg=frame(
     f'<path d="M150 66Q200 60 250 70" stroke="{BROWN}" stroke-width="6" fill="none"/><path d="M214 66l-6-10 12 2z" fill="{GREEN}"/><path d="M232 68l4-12 6 10z" fill="{GREEN}"/>'
     f'<path d="M222 68v12" stroke="{BROWN}" stroke-width="3"/>'
     + "".join(f'<circle cx="{x}" cy="{y}" r="7" fill="#6b3a8a" stroke="{D}" stroke-width="1.5"/>' for x, y in [(216,86),(228,86),(210,98),(222,98),(234,98),(216,110),(228,110),(222,121)]) +
     f'<path d="M86 222q40 10 70-6l12-40q-6-26-30-30-30 4-40 34z" fill="#c8662a" stroke="{D}" stroke-width="3"/>'
     f'<path d="M86 222q-30-4-26-30 14 10 32 6" fill="#c8662a" stroke="{D}" stroke-width="3"/><path d="M60 194q4 8 12 10" stroke="{WHITE}" stroke-width="5"/>'
     f'<path d="M150 150q8-30 26-40 14-2 20 10 2 16-16 24z" fill="#c8662a" stroke="{D}" stroke-width="3"/>'
     f'<path d="M168 112l-2-18 12 12zM186 112l8-14 2 16z" fill="#c8662a" stroke="{D}" stroke-width="2.5" stroke-linejoin="round"/>'
     f'<path d="M194 124l10-4-6 8z" fill="{D}"/><circle cx="182" cy="118" r="2.4" fill="{D}"/>'
     f'<path d="M156 140q10 6 20 0" stroke="{WHITE}" stroke-width="5" fill="none"/>'
     f'<path d="M120 220v14M146 214v18" stroke="{D}" stroke-width="6" stroke-linecap="round"/>'))
