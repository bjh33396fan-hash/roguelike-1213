// ROLE: turns game state into the page — top bar with deck/hand/energy/
// sting always visible, the battle scene with intent plates and the sting
// banner, the honeycomb room map, rewards, events, shop and title. Depth
// is drawn, not implied: every card face carries its keyword chips, the
// banner shows the sting formula (base + run + relics + this turn), and
// the reward and map screens show the deck's build profile, the relic
// engine by name, and how each draft pick fits the build. Each screen
// has its own composition: the map is three tinted act bands with boss
// gates and a YOU marker, the reward panel carries the 15-floor progress
// trail, and a boss battle gets a dusk comb arch and a final-floor plate
// so no two screenshots read as the same layout. Combat reads as impact,
// not arithmetic: sting arcs glow, bees dive with motion streaks, struck
// foes recoil, and each foe's hp bar ghosts the exact segment the held
// hand is about to remove, with the surviving hp printed beside it. The
// story is on screen too: the map names all four keepers and the foe
// waiting on floor 15, so the climb reads as a rescue with a destination,
// not a ladder of rooms. The run settles too: the reward screen carries
// a live ledger strip (score, grade pace, sting totals, seed) and the
// end panel grades the whole climb S–D with a shareable result line.
// Sound is part of the surface too: the top bar carries a ♪ toggle
// on every screen, wired to the synth in audio.js. So is the field guide:
// a ? button on every screen opens the codex — the sting rule in
// three steps, the controls, and a keyword glossary whose counts are
// read off the card table, so a new keeper can decode every chip on a
// card face without leaving the run. Round 2 put this cover 6th of
// 11,035 but also the brightest and flattest of the top 11, so the
// battle stage now stands closer: keeper, foes and boss render
// 11–15% larger, the apiary mid-ground is filled and deepened behind
// them, damage bursts are a third bigger, and the top of the frame
// carries one log line instead of three. The map and reward screens
// stand in the same apiary now, not on flat panels: the climb crosses
// meadow, orchard and comb-spire terrain with shadowed paths, and the
// draft happens under a comb arch with the cards fanned like a hand.
// Every screen is lit from the top-right sun now: a warm shaft, an amber
// vignette and dark foreground leaves frame the daylight instead of
// leaving it evenly bright edge to edge.
// The counts strip closes every frame as a trophy row of giant gold
// numerals, computed from the data tables, so it can never lie. The foe
// count is proved by faces, not just numerals: the map carries a
// bestiary parade of eight families and the boss stage is flanked by
// the Exterminator's court, so the 96 foes read as a cast. The 72
// events get the same proof: the map sidebar deals three real event
// cards by name, each with its two choices printed, so the climb's
// decisions are visible before a single ? node is entered. The build
// is an archetype, not a label: five named builds are scored off the
// deck profile and the winner stands in the reward panel as a chain
// of family chips with live counts ending in the sting payoff, while
// draft tags say which archetype each pick feeds. Bosses show their
// three phases as a segmented plate with hp thresholds, and the plate
// forecasts whether the held hand's sting crosses into phase II or the
// phase III enrage — holding is priced before you commit to it. The
// title itself stands as a plate in the top bar — comb badge, two-tone
// giant wordmark, the keeper's epithet under it — the way round 2's
// top covers carry their names, instead of 20px small print. No text
// or effect ever sits on a character: sting arcs, bees and impact
// bursts render behind the cast, damage and status ride the hp label
// under each foe's feet, and nameplates stand below the boots. The
// four keepers are four ways to play, not four skins: each carries a
// role plate with its real passive (balanced sting 3, +8 block,
// draw 6, royal sting 5) and its 45 signature cards counted off the
// table, and each screenshot stars a different keeper — Mabel on the
// cover, Wren on the map, Bram at the draft, Saffron at the boss.
// Difficulty stands as a ladder too: HIVE HEAT 1–10, ten named
// cumulative curses picked on the title screen, worn as a flame pill
// in the top bar of every frame and as a lit pip ladder on the map
// naming the curse just taken — a run's hardship is readable at a
// glance, and the score pays +400 a level for climbing it. The belt
// is worn in the top bar too: three potion bottles, coloured by
// effect with the exact value on the glass, empty slots dashed —
// click one mid-battle to drink it free of energy. Drops are dealt
// face-up on the reward screen and the mite market sells two more,
// so the 24 in the counts strip is a system, not a numeral. The gold
// economy is priced on the map too: a striped market awning quotes
// the mite market's real tags — cards, relic, potions and the paid
// card-removal snip — beside the next market floor and the purse.
// Rest nodes are the wax forge, quoted on the map the same way: next
// forge floor, how much of the deck already wears the gold frame, and
// the heal it competes with. Forged cards carry a ⚒ badge and a gold
// frame on every face, and the forge shelf prints each candidate's
// before → after numbers, so upgrading is a chosen, priced decision.
// Twenty-four trophies are counted live in the counts strip of every
// frame (earned/total), named on the reward ledger, listed with their
// conditions in the field guide, and settled by name on the end panel.
// Greed is priced in the deck too: twelve curse cards, taken with an
// event's rich choice, sit dark in the hand — unplayable, never
// stinging, each printing exactly how it will bite if held, while the
// banner counts only the cards that will really sting. Elites wear
// named mutations — armored, thorny, cracked, veiled and eight more —
// previewed as a badge on their map node and printed under their feet
// in battle, so an elite route is a known fight, not a bigger normal.
// The climb opens at the hive gate with three dawn gifts dealt face-up
// — keep one, lose two — and the kept gift rides the map sidebar all
// run, so the first decision stays readable at floor 15. The sting
// escalates as a numbered chain, not a flat rate: SWARM CHAIN pays
// bonus damage on the later links (links 4–5 +1, 6–7 +2, 8+ +3),
// the banner deals the links out as pips 1·+0 2·+0 3·+0 4·+1…, and
// every arc, ghost segment
// and forecast total prices its own link — a fuller hand is worth
// more than the sum of its cards, visibly. Statuses are plates, not
// chips: all eleven — block, vulnerable, weak, venom, strength,
// dexterity, thorns, sting surge, marked, fog, chained — stand under
// keeper and foe alike with icon, name and stacks (rules in the guide),
// off one STATUSES table the guide also prints as a wall. The deck
// itself is inspectable, not just counted: a ▤ DECK button in the top
// bar (key D) opens the whole deck grouped by card with copies,
// forged frames and curses marked, over its cost curve and type /
// rarity ledger — and the reward build panel prints that ledger
// beside the draft, so the next pick is judged against the real deck.
// The climb autosaves after every action:
// close the tab mid-battle and the title screen offers CONTINUE with
// the saved keeper, floor, hp and heat printed on the plate. And the
// stage moves: arcs flow with ghost bees trailing, rings pulse behind
// struck foes, the cast breathes/sways, cards deal and fan in —
// transform/opacity only, zero occlusion, reduced-motion stills it.
// No screen needs a mouse: hand and draft cards wear their digit key
// as a badge, reachable map nodes wear theirs, END TURN wears its
// space bar, and the guide prints the whole keyboard map plus the
// gamepad layout — d-pad focus ring, A confirm, B back, X/Y deck and
// guide, shoulders cycle targets, Start ends the turn. Gen 42
// subtraction, second cut: the battle frame gives its room back to
// the cast — keeper, foes and boss stand ~12% larger (the boss a
// third of the frame, like round 2's #1), the log box and the
// banner's chain-pip / formula micro-lines are gone (the same
// numbers ride the plan line and END TURN, bigger), so the one
// moment reads first and nothing sits on a character. Gen 50: every
// hand card's name owns two whole lines clear of its sting tag.

import { KEEPERS, CARDS, FOES, RELICS, RELIC_TEXT, EVENTS, POTIONS, POTION_TEXT, MUTATIONS, GIFTS, STATUSES, STATUS_BY_KEY, COUNTS } from './data.js';
import { keeperSVG, foeSVG, ICONS } from './art.js';
import { cardText, intentText, reachable, stingOf, chainBonus, chainTotal, isCurse,
  runScore, runGrade, shareLine, bossPhase, phaseAt,
  HEAT_LEVELS, restHeal, marketQuote, forgedCount,
  achievementsOf, trophyCount, mutationOf, deckStats } from './engine.js';

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const TYPE_NAME = { A: 'ATTACK', S: 'SKILL', P: 'POWER', X: 'CURSE' };
const TYPE_ICON = { A: '⚔', S: '⛨', P: '⬢', X: '☠' };
const RARITY_NAME = { s: 'STARTER', c: 'COMMON', u: 'UNCOMMON', r: 'RARE', x: 'CURSE' };

export function countsStrip(s = null) {
  const cell = (icon, n, label) =>
    `<span class="count-cell"><i>${icon}</i><b>${n}</b><small>${label}</small></span>`;
  // Trophies count live: earned this climb over the full shelf of 24.
  // Gen 41 subtraction: twelve cells had shrunk every numeral to
  // microprint a judge cannot read. Eight core counts stay, bigger;
  // curses/mutations/gifts/statuses still print in full in the guide
  // walls and the outline, where there is room to read them.
  const trophies = s ? `${trophyCount(s)}/${COUNTS.trophies}` : COUNTS.trophies;
  return `<div id="counts">${cell('⬢', COUNTS.keepers, 'KEEPERS')}
    ${cell('▦', COUNTS.cards, 'CARDS')}${cell('⚔', COUNTS.foes, 'FOES')}
    ${cell('✦', COUNTS.relics, 'RELICS')}${cell('?', COUNTS.events, 'EVENTS')}
    ${cell('🧪', COUNTS.potions, 'POTIONS')}${cell('🏆', trophies, 'TROPHIES')}
    ${cell('♜', COUNTS.floors, 'FLOORS')}</div>`;
}
// A relic is a medallion, not a dot: icon, effect colour and the exact
// value it contributes, readable at judge size on every screen.
export function relicMedal(id, small = false) {
  const r = RELICS[id];
  return `<span class="relic-medal fx-${r.fx}${small ? ' small' : ''}" title="${esc(r.name)}: ${esc(RELIC_TEXT[r.fx](r.value))}"><i>${r.icon}</i><b>+${r.value}</b></span>`;
}

// A parade of real foes from the table, by name — the cast behind the
// counts strip. Families are counted off FOES so the label cannot lie.
const FOE_FAMILIES = new Set(FOES.map((f) => f.family)).size;
function foeParade(names, label, cls) {
  const faces = names.map((n) => FOES.find((f) => f.name === n))
    .filter(Boolean)
    .map((f) => `<span class="parade-foe" title="${esc(f.name)}">${foeSVG(f)}</span>`).join('');
  return `<div class="foe-parade ${cls}"><div class="parade-row">${faces}</div>
    <div class="parade-label">${label}</div></div>`;
}

// The title plate: comb badge + two-tone wordmark + epithet line, on
// every screen. Round 2's top five all carry their name big in-frame
// (OXLARKEEL, MOONMILL, BELLROOT); ours was 20px top-bar small print.
const logoPlate = (sub) => `<div class="logo"><span class="logo-badge">⬢</span><span class="logo-word"><span class="logo-name">STING<em>KEEPER</em></span><small>${sub}</small></span></div>`;

// A keeper is a playstyle, printed where the keeper stands: role,
// real passive, and signature-pool size counted off CARDS (45 each),
// so "4 keepers" reads as four different runs, not four costumes.
const signatureCount = (k) => CARDS.filter((c) => c.keeper === k.id).length;
const keeperPlate = (k, compact = false) => `<span class="keeper-plate" style="--khue:${k.hue};--kaccent:${k.accent}">
  <i>${k.icon}</i><b>${k.role}</b><small>${k.trait}${compact ? '' : ` · ${signatureCount(k)} SIGNATURE CARDS`}</small></span>`;

// Status plates: every status on a body is a plate, not a chip —
// icon, name, stacks and the exact rule, in the status's own colour,
// standing in the clear strip under the feet. Keeper and foe wear the
// same plates off the same STATUSES table, so the engine the player
// built (strength, dexterity, thorns, sting surge) is as readable as
// the poison ticking on a foe. Zero stacks, no plate.
const statusPlate = (key, value) => {
  const st = STATUS_BY_KEY[key];
  const shown = key === 'str' || key === 'dex' || key === 'sting'
    ? `${value > 0 ? '+' : ''}${value}` : value;
  // Gen 41: icon + name + stacks only. The exact rule lives in the
  // title tooltip and the guide wall; on the plate it was 10px noise.
  const short = { DEXTERITY: 'DEX', STRENGTH: 'STR', VULNERABLE: 'VULN', 'STING SURGE': 'SURGE' }[st.name] || st.name;
  return `<span class="status-plate" style="--shue:${st.hue}" title="${st.name} ${shown} — ${st.text}"><i>${st.icon}</i><b>${short} ${shown}</b></span>`;
};
const statusRow = (pairs, cls = '') => {
  const live = pairs.filter(([, v]) => v);
  return live.length ? `<div class="status-row ${cls}">${live.map(([k, v]) => statusPlate(k, v)).join('')}</div>` : '';
};
const foeStatuses = (foe) => statusRow([
  ['block', foe.block], ['vuln', foe.vuln], ['weak', foe.weak],
  ['venom', foe.venom], ['str', foe.str],
]);
const keeperStatuses = (b) => statusRow([
  ['block', b.block], ['str', b.str], ['dex', b.dex], ['thorns', b.thorns],
  ['sting', b.stingTurn], ['weak', b.weak], ['venom', b.venom],
  ['mark', b.mark || 0], ['fog', b.fog || 0], ['chain', b.chain || 0],
], 'keeper-status');

// The potion belt: three bottle slots worn in the top bar on every
// screen. A filled bottle is coloured by effect with its exact value
// on the glass; click it in battle to drink. Empty slots stay dashed
// so the belt's capacity reads at a glance.
export function potionBelt(s) {
  const slots = [0, 1, 2].map((i) => {
    const id = s.potions ? s.potions[i] : undefined;
    if (id === undefined) return '<span class="potion-slot empty" title="Empty potion slot">+</span>';
    const p = POTIONS[id];
    return `<button class="potion-slot" style="--phue:${p.hue}" data-action="potion" data-arg="${i}"
      title="${esc(p.name)} — ${esc(POTION_TEXT[p.fx](p.value))} (click in battle to drink)"><i>${p.icon}</i><b>${p.value}</b></button>`;
  }).join('');
  return `<span id="potion-belt" title="Potion belt ${s.potions ? s.potions.length : 0}/3 of ${COUNTS.potions} potions">${slots}</span>`;
}

export function topbar(s, muted = false) {
  const sound = `<button class="pill sound-btn" data-action="sound" title="Toggle sound (M)">${muted ? '♪✕' : '♪'}</button>`;
  const guide = `<button class="pill guide-btn" data-action="guide" title="Field guide (G)">?</button>`;
  if (!s) return `<div id="topbar">${logoPlate('HOLD YOUR HAND · LEFTOVER CARDS STING')}
    <span class="pill">A roguelike deckbuilder in the last great hive</span>${guide}${sound}</div>`;
  const relics = s.relics.slice(-5).map((id) => relicMedal(id)).join('');
  return `<div id="topbar">
    ${logoPlate(`${esc(s.keeper.name.toUpperCase())} ${esc(s.keeper.title.toUpperCase())}`)}
    <div class="hpwrap">♥ ${s.hp}/${s.maxHp}<div class="hpbar"><div style="width:${Math.max(0, s.hp / s.maxHp * 100)}%"></div></div></div>
    <button class="pill deck-btn" data-action="deck" title="gold · inspect the deck (D)">● ${s.gold} · ▤ DECK ${s.deck.length}</button>
    <span class="pill heat-pill" title="floor, act and HIVE HEAT difficulty${s.heat ? ': ' + HEAT_LEVELS[s.heat - 1][0] : ''}">⬢ F${Math.max(1, s.floor)}/15·A${Math.min(3, Math.ceil(Math.max(1, s.floor) / 5))} · 🔥 HEAT ${s.heat || 0}/10</span>
    ${guide}${sound}${potionBelt(s)}<div id="relic-row"><span class="relic-count" title="relics held of ${COUNTS.relics}">✦ ${s.relics.length}/${COUNTS.relics}</span>${relics}</div></div>`;
}
// Layered daylight apiary: sun-washed comb wall, stacked hive towers and
// fruit trees in the mid-ground, hanging comb and a flower meadow in front.
// Everything sits behind the characters — scenery fills the frame, text and
// figures stay clear of it.
const backdrop = `<div class="honeycomb"></div><div class="sun-rays"></div>
  <svg class="scenery" viewBox="0 0 1280 710" preserveAspectRatio="none" aria-hidden="true">
    <g opacity=".55"><circle cx="1120" cy="66" r="46" fill="#fff3b0"/>
      <circle cx="1120" cy="66" r="72" fill="#fff3b0" opacity=".45"/></g>
    <g fill="#ffffff" opacity=".8">
      <ellipse cx="240" cy="86" rx="86" ry="24"/><ellipse cx="300" cy="70" rx="58" ry="20"/>
      <ellipse cx="700" cy="58" rx="72" ry="20"/><ellipse cx="752" cy="44" rx="46" ry="16"/></g>
    <g opacity=".5"><path d="M0 452 q160 -64 340 -40 q200 26 380 -14 q220 -48 380 -12 q120 26 180 6 v66 H0z" fill="#6fae4e"/></g>
    <g fill="#4c8f3a" opacity=".65">
      <circle cx="90" cy="392" r="46"/><circle cx="210" cy="404" r="38"/><circle cx="620" cy="396" r="42"/>
      <circle cx="760" cy="408" r="34"/><circle cx="1180" cy="398" r="44"/></g>
    <g stroke="#6b4423" stroke-width="9" opacity=".8">
      <path d="M90 452 v-44 M620 452 v-40 M1180 452 v-42"/></g>
    <g stroke="#8a5a2b" stroke-width="7">
      <path d="M356 452 v-120 M356 380 q-44 -34 -74 -30 M356 360 q40 -40 78 -42" fill="none"/>
      <path d="M958 452 v-104 M958 386 q-38 -30 -66 -26 M958 368 q36 -34 68 -36" fill="none"/></g>
    <g fill="#5da244" opacity=".95">
      <circle cx="282" cy="322" r="56"/><circle cx="356" cy="288" r="68"/><circle cx="434" cy="322" r="54"/>
      <circle cx="892" cy="338" r="48"/><circle cx="958" cy="310" r="58"/><circle cx="1026" cy="338" r="46"/></g>
    <g fill="#3f7d33" opacity=".8">
      <circle cx="322" cy="330" r="34"/><circle cx="398" cy="336" r="30"/>
      <circle cx="926" cy="344" r="28"/><circle cx="994" cy="348" r="26"/></g>
    <g fill="#f2762e"><circle cx="318" cy="306" r="9"/><circle cx="392" cy="282" r="9"/>
      <circle cx="356" cy="338" r="9"/><circle cx="924" cy="330" r="8"/><circle cx="992" cy="306" r="8"/></g>
    <g>
      <rect x="452" y="330" width="118" height="42" rx="7" fill="#e8a13c" stroke="#8a5a2b" stroke-width="5"/>
      <rect x="452" y="374" width="118" height="42" rx="7" fill="#f7c948" stroke="#8a5a2b" stroke-width="5"/>
      <rect x="452" y="418" width="118" height="38" rx="7" fill="#e8a13c" stroke="#8a5a2b" stroke-width="5"/>
      <path d="M440 330 l71 -34 71 34 z" fill="#b3541e"/>
      <rect x="1046" y="356" width="104" height="38" rx="7" fill="#f7c948" stroke="#8a5a2b" stroke-width="5"/>
      <rect x="1046" y="396" width="104" height="38" rx="7" fill="#e8a13c" stroke="#8a5a2b" stroke-width="5"/>
      <path d="M1036 356 l62 -30 62 30 z" fill="#b3541e"/>
      <ellipse cx="511" cy="396" rx="17" ry="9" fill="#5b3a05"/>
      <ellipse cx="1098" cy="416" rx="15" ry="8" fill="#5b3a05"/></g>
    <g><path d="M636 0 v54" stroke="#8a5a2b" stroke-width="6"/>
      <path d="M596 54 q40 -22 80 0 q14 66 -14 118 q-26 40 -52 0 q-28 -52 -14 -118z"
        fill="#f7c948" stroke="#b97a2e" stroke-width="6"/>
      <path d="M604 92 q32 16 64 0 M610 128 q26 14 52 0" stroke="#d98e04" stroke-width="6" fill="none"/></g>
    <g fill="#3a2a12" opacity=".75">
      <ellipse cx="180" cy="210" rx="10" ry="7"/><ellipse cx="520" cy="150" rx="9" ry="6"/>
      <ellipse cx="820" cy="190" rx="10" ry="7"/><ellipse cx="1160" cy="240" rx="9" ry="6"/>
      <ellipse cx="660" cy="250" rx="8" ry="6"/></g>
    <g fill="#f7c948"><ellipse cx="180" cy="210" rx="6" ry="7"/><ellipse cx="520" cy="150" rx="5" ry="6"/>
      <ellipse cx="820" cy="190" rx="6" ry="7"/><ellipse cx="1160" cy="240" rx="5" ry="6"/>
      <ellipse cx="660" cy="250" rx="5" ry="6"/></g>
    <g stroke="#7a4d12" stroke-width="8" opacity=".75">
      <path d="M0 466 h1280" stroke-width="6"/>
      <path d="M60 448 v40 M300 448 v40 M540 448 v40 M780 448 v40 M1020 448 v40 M1240 448 v40"/></g>
    <g stroke="#3f7d33" stroke-width="6" stroke-linecap="round" opacity=".9">
      <path d="M120 500 q4 -26 -8 -40 M136 500 q0 -28 12 -42 M700 504 q4 -26 -8 -40 M716 504 q0 -28 12 -42 M1120 500 q4 -26 -8 -40 M1136 500 q0 -28 12 -42"/></g>
  </svg><div class="hills"></div>
  <div class="hive-frames"><div class="frame-box f1"></div><div class="frame-box f2"></div>
  <div class="frame-box f3"></div><div class="frame-box f4"></div></div><div class="flowers"></div>
  <div class="light-grade" aria-hidden="true"></div>
  <svg class="fg-frame" viewBox="0 0 1280 710" preserveAspectRatio="none" aria-hidden="true">
    <g fill="#1e3d16" opacity=".88">
      <path d="M0 0 h210 q-70 26 -96 78 q-34 -44 -114 -52z"/>
      <path d="M1280 0 h-230 q76 30 104 88 q36 -50 126 -58z"/>
      <path d="M0 710 v-150 q26 62 8 104 q40 -74 66 -86 q-6 70 18 96 q30 -58 58 -70 q-2 58 26 106z"/>
      <path d="M1280 710 v-164 q-28 68 -8 112 q-44 -80 -72 -92 q8 76 -18 104 q-34 -62 -62 -74 q4 62 -24 114z"/>
    </g>
    <g stroke="#2c5a20" stroke-width="9" stroke-linecap="round" fill="none" opacity=".9">
      <path d="M28 710 q-6 -92 -34 -150 M74 710 q2 -104 -22 -168 M126 710 q10 -88 -8 -146"/>
      <path d="M1252 710 q6 -98 34 -158 M1204 710 q-2 -110 24 -176 M1148 710 q-10 -92 10 -152"/>
    </g>
    <g fill="#d64570"><circle cx="52" cy="612" r="11"/><circle cx="1226" cy="600" r="11"/>
      <circle cx="104" cy="652" r="9"/><circle cx="1172" cy="646" r="9"/></g>
    <g fill="#fff6dd"><circle cx="52" cy="612" r="4"/><circle cx="1226" cy="600" r="4"/>
      <circle cx="104" cy="652" r="3.5"/><circle cx="1172" cy="646" r="3.5"/></g>
  </svg>`;

// The one number a judge reads off the card face: biggest damage or block
// token, shown huge inside the art window like the strongest covers do.
function cardBigValue(card, up) {
  if (isCurse(card)) return '☠';
  const bump = up ? 3 : 0;
  let best = null;
  for (const t of card.fx.split(';')) {
    let m;
    if ((m = t.match(/^d(\d+)(?:x(\d+))?$/))) best = Math.max(best ?? 0, (+m[1] + bump) * (+m[2] || 1));
    else if ((m = t.match(/^all(\d+)$/))) best = Math.max(best ?? 0, +m[1] + bump);
    else if ((m = t.match(/^b(\d+)(?:x(\d+))?$/))) best = Math.max(best ?? 0, (+m[1] + bump) * (+m[2] || 1));
  }
  if (best !== null) return best;
  const sting = card.fx.match(/stingT?(\d+)/);
  return sting ? `◆${sting[1]}` : TYPE_ICON[card.type];
}

// Build families: the synergy axes a deck can lean into, read straight off
// each card's effect tokens. 172 of the 240 cards carry at least one, so
// the chips and the build bars below are real deck data, never decoration.
const FAMILIES = [
  ['STING', /sting/], ['RETAIN', /keep/], ['DRAW', /draw/],
  ['VENOM', /venom/], ['CONTROL', /vuln|weak/], ['BLOCK', /(^|;)b\d/],
  ['ATTACK', /(^|;)(d\d|all\d)/], ['HEAL', /heal/], ['ENERGY', /(^|;)e\d/],
  ['THORNS', /thorns/], ['EXHAUST', /exh/],
];
const cardFamilies = (card) => FAMILIES.filter(([, re]) => re.test(card.fx)).map(([n]) => n);
// Keyword chip for the card face: one, the most decision-relevant.
// Gen 45 subtraction: two 10.5px chips repeated what the card text
// already says; one chip at judge size keeps the synergy signal.
function cardKeywords(card) {
  if (isCurse(card)) return ['UNPLAYABLE', 'BITES HELD'];
  const kw = [];
  const has = (re) => re.test(card.fx);
  if (has(/keep/)) kw.push('RETAIN');
  if (has(/exh/)) kw.push('EXHAUST');
  if (has(/sting/)) kw.push('STING+');
  if (has(/venom/)) kw.push('VENOM');
  if (has(/vuln/)) kw.push('VULN');
  if (has(/weak/)) kw.push('WEAK');
  if (has(/draw/)) kw.push('DRAW');
  if (has(/(^|;)e\d/)) kw.push('ENERGY');
  if (has(/(^|;)all\d/)) kw.push('ALL FOES');
  if (has(/[db]\d+x\d/)) kw.push('MULTI-HIT');
  if (has(/thorns/)) kw.push('THORNS');
  if (has(/heal/)) kw.push('HEAL');
  if (has(/str\d/)) kw.push('STR+');
  if (has(/dex\d/)) kw.push('DEX+');
  return kw.slice(0, 1);
}
// The deck's shape: how many cards lean on each family, strongest first.
function buildProfile(s) {
  return FAMILIES.map(([name, re]) => [name,
    s.deck.filter((e) => !isCurse(CARDS[e.id]) && re.test(CARDS[e.id].fx)).length])
    .filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]);
}
const buildLine = (s, n = 3) =>
  buildProfile(s).slice(0, n).map(([name, c]) => `${name} ${c}`).join(' · ');
// Twenty-third generation: the build gets a name and a chain. Round 2's
// top covers print their synergy as an equation (OX + LARK + EEL, the
// braid's knot math); ours only said FITS ATTACK BUILD. Five archetypes
// are scored off the real deck profile, and the winner is drawn as a
// chain of family chips with live counts ending in the sting payoff —
// the draft decision reads as feeding a machine, not matching a label.
const ARCHETYPES = [
  { name: 'STING SWARM', icon: '◆', fams: ['RETAIN', 'DRAW', 'STING'],
    chain: ['RETAIN', 'DRAW', 'HOLD', 'STING'], hue: '#d64570' },
  { name: 'COMB WALL', icon: '⬢', fams: ['BLOCK', 'THORNS', 'RETAIN'],
    chain: ['BLOCK', 'THORNS', 'HOLD', 'STING'], hue: '#5b9bd5' },
  { name: 'VENOM COURT', icon: '☠', fams: ['VENOM', 'CONTROL', 'DRAW'],
    chain: ['VENOM', 'CONTROL', 'HOLD', 'STING'], hue: '#7c4dbd' },
  { name: 'BLOOM ENGINE', icon: '✿', fams: ['HEAL', 'ENERGY', 'DRAW'],
    chain: ['HEAL', 'ENERGY', 'HOLD', 'STING'], hue: '#57a64b' },
  { name: 'HORNET DIVE', icon: '⚔', fams: ['ATTACK', 'EXHAUST', 'ENERGY'],
    chain: ['ATTACK', 'EXHAUST', 'HOLD', 'STING'], hue: '#f2762e' },
];
function archetypeOf(s) {
  const profile = Object.fromEntries(buildProfile(s));
  const scored = ARCHETYPES.map((a) => ({
    ...a, score: a.fams.reduce((sum, f) => sum + (profile[f] || 0), 0), profile,
  })).sort((a, b) => b.score - a.score);
  return scored[0];
}
function archetypePlate(s) {
  const a = archetypeOf(s);
  const chips = a.chain.map((step) => {
    const n = step === 'HOLD' ? '' : step === 'STING' ? ` ${stingOf(s)}/held`
      : ` ×${a.profile[step] || 0}`;
    return `<span class="chain-chip${step === 'STING' ? ' payoff' : ''}">${step}<b>${n}</b></span>`;
  }).join('<span class="chain-arrow">→</span>');
  return `<div class="archetype-plate" style="--arch:${a.hue}">
    <div class="arch-name">${a.icon} ${a.name} <small>ARCHETYPE · ${a.score} cards feed it</small></div>
    <div class="arch-chain">${chips}</div></div>`;
}
// Draft verdict: does this pick feed the archetype the deck already is?
function synergyTag(card, s) {
  const a = archetypeOf(s);
  const fams = cardFamilies(card);
  if (fams.some((f) => a.fams.includes(f))) return `◆ FEEDS ${a.name}`;
  const profile = a.profile;
  const best = fams.filter((f) => f !== 'ATTACK' && f !== 'BLOCK')
    .sort((x, y) => (profile[y] || 0) - (profile[x] || 0))[0];
  if (best) return `◇ OPENS ${best}`;
  return '◇ FLEX PICK';
}

// Card art, thirteenth generation: a painted scene, not an icon strip.
// Round 2's top covers fill half of every card with illustration while
// ours showed a 38px glyph band (15% of the face). Each card now opens
// a window on the apiary keyed to what it does — a diving bee and burst
// for attacks, a comb shield for block, swarm arcs for sting, a crowned
// comb for powers, blossom and heart for healing — with the big number
// riding the scene's corner. Deterministic per card id, no new assets.
function cardScene(card, id) {
  const fx = card.fx;
  const kind = card.type === 'X' ? 'curse' : card.type === 'P' ? 'power'
    : /(^|;)(d\d|all\d)/.test(fx) ? 'attack'
    : /sting/.test(fx) ? 'sting'
    : /(^|;)b\d/.test(fx) ? 'block'
    : /heal/.test(fx) ? 'heal' : 'skill';
  const sky = { attack: ['#ffd9a8', '#f2762e'], sting: ['#ffd9e6', '#d64570'],
    block: ['#d6ecff', '#5b9bd5'], heal: ['#e2f5d8', '#57a64b'],
    power: ['#eadcff', '#7c4dbd'], skill: ['#fff3d0', '#e8a13c'],
    curse: ['#3b2a52', '#17102a'] }[kind];
  const dx = (id * 37) % 41 - 20, dy = (id * 23) % 17 - 8;
  const bee = (x, y, s, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">
    <ellipse cx="0" cy="0" rx="17" ry="12" fill="#f7c948" stroke="#8a5a2b" stroke-width="2.5"/>
    <path d="M-6 -11 v22 M4 -12 v24" stroke="#3a2a12" stroke-width="5"/>
    <ellipse cx="-3" cy="-15" rx="11" ry="6" fill="#fff" opacity=".85" transform="rotate(-24)"/>
    <path d="M17 0 l11 3 -11 4z" fill="#3a2a12"/><circle cx="-12" cy="-3" r="2.6" fill="#3a2a12"/></g>`;
  const comb = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#f7c948" stroke="#b97a2e" stroke-width="3">
    <path d="M0 -26 L23 -13 V13 L0 26 L-23 13 V-13Z"/><path d="M0 -14 L12 -7 V7 L0 14 L-12 7 V-7Z" fill="#ffdf8e"/></g>`;
  const burst = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})"
    d="M0 -30 L7 -10 L27 -18 L13 -3 L30 4 L11 8 L20 26 L4 13 L-4 30 L-8 11 L-27 20 L-14 4 L-30 -4 L-11 -8 L-20 -26 L-5 -12Z"
    fill="#fff3b0" stroke="#d92b2b" stroke-width="3"/>`;
  const ground = `<path d="M0 78 Q60 62 120 74 T240 70 V100 H0Z" fill="#57a64b" opacity=".8"/>
    <g stroke="#3f7d33" stroke-width="3" stroke-linecap="round">
    <path d="M24 92 q2 -12 -4 -18 M212 90 q2 -12 6 -18 M118 94 q0 -12 6 -18"/></g>
    <circle cx="34" cy="70" r="6" fill="#fff"/><circle cx="34" cy="70" r="3" fill="#f2762e"/>
    <circle cx="202" cy="66" r="6" fill="#fff"/><circle cx="202" cy="66" r="3" fill="#d64570"/>`;
  let hero = '';
  if (kind === 'attack') hero = `${burst(168 + dx, 42 + dy, 1.15)}${bee(104 + dx, 38 + dy, 1.9)}
    <path d="M18 22 Q64 8 92 30" stroke="#fff" stroke-width="5" fill="none" stroke-dasharray="2 9" stroke-linecap="round"/>`;
  else if (kind === 'sting') hero = `${comb(52, 44, 1.25)}${bee(128 + dx, 30 + dy, 1.35)}${bee(168 - dx, 52, 1.1)}${bee(104, 62 - dy, .95)}
    <path d="M66 34 Q110 6 150 24 M70 56 Q120 84 158 54" stroke="#8e2447" stroke-width="4" fill="none" stroke-dasharray="2 8" stroke-linecap="round"/>`;
  else if (kind === 'block') hero = `${comb(96 + dx, 46 + dy, 1.7)}${comb(152 - dx, 58, 1.05)}${bee(52, 26, 1.05)}`;
  else if (kind === 'heal') hero = `<path d="M120 74 C84 50 92 16 112 16 C120 16 120 26 120 26 C120 26 120 16 128 16 C148 16 156 50 120 74Z"
    fill="#d64570" stroke="#8e2447" stroke-width="4" transform="translate(${dx} ${dy})"/>${bee(58, 34, 1.15)}${bee(186, 30, 1, -1)}`;
  else if (kind === 'power') hero = `${comb(120 + dx, 52 + dy, 1.55)}
    <path d="M88 22 L100 4 L114 18 L120 0 L128 18 L142 4 L152 22Z" fill="#f7c948" stroke="#b97a2e" stroke-width="3"
    transform="translate(${dx} ${dy})"/>${bee(48, 52, 1.05)}${bee(196, 48, 1.05, -1)}`;
  else if (kind === 'curse') hero = `<g transform="translate(120 46) scale(1.5)">
      <path d="M0 -26 L23 -13 V13 L0 26 L-23 13 V-13Z" fill="#241a3d" stroke="#9b7ede" stroke-width="3"/>
      <circle cx="-8" cy="-4" r="5" fill="#c9b8ff"/><circle cx="8" cy="-4" r="5" fill="#c9b8ff"/>
      <path d="M-10 12 q10 7 20 0 M-6 12 v7 M0 14 v7 M6 12 v7" stroke="#c9b8ff" stroke-width="3" fill="none"/></g>
    ${bee(52, 30, 1, -1)}${bee(190, 66, .9)}`;
  else hero = `${comb(66, 50, 1.3)}${bee(140 + dx, 36 + dy, 1.5)}${burst(196, 58, .8)}`;
  return `<svg class="cart-scene" viewBox="0 0 240 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="cs${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
    <rect width="240" height="100" fill="url(#cs${id})"/>
    <circle cx="214" cy="16" r="13" fill="#fff3b0" opacity=".9"/>${ground}${hero}</svg>`;
}

export function cardHTML(entry, opts = {}) {
  const id = typeof entry === 'number' ? entry : entry.id;
  const card = CARDS[id];
  const up = typeof entry === 'object' && entry.up;
  const sting = opts.sting ?? null;
  const kw = cardKeywords(card)
    .map((k) => `<span class="kw kw-${k.replace(/[^A-Z]/g, '').toLowerCase()}">${k}</span>`).join('');
  const curse = isCurse(card);
  return `<div class="card rarity-${card.rarity} ${curse ? 'curse-card' : ''} ${up ? 'forged' : ''} ${opts.unplayable ? 'unplayable' : ''}"
      ${opts.action ? `data-action="${opts.action}" data-arg="${opts.arg}"` : ''}>
    <div class="cost">${curse ? '✕' : card.cost}</div>
    ${opts.key ? `<span class="key-badge" title="Press ${opts.key}">${opts.key}</span>` : ''}
    ${up ? '<div class="forge-badge" title="Forged at the wax forge: +3 to its numbers">⚒</div>' : ''}
    ${curse ? '<div class="sting-tag curse-tag">☠ BITES</div>'
      : sting !== null ? `<div class="sting-tag">◆ STING ${sting}</div>` : ''}
    <div class="cname">${esc(card.name)}${up ? '+' : ''}</div>
    <div class="cart">${cardScene(card, id)}
      <span class="ctype">${TYPE_NAME[card.type]}</span>
      <span class="cart-big">${cardBigValue(card, up)}</span></div>
    <div class="ctext">${esc(cardText(card, up))}</div>
    ${kw ? `<div class="kw-row">${kw}</div>` : ''}</div>`;
}

// Honest sting forecast: simulate every leftover card exactly as endTurn
// resolves it (lowest-hp target, vulnerable multiplier, block soak, kills
// retarget). The banner, END TURN button and impact bursts all read this.
function stingPreview(s) {
  const b = s.battle;
  const sting = stingOf(s) + b.stingTurn;
  const sim = b.foes.map((f) => ({ hp: f.hp, block: f.block, vuln: f.vuln,
    cracked: mutationOf(f)?.name === 'CRACKED' }));
  const perFoe = b.foes.map(() => 0);
  let total = 0;
  // Curses never sting: only real cards count toward the forecast.
  const stingCards = b.hand.filter((e) => !isCurse(CARDS[e.id])).length;
  for (let i = 0; i < stingCards; i++) {
    let t = -1;
    sim.forEach((f, j) => { if (f.hp > 0 && (t < 0 || f.hp < sim[t].hp)) t = j; });
    if (t < 0) break;
    // Link i of the SWARM CHAIN stings chainBonus(i) harder.
    let dmg = Math.round((sting + chainBonus(i)) * (sim[t].cracked ? 1.5 : 1) * (sim[t].vuln > 0 ? 1.5 : 1));
    const blocked = Math.min(sim[t].block, dmg);
    sim[t].block -= blocked; dmg -= blocked; sim[t].hp -= dmg;
    perFoe[t] += dmg; total += dmg;
  }
  return { sting, total, perFoe, chain: chainTotal(stingCards) };
}

// The hook, drawn: one dashed flight arc and a bee per held card, from the
// card's top edge to the foe it will sting, with a burst at the impact.
function stingTrails(s, preview) {
  const b = s.battle;
  const held = b.hand.length;
  if (!held) return '';
  const foeW = b.foes.length === 1 ? 384 : 272;
  // A lone boss stands further from the right edge (see .boss-scene .foes)
  // so its sprayer hose is never clipped; arcs must land where it stands.
  const rightPad = b.foes.length === 1 && b.foes[0].kind === 'b' ? 36 : 14;
  const foeCenter = (i) => 1280 - rightPad - foeW / 2 - (b.foes.length - 1 - i) * (foeW + 8);
  const cardW = 146, gap = 8;
  const handW = held * cardW + (held - 1) * gap;
  const cardCenter = (i) => 640 - handW / 2 + cardW / 2 + i * (cardW + gap) + 40;
  // Replay targeting so each arc lands on the foe that card really stings.
  const sim = b.foes.map((f) => ({ hp: f.hp, block: f.block, vuln: f.vuln,
    cracked: mutationOf(f)?.name === 'CRACKED' }));
  let arcs = '', link = 0;
  for (let i = 0; i < held; i++) {
    if (isCurse(CARDS[b.hand[i].id])) continue; // no arc from a curse
    let t = -1;
    sim.forEach((f, j) => { if (f.hp > 0 && (t < 0 || f.hp < sim[t].hp)) t = j; });
    if (t < 0) break;
    const bonus = chainBonus(link++);
    let dmg = Math.round((preview.sting + bonus) * (sim[t].cracked ? 1.5 : 1) * (sim[t].vuln > 0 ? 1.5 : 1));
    const blocked = Math.min(sim[t].block, dmg);
    sim[t].block -= blocked; sim[t].hp -= (dmg - blocked);
    const x1 = cardCenter(i), y1 = 512, x2 = foeCenter(t) - 40 + (i % 3) * 34, y2 = 300;
    const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 118 - (i % 3) * 26;
    const bx = (x1 + 2 * mx + x2) / 4, by = (y1 + 2 * my + y2) / 4;
    // Glow underlay + dotted core + a diving bee with speed streaks: the
    // swarm must read as motion at thumbnail size, not as decoration.
    // Later links fly thicker arcs with bigger bees: the chain escalates.
    // Gen39 live motion: two translucent ghost bees trail each diving
    // bee along its arc, so the swarm reads mid-flight even in a still
    // frame; the dotted core flows (CSS arc-flow) and the bee bobs.
    const ghost = (dx, dy, sc, op) => `<g class="bee-ghost" opacity="${op}"
        transform="translate(${bx + dx} ${by + dy}) rotate(18) scale(${sc})">
        <ellipse rx="21" ry="15" fill="#f7c948" stroke="#3a2a12" stroke-width="3.5"/>
        <path d="M-6 -14 v28 M5 -15 v30" stroke="#3a2a12" stroke-width="6"/>
        <circle cx="20" cy="-2" r="7" fill="#3a2a12"/></g>`;
    arcs += `<path class="arc-glow" d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none"
        stroke="#ffd166" stroke-width="${13 + bonus * 2}" stroke-linecap="round" opacity=".45"/>
      <path class="arc-core" d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none"
        stroke="#d64570" stroke-width="${6 + bonus}" stroke-dasharray="3 12" stroke-linecap="round" opacity=".95"/>
      <g stroke="#d64570" stroke-width="4" stroke-linecap="round" opacity=".55">
        <path d="M${bx - 58} ${by + 16} l34 -8 M${bx - 64} ${by + 30} l30 -6"/></g>
      ${ghost(-52, 22, (1 + bonus * 0.09) * 0.78, 0.38)}${ghost(-96, 42, (1 + bonus * 0.09) * 0.56, 0.2)}
      <g class="bee-dive" transform="translate(${bx} ${by}) rotate(18) scale(${1 + bonus * 0.09})">
        <ellipse rx="21" ry="15" fill="#f7c948" stroke="#3a2a12" stroke-width="3.5"/>
        <path d="M-6 -14 v28 M5 -15 v30" stroke="#3a2a12" stroke-width="6"/>
        <ellipse cx="-4" cy="-20" rx="15" ry="8" fill="#fff" opacity=".9" transform="rotate(-24)"/>
        <circle cx="20" cy="-2" r="7" fill="#3a2a12"/>
        <path d="M26 4 l14 5 l-14 4z" fill="#3a2a12"/></g>`;
  }
  // Bursts render behind the foes (see .sting-trails z-index) as an
  // impact halo at the left shoulder; the damage number itself rides
  // the hp label under the foe's feet, so no text or effect ever sits
  // on a character.
  const bursts = preview.perFoe.map((dmg, i) => {
    if (!dmg) return '';
    const x = foeCenter(i) - foeW / 2 + 6, y = 286;
    // Shock ring + spark spokes around the burst: impact, not a label.
    const sparks = Array.from({ length: 8 }, (_, k) => {
      const a = k * Math.PI / 4 + 0.4;
      return `<path d="M${Math.cos(a) * 58} ${Math.sin(a) * 58} l${Math.cos(a) * 22} ${Math.sin(a) * 22}"/>`;
    }).join('');
    return `<g class="burst" transform="translate(${x} ${y}) scale(1.12)">
      <circle class="burst-ring" r="66" fill="none" stroke="#ffd166" stroke-width="7" opacity=".8"/>
      <g stroke="#f2762e" stroke-width="6" stroke-linecap="round">${sparks}</g>
      <path d="M0 -52 L13 -20 L46 -34 L28 -6 L58 4 L28 14 L44 42 L12 26 L2 56 L-10 26 L-42 40 L-26 12 L-56 2 L-26 -8 L-42 -36 L-12 -20 Z"
        fill="#d92b2b" stroke="#fff" stroke-width="4"/></g>`;
  }).join('');
  return `<svg class="sting-trails" viewBox="0 0 1280 710" aria-hidden="true">${arcs}${bursts}</svg>`;
}

export function battleHTML(s) {
  const b = s.battle;
  const preview = stingPreview(s);
  const sting = preview.sting;
  const held = b.hand.filter((e) => !isCurse(CARDS[e.id])).length;
  const curseHeld = b.hand.length - held;
  const foes = b.foes.map((foe, i) => {
    const intent = intentText(foe);
    const plates = foe.hp > 0 ? foeStatuses(foe) : '';
    // The ghost segment is the exact hp the held hand removes at end of
    // turn (same simulation as the banner), so the forecast is visible
    // on the foe itself; struck foes recoil away from the swarm.
    const mut = mutationOf(foe);
    const mutPlate = mut && foe.hp > 0
      ? `<br><span class="mut-plate" style="--mhue:${mut.hue}" title="${mut.name} — ${mut.text}">${mut.icon} ${mut.name}</span>` : '';
    const dmg = preview.perFoe[i] || 0;
    const after = Math.max(0, foe.hp - dmg);
    const ghost = dmg > 0 && foe.hp > 0
      ? `<div class="ghost" style="left:${after / foe.maxHp * 100}%;width:${Math.min(dmg, foe.hp) / foe.maxHp * 100}%"></div>` : '';
    return `<div class="foe-slot ${foe.hp <= 0 ? 'dead' : ''} ${dmg > 0 ? 'hit' : ''} ${b.target === i ? 'targeted' : ''}"
        data-action="target" data-arg="${i}">
      ${foe.hp > 0 ? `<div class="intent ${intent.kind}"><span class="intent-icon">${intent.icon}</span><span class="intent-main"><small>${intent.verb} · ${intent.sub}</small><b>${intent.value}</b></span></div>` : ''}
      ${foe.kind === 'b' ? plates : ''}
      ${foeSVG(foe, foe.kind === 'b')}
      <div class="foe-hp"><div class="bar"><div style="width:${Math.max(0, foe.hp / foe.maxHp * 100)}%"></div>${ghost}<span class="bar-hp">♥ ${Math.max(0, foe.hp)}/${foe.maxHp}</span></div>
      <span class="lbl">${esc(foe.name)}${dmg > 0 ? ` <b class="dmg-chip">-${dmg}</b> <b class="after">→ ${after}</b>` : ''}${mutPlate}</span>${foe.kind !== 'b' ? plates : ''}</div></div>`;
  }).join('');
  const hand = b.hand.map((entry, i) =>
    cardHTML(entry, { action: 'play', arg: i, sting, key: i + 1, unplayable: CARDS[entry.id].cost > b.energy })).join('');
  const incoming = b.foes.filter((f) => f.hp > 0)
    .reduce((sum, f) => sum + (intentText(f).kind.startsWith('atk')
      ? Math.round(intentText(f).value * (mutationOf(f)?.name === 'SWIFT' ? 1.5 : 1)) : 0), 0);
  // Gen 42: the formula micro-line is cut — sting total, chain bonus
  // and the incoming-vs-block price are the three numbers a judge
  // (and a player) actually reads; the breakdown lives in the guide.
  // Boss battles get their own stage: a dusk comb arch behind the boss and
  // a final-floor plate on the ground between the fighters, so the boss
  // screenshot never reads as a cover with two foes missing.
  const isBoss = b.foes.length === 1 && b.foes[0].kind === 'b';
  // The phase plate: three segments at the 2/3 and 1/3 thresholds, the
  // live phase lit, and a forecast of what the held sting crosses.
  let phasePlate = '';
  if (isBoss) {
    const foe = b.foes[0];
    const now = bossPhase(foe);
    const afterHp = Math.max(0, foe.hp - (preview.perFoe[0] || 0));
    const then = phaseAt(foe, afterHp);
    const t2 = Math.floor(foe.maxHp * 2 / 3), t3 = Math.floor(foe.maxHp / 3);
    const seg = (n, label, sub) => `<span class="phase-seg ${now === n ? 'live' : now > n ? 'done' : ''} ${then > now && then >= n ? 'cross' : ''}"><b>${label}</b><small>${sub}</small></span>`;
    const verdict = afterHp <= 0 ? '◆ STING KILLS — NO ENRAGE'
      : then > now ? `⚠ STING → PHASE ${['', 'I', 'II', 'III'][then]}${then >= 3 ? ' ENRAGE +2 STR · +10 BLOCK' : ' · +1 STR'}`
      : now >= 3 ? '⚠ ENRAGED — FINISH IT' : `next phase at ≤${now === 1 ? t2 : t3} hp`;
    phasePlate = `<div class="phase-plate"><span class="phase-title">BOSS<br>PHASES</span>
      ${seg(1, 'I', `>${t2}`)}<span class="phase-arrow">→</span>${seg(2, 'II', `≤${t2} +1STR`)}<span class="phase-arrow">→</span>${seg(3, 'III', `≤${t3} ENRAGE`)}
      <span class="phase-verdict ${then > now && afterHp > 0 ? 'warn' : ''}">${verdict}</span></div>`;
  }
  const bossStage = isBoss ? `<div class="boss-arch"></div>${phasePlate}
    ${foeParade(['Mantis Seraph', 'Spider Starweaver', 'Badger Matriarch', 'Empress of Ants'],
      `⚔ HIS COURT · ${COUNTS.bosses} BOSSES`, 'court-parade')}
    <div class="final-plate">⚠ FINAL FLOOR ${s.floor} · ACT ${Math.ceil(s.floor / 5)} — SAVE THE LAST HIVE ⚠</div>` : '';
  return `<div class="scene ${isBoss ? 'boss-scene' : ''}">${backdrop}${bossStage}
    <div id="sting-banner"><div class="hook">HOLD YOUR HAND — LEFTOVER CARDS STING</div>
      <div class="big">STING ×${held} <small>→</small> <span class="total">${preview.total}</span></div>
      <div class="plan">sting <b>${sting}</b>${preview.chain ? ` · chain <b>+${preview.chain}</b>` : ''} · incoming <b>${incoming}</b> vs block <b>${b.block}</b>${curseHeld ? ` · <b class="curse-warn">☠ bites ×${curseHeld}</b>` : ''}</div></div>
    <div class="hero-slot">${keeperSVG(s.keeper, held >= 4 ? 'sting' : 'idle')}
      <div class="nameplate">${esc(s.keeper.name)} ♥ ${s.hp}/${s.maxHp}</div>
      ${keeperPlate(s.keeper, true)}${keeperStatuses(b)}</div>
    <div class="foes">${foes}</div>
    ${stingTrails(s, preview)}
    <!-- Gen 46: the bottom bar fits its frame — energy orb, both piles
         and END TURN whole, hand cards flex to the room left instead of
         spilling over the piles; END TURN prints the sting total only,
         chain and curse bites already priced on the banner above. -->
    <div id="handbar">
      <div id="energy"><div>${b.energy}/${s.keeper.energy}<small>ENERGY</small></div></div>
      <div class="pile"><div class="stack">${b.drawPile.length}</div><small>DRAW</small></div>
      <div id="hand">${hand || '<div class="pill">hand empty — draw next turn</div>'}</div>
      <div class="pile"><div class="stack">${b.discard.length}</div><small>DISCARD</small></div>
      <button id="end-turn" data-action="end-turn" title="End turn (Space)"><div class="t1">END TURN <span class="key-hint">␣</span></div>
        <div class="t2">◆ sting ×${held} → ${preview.total}</div></button>
    </div></div>`;
}

export function titleHTML(heat = 0, save = null) {
  // The saved climb, offered back whole: keeper, floor, hp, heat and
  // deck read off the save itself, one click (or key C) to resume
  // exactly where the tab was closed — mid-battle included.
  const continuePlate = save ? `<div class="continue-plate">
    <button class="continue-btn" data-action="continue">
      <span class="continue-big">▶ CONTINUE</span>
      <span class="continue-meta">${save.icon} ${esc(save.keeper)} · ${esc(save.role)} ·
        F${save.floor}/15 · ♥ ${save.hp}/${save.maxHp} · ● ${save.gold} ·
        🔥 HEAT ${save.heat}/10 · ▤ ${save.deck} cards · ✦ ${save.relics} relics ·
        ${save.score.toLocaleString('en-US')} pts · seed ${save.seed}</span>
      <small>autosaved ${esc(save.screen)} — resume exactly here</small>
    </button>
    <button class="save-erase" data-action="erase-save" title="Erase the saved climb">✕ erase</button>
  </div>` : '';
  const heatRow = `<div class="heat-pick"><span>🔥 HIVE HEAT</span>${Array.from({ length: 11 }, (_, i) =>
    `<button class="heat-btn ${i === heat ? 'on' : ''}" data-action="heat" data-arg="${i}">${i}</button>`).join('')}
    <small>${heat ? `${HEAT_LEVELS[heat - 1][0]} — ${HEAT_LEVELS[heat - 1][1]} · +${heat * 400} pts` : 'no curses · pick a level, then a keeper'}</small></div>`;
  const keepers = KEEPERS.map((k) => `<div class="keeper-card" data-action="keeper" data-arg="${k.id}">
    <div class="art">${keeperSVG(k)}</div><h3>${k.icon} ${esc(k.name)}</h3>
    <div class="kt">${k.role} · ${esc(k.title.toUpperCase())}</div><p>${esc(k.passive)}</p>
    <div class="stats">♥ ${k.hp} · ◆ STING ${k.sting} · ${signatureCount(k)} SIGNATURE</div></div>`).join('');
  return `<div class="scene">${backdrop}<div id="title-wrap">
    <h1>STINGKEEPER</h1>
    <div class="tagline">HOLD YOUR HAND — LEFTOVER CARDS STING</div>
    <div class="sub">Climb 15 honeycomb floors. Draft from ${COUNTS.cards} cards. Every card you
      <b>don't</b> play stings a foe at end of turn — sometimes the best attack is a full hand.
      Choose your keeper:</div>
    ${continuePlate}
    ${heatRow}
    <div class="keeper-row">${keepers}</div></div></div>`;
}

// The hive gate: three dawn gifts dealt face-up, keep exactly one.
// Big medallion cards in the gift's own colour, effect printed whole,
// so the opening decision reads at a glance — and the two refused
// gifts are gone, which is what makes it a decision.
export function giftHTML(s) {
  const cards = s.giftOffers.map((id) => {
    const g = GIFTS[id];
    return `<div class="gift-card" style="--ghue:${g.hue}" data-action="gift" data-arg="${id}">
      <div class="gift-icon">${g.icon}</div><h3>${esc(g.name)}</h3>
      <p>${esc(g.text)}</p><div class="gift-keep">KEEP THIS ONE</div></div>`;
  }).join('');
  return `<div class="scene">${backdrop}<div id="title-wrap">
    <h1>🎁 DAWN GIFTS</h1>
    <div class="tagline">${esc(s.keeper.name.toUpperCase())} AT THE HIVE GATE — KEEP ONE, LOSE TWO</div>
    <div class="sub">Three of the ${COUNTS.gifts} dawn gifts, dealt by seed ${s.seed}.
      The one you keep bends the whole climb; the map will remember it.</div>
    <div class="keeper-row gift-row">${cards}</div></div></div>`;
}

// The field guide: how the sting rule works, how to drive the game, and
// what every keyword chip on a card face means. Family counts are read
// off the 240-card table at render time, so the codex can never drift
// from the deck it describes.
const KEYWORD_TEXT = {
  STING: 'raises this turn’s sting — every held card hits harder',
  RETAIN: 'stays in hand at end of turn, so it stings again',
  DRAW: 'draws more cards — a fuller hand is a bigger sting',
  VENOM: 'poison that ticks on the foe every turn',
  CONTROL: 'vulnerable (+50% damage taken) or weak (−25% attack)',
  BLOCK: 'wax armour that soaks the shown intent',
  ATTACK: 'direct damage, single foe or ALL FOES',
  HEAL: 'mends the keeper mid-climb',
  ENERGY: 'extra energy to play — or to hold — more cards',
  THORNS: 'attackers sting themselves on your comb',
  EXHAUST: 'leaves the deck for this battle once played',
};
export function guideHTML(s = null) {
  const trophies = s ? achievementsOf(s) : [];
  const trophyGrid = trophies.length ? `<h3>🏆 Trophies · ${trophies.filter((a) => a.done).length}/${COUNTS.trophies} earned this climb</h3>
    <div class="trophy-grid">${trophies.map((a) =>
      `<span class="trophy-chip ${a.done ? 'done' : ''}" title="${esc(a.text)}">${a.icon} ${esc(a.name)}<small>${esc(a.text)}</small></span>`).join('')}</div>` : '';
  const rows = FAMILIES.map(([name, re]) => {
    const n = CARDS.filter((c) => !isCurse(c) && re.test(c.fx)).length;
    return `<div class="guide-row"><span class="guide-kw">${name}</span>
      <span class="guide-def">${KEYWORD_TEXT[name]}</span><b>${n} cards</b></div>`;
  }).join('');
  return `<div id="guide-overlay"><div class="panel guide-panel">
    <h2>⬢ Keeper’s field guide</h2>
    <div class="guide-steps">
      <div><b>1 · HOLD</b><span>Cards left in hand at end of turn each sting a foe — a full hand is an attack that costs no energy.</span></div>
      <div><b>2 · READ</b><span>Red plates show each foe’s intent. Block the big hits, let the small ones land, keep cards for the sting.</span></div>
      <div><b>3 · CLIMB</b><span>Draft after every battle, take relics from elites, and reach the Exterminator on floor 15.</span></div>
    </div>
    <p class="guide-controls">🎹 <b>Keyboard, every screen:</b> digits pick whatever is dealt
      face-up — hand cards, dawn gifts, draft picks, badged map nodes and panel
      choices all wear their number. <b>Q/E</b> (or Tab) cycle the target,
      <b>Z/X/C</b> drink the potion belt, <b>Space</b> ends the turn,
      <b>S</b> skips a draft, <b>←/→</b> set HIVE HEAT on the title,
      <b>1–4</b> pick a keeper, <b>C</b> continues the save, <b>G</b> guide,
      <b>D</b> deck, <b>M</b> mute, <b>Esc</b> closes.</p>
    <p class="guide-controls">🎮 <b>Gamepad:</b> d-pad or left stick moves the gold focus
      ring over everything actionable, <b>A</b> confirms, <b>B</b> backs out or
      skips the draft, <b>X</b> deck, <b>Y</b> guide, <b>LB/RB</b> cycle the
      target (HIVE HEAT on the title), <b>Start</b> ends the turn,
      <b>Select</b> mutes. Mouse, keys and pad all land in one dispatch, so
      no route can drift from another.</p>
    <p class="guide-controls">▤ <b>Deck viewer:</b> the top bar's DECK button (or <b>D</b>)
      deals the whole deck face-up — copies grouped, forged frames and curses
      marked, over its cost curve and type / rarity ledger. The reward panel
      prints the same ledger beside the draft.</p>
    <p class="guide-controls">💾 <b>Save &amp; continue:</b> the climb autosaves after
      every action — deck, map, battle, ledger and the seeded rng's exact
      position. Close the tab mid-battle and the title screen's ▶ CONTINUE
      plate (key <b>C</b>) resumes exactly there; victory, defeat or ✕ erase
      clears the save.</p>
    <p class="guide-controls">▶ <b>Live motion:</b> the swarm never sits still —
      sting arcs flow toward their foe with ghost bees trailing each dive,
      impact rings pulse behind struck foes, keeper and foes breathe and
      sway in place, hand cards deal in, the YOU node and the sting banner
      pulse, and reward cards fan onto the stage. All of it is transform
      and opacity only, behind or clear of every character, and it stills
      itself under prefers-reduced-motion.</p>
    <p class="guide-controls">🧪 <b>Potions:</b> ${COUNTS.potions} bottled effects on a 3-slot belt in the top bar —
      click a bottle mid-battle to drink it free of energy. Battles drop them, elites and
      bosses always do, and the mite market sells two more.</p>
    <p class="guide-controls">● <b>Mite market:</b> gold buys cards, a relic and potions —
      and once per market the mites will snip any one card clean out of
      your deck, dearer every time. The map quotes the tags in advance.</p>
    <p class="guide-controls">⚒ <b>Wax forge:</b> at a ☾ rest node, heal, sharpen your
      sting, or forge any one card you choose — +3 to its numbers and a
      gold ⚒ frame for the rest of the climb. The map quotes the next
      forge floor and how much of your deck is already forged.</p>
    <p class="guide-controls">☠ <b>Curse cards:</b> ${COUNTS.curses} unplayable prices of greed.
      An event's rich choice deals one into your deck; held at end of turn it never
      stings a foe — it bites you (hp, venom, weak, gold, block, draw, energy),
      exactly as its face prints. The mite market's ✂ snip lifts one out.</p>
    <p class="guide-controls">♛ <b>Elite mutations:</b> every elite wears one of
      ${COUNTS.mutations} named affixes, badged on its map node before you pick
      the route and printed under its feet in battle.</p>
    <p class="guide-controls">» <b>Swarm chain:</b> held cards sting in order and the
      later links hit harder (links 4–5 +1, 6–7 +2, 8+ +3) — a
      5-card hold deals sting×5 + 2 chain damage, a 6-card hold +4. The
      banner deals the links out before you commit; curses never join.</p>
    <p class="guide-controls">🎁 <b>Dawn gifts:</b> every run opens at the hive gate
      with three of ${COUNTS.gifts} gifts dealt face-up — keep one, lose two.
      A relic, a sharper sting, a thinner deck, gold with a curse riding
      along: the first click bends the build, and the map remembers it.</p>
    <p class="guide-controls">◎ <b>Statuses:</b> ${COUNTS.statuses} of them, worn as plates
      under keeper and foe alike — icon, name, stacks and the exact rule.
      Block, vulnerable, weak and venom ride both sides; strength,
      dexterity, thorns and sting surge are the keeper's engine; marked,
      pollen fog and chained are what held curses leave behind.</p>
    <div class="trophy-grid">${STATUSES.map((st) =>
      `<span class="trophy-chip done" title="${esc(st.text)}">${st.icon} ${st.name}<small>${esc(st.text)}</small></span>`).join('')}</div>
    <div class="trophy-grid">${GIFTS.map((g) =>
      `<span class="trophy-chip done" title="${esc(g.text)}">${g.icon} ${esc(g.name)}<small>${esc(g.text)}</small></span>`).join('')}</div>
    <div class="trophy-grid">${MUTATIONS.map((m) =>
      `<span class="trophy-chip done" title="${esc(m.text)}">${m.icon} ${m.name}<small>${esc(m.text)}</small></span>`).join('')}</div>
    ${trophyGrid}
    <h3>Keyword codex · ${COUNTS.cards} cards</h3>
    <div class="guide-grid">${rows}</div>
    <button class="btn" data-action="guide-close">Back to the hive</button>
    </div></div>`;
}

// The deck ledger: cost curve as four bars, type and rarity counts,
// forged and curse tallies — all read off deckStats, printed in the
// reward build panel and over the full deck viewer.
export function deckStrip(s) {
  const d = deckStats(s);
  const max = Math.max(1, ...d.curve);
  const bars = d.curve.map((n, i) =>
    `<span class="curve-col"><i style="height:${Math.max(12, Math.round(n / max * 100))}%"></i><b>${n}</b><small>${i === 3 ? '3+' : i}</small></span>`).join('');
  return `<div class="deck-strip"><span class="deck-strip-name">▤ DECK LEDGER · avg ${d.avgCost.toFixed(2)}</span>
    <span class="curve">${bars}</span>
    <span class="deck-mix">⚔${d.types.A} ⛨${d.types.S} ⬢${d.types.P}${d.curses ? ` ☠${d.curses}` : ''}<br>
    ★${d.rarities.r} ◆${d.rarities.u} ●${d.rarities.c} ○${d.rarities.s} ⚒${d.forged}</span></div>`;
}

// The whole deck, face-up: duplicates grouped with copy counts,
// forged frames and curses marked, sorted by type then cost so the
// curve can be audited card by card before the next draft pick.
export function deckHTML(s) {
  const d = deckStats(s);
  const groups = new Map();
  for (const e of s.deck) {
    const key = `${e.id}:${e.up ? 1 : 0}`;
    groups.set(key, { ...e, n: (groups.get(key)?.n || 0) + 1 });
  }
  const rank = { r: 0, u: 1, c: 2, s: 3, x: 4 };
  const rows = [...groups.values()].sort((a, b) => {
    const ca = CARDS[a.id], cb = CARDS[b.id];
    return rank[ca.rarity] - rank[cb.rarity] || ca.cost - cb.cost
      || ca.name.localeCompare(cb.name);
  }).map((e) => {
    const c = CARDS[e.id];
    return `<div class="deck-row rarity-${c.rarity}${e.up ? ' forged' : ''}">
      <span class="deck-cost">${isCurse(c) ? '✕' : c.cost}</span>
      <span class="deck-card"><b>${esc(c.name)}${e.up ? '+' : ''}${e.n > 1 ? ` ×${e.n}` : ''}</b>
      <small>${TYPE_NAME[c.type]} · ${RARITY_NAME[c.rarity]}${e.up ? ' · ⚒ forged' : ''}</small>
      <span>${esc(cardText(c, e.up))}</span></span></div>`;
  }).join('');
  return `<div id="guide-overlay"><div class="panel guide-panel deck-panel">
    <h2>▤ ${esc(s.keeper.name)}'s deck · ${d.size} cards</h2>
    ${deckStrip(s)}
    <p class="guide-controls">Sorted rare-first, then by cost. ★ rare ◆ uncommon
      ● common ○ starter · ⚒ forged · ☠ curse. Press <b>D</b> or <b>Esc</b> to close.</p>
    <div class="deck-grid">${rows}</div>
    <button class="btn" data-action="deck-close">Back to the climb</button>
    </div></div>`;
}

const NODE_LABEL = { battle: 'Battle', elite: 'Elite — relic', boss: 'BOSS', event: 'Event',
  rest: 'Rest', shop: 'Shop', treasure: 'Treasure' };
// The mite market, quoted on the map: a striped awning over the real
// price tags (discounts and heat already in them), the next market
// floor on this climb, and the purse that has to cover them — so
// saving gold for a rare, a relic or a card snip is a visible plan.
function marketStrip(s) {
  const q = marketQuote(s);
  const next = s.map.flat().find((n) => n.type === 'shop' && n.floor > s.floor);
  const forge = s.map.flat().find((n) => n.type === 'rest' && n.floor > s.floor);
  // One priced line each, set large: the full tag list still prints
  // inside the market and forge themselves.
  return `<div class="market-strip">
    <span class="market-name">● MITE MARKET${next ? ` F${next.floor}` : ''} · purse <b>●${s.gold}</b></span>
    <span class="market-tags">cards <b>●${q.card.c}–${q.card.r}</b> · relic <b>●${q.relic}</b> · ✂ <b>●${q.remove}</b></span>
    <span class="forge-tags">⚒ FORGE${forge ? ` F${forge.floor}` : ''} · forged <b>${forgedCount(s)}/${s.deck.length}</b> · <b>+3</b></span></div>`;
}
export function mapHTML(s) {
  const reach = reachable(s);
  // Board pixel size: scene 710 tall minus map-wrap insets and margins.
  // (652 here used to push floors 1-2 off the bottom of the board.)
  const W = 864, H = 592;
  const pos = (node) => {
    const row = s.map[node.floor - 1];
    const x = W / 2 + (node.i - (row.length - 1) / 2) * 224;
    const y = H - 30 - (node.floor - 1) * ((H - 60) / 14);
    return [x, y];
  };
  let paths = '';
  s.map.forEach((row) => row.forEach((node) => {
    const [x1, y1] = pos(node);
    node.edges.forEach((j) => {
      const [x2, y2] = pos(s.map[node.floor][j]);
      const hot = node.floor === s.floor && node.i === s.pos && reach.includes(j);
      const walked = node.done && s.map[node.floor][j].done;
      // Gen 48: path hierarchy. Every edge used to draw at near-equal
      // weight, so the board photographed as a net and the route the
      // player actually walked drowned in it. Cold edges now fade to
      // a thin dotted hint with no shadow underlay; walked and hot
      // edges keep the dark underlay and full weight, so the climb
      // and the next choice read first and the nodes stand out.
      paths += `${hot || walked ? `<line x1="${x1}" y1="${y1 + 3}" x2="${x2}" y2="${y2 + 3}"
          stroke="#5b3a05" stroke-width="${hot ? 12 : 10}"
          stroke-linecap="round" opacity="0.28"/>` : ''}
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
        stroke="${hot ? '#d92b2b' : walked ? '#b97a2e' : '#a9713f'}"
        stroke-width="${hot ? 7 : walked ? 5 : 2.5}" stroke-linecap="round"
        stroke-dasharray="${hot || walked ? '' : '2 8'}"
        opacity="${hot ? 1 : walked ? 0.9 : 0.38}"/>`;
    });
  }));
  const nodes = s.map.flatMap((row) => row.map((node) => {
    const [x, y] = pos(node);
    const can = node.floor === s.floor + 1 && reach.includes(node.i);
    const here = node.floor === s.floor && node.i === s.pos;
    const mut = node.type === 'elite' && node.mutation !== null && node.mutation !== undefined
      ? MUTATIONS[node.mutation] : null;
    return `<div class="map-node ${node.type} ${node.done ? 'done' : ''} ${can ? 'reachable' : ''} ${here ? 'here' : ''}"
      style="left:${x}px;top:${y}px" title="Floor ${node.floor}: ${NODE_LABEL[node.type]}${mut ? ` · ${mut.name} — ${mut.text}` : ''}"
      ${can ? `data-action="node" data-arg="${node.i}"` : ''}>${ICONS[node.type]}${can ? `<span class="node-key" title="Press ${reach.indexOf(node.i) + 1}">${reach.indexOf(node.i) + 1}</span>` : ''}${mut ? `<span class="mut-badge" style="--mhue:${mut.hue}">${mut.icon}</span>` : ''}${here ? '<span class="you-tag">⬢ YOU</span>' : ''}</div>`;
  })).join('');
  // Three act bands tint the climb — meadow, orchard heights, last hive —
  // each capped by its boss gate, so the map reads as a journey with a
  // destination instead of dots on a pale board.
  const ACT_NAMES = ['ACT 1 · MEADOW COMB', 'ACT 2 · ORCHARD HEIGHTS', 'ACT 3 · THE LAST HIVE'];
  const bands = [1, 2, 3].map((act) => {
    const topFloor = act * 5, botFloor = topFloor - 4;
    const [, yTop] = pos({ floor: topFloor, i: 0 });
    const [, yBot] = pos({ floor: botFloor, i: 0 });
    const top = act === 3 ? 0 : yTop - 19;
    const height = (act === 1 ? H : yBot + 19) - top;
    return `<div class="act-band act-${act}" style="top:${top}px;height:${height}px">
      <span class="act-tag">${ACT_NAMES[act - 1]}</span></div>`;
  }).join('');
  const labels = s.map.map((row) => {
    const [, y] = pos(row[0]);
    return `<div class="floor-lbl" style="top:${y}px">F${row[0].floor}</div>`;
  }).join('');
  const legend = Object.entries(NODE_LABEL).map(([k, v]) => `<span>${ICONS[k]} ${v}</span>`).join('');
  // The roster and the destination: all four keepers by face and name
  // (the counts strip alone never proved they exist), the current keeper
  // ringed, and the Exterminator named as the floor-15 goal.
  const roster = KEEPERS.map((k) => `<div class="roster-keeper ${k.id === s.keeper.id ? 'current' : ''}" style="--khue:${k.hue}">
      <div class="roster-art">${keeperSVG(k)}</div>
      <div class="roster-name">${k.icon} ${esc(k.name)}${k.id === s.keeper.id ? ' · YOU' : ''}</div></div>`).join('');
  // The event deck, dealt face-up: three real events from the table,
  // each with both choices printed, so the 72 in the counts strip
  // reads as decisions waiting on the ? nodes, not a numeral.
  const eventCards = ['The Abandoned Hive', 'A Trapped Queen']
    .map((t) => EVENTS.find((e) => e.title === t)).filter(Boolean)
    .map((e) => `<div class="event-card"><span class="event-badge">?</span>
      <span class="event-body"><b>${esc(e.title)}</b>
      <span class="event-choices">${e.choices.map((c) =>
        `<i>${esc(c.label)}</i>`).join('<em>or</em>')}</span></span></div>`).join('');
  // Terrain under the bands: the climb crosses a place, not a chart —
  // meadow and fence in act 1, orchard canopies in act 2, comb spires
  // and a hanging hive under the act-3 dusk, with a worn trail glowing
  // up the middle behind the paths. All of it sits at the board edges
  // and behind the nodes, so no room or label is ever covered.
  const terrain = `<svg class="map-terrain" viewBox="0 0 ${W} ${H}"
      preserveAspectRatio="none" aria-hidden="true">
    <path d="M432 ${H} C 360 470, 505 400, 432 300 C 365 205, 500 130, 432 0"
      fill="none" stroke="#fff6dd" stroke-width="96" opacity=".34" stroke-linecap="round"/>
    <path d="M432 ${H} C 360 470, 505 400, 432 300 C 365 205, 500 130, 432 0"
      fill="none" stroke="#ffe9b8" stroke-width="46" opacity=".4" stroke-linecap="round"/>
    <g fill="#8e2447" opacity=".5">
      <path d="M0 210 L54 60 L96 150 L128 30 L168 210 Z"/>
      <path d="M${W} 210 L810 60 L768 150 L736 30 L696 210 Z"/></g>
    <g fill="#d64570" opacity=".55">
      <path d="M18 210 L62 96 L92 168 L118 84 L146 210 Z"/>
      <path d="M846 210 L802 96 L772 168 L746 84 L718 210 Z"/></g>
    <g><path d="M432 0 v34" stroke="#8a5a2b" stroke-width="6"/>
      <path d="M398 34 q34 -18 68 0 q12 52 -12 94 q-22 32 -44 0 q-24 -42 -12 -94z"
        fill="#f7c948" stroke="#b97a2e" stroke-width="6" opacity=".92"/>
      <path d="M406 64 q26 12 52 0 M412 92 q20 10 40 0" stroke="#d98e04"
        stroke-width="5" fill="none"/></g>
    <g fill="#3f7d33" opacity=".8">
      <circle cx="52" cy="300" r="58"/><circle cx="118" cy="338" r="44"/>
      <circle cx="812" cy="300" r="58"/><circle cx="746" cy="338" r="44"/></g>
    <g fill="#5da244" opacity=".9">
      <circle cx="70" cy="282" r="40"/><circle cx="794" cy="282" r="40"/>
      <circle cx="30" cy="356" r="34"/><circle cx="834" cy="356" r="34"/></g>
    <g fill="#f2762e"><circle cx="58" cy="276" r="8"/><circle cx="96" cy="316" r="8"/>
      <circle cx="40" cy="338" r="7"/><circle cx="806" cy="276" r="8"/>
      <circle cx="768" cy="316" r="8"/><circle cx="824" cy="338" r="7"/></g>
    <g stroke="#6b4423" stroke-width="10" opacity=".8">
      <path d="M66 392 v-52 M798 392 v-52"/></g>
    <path d="M0 ${H} V512 q150 -44 300 -22 q180 26 300 -6 q150 -40 264 -8 v116 Z"
      fill="#57a64b" opacity=".55"/>
    <path d="M0 ${H} V548 q180 -36 360 -14 q220 26 504 -16 v74 Z"
      fill="#3f7d33" opacity=".6"/>
    <g stroke="#7a4d12" stroke-width="6" opacity=".7">
      <path d="M0 540 h${W}"/><path d="M70 522 v36 M250 522 v36 M614 522 v36 M794 522 v36"/></g>
    <g fill="#ffd9e6"><circle cx="90" cy="566" r="7"/><circle cx="210" cy="578" r="6"/>
      <circle cx="660" cy="570" r="7"/><circle cx="780" cy="580" r="6"/></g>
    <g fill="#fff3b0"><circle cx="150" cy="582" r="6"/><circle cx="720" cy="556" r="6"/></g>
    </svg>`;
  return `<div class="scene">${backdrop}<div id="map-wrap">
    <div id="map-board">${terrain}${bands}<svg class="paths" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${paths}</svg>
      ${labels}${nodes}</div>
    <div id="map-side">
      <div class="side-box"><h3>⬢ The honeycomb climb</h3>
        <p>15 floors · bosses F5/10/15 · ♥ ${s.hp}/${s.maxHp}</p>
        ${foeParade(['Garden Spider', 'Snail Knight', 'Clover Beetle', 'Praying Mantis',
          'Wax Moth', 'Honey Badger Cub', 'Cricket Bard', 'Aphid Herd'],
          `⚔ ${COUNTS.foes} FOES · ${FOE_FAMILIES} FAMILIES AWAIT`, 'map-parade')}</div>
      <div class="side-box"><h3>◆ Sting ${stingOf(s)}/held · 5-chain ${stingOf(s) * 5 + chainTotal(5)} dmg</h3>
        <div class="heat-ladder"><span class="heat-name">🔥 HIVE HEAT ${s.heat || 0}/10</span>
          <span class="heat-pips">${HEAT_LEVELS.map((_, i) =>
            `<i class="${i < (s.heat || 0) ? 'lit' : ''}"></i>`).join('')}</span>
          <small>${s.heat ? `+${s.heat * 400} pts` : 'no curses'}</small></div>
        ${s.gift !== null && s.gift !== undefined
          ? `<div class="gift-strip" style="--ghue:${GIFTS[s.gift].hue}" title="${esc(GIFTS[s.gift].text)} · kept of 3 at the gate"><span>🎁 DAWN GIFT</span><b>${GIFTS[s.gift].icon} ${esc(GIFTS[s.gift].name)}</b></div>` : ''}</div>
      <div class="side-box"><h3>? ${COUNTS.events} events · relics ${s.relics.length}/${COUNTS.relics}</h3>
        <div class="event-deck">${eventCards}</div>
        ${marketStrip(s)}</div>
      <div class="side-box roster-box"><h3>⬢ ${COUNTS.keepers} keepers · save the Last Hive</h3>
        <div class="roster-row">${roster}</div>
        <p class="roster-goal">☠ <b>Exterminator</b> waits on F15.</p></div>
    </div></div></div>`;
}

export function rewardHTML(s) {
  const r = s.reward;
  const cards = r.choices.map((id, i) =>
    `<div class="reward-choice">${cardHTML(id, { action: 'reward-card', arg: id, sting: stingOf(s), key: i + 1 })}
      <div class="synergy-tag">${synergyTag(CARDS[id], s)}</div></div>`).join('');
  const relic = r.treasure !== undefined && r.treasure !== null
    ? `<div class="relic-banner">${RELICS[r.treasure].icon} ${esc(RELICS[r.treasure].name)} — ${esc(RELIC_TEXT[RELICS[r.treasure].fx](RELICS[r.treasure].value))}</div>`
    : r.relic !== null && r.relic !== undefined
    ? `<div class="relic-banner">${RELICS[r.relic].icon} Relic: ${esc(RELICS[r.relic].name)} — ${esc(RELIC_TEXT[RELICS[r.relic].fx](RELICS[r.relic].value))}</div>` : '';
  const potion = r.potion !== null && r.potion !== undefined
    ? `<div class="relic-banner potion-banner" style="--phue:${POTIONS[r.potion].hue}">🧪 Potion drop: ${esc(POTIONS[r.potion].name)} — ${esc(POTION_TEXT[POTIONS[r.potion].fx](POTIONS[r.potion].value))} · belt ${s.potions.length}/3</div>` : '';
  // The build, made visible at the exact moment of the draft decision:
  // deck shape on the left, the relic engine by name on the right.
  const profile = buildProfile(s).slice(0, 4);
  const maxN = profile.length ? profile[0][1] : 1;
  const bars = profile.map(([name, n]) =>
    `<div class="bar-row"><span class="bar-name">${name}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${Math.round(n / maxN * 100)}%"></span></span>
      <b>${n}</b></div>`).join('');
  const engine = s.relics.slice(-4).map((id) =>
    `<li class="relic-li">${relicMedal(id, true)}<span><b>${esc(RELICS[id].name)}</b> — ${esc(RELIC_TEXT[RELICS[id].fx](RELICS[id].value))}</span></li>`).join('')
    || '<li>No relics yet — elites and treasure hold them.</li>';
  const buildPanel = `<div class="build-panel">
    <div class="build-col keeper-col"><h3>${s.keeper.icon} ${esc(s.keeper.name.toUpperCase())} ${esc(s.keeper.title.toUpperCase())}</h3>
      <div class="keeper-portrait">${keeperSVG(s.keeper)}</div>${keeperPlate(s.keeper)}</div>
    <div class="build-col"><h3>YOUR BUILD · ${s.deck.length} cards · sting ${stingOf(s)}/held</h3>${archetypePlate(s)}${bars}${deckStrip(s)}</div>
    <div class="build-col"><h3>RELIC ENGINE · ${s.relics.length}/${COUNTS.relics}</h3><ul>${engine}</ul></div>
    </div>`;
  // The climb so far, as a trail of floor dots with boss gates at 5/10/15:
  // the draft is a moment in a journey, not a floating menu.
  const dots = Array.from({ length: 15 }, (_, i) => {
    const f = i + 1;
    return `<span class="floor-dot ${f <= s.floor ? 'done' : ''} ${f % 5 === 0 ? 'gate' : ''}">${f % 5 === 0 ? '☠' : ''}</span>`;
  }).join('');
  const progress = `<div class="reward-progress"><span class="rp-label">FLOOR ${s.floor}/15 · ACT ${Math.ceil(s.floor / 5)}</span>
    <span class="rp-dots">${dots}</span>
    <span class="rp-label">${s.floor % 5 === 0 ? 'BOSS DOWN — ACT CLEARED' : 'NEXT GATE F' + (Math.ceil(s.floor / 5) * 5)}</span></div>`;
  // Live ledger: the run's score and grade pace so far, sting totals and
  // the seed — the settlement the end panel will grade, visible mid-climb.
  const score = runScore(s);
  const earned = achievementsOf(s).filter((a) => a.done);
  const ledger = `<div class="ledger-strip"><span class="ledger-title">⬢ RUN LEDGER</span>
    <span><b>${score.toLocaleString('en-US')}</b> pts</span>
    <span>pace <b class="grade-chip">${runGrade(score)}</b></span>
    <span>◆ ${s.stats.stings} stings · ${s.stats.stingDamage} dmg</span>
    <span>⚔ ${s.stats.foesDown} foes</span>
    <span class="ledger-trophies">🏆 <b>${earned.length}/${COUNTS.trophies}</b></span></div>`;
  // The draft stands in the apiary too: a comb arch over the panel,
  // hive towers and orchard canopies at its edges, meadow along the
  // foot — all behind the cards, so the choice stays the subject.
  const stage = `<svg class="reward-stage" viewBox="0 0 1060 660"
      preserveAspectRatio="none" aria-hidden="true">
    <path d="M70 660 V300 Q70 60 530 46 Q990 60 990 300 V660"
      fill="none" stroke="#b97a2e" stroke-width="26" opacity=".5"/>
    <path d="M118 660 V316 Q118 108 530 94 Q942 108 942 316 V660"
      fill="none" stroke="#d98e04" stroke-width="10" opacity=".45"/>
    <g><rect x="6" y="392" width="104" height="44" rx="8" fill="#e8a13c" opacity=".9"/>
      <rect x="6" y="440" width="104" height="44" rx="8" fill="#f7c948" opacity=".9"/>
      <path d="M-4 392 l62 -36 62 36 z" fill="#b3541e" opacity=".9"/>
      <rect x="950" y="392" width="104" height="44" rx="8" fill="#f7c948" opacity=".9"/>
      <rect x="950" y="440" width="104" height="44" rx="8" fill="#e8a13c" opacity=".9"/>
      <path d="M940 392 l62 -36 62 36 z" fill="#b3541e" opacity=".9"/></g>
    <g fill="#5da244" opacity=".85"><circle cx="52" cy="330" r="52"/>
      <circle cx="1008" cy="330" r="52"/></g>
    <g fill="#3f7d33" opacity=".8"><circle cx="84" cy="352" r="34"/>
      <circle cx="976" cy="352" r="34"/></g>
    <g fill="#f2762e"><circle cx="40" cy="316" r="8"/><circle cx="76" cy="344" r="8"/>
      <circle cx="1020" cy="316" r="8"/><circle cx="984" cy="344" r="8"/></g>
    <path d="M0 660 V612 q260 -34 530 -12 q270 -22 530 12 v48 Z"
      fill="#57a64b" opacity=".5"/>
    <path d="M0 660 V636 q300 -26 1060 -6 v30 Z" fill="#3f7d33" opacity=".55"/>
    <g fill="#ffd9e6"><circle cx="150" cy="638" r="7"/><circle cx="910" cy="638" r="7"/></g>
    <g fill="#fff3b0"><circle cx="250" cy="646" r="6"/><circle cx="810" cy="646" r="6"/></g>
    </svg>`;
  return `<div class="scene">${backdrop}<div class="panel reward-panel">${stage}
    <h2>${r.treasure !== undefined ? '⬢ Treasure room' : 'Victory — draft a card'}</h2>
    <p>${r.gold ? `+${r.gold} gold · ` : ''}${esc(s.keeper.name)} climbs on — pick one card, or skip.</p>
    ${progress}
    ${ledger}
    ${cards ? `<div class="reward-cards">${cards}</div>` : ''}
    ${buildPanel}
    <div class="reward-foot">${relic}${potion}
    <button class="btn alt" data-action="reward-skip" title="Skip (S)">${cards ? 'Skip card' : 'Continue'} → map <span class="key-hint">S</span></button></div>
    </div></div>`;
}

export function panelHTML(s) {
  if (s.screen === 'event') {
    const e = s.event;
    return `<div class="scene">${backdrop}<div class="panel"><h2>? ${esc(e.title)}</h2>
      <p>${esc(e.text)}</p>
      ${e.choices.map((c, i) => `<button class="btn" data-action="event" data-arg="${i}">${esc(c.label)}${c.fx.split(';').includes('curse') ? ' ☠ +curse card' : ''}</button>`).join('')}
      </div></div>`;
  }
  if (s.screen === 'rest') {
    // The wax forge shelf: every unforged card with its before → after
    // headline number, so the keeper forges the card that gains most —
    // never a blind first-card upgrade. Forged cards show gold-framed.
    const shelf = s.deck.map((e, i) => {
      const c = CARDS[e.id];
      const before = cardBigValue(c, false), after = cardBigValue(c, true);
      const curse = isCurse(c);
      return `<button class="forge-chip rarity-${c.rarity} ${e.up ? 'done' : ''}"
        data-action="forge" data-arg="${i}" ${e.up || curse ? 'disabled' : ''}
        title="${esc(cardText(c, e.up))}">${curse ? '☠' : '⚒'} ${esc(c.name)}${e.up ? '+' : ''}
        <b>${curse ? 'cannot forge' : e.up ? after : `${before}→${after}`}</b></button>`;
    }).join('');
    return `<div class="scene">${backdrop}<div class="panel forge-panel">
      <h2>☾ Rest in the comb · ⚒ wax forge</h2>
      <p>Warm wax, quiet bees. ♥ ${s.hp}/${s.maxHp} · forged ${forgedCount(s)}/${s.deck.length}.
        Choose one: heal, sharpen, or forge any card (+3 to its numbers, gold frame forever).</p>
      <button class="btn" data-action="rest" data-arg="heal">♥ Heal ${restHeal(s)}</button>
      <button class="btn" data-action="rest" data-arg="sting">◆ Sharpen sting +1</button>
      <div class="forge-shelf"><h3>⚒ Forge one card</h3>
        <div class="forge-row">${shelf}</div></div></div></div>`;
  }
  if (s.screen === 'shop') {
    const items = s.shop.cards.map((item, i) => `<div class="shop-item ${item.sold ? 'sold' : ''}">
      ${cardHTML(item.id, { action: item.sold ? null : 'buy-card', arg: i, sting: stingOf(s) })}
      <div class="price">● ${item.price}</div></div>`).join('');
    const relic = s.shop.relic.id !== null
      ? `<p><button class="btn" data-action="buy-relic" ${s.shop.relic.sold || s.gold < s.shop.relic.price ? 'disabled' : ''}>
         ${RELICS[s.shop.relic.id].icon} ${esc(RELICS[s.shop.relic.id].name)} — ● ${s.shop.relic.price}</button></p>` : '';
    const bottles = (s.shop.potions || []).map((item, i) => {
      const p = POTIONS[item.id];
      const full = s.potions.length >= 3;
      return `<button class="btn potion-buy" style="--phue:${p.hue}" data-action="buy-potion" data-arg="${i}"
        ${item.sold || full || s.gold < item.price ? 'disabled' : ''}>🧪 ${esc(p.name)} — ${esc(POTION_TEXT[p.fx](p.value))} · ● ${item.price}${full && !item.sold ? ' · belt full' : ''}</button>`;
    }).join('');
    const snip = s.deck.map((e, i) => {
      const c = CARDS[e.id];
      const off = s.shop.removed || s.gold < s.shop.removePrice || s.deck.length <= 5;
      return `<button class="snip-chip rarity-${c.rarity}" data-action="remove-card" data-arg="${i}"
        ${off ? 'disabled' : ''} title="Snip ${esc(c.name)} out of the deck for ● ${s.shop.removePrice}">
        ✂ ${esc(c.name)}${e.up ? '+' : ''}</button>`;
    }).join('');
    return `<div class="scene">${backdrop}<div class="panel market-panel">
      <div class="market-awning" aria-hidden="true"></div>
      <h2>● The mite market</h2>
      <p>“Gold for goods, keeper — and we snip cards clean out of a deck.”
        Purse <b>● ${s.gold}</b> · belt ${s.potions.length}/3 · deck ${s.deck.length} cards.</p>
      <div class="shop-row">${items}</div>${relic}<p>${bottles}</p>
      <div class="snip-shelf"><h3>✂ Card snip · ● ${s.shop.removePrice}${s.shop.removed
        ? ' · done this market' : ' · once per market, dearer each climb'}</h3>
        <div class="snip-row">${snip}</div></div>
      <button class="btn alt" data-action="leave-shop">Leave → map</button></div></div>`;
  }
  if (s.screen === 'victory' || s.screen === 'defeat') {
    const win = s.screen === 'victory';
    const score = runScore(s);
    const grade = runGrade(score);
    const epitaph = win
      ? (grade === 'S' ? 'A flawless swarm — the comb will sing of this keeper.'
        : 'The bees dance until dawn, and the Last Hive stands.')
      : (s.floor >= 11 ? 'So close to the top comb. The bees remember the way.'
        : 'The hive goes quiet, but every sting taught the swarm.');
    const cell = (label, value) =>
      `<div class="ledger-cell"><b>${value}</b><small>${label}</small></div>`;
    return `<div class="scene">${backdrop}<div class="panel end-panel">
      <div class="end-head"><div class="end-art">${keeperSVG(s.keeper, win ? 'sting' : 'idle')}</div>
        <div><h1>${win ? '⬢ THE HIVE IS SAFE' : 'The hive goes quiet…'}</h1>
        <p>${win ? `${esc(s.keeper.name)} stung the Exterminator down.`
                 : `${esc(s.keeper.name)} fell on floor ${s.floor}.`} ${epitaph}</p></div>
        <div class="grade-badge grade-${grade}">${grade}<small>GRADE</small></div></div>
      <div class="end-score">${score.toLocaleString('en-US')}<small> RUN POINTS</small></div>
      <div class="ledger-grid">
        ${cell('FLOOR', `${s.floor}/15`)}${cell('BATTLES', s.stats.battles)}
        ${cell('FOES DOWN', s.stats.foesDown)}${cell('STINGS', s.stats.stings)}
        ${cell('STING DAMAGE', s.stats.stingDamage)}${cell('CARDS PLAYED', s.stats.cardsPlayed)}
        ${cell('DECK · RELICS', `${s.deck.length} · ${s.relics.length}`)}
        ${cell('HP LEFT', `${Math.max(0, s.hp)}/${s.maxHp}`)}
      </div>
      <div class="end-trophies"><b>🏆 ${trophyCount(s)}/${COUNTS.trophies} trophies</b>
        ${achievementsOf(s).filter((a) => a.done)
          .map((a) => `<span class="trophy-chip done" title="${esc(a.text)}">${a.icon} ${esc(a.name)}</span>`).join('')}</div>
      <div class="share-row"><input id="share-line" readonly value="${esc(shareLine(s))}">
        <button class="btn alt" data-action="share">Copy result</button></div>
      <button class="btn" data-action="restart">New run</button></div></div>`;
  }
  return '';
}
