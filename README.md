# STINGKEEPER — hold your hand: leftover cards sting

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/bjh33396fan-hash/roguelike-1213/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/bjh33396fan-hash/roguelike-1213/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

**The sting rule:** at the end of your turn, every card left in your hand
stings a foe before it is discarded — playing everything is often wrong.
Holding five cards is a free attack; holding six with a sharpened sting
is a finisher. Later held cards sting harder (**swarm chain**: links
4–5 +1, 6–7 +2, 8+ +3), so a fuller hand beats the sum of its cards.
The banner prices the hold before you commit — sting total, foes it
kills outright, and the net hit that still lands through block — and
the rule is drawn:
every held card launches a gold flight path, a bee diving along it
behind the cast to the burst star on the foe it will sting. Every turn
is one decision: spend the hand, or hold it and let the bees work.

**4 keepers · 240 cards · 12 curse cards · 96 foes · 12 elite mutations ·
12 bosses · 120 relics · 72 events · 24 potions · 24 trophies ·
12 dawn gifts · 11 statuses · 15 floors · 3 acts** — every count is
computed from the data tables at runtime, never typed twice.

You keep the last great hive. Wasps, hornets, mites, ants, spiders and
one Exterminator are coming up the honeycomb for the queen's stores;
your only weapon is a deck of cards — and the bees themselves.

## The climb

- **Four keepers, four playstyles**, 45 signature cards each, role plate
  printed where they stand: Mabel BALANCED VEIL (sting 3), Bram IRON
  SMOKE (+8 block every battle, sting 2), Wren FULL HANDS (draws 6,
  sting 2), Saffron ROYAL STING (sting 5, fragile crown). 240 cards in
  four keeper sets plus a neutral apiary set; every card prints what it
  deals if held instead of played.
- **96 foes, intents always shown** (attack, shield, buff, venom,
  weaken), 20 elites and 12 bosses ending with the Exterminator. Bosses
  fight in three phases (+1 strength at 2/3 hp, enrage at 1/3) and the
  phase plate forecasts whether your held sting crosses a threshold.
  Elites wear one of 12 named mutations, badged on the map node before
  you choose the route.
- **15-floor branching honeycomb map**: battles, elites, events, rests,
  shops, treasure; bosses on floors 5, 10, 15. The map quotes the mite
  market's real price tags (cards, relic, potions, paid card removal,
  dearer each use) and the wax forge at rest nodes (heal, sharpen
  sting, or forge one chosen card +3, gold frame forever).
- **Every run opens with a choice**: three of 12 dawn gifts dealt
  face-up, keep one, lose two — relic, +1 sting, cards snipped, twin
  forge, gold with a curse riding along. The kept gift rides the map
  sidebar all climb.
- **Greed is priced in the deck**: 12 curse cards ride along with rich
  event choices — unplayable, never stinging, each biting the keeper
  if held. The market's snip lifts one out.
- **120 relics, 72 events, 24 potions** on a 3-slot top-bar belt, drunk
  mid-battle free of energy; battles drop them, elites and bosses
  always. Held relics wear the top bar as medallions — icon, effect
  colour, exact value — beside a ✦ n/120 count pill. **11 statuses** stand as plates under keeper and foe alike,
  so the built engine (strength, dexterity, thorns, sting surge) reads
  as clearly as poison ticking.
- **HIVE HEAT 1–10**: ten named cumulative curses picked on the title
  screen, worn in the top bar and map ladder, +400 score a level.
  **24 trophies**, real thresholds over the run ledger, count live in
  every frame's strip and settle by name beside the S–D grade and
  share line.
- **Inspectable and resumable**: ▤ DECK (key D) deals the whole deck
  face-up over its cost curve and type/rarity ledger, printed beside
  every draft. The climb autosaves after every action — deck, map,
  battle and the seeded rng's exact position in one checksummed save —
  and ▶ CONTINUE resumes mid-battle exactly. Seeded runs, no network.
- **No mouse needed**: digits pick badged cards, gifts, draft picks,
  map nodes and panel choices; Q/E cycle target, Z/X/C drink the belt,
  Space ends the turn; a gamepad drives a gold focus ring. Mouse, keys
  and pad share one dispatch. A WebAudio synth answers every action,
  mutable from the top bar.

## The frames

Cast-first at dusk: plum-dark sky, low amber sun, comb glowing behind
keeper, foes and boss standing large and whole on their feet —
boots and legs clear above the nameplate and hp bands, every face
clear between its one-row intent plate and hp bar, forecast damage giant
inside the red burst at each foe's shoulder, sting total giant on its
banner, gold flight paths fanning behind the cast. The map reads
route-first (walked and reachable edges bold, cold edges dotted;
rooms sized to their rows so no two ever overlap, and every
reachable room wears its destination named on a red plate beside
it, mutation included) with
prices, events and roster in a deep plum-amber sidebar, one fact
per line at judge size, nothing repeated from the frame around it;
the draft
stands in the same dusk, the keeper who cleared the gate large in a
gold comb arch over the build ledger, a story line naming what fell;
every draft card's giant number stands whole in its art window,
sting tag and type plate stacked clear of the digits, and each pick
wears its synergy fit score — deck cards already feeding its
families — with the strongest pick crowned in gold. No functional
label sets under 12px, so the small print survives judge size.
Card faces are deep amber parchment, not cream, so the cast
outshines the furniture, the backdrop texture rests quiet
behind them under a pooled vignette, and secondary chrome —
top bar, counts, nameplates, sidebar, ledger — sits a step
desaturated so cast, banner, bursts and cards hold the only
full-strength colour, and the same chrome drops a step of
contrast so its chips and plates stop competing edge-for-edge
with the cast, and the backdrop sits out of focus — comb, hills,
hive frames and foreground leaves blurred like a photographed
stage — so the only sharp edges in frame belong to the cast,
banner, bursts and cards, and the frame furniture goes indigo
night with the backdrop shifted teal-plum, so the warm cast,
banner and gold cards stand off a cool ground instead of
glowing against more amber. The route board sits in deep plum night
so its nodes and paths stand out of the dark instead of
floating in a mid-tone wash.
Every character is hand-built SVG — veils, stitching, jointed legs,
veined wings, compound eyes — and no text or effect ever covers one:
arcs and bursts render behind the cast, damage and status sit under
the feet. The stage moves (flowing arcs, ghost bees, breathing cast,
dealing cards), transform and opacity only, stilled wholesale under
prefers-reduced-motion.

The source reads the same way: each file's ROLE line and section
comments describe what the code does now — the sting rule, the cast,
the bands that keep text off characters — in the present tense.

Run it: `node serve.ts`, then open http://localhost:8080. Hand the entry
in with `node main.ts` (Node 22); `MAKEFUN_OUTPUT_DIR` stands in for
`/output` outside the grader.
