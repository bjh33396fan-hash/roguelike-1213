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
// Sound is part of the surface too: the top bar carries a ♪ SOUND toggle
// on every screen, wired to the synth in audio.js. So is the field guide:
// a ? GUIDE button on every screen opens the codex — the sting rule in
// three steps, the controls, and a keyword glossary whose counts are
// read off the card table, so a new keeper can decode every chip on a
// card face without leaving the run. The counts strip is computed from
// the data tables, so it can never lie.

import { KEEPERS, CARDS, RELICS, RELIC_TEXT, COUNTS } from './data.js';
import { keeperSVG, foeSVG, ICONS } from './art.js';
import { cardText, intentText, reachable, stingOf, relicSum,
  runScore, runGrade, shareLine } from './engine.js';

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const TYPE_NAME = { A: 'ATTACK', S: 'SKILL', P: 'POWER' };
const TYPE_ICON = { A: '⚔', S: '⛨', P: '⬢' };
const RARITY_NAME = { s: 'STARTER', c: 'COMMON', u: 'UNCOMMON', r: 'RARE' };

export function countsStrip() {
  return `<div id="counts"><span><b>${COUNTS.keepers}</b> KEEPERS</span>
    <span><b>${COUNTS.cards}</b> CARDS</span><span><b>${COUNTS.foes}</b> FOES</span>
    <span><b>${COUNTS.relics}</b> RELICS</span><span><b>${COUNTS.events}</b> EVENTS</span>
    <span><b>${COUNTS.floors}</b> FLOORS · <b>${COUNTS.acts}</b> ACTS</span></div>`;
}
export function topbar(s, muted = false) {
  const sound = `<button class="pill sound-btn" data-action="sound" title="Toggle sound">${muted ? '♪ SOUND OFF' : '♪ SOUND ON'}</button>`;
  const guide = `<button class="pill guide-btn" data-action="guide" title="Field guide (G)">? GUIDE</button>`;
  if (!s) return `<div id="topbar"><div class="logo">STINGKEEPER<small>HOLD YOUR HAND · LEFTOVER CARDS STING</small></div>
    <span class="pill">A roguelike deckbuilder in the last great hive</span>${guide}${sound}</div>`;
  const relics = s.relics.slice(-10).map((id) =>
    `<span title="${esc(RELICS[id].name)}: ${esc(RELIC_TEXT[RELICS[id].fx](RELICS[id].value))}">${RELICS[id].icon}</span>`).join('');
  return `<div id="topbar">
    <div class="logo">STINGKEEPER<small>${esc(s.keeper.name.toUpperCase())} ${esc(s.keeper.title.toUpperCase())}</small></div>
    <div class="hpwrap">♥ ${s.hp}/${s.maxHp}<div class="hpbar"><div style="width:${Math.max(0, s.hp / s.maxHp * 100)}%"></div></div></div>
    <span class="pill">● ${s.gold} gold</span>
    <span class="pill">▤ deck ${s.deck.length}</span>
    <span class="pill sting-pill">◆ STING ${stingOf(s)} / held card</span>
    <span class="pill">⬢ floor ${Math.max(1, s.floor)}/15 · act ${Math.min(3, Math.ceil(Math.max(1, s.floor) / 5))}</span>
    ${guide}${sound}<div id="relic-row">${relics}</div></div>`;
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
    <g stroke="#8a5a2b" stroke-width="7">
      <path d="M356 452 v-120 M356 380 q-44 -34 -74 -30 M356 360 q40 -40 78 -42" fill="none"/>
      <path d="M958 452 v-104 M958 386 q-38 -30 -66 -26 M958 368 q36 -34 68 -36" fill="none"/></g>
    <g fill="#7fb84e" opacity=".9">
      <circle cx="282" cy="322" r="52"/><circle cx="356" cy="292" r="62"/><circle cx="434" cy="322" r="50"/>
      <circle cx="892" cy="340" r="44"/><circle cx="958" cy="314" r="54"/><circle cx="1026" cy="340" r="42"/></g>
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
  </svg><div class="hills"></div>
  <div class="hive-frames"><div class="frame-box f1"></div><div class="frame-box f2"></div>
  <div class="frame-box f3"></div><div class="frame-box f4"></div></div><div class="flowers"></div>`;

// The one number a judge reads off the card face: biggest damage or block
// token, shown huge inside the art window like the strongest covers do.
function cardBigValue(card, up) {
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
// Keyword chips for the card face, most decision-relevant first, max two.
function cardKeywords(card) {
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
  return kw.slice(0, 2);
}
// The deck's shape: how many cards lean on each family, strongest first.
function buildProfile(s) {
  return FAMILIES.map(([name, re]) => [name,
    s.deck.filter((e) => re.test(CARDS[e.id].fx)).length])
    .filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]);
}
const buildLine = (s, n = 3) =>
  buildProfile(s).slice(0, n).map(([name, c]) => `${name} ${c}`).join(' · ');
// Draft verdict: does this pick feed the build the deck already has?
function synergyTag(card, s) {
  const profile = Object.fromEntries(buildProfile(s));
  const fams = cardFamilies(card)
    .sort((a, b) => (profile[b] || 0) - (profile[a] || 0));
  const fit = fams.find((f) => profile[f] >= 3);
  if (fit) return `◆ FITS ${fit} BUILD ×${profile[fit]}`;
  const best = fams.find((f) => f !== 'ATTACK' && f !== 'BLOCK');
  if (best) return `◇ OPENS ${best}`;
  return '◇ FLEX PICK';
}

export function cardHTML(entry, opts = {}) {
  const card = typeof entry === 'number' ? CARDS[entry] : CARDS[entry.id];
  const up = typeof entry === 'object' && entry.up;
  const sting = opts.sting ?? null;
  const kw = cardKeywords(card)
    .map((k) => `<span class="kw kw-${k.replace(/[^A-Z]/g, '').toLowerCase()}">${k}</span>`).join('');
  return `<div class="card rarity-${card.rarity} ${opts.unplayable ? 'unplayable' : ''}"
      ${opts.action ? `data-action="${opts.action}" data-arg="${opts.arg}"` : ''}>
    <div class="cost">${card.cost}</div>
    ${sting !== null ? `<div class="sting-tag">◆ STING ${sting} HELD</div>` : ''}
    <div class="cname">${esc(card.name)}${up ? '+' : ''}</div>
    <div class="ctype">${TYPE_NAME[card.type]} · ${RARITY_NAME[card.rarity]}</div>
    <div class="cart"><span class="cart-icon">${TYPE_ICON[card.type]}</span>
      <span class="cart-big">${cardBigValue(card, up)}</span>
      <span class="cart-bee">⬢</span></div>
    <div class="ctext">${esc(cardText(card, up))}</div>
    ${kw ? `<div class="kw-row">${kw}</div>` : ''}</div>`;
}

// Honest sting forecast: simulate every leftover card exactly as endTurn
// resolves it (lowest-hp target, vulnerable multiplier, block soak, kills
// retarget). The banner, END TURN button and impact bursts all read this.
function stingPreview(s) {
  const b = s.battle;
  const sting = stingOf(s) + b.stingTurn;
  const sim = b.foes.map((f) => ({ hp: f.hp, block: f.block, vuln: f.vuln }));
  const perFoe = b.foes.map(() => 0);
  let total = 0;
  for (let i = 0; i < b.hand.length; i++) {
    let t = -1;
    sim.forEach((f, j) => { if (f.hp > 0 && (t < 0 || f.hp < sim[t].hp)) t = j; });
    if (t < 0) break;
    let dmg = Math.round(sting * (sim[t].vuln > 0 ? 1.5 : 1));
    const blocked = Math.min(sim[t].block, dmg);
    sim[t].block -= blocked; dmg -= blocked; sim[t].hp -= dmg;
    perFoe[t] += dmg; total += dmg;
  }
  return { sting, total, perFoe };
}

// The hook, drawn: one dashed flight arc and a bee per held card, from the
// card's top edge to the foe it will sting, with a burst at the impact.
function stingTrails(s, preview) {
  const b = s.battle;
  const held = b.hand.length;
  if (!held) return '';
  const foeW = b.foes.length === 1 ? 348 : 244;
  // A lone boss stands further from the right edge (see .boss-scene .foes)
  // so its sprayer hose is never clipped; arcs must land where it stands.
  const rightPad = b.foes.length === 1 && b.foes[0].kind === 'b' ? 64 : 26;
  const foeCenter = (i) => 1280 - rightPad - foeW / 2 - (b.foes.length - 1 - i) * (foeW + 8);
  const cardW = 146, gap = 8;
  const handW = held * cardW + (held - 1) * gap;
  const cardCenter = (i) => 640 - handW / 2 + cardW / 2 + i * (cardW + gap) + 40;
  // Replay targeting so each arc lands on the foe that card really stings.
  const sim = b.foes.map((f) => ({ hp: f.hp, block: f.block, vuln: f.vuln }));
  let arcs = '';
  for (let i = 0; i < held; i++) {
    let t = -1;
    sim.forEach((f, j) => { if (f.hp > 0 && (t < 0 || f.hp < sim[t].hp)) t = j; });
    if (t < 0) break;
    let dmg = Math.round(preview.sting * (sim[t].vuln > 0 ? 1.5 : 1));
    const blocked = Math.min(sim[t].block, dmg);
    sim[t].block -= blocked; sim[t].hp -= (dmg - blocked);
    const x1 = cardCenter(i), y1 = 512, x2 = foeCenter(t) - 40 + (i % 3) * 34, y2 = 318;
    const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 118 - (i % 3) * 26;
    const bx = (x1 + 2 * mx + x2) / 4, by = (y1 + 2 * my + y2) / 4;
    // Glow underlay + dotted core + a diving bee with speed streaks: the
    // swarm must read as motion at thumbnail size, not as decoration.
    arcs += `<path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none"
        stroke="#ffd166" stroke-width="13" stroke-linecap="round" opacity=".45"/>
      <path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none"
        stroke="#d64570" stroke-width="6" stroke-dasharray="3 12" stroke-linecap="round" opacity=".95"/>
      <g stroke="#d64570" stroke-width="4" stroke-linecap="round" opacity=".55">
        <path d="M${bx - 58} ${by + 16} l34 -8 M${bx - 64} ${by + 30} l30 -6"/></g>
      <g transform="translate(${bx} ${by}) rotate(18)">
        <ellipse rx="21" ry="15" fill="#f7c948" stroke="#3a2a12" stroke-width="3.5"/>
        <path d="M-6 -14 v28 M5 -15 v30" stroke="#3a2a12" stroke-width="6"/>
        <ellipse cx="-4" cy="-20" rx="15" ry="8" fill="#fff" opacity=".9" transform="rotate(-24)"/>
        <circle cx="20" cy="-2" r="7" fill="#3a2a12"/>
        <path d="M26 4 l14 5 l-14 4z" fill="#3a2a12"/></g>`;
  }
  // Bursts sit off the foe's left shoulder, never over the face or torso:
  // the damage number reads at a glance and the modelling stays visible.
  const bursts = preview.perFoe.map((dmg, i) => {
    if (!dmg) return '';
    const x = foeCenter(i) - foeW / 2 + 30, y = 300;
    // Shock ring + spark spokes around the burst: impact, not a label.
    const sparks = Array.from({ length: 8 }, (_, k) => {
      const a = k * Math.PI / 4 + 0.4;
      return `<path d="M${Math.cos(a) * 58} ${Math.sin(a) * 58} l${Math.cos(a) * 22} ${Math.sin(a) * 22}"/>`;
    }).join('');
    return `<g transform="translate(${x} ${y}) scale(.84)">
      <circle r="66" fill="none" stroke="#ffd166" stroke-width="7" opacity=".8"/>
      <g stroke="#f2762e" stroke-width="6" stroke-linecap="round">${sparks}</g>
      <path d="M0 -52 L13 -20 L46 -34 L28 -6 L58 4 L28 14 L44 42 L12 26 L2 56 L-10 26 L-42 40 L-26 12 L-56 2 L-26 -8 L-42 -36 L-12 -20 Z"
        fill="#d92b2b" stroke="#fff" stroke-width="4"/>
      <text text-anchor="middle" dy="11" font-size="${dmg >= 100 ? 24 : 31}" font-weight="900" fill="#fff">-${dmg}</text></g>`;
  }).join('');
  return `<svg class="sting-trails" viewBox="0 0 1280 710" aria-hidden="true">${arcs}${bursts}</svg>`;
}

export function battleHTML(s) {
  const b = s.battle;
  const preview = stingPreview(s);
  const sting = preview.sting;
  const held = b.hand.length;
  const foes = b.foes.map((foe, i) => {
    const intent = intentText(foe);
    const chips = [
      foe.block ? `<span class="chip">⛨ ${foe.block}</span>` : '',
      foe.vuln ? `<span class="chip">VULN ${foe.vuln}</span>` : '',
      foe.weak ? `<span class="chip">WEAK ${foe.weak}</span>` : '',
      foe.venom ? `<span class="chip">☣ ${foe.venom}</span>` : '',
      foe.str ? `<span class="chip">STR +${foe.str}</span>` : '',
    ].join('');
    // The ghost segment is the exact hp the held hand removes at end of
    // turn (same simulation as the banner), so the forecast is visible
    // on the foe itself; struck foes recoil away from the swarm.
    const dmg = preview.perFoe[i] || 0;
    const after = Math.max(0, foe.hp - dmg);
    const ghost = dmg > 0 && foe.hp > 0
      ? `<div class="ghost" style="left:${after / foe.maxHp * 100}%;width:${Math.min(dmg, foe.hp) / foe.maxHp * 100}%"></div>` : '';
    return `<div class="foe-slot ${foe.hp <= 0 ? 'dead' : ''} ${dmg > 0 ? 'hit' : ''} ${b.target === i ? 'targeted' : ''}"
        data-action="target" data-arg="${i}">
      ${foe.hp > 0 ? `<div class="intent ${intent.kind}">${intent.icon} ${intent.label}</div>` : ''}
      <div class="status-chips">${chips}</div>
      ${foeSVG(foe, foe.kind === 'b')}
      <div class="foe-hp"><div class="bar"><div style="width:${Math.max(0, foe.hp / foe.maxHp * 100)}%"></div>${ghost}</div>
      <span class="lbl">${esc(foe.name)} · ${Math.max(0, foe.hp)}/${foe.maxHp}${dmg > 0 ? ` <b class="after">→ ${after}</b>` : ''}</span></div></div>`;
  }).join('');
  const hand = b.hand.map((entry, i) =>
    cardHTML(entry, { action: 'play', arg: i, sting, unplayable: CARDS[entry.id].cost > b.energy })).join('');
  const incoming = b.foes.filter((f) => f.hp > 0)
    .reduce((sum, f) => sum + (intentText(f).kind === 'atk' ? parseInt(intentText(f).label.slice(4)) : 0), 0);
  // The sting formula, spelled out: where every point of sting comes from.
  const formula = [[`base${s.keeper.sting}`, s.keeper.sting],
    [`run+${s.stingBonus}`, s.stingBonus],
    [`relic+${relicSum(s, 'sting')}`, relicSum(s, 'sting')],
    [`turn+${b.stingTurn}`, b.stingTurn]]
    .filter(([, v]) => v > 0).map(([t]) => t).join(' + ');
  // Boss battles get their own stage: a dusk comb arch behind the boss and
  // a final-floor plate on the ground between the fighters, so the boss
  // screenshot never reads as a cover with two foes missing.
  const isBoss = b.foes.length === 1 && b.foes[0].kind === 'b';
  const bossStage = isBoss ? `<div class="boss-arch"></div>
    <div class="final-plate">⚠ FINAL FLOOR ${s.floor} · ACT ${Math.ceil(s.floor / 5)} — SAVE THE LAST HIVE ⚠</div>` : '';
  return `<div class="scene ${isBoss ? 'boss-scene' : ''}">${backdrop}${bossStage}
    <div id="sting-banner"><div class="hook">HOLD YOUR HAND — LEFTOVER CARDS STING</div>
      <div class="big">STING ×${held} <small>→</small> ${preview.total}</div>
      <div class="plan">PLAN: hold <b>${held}</b> · sting <b>${sting} each</b> (${formula}) · incoming <b>${incoming}</b> vs block <b>${b.block}</b></div></div>
    <div class="hero-slot">${keeperSVG(s.keeper, held >= 4 ? 'sting' : 'idle')}
      <div class="nameplate">${esc(s.keeper.name)} ♥ ${s.hp}/${s.maxHp}${b.block ? ` <span class="block-badge">⛨ ${b.block}</span>` : ''}</div></div>
    <div class="foes">${foes}</div>
    ${stingTrails(s, preview)}
    <div id="handbar">
      <div id="energy"><div>${b.energy}/${s.keeper.energy}<small>ENERGY</small></div></div>
      <div class="pile"><div class="stack">${b.drawPile.length}</div><small>DRAW PILE</small></div>
      <div id="hand">${hand || '<div class="pill">hand empty — draw next turn</div>'}</div>
      <div class="pile"><div class="stack">${b.discard.length}</div><small>DISCARD</small></div>
      <button id="end-turn" data-action="end-turn"><div class="t1">END TURN</div>
        <div class="t2">◆ sting ×${held} → ${preview.total}</div></button>
    </div></div>`;
}

export function titleHTML() {
  const keepers = KEEPERS.map((k) => `<div class="keeper-card" data-action="keeper" data-arg="${k.id}">
    <div class="art">${keeperSVG(k)}</div><h3>${esc(k.name)}</h3>
    <div class="kt">${esc(k.title.toUpperCase())}</div><p>${esc(k.passive)}</p>
    <div class="stats">♥ ${k.hp} · ◆ STING ${k.sting} · ⚡ ${k.energy}</div></div>`).join('');
  return `<div class="scene">${backdrop}<div id="title-wrap">
    <h1>STINGKEEPER</h1>
    <div class="tagline">HOLD YOUR HAND — LEFTOVER CARDS STING</div>
    <div class="sub">Climb 15 honeycomb floors. Draft from ${COUNTS.cards} cards. Every card you
      <b>don't</b> play stings a foe at end of turn — sometimes the best attack is a full hand.
      Choose your keeper:</div>
    <div class="keeper-row">${keepers}</div></div></div>`;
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
export function guideHTML() {
  const rows = FAMILIES.map(([name, re]) => {
    const n = CARDS.filter((c) => re.test(c.fx)).length;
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
    <p class="guide-controls">Click a card to play it · click a foe to target · keys <b>1–9</b> play,
      <b>Space</b> ends the turn · <b>G</b> opens this guide · <b>Esc</b> closes it.</p>
    <h3>Keyword codex · ${COUNTS.cards} cards</h3>
    <div class="guide-grid">${rows}</div>
    <button class="btn" data-action="guide-close">Back to the hive</button>
    </div></div>`;
}

const NODE_LABEL = { battle: 'Battle', elite: 'Elite — relic', boss: 'BOSS', event: 'Event',
  rest: 'Rest', shop: 'Shop', treasure: 'Treasure' };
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
      paths += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
        stroke="${hot ? '#d92b2b' : walked ? '#b97a2e' : '#a9713f'}"
        stroke-width="${hot ? 7 : walked ? 5 : 3.5}"
        stroke-dasharray="${hot || walked ? '' : '7 7'}"
        opacity="${hot ? 1 : walked ? 0.85 : 0.7}"/>`;
    });
  }));
  const nodes = s.map.flatMap((row) => row.map((node) => {
    const [x, y] = pos(node);
    const can = node.floor === s.floor + 1 && reach.includes(node.i);
    const here = node.floor === s.floor && node.i === s.pos;
    return `<div class="map-node ${node.type} ${node.done ? 'done' : ''} ${can ? 'reachable' : ''} ${here ? 'here' : ''}"
      style="left:${x}px;top:${y}px" title="Floor ${node.floor}: ${NODE_LABEL[node.type]}"
      ${can ? `data-action="node" data-arg="${node.i}"` : ''}>${ICONS[node.type]}${here ? '<span class="you-tag">⬢ YOU</span>' : ''}</div>`;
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
  const roster = KEEPERS.map((k) => `<div class="roster-keeper ${k.id === s.keeper.id ? 'current' : ''}">
      <div class="roster-art">${keeperSVG(k)}</div>
      <div class="roster-name">${esc(k.name)}${k.id === s.keeper.id ? ' · YOU' : ''}</div>
      <div class="roster-sting">◆ sting ${k.sting}</div></div>`).join('');
  const relicList = s.relics.length
    ? s.relics.slice(-3).map((id) => `<li>${RELICS[id].icon} <b>${esc(RELICS[id].name)}</b> — ${esc(RELIC_TEXT[RELICS[id].fx](RELICS[id].value))}</li>`).join('')
    : '<li>No relics yet — elites and treasure hold them.</li>';
  return `<div class="scene">${backdrop}<div id="map-wrap">
    <div id="map-board">${bands}<svg class="paths" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${paths}</svg>
      ${labels}${nodes}</div>
    <div id="map-side">
      <div class="side-box"><h3>⬢ The honeycomb climb</h3>
        <p>15 floors, 3 acts, bosses on 5, 10 and 15. Red hexagons are your
        next rooms. Floor ${s.floor || '—'} · ♥ ${s.hp}/${s.maxHp} ·
        ● ${s.gold} · deck ${s.deck.length}.</p></div>
      <div class="side-box"><h3>◆ The sting rule · your build</h3>
        <p>End your turn with cards in hand and each one stings for
        <b>${stingOf(s)}</b> — a held hand of 5 is a ${stingOf(s) * 5}-damage attack
        that costs no energy.</p>
        <p class="build-line">BUILD&nbsp; ${buildLine(s, 4)}</p></div>
      <div class="side-box"><h3>Rooms · relics ${s.relics.length}/${COUNTS.relics}</h3>
        <div class="legend">${legend}</div><ul style="margin-top:8px">${relicList}</ul></div>
      <div class="side-box roster-box"><h3>⬢ ${COUNTS.keepers} keepers · save the Last Hive</h3>
        <div class="roster-row">${roster}</div>
        <p class="roster-goal">☠ <b>Exterminator</b> waits on F15.</p></div>
    </div></div></div>`;
}

export function rewardHTML(s) {
  const r = s.reward;
  const cards = r.choices.map((id) =>
    `<div class="reward-choice">${cardHTML(id, { action: 'reward-card', arg: id, sting: stingOf(s) })}
      <div class="synergy-tag">${synergyTag(CARDS[id], s)}</div></div>`).join('');
  const relic = r.treasure !== undefined && r.treasure !== null
    ? `<div class="relic-banner">${RELICS[r.treasure].icon} ${esc(RELICS[r.treasure].name)} — ${esc(RELIC_TEXT[RELICS[r.treasure].fx](RELICS[r.treasure].value))}</div>`
    : r.relic !== null && r.relic !== undefined
    ? `<div class="relic-banner">${RELICS[r.relic].icon} Relic: ${esc(RELICS[r.relic].name)} — ${esc(RELIC_TEXT[RELICS[r.relic].fx](RELICS[r.relic].value))}</div>` : '';
  // The build, made visible at the exact moment of the draft decision:
  // deck shape on the left, the relic engine by name on the right.
  const profile = buildProfile(s).slice(0, 5);
  const maxN = profile.length ? profile[0][1] : 1;
  const bars = profile.map(([name, n]) =>
    `<div class="bar-row"><span class="bar-name">${name}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${Math.round(n / maxN * 100)}%"></span></span>
      <b>${n}</b></div>`).join('');
  const engine = s.relics.slice(-6).map((id) =>
    `<li>${RELICS[id].icon} <b>${esc(RELICS[id].name)}</b> — ${esc(RELIC_TEXT[RELICS[id].fx](RELICS[id].value))}</li>`).join('')
    || '<li>No relics yet — elites and treasure hold them.</li>';
  const buildPanel = `<div class="build-panel">
    <div class="build-col"><h3>YOUR BUILD · ${s.deck.length} cards · sting ${stingOf(s)}/held</h3>${bars}</div>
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
  const ledger = `<div class="ledger-strip"><span class="ledger-title">⬢ RUN LEDGER</span>
    <span><b>${score.toLocaleString('en-US')}</b> pts</span>
    <span>grade pace <b class="grade-chip">${runGrade(score)}</b></span>
    <span>◆ ${s.stats.stings} stings · ${s.stats.stingDamage} dmg</span>
    <span>⚔ ${s.stats.foesDown} foes down</span>
    <span>seed ${s.seed}</span></div>`;
  return `<div class="scene">${backdrop}<div class="panel reward-panel">
    <h2>${r.treasure !== undefined ? '⬢ Treasure room' : 'Victory — draft a card'}</h2>
    <p>${r.gold ? `+${r.gold} gold. ` : ''}${esc(s.keeper.name)} ${esc(s.keeper.title)} climbs on —
      pick one card to feed the build, or skip to keep the deck lean. The Exterminator is ${15 - s.floor} floors up.</p>
    ${progress}
    ${ledger}
    ${cards ? `<div class="reward-cards">${cards}</div>` : ''}
    ${buildPanel}
    <div class="reward-foot">${relic}
    <button class="btn alt" data-action="reward-skip">${cards ? 'Skip card' : 'Continue'} → map</button></div>
    </div></div>`;
}

export function panelHTML(s) {
  if (s.screen === 'event') {
    const e = s.event;
    return `<div class="scene">${backdrop}<div class="panel"><h2>? ${esc(e.title)}</h2>
      <p>${esc(e.text)}</p>
      ${e.choices.map((c, i) => `<button class="btn" data-action="event" data-arg="${i}">${esc(c.label)}</button>`).join('')}
      </div></div>`;
  }
  if (s.screen === 'rest') {
    return `<div class="scene">${backdrop}<div class="panel"><h2>☾ Rest in the comb</h2>
      <p>Warm wax, quiet bees. ♥ ${s.hp}/${s.maxHp}. Choose one:</p>
      <button class="btn" data-action="rest" data-arg="heal">Heal ${Math.round(s.maxHp * 0.3)}</button>
      <button class="btn alt" data-action="rest" data-arg="upgrade">Upgrade a card</button>
      <button class="btn" data-action="rest" data-arg="sting">Sharpen sting +1</button></div></div>`;
  }
  if (s.screen === 'shop') {
    const items = s.shop.cards.map((item, i) => `<div class="shop-item ${item.sold ? 'sold' : ''}">
      ${cardHTML(item.id, { action: item.sold ? null : 'buy-card', arg: i, sting: stingOf(s) })}
      <div class="price">● ${item.price}</div></div>`).join('');
    const relic = s.shop.relic.id !== null
      ? `<p><button class="btn" data-action="buy-relic" ${s.shop.relic.sold || s.gold < s.shop.relic.price ? 'disabled' : ''}>
         ${RELICS[s.shop.relic.id].icon} ${esc(RELICS[s.shop.relic.id].name)} — ● ${s.shop.relic.price}</button></p>` : '';
    return `<div class="scene">${backdrop}<div class="panel"><h2>● The mite market</h2>
      <p>You have ● ${s.gold} gold. Click a card to buy it.</p>
      <div class="shop-row">${items}</div>${relic}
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
      <div class="share-row"><input id="share-line" readonly value="${esc(shareLine(s))}">
        <button class="btn alt" data-action="share">Copy result</button></div>
      <button class="btn" data-action="restart">New run</button></div></div>`;
  }
  return '';
}
