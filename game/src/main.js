// ROLE: wiring — holds the run, routes clicks, the full keyboard map
// and a gamepad into the engine through one action dispatch, autosaves
// the climb to localStorage after every action so CONTINUE resumes it
// exactly (mid-battle included), stages the four screenshot scenes
// (?shot=cover|map|reward|boss) from real game state, and runs the
// robot (?play=bot) for self-tests. Every screen is playable without
// a mouse: digits pick cards, gifts, draft picks, map nodes and panel
// choices, Q/E cycle the target, Z/X/C drink the belt, Space ends the
// turn, arrows set HIVE HEAT, M mutes; a pad's d-pad or stick moves a
// gold focus ring over every actionable element, A confirms, B backs
// out or skips, X/Y open deck and guide, LB/RB cycle targets (or heat
// on the title), Start ends the turn, Select mutes.

import { CARDS, FOES, POTIONS, MUTATIONS, GIFTS, cardByName } from './data.js';
const mutationByName = (name) => MUTATIONS.find((m) => m.name === name).id;
const giftByName = (name) => GIFTS.find((g) => g.name === name).id;
const potionByName = (name) => POTIONS.find((p) => p.name === name).id;
import * as E from './engine.js';
import { topbar, countsStrip, titleHTML, giftHTML, battleHTML, mapHTML, rewardHTML, panelHTML, guideHTML, deckHTML } from './render.js';
import { sfx, isMuted, toggleMuted } from './audio.js';

const stage = document.getElementById('stage');
let state = null;
let showGuide = false;
let showDeck = false;
let selectedHeat = 0;
const params = new URLSearchParams(location.search);

// Save & continue: one checksummed autosave, rewritten after every
// action and cleared when the climb ends. Screenshot staging never
// touches it, so a posed scene can never overwrite a real climb.
const SAVE_KEY = 'stingkeeper-save-v1';
const readSave = () => { try { return localStorage.getItem(SAVE_KEY); } catch { return null; } };
const writeSave = (text) => { try {
  if (text) localStorage.setItem(SAVE_KEY, text); else localStorage.removeItem(SAVE_KEY);
} catch { /* private mode: the climb simply does not persist */ } };
function autosave() {
  if (params.get('shot') || !state) return;
  if (state.screen === 'victory' || state.screen === 'defeat') writeSave(null);
  else writeSave(E.serializeRun(state));
}
function continueRun() {
  const restored = E.restoreRun(readSave() || '');
  if (!restored) { writeSave(null); return false; }
  state = restored;
  selectedHeat = state.heat || 0;
  return true;
}

function render() {
  let body;
  if (!state) body = titleHTML(selectedHeat, E.saveMeta(readSave() || ''));
  else if (state.screen === 'gift') body = giftHTML(state);
  else if (state.screen === 'battle') body = battleHTML(state);
  else if (state.screen === 'map') body = mapHTML(state);
  else if (state.screen === 'reward') body = rewardHTML(state);
  else body = panelHTML(state);
  // Gen 42 subtraction: no log box over the battle — everything it
  // repeated (sting total, curse bites) already rides the banner
  // and END TURN, bigger. The cast gets the room back.
  stage.innerHTML = topbar(state, isMuted()) + body + countsStrip(state)
    + (showGuide ? guideHTML(state) : '')
    + (showDeck && state ? deckHTML(state) : '');
  padPaint();
  autosave();
}

function startRun(keeperId, seed = (Date.now() % 100000) + 7) {
  state = E.newRun(keeperId, seed, selectedHeat);
  render();
}

// One dispatch for mouse, keyboard and gamepad: every input route
// lands here, so a key or pad press can never drift from a click.
function doAction(action, arg, el = null) {
  if (action === 'sound') { toggleMuted(); if (!isMuted()) sfx.click(); render(); return; }
  if (action === 'guide') { sfx.click(); showGuide = true; render(); return; }
  if (action === 'guide-close') { sfx.click(); showGuide = false; render(); return; }
  if (action === 'deck') { sfx.click(); showDeck = true; render(); return; }
  if (action === 'deck-close') { sfx.click(); showDeck = false; render(); return; }
  if (action === 'heat') { sfx.click(); selectedHeat = +arg; render(); return; }
  if (action === 'continue') { if (continueRun()) sfx.draft(); else sfx.click(); render(); return; }
  if (action === 'erase-save') { sfx.click(); writeSave(null); render(); return; }
  if (action === 'keeper') { sfx.draft(); startRun(+arg); }
  else if (!state) return;
  else if (action === 'gift') { if (E.chooseGift(state, +arg)) sfx.coin(); else sfx.click(); }
  else if (action === 'node') { sfx.click(); E.enterNode(state, +arg); }
  else if (action === 'target') { sfx.click(); state.battle.target = +arg; }
  else if (action === 'potion') {
    if (E.usePotion(state, +arg)) {
      sfx.coin();
      if (state.screen === 'victory') sfx.victory();
      else if (state.screen === 'reward') sfx.draft();
    } else sfx.click();
  }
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
  else if (action === 'forge') {
    if (E.restChoice(state, 'upgrade', +arg)) sfx.coin(); else sfx.click();
  }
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
  } else if (action === 'buy-potion') {
    const item = (state.shop.potions || [])[+arg];
    if (item && !item.sold && state.gold >= item.price && state.potions.length < 3) {
      sfx.coin();
      state.gold -= item.price; item.sold = true;
      E.gainPotion(state, item.id);
    }
  } else if (action === 'remove-card') {
    if (E.removeCardAtShop(state, +arg)) sfx.coin(); else sfx.click();
  } else if (action === 'leave-shop') { sfx.click(); E.leaveShop(state); }
  else if (action === 'share') {
    const input = document.getElementById('share-line');
    if (input) {
      input.select();
      if (navigator.clipboard) navigator.clipboard.writeText(input.value).catch(() => {});
      if (el) el.textContent = 'Copied ✓';
      return; // keep the end panel as-is; a re-render would undo the label
    }
  }
  else if (action === 'restart') { state = null; writeSave(null); }
  render();
}
stage.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-action]');
  if (el && !el.disabled) doAction(el.dataset.action, el.dataset.arg, el);
});

// --- Full keyboard: every screen playable without a mouse. Digits
// pick whatever the screen deals face-up (hand, gifts, draft, map
// nodes, panel choices — the badges printed on cards and nodes say
// which), Q/E cycle the target, Z/X/C drink the belt left to right.
function cycleTarget(dir) {
  if (!state || state.screen !== 'battle') return;
  const alive = state.battle.foes.map((f, i) => (f.hp > 0 ? i : -1)).filter((i) => i >= 0);
  if (!alive.length) return;
  const at = Math.max(0, alive.indexOf(state.battle.target));
  doAction('target', alive[(at + dir + alive.length) % alive.length]);
}
function reachableNodes() {
  if (!state || state.screen !== 'map') return [];
  // Same order the map badges print: the engine's reachable list.
  return E.reachable(state);
}
document.addEventListener('keydown', (ev) => {
  const key = ev.key.length === 1 ? ev.key.toLowerCase() : ev.key;
  if (key === 'g' || key === '?') { showGuide = !showGuide; render(); return; }
  if (key === 'd' && state) { showDeck = !showDeck; render(); return; }
  if (key === 'm') { doAction('sound'); return; }
  if (key === 'Escape' && (showGuide || showDeck)) { showGuide = false; showDeck = false; render(); return; }
  if (showGuide || showDeck) return;
  const digit = /^[1-9]$/.test(key) ? +key : 0;
  if (!state) {
    if (key === 'c') { doAction('continue'); return; }
    if (key === 'ArrowLeft' || key === '-') { doAction('heat', Math.max(0, selectedHeat - 1)); return; }
    if (key === 'ArrowRight' || key === '+' || key === '=') { doAction('heat', Math.min(10, selectedHeat + 1)); return; }
    if (digit >= 1 && digit <= 4) doAction('keeper', digit - 1);
    return;
  }
  if (state.screen === 'gift') {
    if (digit >= 1 && digit <= 3) doAction('gift', state.giftOffers[digit - 1]);
    return;
  }
  if (state.screen === 'battle') {
    if (key === ' ' || key === 'Enter') { ev.preventDefault(); doAction('end-turn'); return; }
    if (key === 'q' || (key === 'Tab' && ev.shiftKey)) { ev.preventDefault(); cycleTarget(-1); return; }
    if (key === 'e' || key === 'Tab') { ev.preventDefault(); cycleTarget(1); return; }
    const belt = { z: 0, x: 1, c: 2 }[key];
    if (belt !== undefined) { doAction('potion', belt); return; }
    if (digit) doAction('play', digit - 1);
    return;
  }
  if (state.screen === 'map') {
    const reach = reachableNodes();
    if (digit && digit <= reach.length) doAction('node', reach[digit - 1]);
    return;
  }
  if (state.screen === 'reward') {
    if (key === 's' || key === '0') { doAction('reward-skip'); return; }
    if (digit && digit <= state.reward.choices.length) doAction('reward-card', state.reward.choices[digit - 1]);
    return;
  }
  // Event, rest, shop and end panels: digits take the nth choice the
  // panel deals, in reading order (the pad focus covers the rest).
  if (digit) {
    const choices = [...stage.querySelectorAll('.panel [data-action]:not([disabled])')];
    const el = choices[digit - 1];
    if (el) doAction(el.dataset.action, el.dataset.arg, el);
  }
});

// --- Gamepad: a gold focus ring over every actionable element.
// D-pad / left stick move it spatially, A confirms through the same
// dispatch as a click, B backs out (closes overlays, skips a draft),
// X deck, Y guide, LB/RB cycle the battle target (HIVE HEAT on the
// title), Start ends the turn, Select mutes. The ring only appears
// once a pad is actually used, so mouse play never sees it.
let padActive = false;
let padKey = null;
const padPrev = new Map();
let padNextMove = 0;
function padFocusables() {
  return [...stage.querySelectorAll('[data-action]:not([disabled])')]
    .filter((el) => el.getClientRects().length);
}
function padPaint() {
  if (!padActive) return;
  const els = padFocusables();
  if (!els.length) return;
  let el = els.find((e) => `${e.dataset.action}|${e.dataset.arg}` === padKey);
  if (!el) { el = els[0]; padKey = `${el.dataset.action}|${el.dataset.arg}`; }
  els.forEach((e) => e.classList.toggle('pad-focus', e === el));
}
function padMove(dx, dy) {
  const els = padFocusables();
  const cur = els.find((e) => `${e.dataset.action}|${e.dataset.arg}` === padKey) || els[0];
  if (!cur) return;
  const c = cur.getBoundingClientRect();
  const cx = c.left + c.width / 2, cy = c.top + c.height / 2;
  let best = null, bestScore = Infinity;
  for (const el of els) {
    if (el === cur) continue;
    const r = el.getBoundingClientRect();
    const vx = r.left + r.width / 2 - cx, vy = r.top + r.height / 2 - cy;
    const along = vx * dx + vy * dy;
    if (along <= 4) continue;
    const score = along + Math.abs(vx * dy - vy * dx) * 2.5;
    if (score < bestScore) { bestScore = score; best = el; }
  }
  if (best) { padKey = `${best.dataset.action}|${best.dataset.arg}`; sfx.click(); padPaint(); }
}
function padPress(i) {
  padActive = true;
  if (i === 0) {
    const els = padFocusables();
    const el = els.find((e) => `${e.dataset.action}|${e.dataset.arg}` === padKey) || els[0];
    if (el) { padKey = `${el.dataset.action}|${el.dataset.arg}`; doAction(el.dataset.action, el.dataset.arg, el); }
  } else if (i === 1) {
    if (showGuide || showDeck) { showGuide = false; showDeck = false; render(); }
    else if (state && state.screen === 'reward') doAction('reward-skip');
    else padPaint();
  } else if (i === 2 && state) { showDeck = !showDeck; render(); }
  else if (i === 3) { showGuide = !showGuide; render(); }
  else if (i === 4) { if (!state) doAction('heat', Math.max(0, selectedHeat - 1)); else cycleTarget(-1); }
  else if (i === 5) { if (!state) doAction('heat', Math.min(10, selectedHeat + 1)); else cycleTarget(1); }
  else if (i === 8) doAction('sound');
  else if (i === 9) {
    if (!state) doAction('continue');
    else if (state.screen === 'battle') doAction('end-turn');
    else padPaint();
  } else padPaint();
}
function padPoll(now) {
  requestAnimationFrame(padPoll);
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  const pad = [...pads].find((p) => p && p.connected);
  if (!pad) return;
  pad.buttons.forEach((b, i) => {
    const was = padPrev.get(i) || false;
    if (b.pressed && !was) padPress(i);
    padPrev.set(i, b.pressed);
  });
  const ax = pad.axes[0] || 0, ay = pad.axes[1] || 0;
  const dx = (pad.buttons[15]?.pressed ? 1 : 0) - (pad.buttons[14]?.pressed ? 1 : 0)
    + (Math.abs(ax) > 0.6 ? Math.sign(ax) : 0);
  const dy = (pad.buttons[13]?.pressed ? 1 : 0) - (pad.buttons[12]?.pressed ? 1 : 0)
    + (Math.abs(ay) > 0.6 ? Math.sign(ay) : 0);
  if ((dx || dy) && now >= padNextMove) {
    padActive = true;
    padNextMove = now + 220;
    padMove(Math.sign(dx), Math.sign(dy));
  }
}
// Poll only once a pad actually shows up — an idle rAF loop would
// also stall headless screenshot rendering mid-animation.
let padPolling = false;
function startPadPoll() {
  if (padPolling) return;
  padPolling = true;
  requestAnimationFrame(padPoll);
}
window.addEventListener('gamepadconnected', startPadPoll);
if (navigator.getGamepads && [...navigator.getGamepads()].some((p) => p && p.connected)) startPadPoll();

// --- Screenshot staging: real runs, posed at the moment that tells the story.
function stageCover() {
  const s = E.newRun(0, 1213, 7);
  s.floor = 7; s.pos = 1; s.gold = 186; s.hp = 64;
  s.potions = ['Sting Venom', 'Honey Draught', 'Nectar Shot'].map(potionByName);
  [0, 3, 6, 12, 20, 30].forEach((id) => E.gainRelic(s, id));
  s.deck.push(...['Sting Chorus', 'Patient Bees', 'Full Frames', 'Golden Hour', 'Comb Breaker', 'Wax Rot']
    .map((n) => ({ id: cardByName(n).id, up: false })));
  const node = { floor: 8, act: 2, type: 'elite', i: 1, edges: [], done: false };
  E.startBattle(s, node);
  const b = s.battle;
  const names = ['Asian Hornet', 'Wasp Warlord', 'Mantis Reaper'];
  // An elite room, so each foe wears its mutation plate under its
  // feet: thorns that answer, armour that regrows, a cracked shell
  // the held hand punishes — the forecast already prices all three.
  const muts = ['THORNY', 'ARMORED', 'CRACKED'].map(mutationByName);
  b.foes = names.map((n, i) => {
    const f = FOES.find((x) => x.name === n);
    return { ...f, mutation: muts[i], atk: Math.round(f.atk * 0.82), hp: [52, 71, 63][i], maxHp: f.hp,
      block: i === 1 ? 12 : 0, vuln: i === 0 ? 2 : 0, weak: i === 2 ? 2 : 0, venom: i === 2 ? 4 : 0,
      str: i === 1 ? 2 : 0, turn: 0 };
  });
  b.turn = 3; b.energy = 3; b.block = 14; b.stingTurn = 3;
  // A built engine by floor 7: strength, dexterity and thorns stand
  // as status plates under Mabel, same size as the foes' own.
  b.str = 2; b.dex = 1; b.thorns = 3;
  // Five sting cards and one curse: the banner counts the five, the
  // dark sixth card prints its bite — greed priced in the hand itself.
  b.hand = ['Full Frames', 'Sting Chorus', 'Patient Bees', 'Golden Hour', 'Comb Breaker', 'Wax Rot']
    .map((n) => ({ id: cardByName(n).id, up: n === 'Full Frames' }));
  b.drawPile = s.deck.slice(0, 9); b.discard = s.deck.slice(9, 14);
  // Seven floors of sting-first play behind her, so the trophy count
  // in the strip is earned, not typed.
  s.stats = { battles: 6, foesDown: 11, stings: 64, stingDamage: 438,
    cardsPlayed: 71, potionsUsed: 3, forged: 1 };
  s.log = ['STING ×5 → 65 from held cards. ☠ Wax Rot bites held: lose 3 HP.',
    '🏆 Swarm Hand earned — 64 stings this climb. Hold the hand, or spend it?'];
  return s;
}
function stageMap() {
  const s = E.newRun(2, 777, 7);
  // Wren kept the Pollen Satchel at the gate — draw +2 on turn 1 —
  // and the map sidebar still prints the choice six floors later.
  s.giftOffers = [giftByName('Pollen Satchel'), giftByName('Honey Purse'), giftByName('Thorn Crown')];
  E.chooseGift(s, giftByName('Pollen Satchel'));
  s.floor = 6; s.pos = 1; s.gold = 142; s.hp = 58;
  s.potions = ['Wax Tonic', 'Pollen Snuff'].map(potionByName);
  [1, 4, 9, 15, 22].forEach((id) => E.gainRelic(s, id));
  s.deck.push(...['Pollen Storm', 'Golden Pollen', 'Triple Flick', 'Meadow Veil']
    .map((n) => ({ id: cardByName(n).id, up: n === 'Pollen Storm' || n === 'Triple Flick' })));
  s.stats = { battles: 5, foesDown: 9, stings: 52, stingDamage: 301,
    cardsPlayed: 58, potionsUsed: 2, forged: 2 };
  s.map.forEach((row) => row.forEach((n) => { if (n.floor <= 6) n.done = n.i === 1 || n.floor < 6; }));
  return s;
}
function stageReward() {
  // Bram stars the draft, so the four shots star four different
  // keepers: Mabel (cover), Wren (map), Bram (reward), Saffron (boss).
  const s = E.newRun(1, 4242, 7);
  s.floor = 10; s.pos = 0; s.gold = 231; s.hp = 71;
  s.potions = ['Cathedral Wax', 'Honey Draught'].map(potionByName);
  [3, 18, 21, 33, 36, 60].forEach((id) => E.gainRelic(s, id));
  // A developed iron-smoke build by floor 10, so the draft verdicts and
  // the build bars in the reward shot read off a real, coherent deck.
  s.deck.push(...['Heavy Veil', 'Bram\'s Patience', 'Anvil Sting',
    'Heavy Veil', 'Iron Bands', 'Bram\'s Patience', 'Smoke Veil Dance',
    'Forge Smoke'].map((n) => ({ id: cardByName(n).id, up: false })));
  // Ledger totals for ten floors of sting-first play, so the reward
  // shot's score and grade pace read off a real mid-run position.
  s.stats = { battles: 9, foesDown: 14, stings: 87, stingDamage: 612,
    cardsPlayed: 96, potionsUsed: 4, forged: 2 };
  s.screen = 'reward';
  s.reward = { gold: 74, choices: ['The Big Smoker', 'Iron Cathedral', 'Bram Unmoved', 'Smoke King']
    .map((n) => cardByName(n).id), relic: 78, potion: potionByName('Empire Venom'), node: null };
  return s;
}
function stageBoss() {
  const s = E.newRun(3, 9001, 10);
  s.floor = 15; s.pos = 0; s.gold = 318; s.hp = 57;
  s.potions = ['Empire Venom', 'Queen’s Cordial'].map(potionByName);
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
  b.str = 3; b.dex = 2; b.thorns = 4;
  b.hand = ['Sting of Empire', 'Royal Execution', 'Queen\'s Symphony', 'Saffron Storm', 'Royal Patience', 'Crown Eternal']
    .map((n) => ({ id: cardByName(n).id, up: true }));
  b.drawPile = s.deck.slice(0, 11); b.discard = s.deck.slice(11, 17);
  s.stats = { battles: 13, foesDown: 24, stings: 141, stingDamage: 1_286,
    cardsPlayed: 152, potionsUsed: 6, forged: 4 };
  s.log = ['The Exterminator raises his sprayer.',
    '🏆 Top Comb earned. Hold six cards: STING ×6 → 120.'];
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
