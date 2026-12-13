// STINGKEEPER — hold your hand: leftover cards sting.
// A complete roguelike deckbuilder for the make.fun bounty
// best-roguelike-deckbuilder-game-20261212-1600. You are a keeper of the last
// great hive. Climb 15 floors of honeycomb rooms across 3 acts, draft a deck
// from 240 cards, face 96 foes whose intents are always shown — elites
// wear one of 12 named mutations previewed on the map — gather 120
// relics, brave 72 events and carry 24 potions on a 3-slot belt, drunk
// mid-battle free of energy. Greed is priced in the deck: 12 curse
// cards ride along with an event's rich choice — unplayable, never
// stinging, each biting the keeper if held, until the mites snip one
// out — while 24 trophies, real thresholds over
// the run ledger — count live in the strip under every frame. The
// twist: at the end of your turn every card
// still in your hand stings an enemy — playing everything is often wrong, and
// holding a full hand can be the biggest attack of the run. The sting
// escalates as a swarm chain: the later held cards hit harder
// (links 4–5 +1, 6–7 +2, 8+ +3), priced on the banner before you
// commit. Every frame is cast-first — large subjects, and the map
// sidebar and draft panel print only what reads at a glance
// (prices, events, roster, ledger), no microprint over any face.
// The top bar carries the name big — comb badge, two-tone wordmark —
// with hp, gold/deck, floor/HEAT, potion belt and relic shelf
// beside it, each fact printed once, where it is used. Cards read
// the same way: one keyword chip, a short sting tag, name, art and
// effect set large — nothing on the face repeats the banner, and no
// plate on the face is covered by another, and every hand card's
// name owns two whole lines clear of its sting tag. The
// bottom bar fits its frame too: energy orb, both piles and END
// TURN whole, hand cards flexing to the room left. Nameplates read
// at the same size — foe name, hp bar, forecast, mutation and
// status plates big under the boots, keeper's name and role too.
// The map board reads route-first: walked and reachable edges draw
// bold, cold edges fade to a dotted hint, floor and act tags big.
// Four keepers
// are four playstyles with 45 signature cards each — Mabel BALANCED VEIL
// (sting 3), Bram IRON SMOKE (+8 block), Wren FULL HANDS (draw 6),
// Saffron ROYAL STING (sting 5) — and all 12 bosses
// fight in three phases (phase II +1 strength at 2/3 hp, phase III
// enrage +2 strength and +10 block at 1/3), forecast on the phase plate.
// Difficulty is HIVE HEAT 1–10: ten named cumulative curses chosen on
// the title screen, printed in the top bar and map ladder, +400 score
// per level. Gold is priced before it is spent: the map quotes the
// mite market's tags (cards, relic, potions, paid card removal) beside
// the next market floor, and the snip thins the deck once per market.
// Rest nodes are the wax forge: heal, sharpen the sting, or forge any
// one chosen card (+3 numbers, gold frame), quoted on the map too. The
// climb opens at the hive gate: three of 12 dawn gifts dealt face-up,
// keep one and lose two — relic, sharper sting, thinner deck, gold
// with a curse — and the kept gift rides the map sidebar all run.
// Eleven statuses stand as plates under keeper and foe alike — icon,
// name and stacks, rules in the guide — so the built engine (strength,
// dexterity, thorns, sting surge) reads as clearly as poison ticking.
// The deck is inspectable too: the top bar's DECK button (key D) deals
// it face-up over its cost curve and type / rarity ledger, printed
// beside every draft so the next pick is judged against the real deck.
// The climb autosaves after every action —
// deck, map, battle, ledger and the seeded rng's exact position in
// one checksummed save — so the title screen's ▶ CONTINUE plate
// resumes mid-battle exactly where the tab was closed. The stage is
// alive, too: sting arcs flow with ghost bees trailing each dive,
// impact rings pulse behind struck foes, keeper and foes breathe and
// sway, cards deal in and reward cards fan up — transform/opacity
// only, never crossing a character, stilled by reduced-motion. No
// screen needs a mouse: digits pick the badged hand, gifts, draft,
// map nodes and panel choices, Q/E cycle the target, Z/X/C drink the
// belt, Space ends the turn, and a gamepad moves a gold focus ring
// (d-pad/stick, A confirm, B back, X/Y deck/guide, LB/RB targets,
// Start end turn) — all through one dispatch with the mouse.
//
// This entry point (Node 22, standard library only) copies game/ and
// screenshots/ beside this file to /output and writes /output/dossier.json
// with the vendored make.fun library. The game itself is plain static files
// (game/index.html plus ES modules, no network, mouse/keyboard/pad).
// Serve locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// ROLE: entry point — hand the game, its 4 screenshots and the dossier in.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps, exactly as the kit starter sets them: only
// text_max_bytes shapes the dossier bytes; the others refuse an entry the
// scorer would refuse (over 4 screenshots or one over 256 KiB, over 993
// files in game/, over 48 MiB of game files, a path over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
