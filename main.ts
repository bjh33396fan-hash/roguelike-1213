// STINGKEEPER — hold your hand: leftover cards sting.
// A complete roguelike deckbuilder for the make.fun bounty
// best-roguelike-deckbuilder-game-20261212-1600. You are a keeper of the last
// great hive. Climb 15 floors of honeycomb rooms across 3 acts, draft a deck
// from 240 cards, face 96 foes whose intents are always shown, gather 120
// relics and brave 72 events. The twist: at the end of your turn every card
// still in your hand stings an enemy — playing everything is often wrong, and
// holding a full hand can be the biggest attack of the run. Four keepers
// (Mabel, Bram, Wren, Saffron) each sting differently.
//
// This entry point (Node 22, standard library only) copies game/ and
// screenshots/ beside this file to /output and writes /output/dossier.json
// with the vendored make.fun library. The game itself is plain static files
// (game/index.html plus ES modules, no network, keyboard and mouse).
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
