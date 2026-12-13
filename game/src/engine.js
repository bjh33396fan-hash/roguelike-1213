// ROLE: the whole game rules — seeded runs, the 15-floor honeycomb map,
// battles with shown intents, and the sting rule that defines STINGKEEPER:
// when you end your turn, every card left in your hand stings a foe for your
// sting value before it is discarded. Holding cards is an attack. Pure
// logic, no DOM, so the same engine drives the page and the test robot.
// Every run also keeps a ledger — battles, foes down, stings and sting
// damage — scored into one number and an S–D grade, so a finished run
// settles into a result worth sharing, seed included.

import { KEEPERS, CARDS, FOES, RELICS, EVENTS, cardByName } from './data.js';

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
    floors.push(types.map((type, i) => ({ floor: f, act, type, i, edges: [], done: false })));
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

export function newRun(keeperId, seed) {
  const keeper = KEEPERS[keeperId];
  const rng = mulberry32(seed);
  const s = {
    seed, rngState: seed, keeper, hp: keeper.hp, maxHp: keeper.hp, gold: 99,
    deck: keeper.deck.map((name) => ({ id: cardByName(name).id, up: false })),
    relics: [], stingBonus: 0, floor: 0, pos: -1, screen: 'map',
    map: genMap(rng), battle: null, reward: null, event: null, shop: null,
    log: [`${keeper.name} enters the hive. Hold your hand — leftover cards sting.`],
    stats: { battles: 0, foesDown: 0, stings: 0, stingDamage: 0, cardsPlayed: 0 },
  };
  s.rng = rng;
  return s;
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
  return chosen.map((f) => {
    const scale = 1 + (node.floor - 1) * 0.03;
    const hp = Math.round(f.hp * scale * (count === 3 ? 0.62 : count === 2 ? 0.8 : 1));
    return { ...f, atk: Math.max(4, Math.round(f.atk * 0.82)), hp, maxHp: hp, block: 0, vuln: 0, weak: 0, venom: relicSum(s, 'venomStart'),
      str: 0, turn: Math.floor(s.rng() * f.pattern.length) };
  });
}
export const intentOf = (foe) => foe.pattern[foe.turn % foe.pattern.length];
export function intentText(foe) {
  const k = intentOf(foe);
  const dmg = Math.max(1, Math.round((foe.atk + foe.str) * (foe.weak > 0 ? 0.75 : 1)));
  if (k === 'a') return { icon: '⚔', label: `ATK ${dmg}`, kind: 'atk' };
  if (k === 'A') return { icon: '⚔', label: `ATK ${Math.round(dmg * 1.6)}`, kind: 'atk' };
  if (k === 'd') return { icon: '⛨', label: `SHIELD ${Math.round(foe.atk * 1.4)}`, kind: 'def' };
  if (k === 'b') return { icon: '▲', label: 'BUFF +2 STR', kind: 'buff' };
  if (k === 'v') return { icon: '☣', label: 'VENOM 3', kind: 'venom' };
  return { icon: '▼', label: 'WEAKEN', kind: 'weak' };
}

export function startBattle(s, node) {
  const b = {
    node, foes: foeFor(s, node), turn: 1, energy: s.keeper.energy,
    drawPile: shuffle(s.rng, s.deck), hand: [], discard: [], exhausted: [],
    block: (s.keeper.id === 1 ? 8 : 0) + relicSum(s, 'blockStart'),
    str: relicSum(s, 'str'), dex: relicSum(s, 'dex'), thorns: relicSum(s, 'thorns'),
    stingTurn: relicSum(s, 'stingTurn1'), weak: 0, venom: 0, target: 0, over: false,
    lastSting: null,
  };
  s.battle = b; s.screen = 'battle'; s.stats.battles++;
  b.energy += relicSum(s, 'energyFirst');
  drawCards(s, (s.keeper.id === 2 ? 6 : 5) + relicSum(s, 'drawFirst'));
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
function hurtFoe(s, foe, raw) {
  let dmg = Math.max(0, Math.round(raw * (foe.vuln > 0 ? 1.5 : 1)));
  const blocked = Math.min(foe.block, dmg);
  foe.block -= blocked; dmg -= blocked; foe.hp -= dmg;
  return dmg;
}
function hurtPlayer(s, raw) {
  const b = s.battle;
  let dmg = Math.max(0, Math.round(raw * (b.weak > 0 ? 0.75 : 1)));
  const blocked = Math.min(b.block, dmg);
  b.block -= blocked; dmg -= blocked; s.hp -= dmg;
  return dmg;
}

export function cardText(card, up = false) {
  const bump = up ? 3 : 0;
  return card.fx.split(';').map((t) => {
    let m;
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
  if (card.cost > b.energy) return false;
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
    else if ((m = t.match(/^vuln(\d+)$/))) b.foes[ti].vuln += +m[1];
    else if ((m = t.match(/^weak(\d+)$/))) b.foes[ti].weak += +m[1];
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
  // THE STING: every card left in hand stings before it leaves.
  const sting = stingOf(s) + b.stingTurn;
  const leftovers = [...b.hand];
  let total = 0;
  for (const entry of leftovers) {
    const alive = b.foes.filter((f) => f.hp > 0);
    if (!alive.length) break;
    const target = alive.reduce((a, f) => (f.hp < a.hp ? f : a));
    total += hurtFoe(s, target, sting);
    s.stats.stings++;
  }
  s.stats.stingDamage += total;
  b.lastSting = { cards: leftovers.length, each: sting, total };
  if (leftovers.length) s.log.push(`STING ×${leftovers.length} → ${total} damage from held cards.`);
  b.hand = leftovers.filter((e) => CARDS[e.id].fx.split(';').includes('keep'));
  b.discard.push(...leftovers.filter((e) => !CARDS[e.id].fx.split(';').includes('keep')));
  if (checkBattleEnd(s)) return;
  // Foes act on the intents they showed.
  for (const foe of b.foes) {
    if (foe.hp <= 0) continue;
    if (foe.venom > 0) { foe.hp -= foe.venom; foe.venom = Math.max(0, foe.venom - 1); }
    if (foe.hp <= 0) continue;
    const k = intentOf(foe);
    if (k === 'a' || k === 'A') {
      const raw = (foe.atk + foe.str) * (k === 'A' ? 1.6 : 1);
      hurtPlayer(s, raw);
      if (b.thorns > 0) foe.hp -= b.thorns;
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
  b.turn++; b.energy = s.keeper.energy; b.block = 0; b.stingTurn = 0;
  b.weak = Math.max(0, b.weak - 1);
  drawCards(s, s.keeper.id === 2 ? 6 : 5);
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
    relic: (node.type === 'elite' || node.type === 'boss') ? randomRelic(s) : null, node };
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
export function takeReward(s, cardId) {
  if (s.reward?.relic !== null && s.reward?.relic !== undefined) gainRelic(s, s.reward.relic);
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
    const disc = 1 - relicSum(s, 'shopDiscount') / 100;
    s.shop = {
      cards: cardChoices(s, 4).map((id) => ({ id, price: Math.round((CARDS[id].rarity === 'r' ? 150 : CARDS[id].rarity === 'u' ? 90 : 55) * disc), sold: false })),
      relic: { id: randomRelic(s), price: Math.round(160 * disc), sold: false },
      removePrice: Math.round(75 * disc), removed: false, node,
    };
    s.screen = 'shop';
  }
  return true;
}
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
    } else if (t === 'remove') {
      const i = s.deck.findIndex((e) => CARDS[e.id].rarity === 's');
      if (i >= 0) { msgs.push(`Remove ${CARDS[s.deck[i].id].name}`); s.deck.splice(i, 1); }
    } else if (t === 'upgrade') {
      const e = s.deck.find((x) => !x.up);
      if (e) { e.up = true; msgs.push(`Upgrade ${CARDS[e.id].name}`); }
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
export function restChoice(s, kind) {
  if (kind === 'heal') s.hp = Math.min(s.maxHp, s.hp + Math.round(s.maxHp * 0.3) + relicSum(s, 'healRest'));
  else if (kind === 'upgrade') { const e = s.deck.find((x) => !x.up); if (e) e.up = true; }
  else if (kind === 'sting') s.stingBonus += 1;
  s.screen = 'map';
}
export function leaveShop(s) { s.shop = null; s.screen = 'map'; }

// Greedy robot: plays damage and block, but holds cards when the sting
// out-values playing them — the decision the game is about.
export function botBattle(s) {
  let guard = 0;
  while (s.screen === 'battle' && guard++ < 200) {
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
export function botRun(keeperId, seed) {
  const s = newRun(keeperId, seed);
  let guard = 0;
  while (!['victory', 'defeat'].includes(s.screen) && guard++ < 300) {
    if (s.screen === 'map') {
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
      const item = s.shop.cards.find((c) => !c.sold && c.price <= s.gold);
      if (item) { s.gold -= item.price; item.sold = true; s.deck.push({ id: item.id, up: false }); }
      leaveShop(s);
    } else break;
  }
  return s;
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
    + Math.max(0, s.hp) * 15 + (s.screen === 'victory' ? 3000 : 0);
}
export function runGrade(score) {
  if (score >= 16000) return 'S';
  if (score >= 12000) return 'A';
  if (score >= 8500) return 'B';
  if (score >= 5500) return 'C';
  return 'D';
}
export function shareLine(s) {
  const score = runScore(s);
  const fate = s.screen === 'victory' ? 'saved the Last Hive'
    : s.screen === 'defeat' ? `fell on floor ${s.floor}` : `reached floor ${s.floor}`;
  return `STINGKEEPER · ${s.keeper.name} ${fate} · ${score.toLocaleString('en-US')} pts`
    + ` · grade ${runGrade(score)} · ${s.stats.stings} stings for ${s.stats.stingDamage}`
    + ` · seed ${s.seed} — hold your hand, leftover cards sting`;
}
