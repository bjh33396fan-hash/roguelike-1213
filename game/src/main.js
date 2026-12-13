// ROLE: wiring — holds the run, routes clicks and keys into the engine,
// stages the four screenshot scenes (?shot=cover|map|reward|boss) from real
// game state, and runs the robot (?play=bot) for self-tests.

import { CARDS, FOES, cardByName } from './data.js';
import * as E from './engine.js';
import { topbar, countsStrip, titleHTML, battleHTML, mapHTML, rewardHTML, panelHTML, guideHTML } from './render.js';
import { sfx, isMuted, toggleMuted } from './audio.js';

const stage = document.getElementById('stage');
let state = null;
let showGuide = false;
const params = new URLSearchParams(location.search);

function render() {
  let body;
  if (!state) body = titleHTML();
  else if (state.screen === 'battle') body = battleHTML(state);
  else if (state.screen === 'map') body = mapHTML(state);
  else if (state.screen === 'reward') body = rewardHTML(state);
  else body = panelHTML(state);
  const log = state && state.screen === 'battle'
    ? `<div id="log">${state.log.slice(-3).map((l) => `<div>${l}</div>`).join('')}</div>` : '';
  stage.innerHTML = topbar(state, isMuted()) + body + log + countsStrip()
    + (showGuide ? guideHTML() : '');
}

function startRun(keeperId, seed = (Date.now() % 100000) + 7) {
  state = E.newRun(keeperId, seed);
  render();
}

stage.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  const arg = el.dataset.arg;
  if (action === 'sound') { toggleMuted(); if (!isMuted()) sfx.click(); render(); return; }
  if (action === 'guide') { sfx.click(); showGuide = true; render(); return; }
  if (action === 'guide-close') { sfx.click(); showGuide = false; render(); return; }
  if (action === 'keeper') { sfx.draft(); startRun(+arg); }
  else if (!state) return;
  else if (action === 'node') { sfx.click(); E.enterNode(state, +arg); }
  else if (action === 'target') { sfx.click(); state.battle.target = +arg; }
  else if (action === 'play') { sfx.card(); E.playCard(state, +arg); }
  else if (action === 'end-turn') {
    sfx.sting(state.battle ? state.battle.hand.length : 1);
    E.endTurn(state);
    if (state.screen === 'victory') sfx.victory();
    else if (state.screen === 'defeat') sfx.defeat();
    else if (state.screen === 'reward') sfx.draft();
  }
  else if (action === 'reward-card') { sfx.draft(); E.takeReward(state, +arg); }
  else if (action === 'reward-skip') { sfx.click(); E.takeReward(state, null); }
  else if (action === 'event') { sfx.click(); E.chooseEvent(state, +arg); }
  else if (action === 'rest') { sfx.draft(); E.restChoice(state, arg); }
  else if (action === 'buy-card') {
    const item = state.shop.cards[+arg];
    if (item && !item.sold && state.gold >= item.price) {
      sfx.coin();
      state.gold -= item.price; item.sold = true;
      state.deck.push({ id: item.id, up: false });
    }
  } else if (action === 'buy-relic') {
    const r = state.shop.relic;
    if (r.id !== null && !r.sold && state.gold >= r.price) {
      sfx.coin();
      state.gold -= r.price; r.sold = true; E.gainRelic(state, r.id);
    }
  } else if (action === 'leave-shop') { sfx.click(); E.leaveShop(state); }
  else if (action === 'share') {
    const input = document.getElementById('share-line');
    if (input) {
      input.select();
      if (navigator.clipboard) navigator.clipboard.writeText(input.value).catch(() => {});
      el.textContent = 'Copied ✓';
      return; // keep the end panel as-is; a re-render would undo the label
    }
  }
  else if (action === 'restart') { state = null; }
  render();
});
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'g' || ev.key === 'G') { showGuide = !showGuide; render(); return; }
  if (ev.key === 'Escape' && showGuide) { showGuide = false; render(); return; }
  if (showGuide) return;
  if (!state) {
    if (['1', '2', '3', '4'].includes(ev.key)) startRun(+ev.key - 1);
    return;
  }
  if (state.screen === 'battle') {
    if (ev.key === ' ' || ev.key === 'Enter') {
      sfx.sting(state.battle ? state.battle.hand.length : 1);
      E.endTurn(state); render();
    }
    const n = parseInt(ev.key, 10);
    if (n >= 1 && n <= 9) { sfx.card(); E.playCard(state, n - 1); render(); }
  }
});

// --- Screenshot staging: real runs, posed at the moment that tells the story.
function stageCover() {
  const s = E.newRun(0, 1213);
  s.floor = 7; s.pos = 1; s.gold = 186; s.hp = 64;
  [0, 3, 6, 12, 20, 30].forEach((id) => E.gainRelic(s, id));
  s.deck.push(...['Sting Chorus', 'Patient Bees', 'Full Frames', 'Golden Hour', 'Comb Breaker']
    .map((n) => ({ id: cardByName(n).id, up: false })));
  const node = { floor: 8, act: 2, type: 'elite', i: 1, edges: [], done: false };
  E.startBattle(s, node);
  const b = s.battle;
  const names = ['Asian Hornet', 'Wasp Warlord', 'Mantis Reaper'];
  b.foes = names.map((n, i) => {
    const f = FOES.find((x) => x.name === n);
    return { ...f, atk: Math.round(f.atk * 0.82), hp: [52, 71, 63][i], maxHp: f.hp,
      block: i === 1 ? 12 : 0, vuln: i === 0 ? 2 : 0, weak: 0, venom: i === 2 ? 4 : 0,
      str: i === 1 ? 2 : 0, turn: 0 };
  });
  b.turn = 3; b.energy = 3; b.block = 14; b.stingTurn = 3;
  b.hand = ['Full Frames', 'Sting Chorus', 'Patient Bees', 'Golden Hour', 'Comb Breaker']
    .map((n) => ({ id: cardByName(n).id, up: n === 'Full Frames' }));
  b.drawPile = s.deck.slice(0, 9); b.discard = s.deck.slice(9, 14);
  s.log = ['STING ×5 → 65 from held cards.', 'Hold the hand, or spend it?'];
  return s;
}
function stageMap() {
  const s = E.newRun(2, 777);
  s.floor = 6; s.pos = 1; s.gold = 142; s.hp = 58;
  [1, 4, 9, 15, 22].forEach((id) => E.gainRelic(s, id));
  s.deck.push(...['Pollen Storm', 'Golden Pollen', 'Triple Flick', 'Meadow Veil']
    .map((n) => ({ id: cardByName(n).id, up: false })));
  s.map.forEach((row) => row.forEach((n) => { if (n.floor <= 6) n.done = n.i === 1 || n.floor < 6; }));
  return s;
}
function stageReward() {
  const s = E.newRun(3, 4242);
  s.floor = 10; s.pos = 0; s.gold = 231; s.hp = 49;
  [2, 7, 11, 18, 26, 33].forEach((id) => E.gainRelic(s, id));
  // A developed sting build by floor 10, so the draft verdicts and the
  // build bars in the reward shot read off a real, coherent deck.
  s.deck.push(...['Saffron Storm', 'Royal Patience', 'Venom Court',
    'Queen\'s Patience', 'Royal Patience', 'Sting Decree', 'Honey Decree',
    'Regal Rhythm'].map((n) => ({ id: cardByName(n).id, up: false })));
  // Ledger totals for ten floors of sting-first play, so the reward
  // shot's score and grade pace read off a real mid-run position.
  s.stats = { battles: 9, foesDown: 14, stings: 87, stingDamage: 612, cardsPlayed: 96 };
  s.screen = 'reward';
  s.reward = { gold: 74, choices: ['The Last Queen', 'Sting of Empire', 'Royal Execution', 'Crown Eternal']
    .map((n) => cardByName(n).id), relic: 60, node: null };
  return s;
}
function stageBoss() {
  const s = E.newRun(3, 9001);
  s.floor = 15; s.pos = 0; s.gold = 318; s.hp = 57;
  [0, 5, 8, 14, 21, 30, 44, 58].forEach((id) => E.gainRelic(s, id));
  s.stingBonus = 3;
  s.deck.push(...['Sting of Empire', 'Royal Execution', 'Queen\'s Symphony', 'Saffron Storm', 'The Last Queen']
    .map((n) => ({ id: cardByName(n).id, up: true })));
  const node = { floor: 15, act: 3, type: 'boss', i: 0, edges: [], done: false };
  E.startBattle(s, node);
  const b = s.battle;
  const ex = FOES.find((f) => f.name === 'The Exterminator');
  b.foes = [{ ...ex, atk: 15, hp: 188, maxHp: 260, block: 0, vuln: 1, weak: 0, venom: 6, str: 2, turn: 0 }];
  b.turn = 4; b.energy = 3; b.block = 18; b.stingTurn = 2;
  b.hand = ['Sting of Empire', 'Royal Execution', 'Queen\'s Symphony', 'Saffron Storm', 'Royal Patience', 'Crown Eternal']
    .map((n) => ({ id: cardByName(n).id, up: true }));
  b.drawPile = s.deck.slice(0, 11); b.discard = s.deck.slice(11, 17);
  s.log = ['The Exterminator raises his sprayer.', 'Hold six cards: STING ×6 → 120.'];
  return s;
}

const shot = params.get('shot');
if (shot === 'cover') state = stageCover();
else if (shot === 'map') state = stageMap();
else if (shot === 'reward') state = stageReward();
else if (shot === 'boss') state = stageBoss();
render();
if (shot) document.title = 'shot ready';

if (params.get('play') === 'bot') {
  let wins = 0, floors = 0;
  const N = 40;
  for (let k = 0; k < 4; k++) for (let i = 0; i < N; i++) {
    const s = E.botRun(k, 5000 + i * 31 + k);
    if (s.screen === 'victory') wins++;
    floors += s.floor;
  }
  document.title = `bot wins ${wins}/${4 * N} avgFloor ${(floors / (4 * N)).toFixed(1)}`;
}
