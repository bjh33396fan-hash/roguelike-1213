// ROLE: the whole game rules — seeded runs, the 15-floor honeycomb map,
// battles with shown intents, and the sting rule that defines STINGKEEPER:
// when you end your turn, every card left in your hand stings a foe for your
// sting value before it is discarded. Holding cards is an attack. Bosses
// fight in three phases — crossing 2/3 hp arms +1 strength, crossing
// 1/3 enrages (+2 strength, +10 block) — so a sting that crosses a
// threshold is a decision, not free damage. Pure logic, no DOM, so the
// same engine drives the page and the test robot.
// Every run also keeps a ledger — battles, foes down, stings and sting
// damage — scored into one number and an S–D grade, so a finished run
// settles into a result worth sharing, seed included. Difficulty is a
// ladder, not a switch: HIVE HEAT 1–10 stacks ten named curses (thicker
// hides, sharper mandibles, leaner stores…) chosen on the title screen,
// printed in the top bar and on the map, and paid for in score.
// Potions are the belt every deckbuilder carries: 24 bottled effects
// in 3 slots, dropped by battles (elites and bosses always), sold in
// the mite market, and drunk mid-battle for free — heal, armour,
// energy, draw, a sharper sting, or a blast poured over every foe.
// Rest nodes are the wax forge: heal, sharpen the sting, or forge any
// one card you choose (+3 to its numbers, gold-framed forever) — the
// map quotes the next forge floor and how much of the deck is forged.
// Twenty-four trophies hang over the climb, each a real threshold over
// the ledger — stings landed, foes down, heat endured, grade earned —
// counted live in the counts strip and settled on the end panel.
// Greed has a price in the deck itself: twelve curse cards ride along
// when an event's rich choice is taken. Unplayable, they never sting a
// foe — held at end of turn each one bites the keeper instead, so the
// full-hand attack must be weighed against the curse sitting in it.
// The mite market's snip (or a kind event) is the way to be rid of one.
// Elites are variants, not bigger normals: each wears one of twelve
// named mutations (armored, thorny, veiled, cracked…) previewed on
// its map node, so choosing an elite route is choosing a known fight.
// And the climb opens with a choice, not a corridor: three dawn
// gifts are dealt at the hive gate — relic, sharper sting, thinner
// deck, gold with a curse — and the keeper keeps exactly one, so
// the build bends from the first click. The sting itself escalates:
// SWARM CHAIN pays bonus damage on the later links (links 4–5 +1,
// 6–7 +2, 8+ +3), so a fuller hand is worth more than the sum of
// its cards — holding is nonlinear, and the forecast prices every
// link before you commit. And a climb survives the tab: the whole
// run — deck, map, battle, ledger and the exact position of the
// seeded rng — serialises to one checksummed save the page autosaves
// after every action, so CONTINUE on the title screen resumes
// mid-battle, not at floor 1.

import { KEEPERS, CARDS, FOES, RELICS, EVENTS, POTIONS, ACHIEVEMENTS, MUTATIONS, GIFTS, cardByName } from './data.js';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
function shuffle(rng, arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const relicSum = (s, fx) =>
  s.relics.reduce((sum, id) => sum + (RELICS[id].fx === fx ? RELICS[id].value : 0), 0);
export const stingOf = (s) => s.keeper.sting + s.stingBonus + relicSum(s, 'sting');
// SWARM CHAIN: the i-th sting of an end turn (0-based) hits for the
// sting value plus a bonus from the 4th link on (+1 at links 4–5,
// +2 at 6–7, +3 at 8+) — a truly full hand is worth more than the
// sum of its cards, without buffing every ordinary hold.
export const chainBonus = (i) => Math.min(Math.max(0, Math.floor((i - 1) / 2)), 3);
export const chainTotal = (held) =>
  Array.from({ length: held }, (_, i) => chainBonus(i)).reduce((a, b) => a + b, 0);

export function genMap(rng) {
  const floors = [];
  for (let f = 1; f <= 15; f++) {
    const act = Math.ceil(f / 5);
    let types;
    if (f === 5 || f === 10 || f === 15) types = ['boss'];
    else if (f === 1) types = ['battle', 'battle', 'battle'];
    else {
      const n = 3 + Math.floor(rng() * 2);
      types = Array.from({ length: n }, () => {
        const r = rng();
        if (r < 0.46) return 'battle';
        if (r < 0.60) return 'event';
        if (r < 0.72) return 'elite';
        if (r < 0.82) return 'rest';
        if (r < 0.92) return 'shop';
        return 'treasure';
      });
      if (f % 5 === 4 && !types.includes('rest')) types[0] = 'rest';
    }
    // An elite node previews its mutation on the map, so the route
    // choice is made knowing which variant waits there.
    floors.push(types.map((type, i) => ({ floor: f, act, type, i, edges: [], done: false,
      mutation: type === 'elite' ? Math.floor(rng() * MUTATIONS.length) : null })));
  }
  for (let f = 0; f < 14; f++) {
    const cur = floors[f], nxt = floors[f + 1];
    cur.forEach((node, i) => {
      const center = Math.round((i / Math.max(1, cur.length - 1)) * (nxt.length - 1));
      node.edges = [...new Set([center, Math.min(nxt.length - 1, center + (rng() < 0.5 ? 1 : 0)),
        Math.max(0, center - (rng() < 0.4 ? 1 : 0))])].sort((a, b) => a - b);
    });
    nxt.forEach((node, j) => {
      if (!cur.some((n) => n.edges.includes(j))) cur[Math.min(cur.length - 1, j)].edges.push(j);
    });
  }
  return floors;
}

// HIVE HEAT: ten cumulative curses. Every level is a real rule below,
// never a label — foe hp/atk, starting gold and hp, elite and boss
// strength, rest and shop prices, first-turn energy — and the score
// pays +400 per level so the ladder is worth climbing.
export const HEAT_LEVELS = [
  ['THICK HIDES', 'foes +8% hp'],
  ['SHARP MANDIBLES', 'foes +1 atk'],
  ['LEAN STORES', 'start −30 gold'],
  ['SCARRED VEIL', 'start −8 max hp'],
  ['HUNGRY ELITES', 'elites +1 str'],
  ['THIN HONEY', 'rest heals 20%'],
  ['PRICEY COMBS', 'shop +15%'],
  ['ANGRY COURT', 'bosses +10% hp'],
  ['COLD SMOKE', 'turn 1 −1 energy'],
  ['EXTERMINATOR’S SEASON', 'all foes +1 str'],
];

// The run's rng counts its own calls, so a save can store the count
// and a restore can fast-forward the seeded stream to the exact
// position the climb left it — the next shuffle, drop and intent
// after CONTINUE are the ones the uninterrupted run would have dealt.
function countedRng(s) {
  const raw = mulberry32(s.seed);
  for (let i = 0; i < (s.rngCalls || 0); i++) raw();
  return () => { s.rngCalls = (s.rngCalls || 0) + 1; return raw(); };
}

export function newRun(keeperId, seed, heat = 0) {
  const keeper = KEEPERS[keeperId];
  heat = Math.max(0, Math.min(10, heat | 0));
  const maxHp = keeper.hp - (heat >= 4 ? 8 : 0);
  const s = {
    seed, rngCalls: 0, keeper, heat, hp: maxHp, maxHp,
    gold: 99 - (heat >= 3 ? 30 : 0),
    deck: keeper.deck.map((name) => ({ id: cardByName(name).id, up: false })),
    relics: [], potions: [], stingBonus: 0, removals: 0, floor: 0, pos: -1, screen: 'gift',
    gift: null, giftOffers: [], giftBlock: 0, giftThorns: 0, giftDrawFirst: 0,
    map: null, battle: null, reward: null, event: null, shop: null,
    log: [`${keeper.name} enters the hive. Hold your hand — leftover cards sting.`],
    stats: { battles: 0, foesDown: 0, stings: 0, stingDamage: 0, cardsPlayed: 0, potionsUsed: 0, forged: 0, cursesTaken: 0, curseBites: 0, bestChain: 0, chainDamage: 0 },
  };
  s.rng = countedRng(s);
  s.map = genMap(s.rng);
  // Every keeper climbs with two bottles on the belt and one slot free.
  s.potions = [pick(s.rng, POTIONS).id, pick(s.rng, POTIONS).id];
  // Three dawn gifts dealt at the gate, seeded like everything else.
  s.giftOffers = shuffle(s.rng, GIFTS).slice(0, 3).map((g) => g.id);
  return s;
}
// Keep exactly one dawn gift; the other two are gone for the run.
// Refused once a gift is kept or for an offer that was never dealt,
// so the opening choice can never be taken twice.
export function chooseGift(s, giftId) {
  if (s.gift !== null && s.gift !== undefined) return false;
  if (!s.giftOffers.includes(giftId)) return false;
  const g = GIFTS[giftId];
  s.gift = giftId;
  if (g.fx === 'relic') gainRelic(s, randomRelic(s));
  else if (g.fx === 'goldcurse') { s.gold += 180; gainCurse(s); }
  else if (g.fx === 'snip') {
    for (let n = 0; n < 2; n++) {
      const i = s.deck.findIndex((e) => CARDS[e.id].rarity === 's');
      if (i >= 0) s.deck.splice(i, 1);
    }
  } else if (g.fx === 'maxhp') { s.maxHp += 12; s.hp += 12; }
  else if (g.fx === 'sting') s.stingBonus += 1;
  else if (g.fx === 'belt') {
    while (s.potions.length < 3) s.potions.push(pick(s.rng, POTIONS).id);
    s.gold += 40;
  } else if (g.fx === 'forge') {
    for (let n = 0; n < 2; n++) { const i = bestForgeIdx(s); if (i >= 0) forgeCard(s, i); }
  } else if (g.fx === 'rare') {
    const pool = CARDS.filter((c) => c.rarity === 'r' && (c.keeper === s.keeper.id || c.keeper === -1));
    s.deck.push({ id: pick(s.rng, pool).id, up: false });
  } else if (g.fx === 'gold') s.gold += 120;
  else if (g.fx === 'block') s.giftBlock += 6;
  else if (g.fx === 'draw') s.giftDrawFirst += 2;
  else if (g.fx === 'thorns') s.giftThorns += 3;
  s.log.push(`🎁 Dawn gift kept: ${g.name} — ${g.text}.`);
  s.screen = 'map';
  return true;
}
export const reachable = (s) => {
  if (s.floor >= 15) return [];
  const next = s.map[s.floor];
  if (s.floor === 0 || s.pos < 0) return next.map((_, i) => i);
  return s.map[s.floor - 1][s.pos].edges;
};

function foeFor(s, node) {
  const pool = FOES.filter((f) => f.act === node.act && f.kind === (node.type === 'boss' ? 'b' : node.type === 'elite' ? 'e' : 'n'));
  const count = node.type === 'boss' ? 1 : node.type === 'elite' ? 1 + Math.floor(s.rng() * 2)
    : 1 + Math.floor(s.rng() * 3);
  const chosen = shuffle(s.rng, pool).slice(0, count);
  if (node.type === 'boss' && node.floor === 15) {
    const ex = FOES.find((f) => f.name === 'The Exterminator');
    chosen[0] = s.rng() < 0.65 ? ex : chosen[0];
  }
  // Elites wear mutations: the first wears the one its map node
  // previewed, a second elite rolls a different one.
  const muts = [];
  if (node.type === 'elite') {
    muts.push(node.mutation ?? Math.floor(s.rng() * MUTATIONS.length));
    if (count > 1) {
      let m = Math.floor(s.rng() * MUTATIONS.length);
      if (m === muts[0]) m = (m + 1) % MUTATIONS.length;
      muts.push(m);
    }
  }
  return chosen.map((f, idx) => {
    const mutation = muts[idx] ?? null;
    const mutName = mutation === null ? '' : MUTATIONS[mutation].name;
    const scale = 1 + (node.floor - 1) * 0.03;
    const heatHp = (s.heat >= 1 ? 1.08 : 1) * (node.type === 'boss' && s.heat >= 8 ? 1.10 : 1);
    const hp = Math.round(f.hp * scale * heatHp * (count === 3 ? 0.62 : count === 2 ? 0.8 : 1)
      * (mutName === 'COLOSSAL' ? 1.3 : 1));
    return { ...f, mutation,
      atk: Math.max(4, Math.round(f.atk * 0.82)) + (s.heat >= 2 ? 1 : 0)
        + (mutName === 'COLOSSAL' ? 2 : 0),
      hp, maxHp: hp, block: mutName === 'ARMORED' ? 12 : 0,
      vuln: 0, weak: 0, venom: relicSum(s, 'venomStart'),
      str: (node.type === 'elite' && s.heat >= 5 ? 1 : 0) + (s.heat >= 10 ? 1 : 0)
        + (mutName === 'SWARMING' ? count - 1 : 0),
      phaseSeen: 1, enragedSeen: false,
      turn: Math.floor(s.rng() * f.pattern.length) };
  });
}
export const intentOf = (foe) => foe.pattern[foe.turn % foe.pattern.length];
export function intentText(foe) {
  const k = intentOf(foe);
  const dmg = Math.max(1, Math.round((foe.atk + foe.str) * (foe.weak > 0 ? 0.75 : 1)));
  if (k === 'a') return { icon: '⚔', label: `ATK ${dmg}`, kind: 'atk', verb: 'ATTACKS', value: dmg, sub: 'next turn' };
  if (k === 'A') return { icon: '⚔', label: `ATK ${Math.round(dmg * 1.6)}`, kind: 'atk heavy', verb: 'HEAVY HIT', value: Math.round(dmg * 1.6), sub: 'next turn' };
  if (k === 'd') return { icon: '⛨', label: `SHIELD ${Math.round(foe.atk * 1.4)}`, kind: 'def', verb: 'SHIELDS', value: Math.round(foe.atk * 1.4), sub: 'gains block' };
  if (k === 'b') return { icon: '▲', label: 'BUFF +2 STR', kind: 'buff', verb: 'BUFFS', value: '+2', sub: 'strength' };
  if (k === 'v') return { icon: '☣', label: 'VENOM 3', kind: 'venom', verb: 'VENOM', value: 3, sub: 'poison ticks' };
  return { icon: '▼', label: 'WEAKEN', kind: 'weak', verb: 'WEAKENS', value: '−25%', sub: 'your attacks' };
}

export function startBattle(s, node) {
  const b = {
    node, foes: foeFor(s, node), turn: 1, energy: s.keeper.energy,
    drawPile: shuffle(s.rng, s.deck), hand: [], discard: [], exhausted: [],
    block: (s.keeper.id === 1 ? 8 : 0) + relicSum(s, 'blockStart') + (s.giftBlock || 0),
    str: relicSum(s, 'str'), dex: relicSum(s, 'dex'),
    thorns: relicSum(s, 'thorns') + (s.giftThorns || 0),
    stingTurn: relicSum(s, 'stingTurn1'), weak: 0, venom: 0, target: 0, over: false,
    fog: 0, chain: 0, mark: 0,
    lastSting: null,
  };
  s.battle = b; s.screen = 'battle'; s.stats.battles++;
  b.energy += relicSum(s, 'energyFirst');
  if (s.heat >= 9) b.energy = Math.max(1, b.energy - 1); // COLD SMOKE
  drawCards(s, (s.keeper.id === 2 ? 6 : 5) + relicSum(s, 'drawFirst') + (s.giftDrawFirst || 0));
  s.log.push(`Floor ${node.floor}: ${b.foes.map((f) => f.name).join(' + ')}`);
  return b;
}
export function drawCards(s, n) {
  const b = s.battle;
  for (let i = 0; i < n; i++) {
    if (b.hand.length >= 10) return;
    if (!b.drawPile.length) { b.drawPile = shuffle(s.rng, b.discard); b.discard = []; }
    if (!b.drawPile.length) return;
    b.hand.push(b.drawPile.pop());
  }
}
// Boss phases: I above 2/3 hp, II at or below 2/3, III at or below 1/3.
export const bossPhase = (foe) => foe.kind !== 'b' ? 0
  : foe.hp > foe.maxHp * 2 / 3 ? 1 : foe.hp > foe.maxHp / 3 ? 2 : 3;
export const phaseAt = (foe, hp) => foe.kind !== 'b' ? 0
  : hp > foe.maxHp * 2 / 3 ? 1 : hp > foe.maxHp / 3 ? 2 : 3;
function checkPhase(s, foe) {
  const p = bossPhase(foe);
  if (!p || foe.hp <= 0 || p <= (foe.phaseSeen || 1)) return;
  if ((foe.phaseSeen || 1) < 2 && p >= 2) {
    foe.str += 1;
    s.log.push(`${foe.name} enters phase II — +1 strength.`);
  }
  if (p >= 3) {
    foe.str += 2; foe.block += 10;
    s.log.push(`${foe.name} ENRAGES — phase III, +2 strength, +10 block.`);
  }
  foe.phaseSeen = p;
}
export const mutationOf = (foe) =>
  foe.mutation === null || foe.mutation === undefined ? null : MUTATIONS[foe.mutation];
const mutIs = (foe, name) => mutationOf(foe)?.name === name;
function hurtFoe(s, foe, raw, source = 'card') {
  // A cracked shell is the sting's favourite target: held cards deal
  // half again, printed on its plate before you commit to holding.
  if (source === 'sting' && mutIs(foe, 'CRACKED')) raw *= 1.5;
  let dmg = Math.max(0, Math.round(raw * (foe.vuln > 0 ? 1.5 : 1)));
  const blocked = Math.min(foe.block, dmg);
  foe.block -= blocked; dmg -= blocked; foe.hp -= dmg;
  checkPhase(s, foe);
  if (dmg > 0 && foe.hp > 0 && mutIs(foe, 'ENRAGED') && !foe.enragedSeen
      && foe.hp <= foe.maxHp / 2) {
    foe.enragedSeen = true; foe.str += 2;
    s.log.push(`${foe.name} ENRAGES below half hp — +2 strength.`);
  }
  if (dmg > 0 && mutIs(foe, 'THORNY')) {
    s.hp -= 3;
    s.log.push(`🌵 ${foe.name}'s thorns bite back 3.`);
  }
  return dmg;
}
function hurtPlayer(s, raw) {
  const b = s.battle;
  // A held Wasp Mark makes every foe hit land harder.
  let dmg = Math.max(0, Math.round(raw * (b.weak > 0 ? 0.75 : 1))) + (b.mark || 0);
  const blocked = Math.min(b.block, dmg);
  b.block -= blocked; dmg -= blocked; s.hp -= dmg;
  return dmg;
}

export const isCurse = (card) => card.type === 'X';
// What a held curse does to its keeper at end of turn, printed on the
// face so the price is never a surprise.
const CURSE_TEXT = {
  bite: (v) => `Bites held: lose ${v} HP.`,
  sicken: (v) => `Bites held: gain ${v} venom.`,
  frail: (v) => `Bites held: gain ${v} weak.`,
  tax: (v) => `Bites held: lose ${v} gold.`,
  crack: (v) => `Bites held: lose ${v} block.`,
  dull: (v) => `Bites held: −${v} sting next turn.`,
  fog: (v) => `Bites held: draw ${v} fewer next turn.`,
  chain: (v) => `Bites held: −${v} energy next turn.`,
  mark: (v) => `Bites held: foes hit +${v} this battle.`,
};
export function cardText(card, up = false) {
  const bump = up ? 3 : 0;
  return card.fx.split(';').map((t) => {
    let m;
    if ((m = t.match(/^(bite|sicken|frail|tax|crack|dull|fog|chain|mark)(\d+)$/)))
      return CURSE_TEXT[m[1]](+m[2]);
    if ((m = t.match(/^d(\d+)(?:x(\d+))?$/))) return `Deal ${+m[1] + bump}${m[2] ? ` ×${m[2]}` : ''}.`;
    if ((m = t.match(/^all(\d+)$/))) return `Deal ${+m[1] + bump} to ALL foes.`;
    if ((m = t.match(/^b(\d+)(?:x(\d+))?$/))) return `Gain ${+m[1] + bump} block${m[2] ? ` ×${m[2]}` : ''}.`;
    if ((m = t.match(/^draw(\d+)$/))) return `Draw ${m[1]}.`;
    if ((m = t.match(/^e(\d+)$/))) return `Gain ${m[1]} energy.`;
    if ((m = t.match(/^sting(\d+)$/))) return `+${m[1]} sting this run.`;
    if ((m = t.match(/^stingT(\d+)$/))) return `+${m[1]} sting this turn.`;
    if ((m = t.match(/^heal(\d+)$/))) return `Heal ${+m[1] + bump}.`;
    if ((m = t.match(/^vuln(\d+)$/))) return `Apply ${m[1]} vulnerable.`;
    if ((m = t.match(/^weak(\d+)$/))) return `Apply ${m[1]} weak.`;
    if ((m = t.match(/^venom(\d+)$/))) return `Apply ${m[1]} venom.`;
    if ((m = t.match(/^str(\d+)$/))) return `+${m[1]} strength.`;
    if ((m = t.match(/^dex(\d+)$/))) return `+${m[1]} dexterity.`;
    if ((m = t.match(/^thorns(\d+)$/))) return `+${m[1]} thorns.`;
    if (t === 'exh') return 'Exhaust.';
    if (t === 'keep') return 'Retain.';
    return t;
  }).join(' ');
}

export function playCard(s, handIdx, targetIdx = null) {
  const b = s.battle;
  if (!b || b.over) return false;
  const entry = b.hand[handIdx];
  if (!entry) return false;
  const card = CARDS[entry.id];
  if (isCurse(card) || card.cost > b.energy) return false;
  const alive = b.foes.map((f, i) => [f, i]).filter(([f]) => f.hp > 0);
  if (!alive.length) return false;
  let ti = targetIdx ?? b.target;
  if (!b.foes[ti] || b.foes[ti].hp <= 0) ti = alive[0][1];
  b.target = ti;
  b.energy -= card.cost;
  b.hand.splice(handIdx, 1);
  const bump = entry.up ? 3 : 0;
  let exhaust = card.type === 'P';
  for (const t of card.fx.split(';')) {
    let m;
    if ((m = t.match(/^d(\d+)(?:x(\d+))?$/))) {
      const hits = +(m[2] || 1);
      for (let h = 0; h < hits; h++) if (b.foes[ti].hp > 0) hurtFoe(s, b.foes[ti], +m[1] + bump + b.str);
    } else if ((m = t.match(/^all(\d+)$/))) {
      b.foes.forEach((f) => { if (f.hp > 0) hurtFoe(s, f, +m[1] + bump + b.str); });
    } else if ((m = t.match(/^b(\d+)(?:x(\d+))?$/))) b.block += (+m[1] + bump + b.dex) * +(m[2] || 1);
    else if ((m = t.match(/^draw(\d+)$/))) drawCards(s, +m[1]);
    else if ((m = t.match(/^e(\d+)$/))) b.energy += +m[1];
    else if ((m = t.match(/^sting(\d+)$/))) s.stingBonus += +m[1];
    else if ((m = t.match(/^stingT(\d+)$/))) b.stingTurn += +m[1];
    else if ((m = t.match(/^heal(\d+)$/))) s.hp = Math.min(s.maxHp, s.hp + +m[1] + bump);
    else if ((m = t.match(/^vuln(\d+)$/))) { if (!mutIs(b.foes[ti], 'VEILED')) b.foes[ti].vuln += +m[1]; }
    else if ((m = t.match(/^weak(\d+)$/))) { if (!mutIs(b.foes[ti], 'VEILED')) b.foes[ti].weak += +m[1]; }
    else if ((m = t.match(/^venom(\d+)$/))) b.foes[ti].venom += +m[1];
    else if ((m = t.match(/^str(\d+)$/))) b.str += +m[1];
    else if ((m = t.match(/^dex(\d+)$/))) b.dex += +m[1];
    else if ((m = t.match(/^thorns(\d+)$/))) b.thorns += +m[1];
    else if (t === 'exh') exhaust = true;
  }
  (exhaust ? b.exhausted : b.discard).push(entry);
  s.stats.cardsPlayed++;
  s.log.push(`${card.name}${entry.up ? '+' : ''} → ${cardText(card, entry.up)}`);
  checkBattleEnd(s);
  return true;
}

export function endTurn(s) {
  const b = s.battle;
  if (!b || b.over) return;
  // THE STING: every card left in hand stings before it leaves —
  // except curses, which never sting a foe. A held curse bites its
  // keeper instead, after the swarm has done its work.
  const sting = stingOf(s) + b.stingTurn;
  const leftovers = [...b.hand];
  const held = leftovers.filter((e) => !isCurse(CARDS[e.id]));
  const curses = leftovers.filter((e) => isCurse(CARDS[e.id]));
  let total = 0, chainDealt = 0;
  held.forEach((entry, i) => {
    const alive = b.foes.filter((f) => f.hp > 0);
    if (!alive.length) return;
    const target = alive.reduce((a, f) => (f.hp < a.hp ? f : a));
    // SWARM CHAIN: link i of the swarm stings chainBonus(i) harder.
    const dealt = hurtFoe(s, target, sting + chainBonus(i), 'sting');
    total += dealt;
    chainDealt += Math.min(dealt, chainBonus(i));
    s.stats.stings++;
  });
  s.stats.stingDamage += total;
  s.stats.bestChain = Math.max(s.stats.bestChain || 0, held.length);
  s.stats.chainDamage = (s.stats.chainDamage || 0) + chainDealt;
  b.lastSting = { cards: held.length, each: sting, total, chain: chainTotal(held.length) };
  if (held.length) s.log.push(`STING ×${held.length} → ${total} damage from held cards`
    + (held.length > 1 ? ` (SWARM CHAIN +${chainTotal(held.length)}).` : '.'));
  b.hand = held.filter((e) => CARDS[e.id].fx.split(';').includes('keep'));
  b.discard.push(...held.filter((e) => !CARDS[e.id].fx.split(';').includes('keep')),
    ...curses);
  if (checkBattleEnd(s)) return;
  for (const entry of curses) {
    const card = CARDS[entry.id];
    s.stats.curseBites = (s.stats.curseBites || 0) + 1;
    for (const t of card.fx.split(';')) {
      const m = t.match(/^([a-z]+)(\d+)$/);
      if (!m) continue;
      const v = +m[2];
      if (m[1] === 'bite') s.hp -= v;
      else if (m[1] === 'sicken') b.venom += v;
      else if (m[1] === 'frail') b.weak += v;
      else if (m[1] === 'tax') s.gold = Math.max(0, s.gold - v);
      else if (m[1] === 'crack') b.block = Math.max(0, b.block - v);
      else if (m[1] === 'dull') b.stingTurn -= v;
      else if (m[1] === 'fog') b.fog += v;
      else if (m[1] === 'chain') b.chain += v;
      else if (m[1] === 'mark') b.mark += v;
    }
    s.log.push(`☠ ${card.name} bites — ${cardText(card)}`);
  }
  if (s.hp <= 0) { s.hp = 0; b.over = true; s.screen = 'defeat'; return; }
  // Foes act on the intents they showed.
  for (const foe of b.foes) {
    if (foe.hp <= 0) continue;
    if (foe.venom > 0) { foe.hp -= foe.venom; foe.venom = Math.max(0, foe.venom - 1); checkPhase(s, foe); }
    if (foe.hp <= 0) continue;
    if (mutIs(foe, 'REGENERATING')) foe.hp = Math.min(foe.maxHp, foe.hp + 6);
    if (mutIs(foe, 'ARMORED')) foe.block += 6;
    const k = intentOf(foe);
    if (k === 'a' || k === 'A') {
      const raw = (foe.atk + foe.str) * (k === 'A' ? 1.6 : 1);
      const strike = (r) => {
        const dealt = hurtPlayer(s, r);
        if (mutIs(foe, 'VAMPIRIC')) foe.hp = Math.min(foe.maxHp, foe.hp + Math.floor(dealt / 2));
        if (mutIs(foe, 'VENOMOUS')) b.venom += 2;
        if (mutIs(foe, 'GREEDY')) s.gold = Math.max(0, s.gold - 15);
      };
      strike(raw);
      if (mutIs(foe, 'SWIFT')) strike(raw / 2);
      if (b.thorns > 0) { foe.hp -= b.thorns; checkPhase(s, foe); }
    } else if (k === 'd') foe.block += Math.round(foe.atk * 1.4);
    else if (k === 'b') foe.str += 2;
    else if (k === 'v') b.venom += 3;
    else if (k === 'w') b.weak += 1;
    foe.turn++;
    foe.vuln = Math.max(0, foe.vuln - 1);
    foe.weak = Math.max(0, foe.weak - 1);
  }
  if (b.venom > 0) { s.hp -= b.venom; b.venom = Math.max(0, b.venom - 1); }
  if (s.hp <= 0) { s.hp = 0; b.over = true; s.screen = 'defeat'; return; }
  if (checkBattleEnd(s)) return;
  b.turn++;
  b.energy = Math.max(0, s.keeper.energy - (b.chain || 0)); b.chain = 0;
  b.block = 0;
  // A dull curse's sting penalty carries into the new turn; a fog
  // curse thins the draw. Both are spent once applied.
  b.stingTurn = Math.min(0, b.stingTurn);
  b.weak = Math.max(0, b.weak - 1);
  drawCards(s, Math.max(1, (s.keeper.id === 2 ? 6 : 5) - (b.fog || 0)));
  b.fog = 0;
}

function checkBattleEnd(s) {
  const b = s.battle;
  if (!b || b.foes.some((f) => f.hp > 0)) return false;
  b.over = true;
  s.stats.foesDown += b.foes.length;
  const node = b.node;
  const gold = Math.round((node.type === 'boss' ? 90 : node.type === 'elite' ? 55 : 24)
    * (1 + relicSum(s, 'goldBonus') / 100) * (0.85 + s.rng() * 0.4));
  s.gold += gold;
  const heal = relicSum(s, 'healBattle');
  if (heal) s.hp = Math.min(s.maxHp, s.hp + heal);
  if (node.floor === 15) { s.screen = 'victory'; return true; }
  s.reward = { gold, choices: cardChoices(s, 3 + relicSum(s, 'cardReward')),
    relic: (node.type === 'elite' || node.type === 'boss') ? randomRelic(s) : null,
    // Elites and bosses always drop a bottle; ordinary foes 40% of the time.
    potion: (node.type === 'elite' || node.type === 'boss' || s.rng() < 0.4)
      ? pick(s.rng, POTIONS).id : null, node };
  s.screen = 'reward';
  return true;
}
export function cardChoices(s, n) {
  const pool = CARDS.filter((c) => (c.keeper === s.keeper.id || c.keeper === -1) && c.rarity !== 's');
  const weighted = [];
  pool.forEach((c) => weighted.push(...Array(c.rarity === 'r' ? 1 : c.rarity === 'u' ? 3 : 6).fill(c)));
  const out = [];
  while (out.length < n) {
    const c = pick(s.rng, weighted);
    if (!out.includes(c.id)) out.push(c.id);
  }
  return out;
}
export function randomRelic(s) {
  const pool = RELICS.filter((r) => !s.relics.includes(r.id));
  return pool.length ? pick(s.rng, pool).id : null;
}
export function gainRelic(s, id) {
  if (id === null || id === undefined || s.relics.includes(id)) return;
  s.relics.push(id);
  const r = RELICS[id];
  if (r.fx === 'maxhp') { s.maxHp += r.value; s.hp += r.value; }
  s.log.push(`Relic: ${r.name} — ${r.fx} ${r.value}`);
}
export const POTION_SLOTS = 3;
export function gainPotion(s, id) {
  if (id === null || id === undefined) return false;
  if (s.potions.length >= POTION_SLOTS) {
    s.log.push(`Belt full — ${POTIONS[id].name} left behind.`);
    return false;
  }
  s.potions.push(id);
  s.log.push(`Potion: ${POTIONS[id].name} (${s.potions.length}/${POTION_SLOTS} on the belt)`);
  return true;
}
// Drink a bottle mid-battle, free of energy. The effect is exactly
// what the label prints; damage potions respect vulnerable and block
// through hurtFoe, so a blast can cross a boss phase like any sting.
export function usePotion(s, idx) {
  const b = s.battle;
  if (!b || b.over || s.screen !== 'battle') return false;
  const id = s.potions[idx];
  if (id === undefined) return false;
  const p = POTIONS[id], v = p.value;
  s.potions.splice(idx, 1);
  s.stats.potionsUsed++;
  if (p.fx === 'heal') s.hp = Math.min(s.maxHp, s.hp + v);
  else if (p.fx === 'block') b.block += v;
  else if (p.fx === 'energy') b.energy += v;
  else if (p.fx === 'draw') drawCards(s, v);
  else if (p.fx === 'stingT') b.stingTurn += v;
  else if (p.fx === 'stingRun') s.stingBonus += v;
  else if (p.fx === 'dmgAll') b.foes.forEach((f) => { if (f.hp > 0) hurtFoe(s, f, v); });
  else if (p.fx === 'vulnAll') b.foes.forEach((f) => { if (f.hp > 0 && !mutIs(f, 'VEILED')) f.vuln += v; });
  else if (p.fx === 'weakAll') b.foes.forEach((f) => { if (f.hp > 0 && !mutIs(f, 'VEILED')) f.weak += v; });
  else if (p.fx === 'venomAll') b.foes.forEach((f) => { if (f.hp > 0) f.venom += v; });
  else if (p.fx === 'str') b.str += v;
  else if (p.fx === 'dex') b.dex += v;
  else if (p.fx === 'thorns') b.thorns += v;
  else if (p.fx === 'cleanse') { s.hp = Math.min(s.maxHp, s.hp + v); b.venom = 0; b.weak = 0; }
  else if (p.fx === 'gold') s.gold += v;
  else if (p.fx === 'maxhp') { s.maxHp += v; s.hp += v; }
  s.log.push(`Drank ${p.name}.`);
  checkBattleEnd(s);
  return true;
}
export function takeReward(s, cardId) {
  if (s.reward?.relic !== null && s.reward?.relic !== undefined) gainRelic(s, s.reward.relic);
  if (s.reward?.potion !== null && s.reward?.potion !== undefined) gainPotion(s, s.reward.potion);
  if (cardId !== null && cardId !== undefined) s.deck.push({ id: cardId, up: false });
  s.reward = null; s.battle = null; s.screen = 'map';
}

export function enterNode(s, idx) {
  const node = s.map[s.floor][idx];
  if (!node || !reachable(s).includes(idx)) return false;
  node.done = true; s.pos = idx; s.floor = node.floor;
  if (['battle', 'elite', 'boss'].includes(node.type)) startBattle(s, node);
  else if (node.type === 'event') { s.event = { ...pick(s.rng, EVENTS), node }; s.screen = 'event'; }
  else if (node.type === 'rest') s.screen = 'rest';
  else if (node.type === 'treasure') {
    const relic = randomRelic(s); gainRelic(s, relic);
    s.reward = { gold: 0, choices: [], relic: null, treasure: relic, node };
    s.screen = 'reward';
  } else if (node.type === 'shop') {
    const q = marketQuote(s);
    s.shop = {
      cards: cardChoices(s, 4).map((id) => ({ id, price: q.card[CARDS[id].rarity] ?? q.card.c, sold: false })),
      relic: { id: randomRelic(s), price: q.relic, sold: false },
      potions: [0, 1].map(() => ({ id: pick(s.rng, POTIONS).id,
        price: Math.round((45 + s.rng() * 30) * q.factor), sold: false })),
      removePrice: q.remove, removed: false, node,
    };
    s.screen = 'shop';
  }
  return true;
}
// Greed's price, dealt into the deck: a random curse card that will
// bite every time it is held until the mites snip it out.
export function gainCurse(s) {
  const pool = CARDS.filter((c) => isCurse(c));
  const card = pick(s.rng, pool);
  s.deck.push({ id: card.id, up: false });
  s.stats.cursesTaken = (s.stats.cursesTaken || 0) + 1;
  s.log.push(`☠ Curse taken: ${card.name} — ${cardText(card)}`);
  return card;
}
export const cursesInDeck = (s) =>
  s.deck.filter((e) => isCurse(CARDS[e.id])).length;
export function applyEventFx(s, fx) {
  const msgs = [];
  for (const t of fx.split(';')) {
    let m;
    if ((m = t.match(/^heal(\d+)$/))) { s.hp = Math.min(s.maxHp, s.hp + +m[1]); msgs.push(`Heal ${m[1]}`); }
    else if ((m = t.match(/^dmg(\d+)$/))) { s.hp -= +m[1]; msgs.push(`Take ${m[1]} damage`); }
    else if ((m = t.match(/^gold(\d+)$/))) { s.gold += +m[1]; msgs.push(`+${m[1]} gold`); }
    else if ((m = t.match(/^maxhp(\d+)$/))) { s.maxHp += +m[1]; s.hp += +m[1]; msgs.push(`+${m[1]} max HP`); }
    else if ((m = t.match(/^sting(\d+)$/))) { s.stingBonus += +m[1]; msgs.push(`+${m[1]} sting`); }
    else if (t === 'card' || t === 'drawcard') {
      const id = cardChoices(s, 1)[0]; s.deck.push({ id, up: false });
      msgs.push(`Gain ${CARDS[id].name}`);
    } else if (t === 'relic') {
      const id = randomRelic(s); gainRelic(s, id);
      msgs.push(id !== null ? `Gain ${RELICS[id].name}` : 'No relic left');
    } else if (t === 'curse') {
      const card = gainCurse(s);
      msgs.push(`☠ Curse: ${card.name}`);
    } else if (t === 'remove') {
      // A kind removal lifts a curse first, then a starter.
      let i = s.deck.findIndex((e) => isCurse(CARDS[e.id]));
      if (i < 0) i = s.deck.findIndex((e) => CARDS[e.id].rarity === 's');
      if (i >= 0) { msgs.push(`Remove ${CARDS[s.deck[i].id].name}`); s.deck.splice(i, 1); }
    } else if (t === 'upgrade') {
      const i = bestForgeIdx(s);
      if (i >= 0) { forgeCard(s, i); msgs.push(`Forge ${CARDS[s.deck[i].id].name}+`); }
    }
  }
  if (s.hp <= 0) { s.hp = 0; s.screen = 'defeat'; }
  return msgs.join(' · ');
}
export function chooseEvent(s, i) {
  const msg = applyEventFx(s, s.event.choices[i].fx);
  s.log.push(`${s.event.title}: ${msg}`);
  s.event = null;
  if (s.screen !== 'defeat') s.screen = 'map';
  return msg;
}
export const restHeal = (s) =>
  Math.round(s.maxHp * (s.heat >= 6 ? 0.2 : 0.3)) + relicSum(s, 'healRest');
// The wax forge: at a rest node the keeper forges any ONE card they
// choose — +3 to its damage/block/heal numbers for the rest of the
// climb, gold-framed on every face it shows. Choosing is the decision
// (a rare multi-hit gains most); events forge the best candidate.
// Refused for an already-forged card or a bad index, so a misclick
// never burns the rest.
const RARITY_RANK = { s: 0, c: 1, u: 2, r: 3 };
export function bestForgeIdx(s) {
  let best = -1, bestScore = -1;
  s.deck.forEach((e, i) => {
    if (e.up || isCurse(CARDS[e.id])) return;
    const c = CARDS[e.id];
    const hits = (c.fx.match(/x(\d+)/) || [])[1] || 1;
    const score = RARITY_RANK[c.rarity] * 10 + c.cost * 2 + (+hits - 1) * 6;
    if (score > bestScore) { bestScore = score; best = i; }
  });
  return best;
}
export function forgeCard(s, deckIdx) {
  const entry = s.deck[deckIdx];
  if (!entry || entry.up || isCurse(CARDS[entry.id])) return false;
  entry.up = true;
  s.stats.forged = (s.stats.forged || 0) + 1;
  s.log.push(`Forged ${CARDS[entry.id].name}+ at the wax forge.`);
  return true;
}
export const forgedCount = (s) => s.deck.filter((e) => e.up).length;
export function restChoice(s, kind, deckIdx) {
  if (kind === 'heal') s.hp = Math.min(s.maxHp, s.hp + restHeal(s));
  else if (kind === 'upgrade') {
    if (!forgeCard(s, deckIdx ?? bestForgeIdx(s))) return false;
  }
  else if (kind === 'sting') s.stingBonus += 1;
  s.screen = 'map';
  return true;
}
export function leaveShop(s) { s.shop = null; s.screen = 'map'; }

// The mite market's price board, quoted from the same numbers the shop
// charges: relic discounts and the PRICEY COMBS heat curse move every
// tag together, and card removal gets dearer each time it is used, so
// thinning the deck is a priced decision, not a free edit. The map
// prints this quote beside the next market floor, so the gold economy
// is readable before a single shop node is entered.
export function marketQuote(s) {
  const factor = (1 - relicSum(s, 'shopDiscount') / 100) * (s.heat >= 7 ? 1.15 : 1);
  const at = (n) => Math.round(n * factor);
  return {
    factor,
    card: { c: at(55), u: at(90), r: at(150) },
    relic: at(160),
    potionLo: at(45), potionHi: at(75),
    remove: at(75 + 25 * (s.removals || 0)),
  };
}
// Paid deck-thinning: once per market, any one card leaves the deck
// for good. Refused when the purse is short, the service is spent,
// or the deck would fall below five cards (a hand must stay a hand).
export function removeCardAtShop(s, deckIdx) {
  if (!s.shop || s.shop.removed || s.deck.length <= 5) return false;
  const entry = s.deck[deckIdx];
  if (!entry || s.gold < s.shop.removePrice) return false;
  s.gold -= s.shop.removePrice;
  s.shop.removed = true;
  s.removals = (s.removals || 0) + 1;
  s.log.push(`The mites snip ${CARDS[entry.id].name} out of the deck.`);
  s.deck.splice(deckIdx, 1);
  return true;
}

// Greedy robot: plays damage and block, but holds cards when the sting
// out-values playing them — the decision the game is about.
// The robot drinks like a keeper: mend or armour when hurt, and spend
// the sharp bottles (sting, energy, blast) on elites and bosses.
function botPotions(s) {
  const b = s.battle;
  if (!b || b.over) return;
  const kind = b.node.type;
  for (let i = s.potions.length - 1; i >= 0 && s.screen === 'battle'; i--) {
    const p = POTIONS[s.potions[i]];
    const hurt = s.hp < s.maxHp * 0.4;
    const bigFight = kind === 'elite' || kind === 'boss';
    if ((hurt && ['heal', 'block', 'cleanse'].includes(p.fx))
      || (bigFight && ['stingT', 'energy', 'dmgAll', 'str'].includes(p.fx))
      || (b.turn >= 4 && p.fx === 'draw' && b.hand.length <= 2)) usePotion(s, i);
  }
}
export function botBattle(s) {
  let guard = 0;
  while (s.screen === 'battle' && guard++ < 200) {
    botPotions(s);
    if (s.screen !== 'battle') break;
    const b = s.battle;
    const sting = stingOf(s) + b.stingTurn;
    let acted = true;
    while (acted && s.screen === 'battle') {
      acted = false;
      const incoming = b.foes.filter((f) => f.hp > 0)
        .reduce((sum, f) => sum + (intentOf(f) === 'a' ? f.atk : intentOf(f) === 'A' ? f.atk * 1.6 : 0), 0);
      let best = -1, bestScore = 0;
      b.hand.forEach((entry, i) => {
        const c = CARDS[entry.id];
        if (c.cost > b.energy) return;
        let score = 0;
        for (const t of c.fx.split(';')) {
          let m;
          if ((m = t.match(/^d(\d+)(?:x(\d+))?$/))) score += (+m[1]) * +(m[2] || 1);
          else if ((m = t.match(/^all(\d+)$/))) score += +m[1] * b.foes.filter((f) => f.hp > 0).length;
          else if ((m = t.match(/^b(\d+)/))) score += +m[1] * (incoming > b.block ? 0.9 : 0.25);
          else if (/^draw/.test(t)) score += 4;
          else if (/^e\d/.test(t)) score += 5;
          else if (/^sting\d/.test(t)) score += 7;
          else if (/^stingT/.test(t)) score += 3;
          else if (/^heal/.test(t)) score += s.hp < s.maxHp * 0.6 ? 6 : 1;
          else if (/^(str|dex|thorns)/.test(t)) score += 6;
          else if (/^(vuln|weak|venom)/.test(t)) score += 4;
        }
        // Holding the card is worth `sting` damage: only play if better.
        if (score > sting + 1 && score > bestScore) { bestScore = score; best = i; }
      });
      if (best >= 0) acted = playCard(s, best);
    }
    if (s.screen === 'battle') endTurn(s);
  }
}
export function botRun(keeperId, seed, heat = 0) {
  const s = newRun(keeperId, seed, heat);
  let guard = 0;
  while (!['victory', 'defeat'].includes(s.screen) && guard++ < 300) {
    if (s.screen === 'gift') {
      // The robot keeps the gift that bends its build hardest.
      const rank = { sting: 9, relic: 8, snip: 7, forge: 6, rare: 5, draw: 4,
        block: 3, thorns: 3, maxhp: 2, belt: 2, gold: 1, goldcurse: 0 };
      const best = [...s.giftOffers].sort((a, b2) =>
        (rank[GIFTS[b2].fx] || 0) - (rank[GIFTS[a].fx] || 0))[0];
      chooseGift(s, best);
    } else if (s.screen === 'map') {
      const opts = reachable(s);
      if (!opts.length) break;
      const nodes = s.map[s.floor];
      const pref = s.hp < s.maxHp * 0.45 ? ['rest', 'treasure', 'event', 'shop', 'battle', 'elite', 'boss']
        : ['elite', 'treasure', 'battle', 'event', 'shop', 'rest', 'boss'];
      const choice = opts.sort((a, b2) => pref.indexOf(nodes[a].type) - pref.indexOf(nodes[b2].type))[0];
      enterNode(s, choice);
    } else if (s.screen === 'battle') botBattle(s);
    else if (s.screen === 'reward') takeReward(s, s.reward.choices[0] ?? null);
    else if (s.screen === 'event') chooseEvent(s, s.hp < s.maxHp * 0.5 ? 0 : 1);
    else if (s.screen === 'rest') restChoice(s, s.hp < s.maxHp * 0.65 ? 'heal' : 'upgrade');
    else if (s.screen === 'shop') {
      const bottle = (s.shop.potions || []).find((c) => !c.sold && c.price <= s.gold);
      if (bottle && s.potions.length < POTION_SLOTS) {
        s.gold -= bottle.price; bottle.sold = true; gainPotion(s, bottle.id);
      }
      const item = s.shop.cards.find((c) => !c.sold && c.price <= s.gold);
      if (item) { s.gold -= item.price; item.sold = true; s.deck.push({ id: item.id, up: false }); }
      // A rich keeper thins the deck: snip a curse first, then a
      // starter, when the purse still holds a card's worth of gold
      // after paying the mites.
      let snip = s.deck.findIndex((e) => isCurse(CARDS[e.id]));
      if (snip < 0) snip = s.deck.findIndex((e) => CARDS[e.id].rarity === 's');
      if (snip >= 0 && s.gold >= s.shop.removePrice + 55) removeCardAtShop(s, snip);
      leaveShop(s);
    } else break;
  }
  return s;
}

// The deck, auditable: composition read straight off the live deck —
// cost curve, type and rarity counts, forged and curse tallies, mean
// cost of the playable cards. The deck viewer and the reward ledger
// both print this, so the build a player drafted can be inspected
// before the next pick, not remembered.
export function deckStats(s) {
  const curve = [0, 0, 0, 0];
  const types = { A: 0, S: 0, P: 0, X: 0 };
  const rarities = { s: 0, c: 0, u: 0, r: 0, x: 0 };
  let costSum = 0, playable = 0, forged = 0;
  for (const e of s.deck) {
    const c = CARDS[e.id];
    types[c.type]++; rarities[c.rarity]++;
    if (e.up) forged++;
    if (!isCurse(c)) { curve[Math.min(3, c.cost)]++; costSum += c.cost; playable++; }
  }
  return { size: s.deck.length, curve, types, rarities, forged,
    curses: rarities.x, avgCost: playable ? costSum / playable : 0 };
}

// --- Save & continue: the whole climb in one checksummed string.
// Everything in the state is plain data except the rng closure and
// the keeper record, so the save stores the keeper's id and the rng
// call count; restore rebuilds both and fast-forwards the seeded
// stream. A corrupted or hand-edited save fails the checksum and is
// refused whole — never half-loaded into a broken climb.
export const SAVE_VERSION = 1;
const SAVE_SCREENS = ['gift', 'map', 'battle', 'reward', 'event', 'rest', 'shop'];
function saveChecksum(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}
export function serializeRun(s) {
  if (!s || !SAVE_SCREENS.includes(s.screen)) return null;
  const { rng, keeper, ...rest } = s;
  const payload = JSON.stringify({ ...rest, keeperId: keeper.id });
  return JSON.stringify({ v: SAVE_VERSION, sum: saveChecksum(payload), payload });
}
export function restoreRun(text) {
  try {
    const box = JSON.parse(text);
    if (!box || box.v !== SAVE_VERSION || typeof box.payload !== 'string') return null;
    if (saveChecksum(box.payload) !== box.sum) return null;
    const s = JSON.parse(box.payload);
    if (!KEEPERS[s.keeperId] || !SAVE_SCREENS.includes(s.screen)) return null;
    if (!Array.isArray(s.deck) || !Array.isArray(s.map) || s.map.length !== 15) return null;
    s.keeper = KEEPERS[s.keeperId];
    delete s.keeperId;
    s.rng = countedRng(s);
    return s;
  } catch { return null; }
}
// What the title screen prints on the CONTINUE plate, read off the
// save itself so the offer can never promise a different climb.
export function saveMeta(text) {
  const s = restoreRun(text);
  if (!s) return null;
  return { keeper: s.keeper.name, icon: s.keeper.icon, role: s.keeper.role,
    floor: Math.max(1, s.floor), hp: s.hp, maxHp: s.maxHp, gold: s.gold,
    heat: s.heat || 0, deck: s.deck.length, relics: s.relics.length,
    screen: s.screen, seed: s.seed, score: runScore(s) };
}

// --- The run ledger: one score and grade for the whole climb. Floors and
// the final win dominate, sting volume is the signature term, and the
// deck/relic/gold economy counts for the rest. The same score shows live
// on the reward screen as grade pace, then settles on the end panel.
export function runScore(s) {
  const t = s.stats;
  return s.floor * 400 + t.battles * 120 + t.foesDown * 90
    + t.stings * 6 + t.stingDamage * 2 + t.cardsPlayed * 4
    + s.relics.length * 180 + s.deck.length * 25 + s.gold * 2
    + (s.potions ? s.potions.length : 0) * 40 + (t.potionsUsed || 0) * 30
    + (t.forged || 0) * 120 - cursesInDeck(s) * 150
    + Math.max(0, s.hp) * 15 + (s.screen === 'victory' ? 3000 : 0)
    + (s.heat || 0) * 400;
}
export function runGrade(score) {
  if (score >= 16000) return 'S';
  if (score >= 12000) return 'A';
  if (score >= 8500) return 'B';
  if (score >= 5500) return 'C';
  return 'D';
}
// Trophies read the same ledger the score does — every condition is a
// threshold over live run state, evaluated fresh, never stored flags
// that could drift from the climb they honour.
function trophyMetric(s, metric) {
  const t = s.stats;
  const values = {
    stings: t.stings, stingDamage: t.stingDamage, foesDown: t.foesDown,
    battles: t.battles, floor: s.floor, relics: s.relics.length,
    deck: s.deck.length, gold: s.gold, potionsUsed: t.potionsUsed || 0,
    forged: t.forged || 0, heat: s.heat || 0, stingValue: stingOf(s),
    untouched: s.floor >= 5 && s.hp >= s.maxHp ? 1 : 0,
    score: runScore(s), victory: s.screen === 'victory' ? 1 : 0,
    hotVictory: s.screen === 'victory' && (s.heat || 0) >= 5 ? 1 : 0,
  };
  return values[metric] ?? 0;
}
export function achievementsOf(s) {
  return ACHIEVEMENTS.map((a) => {
    const value = trophyMetric(s, a.metric);
    return { ...a, value, done: value >= a.target };
  });
}
export const trophyCount = (s) => achievementsOf(s).filter((a) => a.done).length;

export function shareLine(s) {
  const score = runScore(s);
  const fate = s.screen === 'victory' ? 'saved the Last Hive'
    : s.screen === 'defeat' ? `fell on floor ${s.floor}` : `reached floor ${s.floor}`;
  return `STINGKEEPER · ${s.keeper.name} ${fate} · ${score.toLocaleString('en-US')} pts`
    + ` · grade ${runGrade(score)} · HIVE HEAT ${s.heat || 0}/10`
    + (s.gift !== null && s.gift !== undefined ? ` · 🎁 ${GIFTS[s.gift].name}` : '')
    + ` · 🏆 ${trophyCount(s)}/${ACHIEVEMENTS.length} trophies`
    + ` · ${s.stats.stings} stings for ${s.stats.stingDamage}`
    + ` · seed ${s.seed} — hold your hand, leftover cards sting`;
}
