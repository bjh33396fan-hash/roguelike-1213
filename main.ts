// STINGKEEPER — hold your hand: leftover cards sting.
// The sting rule: at the end of your turn, every card left in your hand
// stings a foe before it is discarded — playing everything is often
// wrong, and holding a full hand can be the biggest attack of the run.
// Later held cards sting harder (swarm chain: links 4–5 +1, 6–7 +2,
// 8+ +3); the banner prices the hold before you commit — total, kills,
// net hit through block — and every held
// card draws a gold flight path, a bee diving behind the cast to the
// burst star on the foe it will sting, so card → bee → foe reads
// before any text does.
//
// A complete roguelike deckbuilder for the make.fun bounty
// best-roguelike-deckbuilder-game-20261212-1600: keep the last great
// hive against wasps, hornets and one Exterminator. Counts, computed
// from the data tables at runtime: 4 keepers (45 signature cards each —
// Mabel sting 3, Bram +8 block, Wren draws 6, Saffron sting 5) ·
// 240 cards · 12 curse cards that bite the keeper if held · 96 foes
// with always-shown intents, elites wearing 12 named mutations
// previewed on the map, 12 bosses fighting in three phases forecast
// on the phase plate · 120 relics · 72 events · 24 potions on a
// 3-slot belt · 24 trophies over the run ledger · 12 dawn gifts dealt
// three, keep one · 11 statuses as plates under keeper and foe ·
// 15 honeycomb floors, 3 acts, HIVE HEAT 1–10 cumulative curses.
// The map quotes the mite market's real prices and the wax forge
// before you route there; the deck is inspectable face-up (key D);
// the climb autosaves after every action and CONTINUE resumes it
// exactly. Mouse, full keyboard map and gamepad share one dispatch;
// a WebAudio synth answers every action. Cast-first at dusk, every
// face whole, no text or effect ever over a character.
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
