// ROLE: all content tables — 4 keepers, 240 cards, 12 curse cards, 96 foes,
// 12 elite mutations, 120 relics, 72 events, 24 potions, 24 trophies,
// 12 dawn gifts, 11 statuses. Every number in the title and on screen is counted from these
// tables at runtime, never typed twice. Card effects are tiny token strings
// the engine reads: d9 = deal 9, d6x3 = deal 6 three times, all7 = 7 to all
// foes, b11 = gain 11 block, draw2, e1 = gain 1 energy, sting1 = +1 sting
// for the run, stingT2 = +2 sting this turn, heal5, vuln2/weak2/venom3 apply
// a status, str1/dex1 raise strength/dexterity, thorns3, exh = exhaust,
// keep = retain this card at end of turn.

export const KEEPERS = [
  { id: 0, name: 'Mabel', title: 'the Veilkeeper', hp: 78, sting: 3, energy: 3,
    role: 'BALANCED VEIL', trait: 'STING 3 · NO WEAK SIDE', icon: '⬢',
    hue: '#f2b705', suit: '#fff6dd', accent: '#b3541e',
    passive: 'Balanced keeper. Sting 3: every leftover card deals 3.',
    deck: ['Veil Jab','Veil Jab','Veil Jab','Veil Jab','Wax Guard','Wax Guard','Wax Guard','Wax Guard','Hold Still','Honey Sip'] },
  { id: 1, name: 'Bram', title: 'the Smokehand', hp: 92, sting: 2, energy: 3,
    role: 'IRON SMOKE', trait: '+8 BLOCK EVERY BATTLE', icon: '⛨',
    hue: '#8a5a2b', suit: '#f3e2c7', accent: '#5b3a1a',
    passive: 'Smoke and iron. Starts each battle with 8 block. Sting 2.',
    deck: ['Smoker Swing','Smoker Swing','Smoker Swing','Smoker Swing','Iron Veil','Iron Veil','Iron Veil','Iron Veil','Puff of Calm','Thick Gloves'] },
  { id: 2, name: 'Wren', title: 'the Pollenrunner', hp: 74, sting: 2, energy: 3,
    role: 'FULL HANDS', trait: 'DRAWS 6 EVERY TURN', icon: '✋',
    hue: '#3f9d63', suit: '#e9f7df', accent: '#1e6b3c',
    passive: 'Fast feet, full hands. Draws 6 cards a turn. Sting 2.',
    deck: ['Petal Flick','Petal Flick','Petal Flick','Petal Flick','Leaf Screen','Leaf Screen','Leaf Screen','Leaf Screen','Second Wind','Pollen Trail'] },
  { id: 3, name: 'Saffron', title: 'the Last Queen', hp: 70, sting: 5, energy: 3,
    role: 'ROYAL STING', trait: 'STING 5 · FRAGILE', icon: '♛',
    hue: '#d64570', suit: '#ffe9f0', accent: '#8e2447',
    passive: 'Royalty stings hardest. Sting 5, but a fragile crown.',
    deck: ['Royal Sting','Royal Sting','Royal Sting','Royal Sting','Silk Mantle','Silk Mantle','Silk Mantle','Silk Mantle','Queen\'s Patience','Nectar Drop'] },
];

// [name, cost, type A/S/P, rarity s/c/u/r, effects]
const MABEL = [
  ['Veil Jab',1,'A','s','d7'],['Wax Guard',1,'S','s','b8'],['Hold Still',0,'S','s','stingT2;keep'],
  ['Honey Sip',1,'S','s','heal5'],['Comb Cutter',1,'A','c','d9'],['Double Veil',1,'S','c','b6;draw1'],
  ['Wax Wall',2,'S','c','b15'],['Sting Lesson',1,'P','c','sting1'],['Amber Dart',0,'A','c','d4'],
  ['Hive Hook',1,'A','c','d6;vuln1'],['Calm Smoke',1,'S','c','weak2'],['Honeyed Edge',1,'A','c','d8;heal2'],
  ['Frame Lift',2,'A','c','d14'],['Sealed Comb',1,'S','c','b9;keep'],['Quiet Hands',1,'S','c','draw2'],
  ['Waxen Spear',2,'A','u','d11;vuln2'],['Keeper\'s Rhythm',1,'P','u','dex1'],['Golden Hour',2,'S','u','b10;draw2'],
  ['Triple Veil',1,'S','u','b5x3'],['Sting Chorus',2,'A','u','all8'],['Patient Bees',1,'S','u','stingT3;draw1'],
  ['Amber Prison',2,'S','u','b12;weak2'],['Comb Breaker',2,'A','u','d10x2'],['Veil of Bees',2,'P','u','thorns3'],
  ['Honey Reserve',0,'S','u','e1;exh'],['Mabel\'s Mercy',2,'S','u','heal12'],['Sharp Wax',1,'A','u','d7;str1'],
  ['Full Frames',3,'A','r','d24'],['The Long Hold',2,'P','r','sting2'],['Sunlit Apiary',3,'S','r','b16;draw2;heal6'],
  ['Queenless Roar',2,'A','r','all12;weak1'],['Perfect Veil',1,'S','r','b14;keep'],['Sting Symphony',3,'A','r','d8x4'],
  ['Wax Cathedral',3,'P','r','b6;dex2'],['Last Light',1,'A','c','d5;draw1'],['Bent Hive Tool',1,'A','c','d8'],
  ['Soft Landing',1,'S','c','b7;heal3'],['Bee Space',0,'S','c','draw1;keep'],['Warm Comb',1,'S','c','heal4;b4'],
  ['Guard Bees',1,'A','u','d6;thorns2'],['Honeycomb Shield',2,'S','u','b13'],['Veil Dance',1,'A','u','d5x2'],
  ['Keeper\'s Oath',2,'P','r','str1;dex1'],['Amber Heart',2,'S','r','heal9;b9'],['Final Frame',3,'A','r','d18;vuln3'],
];
const BRAM = [
  ['Smoker Swing',1,'A','s','d8'],['Iron Veil',1,'S','s','b9'],['Puff of Calm',1,'S','s','weak2;b4'],
  ['Thick Gloves',1,'S','s','b7;keep'],['Bellows Bash',2,'A','c','d15'],['Smoke Screen',1,'S','c','b10'],
  ['Coal Shovel',1,'A','c','d9'],['Ashen Guard',1,'S','c','b8;thorns1'],['Deep Breath',0,'S','c','e1;weak1;exh'],
  ['Iron Hive Tool',1,'A','c','d7;vuln1'],['Smoked Honey',1,'S','c','heal6'],['Heavy Frames',2,'A','c','d13;b5'],
  ['Bram\'s Shoulder',1,'A','c','d6;b6'],['Soot Veil',1,'S','c','b7;draw1'],['Emberless Fire',1,'A','c','d10'],
  ['Forge Smoke',2,'P','u','str1'],['Anvil Comb',2,'S','u','b18'],['Bellows Roar',2,'A','u','all9;weak1'],
  ['Iron Sting',1,'P','u','sting1;b4'],['Smoker\'s Trick',1,'S','u','draw2;b4'],['Coal Heart',2,'S','u','heal10;b6'],
  ['Double Bellows',2,'A','u','d9x2'],['Smoke and Iron',2,'S','u','b12;weak2'],['Thorn Gloves',1,'P','u','thorns4'],
  ['Bram\'s Patience',1,'S','u','stingT3;b5'],['Heavy Veil',2,'S','u','b14;keep'],['Sledge Frame',3,'A','u','d22'],
  ['The Big Smoker',3,'A','r','all14;weak2'],['Iron Cathedral',3,'P','r','dex2;b8'],['Bram Unmoved',2,'S','r','b20'],
  ['Smoke King',2,'P','r','sting1;str1'],['Molten Wax',2,'A','r','d12;venom4'],['Last Bellows',1,'S','r','e2;exh'],
  ['Cinderless',1,'A','c','d7;heal2'],['Work Boots',1,'S','c','b6;draw1'],['Pine Smoke',1,'S','c','weak1;b6'],
  ['Hammer Tap',0,'A','c','d5'],['Iron Bands',1,'S','u','b11'],['Smoke Veil Dance',1,'A','u','d6;weak1'],
  ['Bram\'s Mercy',2,'S','u','heal14'],['Anvil Sting',2,'A','u','d11;stingT2'],['Forge Oath',2,'P','r','str2'],
  ['Wax and Iron',2,'S','r','b12;thorns3'],['Mountain Keeper',3,'S','r','b24;exh'],['Final Smoke',3,'A','r','d26;weak2'],
];
const WREN = [
  ['Petal Flick',0,'A','s','d4'],['Leaf Screen',1,'S','s','b7'],['Second Wind',1,'S','s','draw2'],
  ['Pollen Trail',0,'S','s','stingT2;keep'],['Quick Sting',0,'A','c','d5'],['Meadow Dash',1,'A','c','d7;draw1'],
  ['Clover Guard',1,'S','c','b9'],['Pollen Burst',1,'A','c','all5'],['Wind Veil',1,'S','c','b6;draw1'],
  ['Seed Scatter',1,'A','c','d3x3'],['Honey Sprint',0,'S','c','e1;exh'],['Petal Armor',1,'S','c','b8;heal2'],
  ['Darting Bee',1,'A','c','d8'],['Full Pockets',1,'S','c','draw2;keep'],['Meadow Song',1,'S','c','heal6'],
  ['Pollen Storm',2,'A','u','all8;draw1'],['Wren\'s Tempo',1,'P','u','dex1'],['Triple Flick',1,'A','u','d4x3'],
  ['Golden Pollen',2,'S','u','draw3'],['Sting on the Run',1,'P','u','sting1'],['Leaf Cyclone',2,'A','u','d9;weak2'],
  ['Meadow Veil',2,'S','u','b13;draw1'],['Petal Blades',2,'A','u','d7x2'],['Spring Rain',2,'S','u','heal9;draw1'],
  ['Wren Uncaught',1,'S','u','b10;keep'],['Pollen Crown',2,'P','u','str1;dex1'],['Swift Frames',2,'A','u','d12;draw1'],
  ['The Whole Meadow',3,'A','r','all13'],['Wind Queen\'s Gift',2,'S','r','e2;draw2;exh'],['Petal Hurricane',3,'A','r','d6x5'],
  ['Endless Spring',3,'P','r','heal8;sting1'],['Wren\'s Last Lap',1,'A','r','d10;draw2'],['Golden Meadow',2,'S','r','b12;heal8'],
  ['Clover Dart',0,'A','c','d3;vuln1'],['Soft Petals',1,'S','c','b7;heal3'],['Bee Line',1,'A','c','d9'],
  ['Pollen Pocket',0,'S','c','draw1;keep'],['Meadow Guard',1,'S','c','b8'],['Quick Veil',1,'S','u','b9;draw1'],
  ['Seed Cannon',2,'A','u','d14'],['Petal Veil Dance',1,'A','u','d5;weak1'],['Wren\'s Mercy',2,'S','u','heal12;draw1'],
  ['Storm of Wings',2,'A','r','all10;vuln1'],['Spring Oath',2,'P','r','dex2'],['Final Petal',3,'A','r','d20;draw2'],
];
const SAFFRON = [
  ['Royal Sting',1,'A','s','d9'],['Silk Mantle',1,'S','s','b8'],['Queen\'s Patience',0,'S','s','stingT3;keep'],
  ['Nectar Drop',1,'S','s','heal6'],['Crown Jab',1,'A','c','d10'],['Royal Veil',1,'S','c','b10'],
  ['Saffron Dart',0,'A','c','d6'],['Court Guard',1,'S','c','b7;thorns2'],['Honey Decree',1,'S','c','draw2'],
  ['Regal Venom',1,'A','c','d5;venom3'],['Silk Screen',1,'S','c','b9;draw1'],['Queen\'s Glance',1,'A','c','d7;vuln1'],
  ['Golden Mantle',2,'S','c','b16'],['Royal Frames',2,'A','c','d15'],['Nectar Reserve',0,'S','c','e1;exh'],
  ['Sting Decree',1,'P','u','sting1'],['Crown of Bees',2,'P','u','thorns4'],['Saffron Storm',2,'A','u','all10'],
  ['Queen\'s Tempo',1,'P','u','dex1'],['Royal Patience',1,'S','u','stingT4'],['Venom Court',2,'A','u','d8;venom5'],
  ['Silk Cathedral',2,'S','u','b14;heal4'],['Double Crown',2,'A','u','d10x2'],['Honey Throne',2,'S','u','heal11;b6'],
  ['Saffron\'s Mercy',2,'S','u','heal14'],['Regal Rhythm',1,'S','u','draw2;b4'],['Queen\'s Spear',2,'A','u','d13;vuln2'],
  ['The Last Queen',3,'P','r','sting2'],['Royal Execution',3,'A','r','d28'],['Crown Eternal',3,'S','r','b18;heal8'],
  ['Sting of Empire',3,'A','r','all15'],['Saffron Unbowed',1,'S','r','b13;keep'],['Queen\'s Symphony',3,'A','r','d9x4'],
  ['Golden Decree',2,'S','r','draw3;e1'],['Crown Dart',0,'A','c','d5;weak1'],['Silk Gloves',1,'S','c','b8'],
  ['Nectar Veil',1,'S','c','b6;heal4'],['Royal Hook',1,'A','c','d8;vuln1'],['Court Dance',1,'A','u','d6x2'],
  ['Saffron Veil',1,'S','u','b11'],['Queen\'s Wrath',2,'A','u','d16'],['Venom Mantle',1,'P','u','thorns3;venom2'],
  ['Imperial Oath',2,'P','r','str2'],['Honey Empire',2,'S','r','b12;draw2'],['Final Decree',3,'A','r','d22;vuln3'],
];
const NEUTRAL = [
  ['Hive Tool',1,'A','c','d8'],['Wax Plug',1,'S','c','b9'],['Honey Jar',1,'S','c','heal7'],
  ['Bee Brush',0,'A','c','d4;weak1'],['Frame Pry',1,'A','c','d7;vuln1'],['Spare Veil',1,'S','c','b8;draw1'],
  ['Sugar Water',0,'S','c','e1;exh'],['Propolis Seal',1,'S','c','b10'],['Sting Salve',1,'S','c','heal5;b4'],
  ['Comb Knife',1,'A','c','d9'],['Smoke Pellet',1,'S','c','weak2'],['Wax Candle',1,'S','c','draw2'],
  ['Garden Shears',1,'A','c','d8'],['Watering Can',1,'S','c','heal6;draw1'],['Seed Packet',0,'S','c','draw1;keep'],
  ['Old Smoker',2,'A','c','d13;weak1'],['Copper Kettle',1,'A','c','d7;b4'],['Linen Gloves',1,'S','c','b7;keep'],
  ['Honey Dipper',1,'A','c','d6;heal3'],['Bee Escape',1,'S','c','b6;draw2'],['Queen Cage',2,'S','u','b12;vuln2'],
  ['Extractor Spin',2,'A','u','d8x2'],['Wax Foundation',2,'P','u','dex1'],['Royal Jelly',2,'S','u','heal13'],
  ['Sting Manual',1,'P','u','sting1'],['Apiary Bell',1,'S','u','draw2;b5'],['Honeycomb Core',2,'S','u','b15'],
  ['Bee Dance',1,'S','u','e1;draw1'],['Propolis Armor',2,'P','u','thorns3;b5'],['Golden Frames',2,'A','u','d14;heal4'],
  ['Swarm Signal',2,'A','u','all9'],['Veil Repair',1,'S','u','b11;heal3'],['Nectar Flask',1,'S','u','e2;exh'],
  ['Keeper\'s Journal',1,'S','u','draw3;exh'],['Amber Comb',2,'S','u','b10;stingT2'],['Hive Mind',2,'P','u','str1'],
  ['Wax Wings',1,'S','u','b9;keep'],['Honeycomb Maze',2,'S','u','b12;weak2'],['Bee Sting Theory',1,'S','u','stingT3;draw1'],
  ['Garden Gate',2,'S','u','b16'],['The First Hive',3,'P','r','sting1;dex1'],['Honey Avalanche',3,'A','r','all14;heal5'],
  ['Keeper of Keepers',3,'S','r','b18;draw2'],['Swarm Eternal',3,'P','r','sting2'],['Golden Apiary',3,'S','r','heal16;b10'],
  ['Sting Finale',3,'A','r','d10x3'],['Wax Throne',2,'P','r','b8;thorns3'],['Nectar of Ages',2,'S','r','heal12;draw2'],
  ['Bee Cathedral',3,'S','r','b20;keep'],['Honey Sun',3,'A','r','all12;vuln2'],['Old Hive Tool',0,'A','c','d5'],
  ['Canvas Veil',1,'S','c','b8'],['Pine Resin',1,'S','c','b6;thorns2'],['Dried Lavender',1,'S','c','weak1;heal4'],
  ['Clay Pot',1,'A','c','d8'],['Wooden Frames',1,'S','c','b9'],['Bee Balm',1,'S','c','heal8'],
  ['Hive Stand',1,'S','u','b12'],['Queen Excluder',2,'S','u','b11;weak2'],['Final Harvest',3,'A','r','d24;heal6'],
];

// Curse cards: the price of greed. Twelve unplayable cards that ride
// in the deck when an event's rich choice is taken. They never sting a
// foe — held at end of turn, each one BITES the keeper instead (hp,
// venom, weak, gold, block, a duller sting, a fogged draw, a chained
// energy, a wasp mark), then discards. The mite market's snip is the
// way out. Tokens: biteN sickenN frailN taxN crackN dullN fogN
// chainN markN — read by the engine's curse bite, printed on the face.
const CURSES = [
  ['Wax Rot', 'bite3'], ['Mite Fever', 'sicken2'], ['Sodden Veil', 'frail1'],
  ['Honey Tax', 'tax25'], ['Cracked Comb', 'crack6'], ['Dull Sting', 'dull1'],
  ['Pollen Fog', 'fog1'], ['Chain of Wax', 'chain1'], ['Hollow Comb', 'bite5'],
  ['Stolen Honey', 'tax40'], ['Wasp Mark', 'mark2'],
  ['Exterminator’s Price', 'bite4;sicken2'],
];

function buildCards() {
  const sets = [MABEL, BRAM, WREN, SAFFRON, NEUTRAL];
  const out = [];
  sets.forEach((set, keeper) => {
    set.forEach(([name, cost, type, rarity, fx], i) => {
      out.push({ id: out.length, name, cost, type, rarity, fx, keeper: keeper === 4 ? -1 : keeper });
    });
  });
  CURSES.forEach(([name, fx]) => {
    out.push({ id: out.length, name, cost: 99, type: 'X', rarity: 'x', fx, keeper: -2 });
  });
  return out;
}
export const CARDS = buildCards();
export const cardByName = (name) => CARDS.find((c) => c.name === name);

// [name, family, hp, attack, act, kind n/e/b, intent pattern]
// pattern letters: a strike, A heavy strike, d defend, b buff, v venom, w weaken
const FOES_A = [
  ['Paper Wasp','wasp',34,7,1,'n','aa d'],['Yellowjacket','wasp',38,8,1,'n','aab'],['Comb Raider','wasp',42,8,1,'n','aad'],
  ['Dart Hornet','hornet',44,9,1,'n','Aa'],['Velvet Mite','mite',28,6,1,'n','ava'],['Wax Moth','moth',32,7,1,'n','awd'],
  ['Sugar Ant','ant',26,6,1,'n','aaa'],['Carpenter Ant','ant',36,7,1,'n','aad'],['Garden Spider','spider',40,8,1,'n','avw'],
  ['Jumping Spider','spider',34,9,1,'n','Aa'],['Clover Beetle','beetle',48,7,1,'n','dad'],['Hive Beetle','beetle',52,8,1,'n','add'],
  ['Praying Mantis','mantis',46,10,1,'n','Aa d'],['Aphid Herd','aphid',30,5,1,'n','abb'],['Snail Knight','snail',56,6,1,'n','ddA'],
  ['Earwig Duelist','earwig',38,8,1,'n','aaw'],['Cricket Bard','cricket',33,7,1,'n','baw'],['Hoverfly Trickster','fly',31,7,1,'n','awa'],
  ['Robber Fly','fly',43,10,1,'n','Aa'],['Bumblebee Bully','bee',50,9,1,'n','aad'],['Carder Bee','bee',45,8,1,'n','ada'],
  ['Mason Bee','bee',47,8,1,'n','dab'],['Leafcutter','ant',39,8,1,'n','aab'],['Fire Ant','ant',35,9,1,'n','ava'],
  ['Hornet Scout','hornet',48,10,1,'e','Aa b'],['Wasp Captain','wasp',66,11,1,'e','Aad'],['Moth Matriarch','moth',62,10,1,'e','awbA'],
  ['Spider Widow','spider',64,11,1,'e','avA'],['Mantis Saint','mantis',70,12,1,'e','AaA'],['Beetle Baron','beetle',84,10,1,'e','dAd'],
  ['Bald Hornet','hornet',58,11,2,'n','Aa'],['Cicada Killer','wasp',62,12,2,'n','Aad'],['Tarantula Hawk','wasp',68,13,2,'n','Aav'],
  ['Deathwatch Mite','mite',44,9,2,'n','avv'],['Comb Moth','moth',50,10,2,'n','awA'],['Army Ant','ant',46,10,2,'n','aaa b'],
  ['Bullet Ant','ant',52,13,2,'n','Aa'],['Orb Weaver','spider',60,11,2,'n','avd'],['Wolf Spider','spider',58,12,2,'n','Aa w'],
  ['Stag Beetle','beetle',78,11,2,'n','dAa'],['Rhino Beetle','beetle',86,12,2,'n','AdA'],['Orchid Mantis','mantis',64,13,2,'n','Aaw'],
  ['Shield Aphid','aphid',48,8,2,'n','dbb'],['War Snail','snail',88,9,2,'n','ddA'],['Earwig General','earwig',56,11,2,'n','Aa w'],
  ['Katydid Sage','cricket',52,10,2,'n','bawA'],['Bee Wolf','wasp',66,13,2,'n','Aa'],['Honey Badger Cub','badger',74,12,2,'n','aadA'],
];
const FOES_B = [
  ['Asian Hornet','hornet',72,14,2,'e','Aa b'],['Wasp Warlord','wasp',92,14,2,'e','AadA'],['Mite King','mite',80,12,2,'e','avvA'],
  ['Ant Empress','ant',88,13,2,'e','aabA'],['Spider Oracle','spider',84,13,2,'e','avwA'],['Mantis Reaper','mantis',90,15,2,'e','AaA'],
  ['Giant Hornet','hornet',84,15,3,'n','Aa'],['Executioner Wasp','wasp',80,15,3,'n','Aad'],['Comb Tyrant','wasp',88,14,3,'n','Aa b'],
  ['Plague Mite','mite',58,11,3,'n','avv'],['Night Moth','moth',66,13,3,'n','awA'],['Legion Ant','ant',62,12,3,'n','aaaA'],
  ['Iron Ant','ant',74,13,3,'n','dAa'],['Black Widow','spider',76,14,3,'n','avA'],['Trapdoor Spider','spider',82,14,3,'n','dAA'],
  ['Titan Beetle','beetle',110,14,3,'n','dAdA'],['Hercules Beetle','beetle',118,15,3,'n','AdA'],['Mantis Archon','mantis',86,16,3,'n','AaA'],
  ['Royal Aphid','aphid',64,10,3,'n','dbbA'],['Siege Snail','snail',124,11,3,'n','ddAA'],['Earwig Emperor','earwig',78,14,3,'n','Aa wA'],
  ['Cricket Prophet','cricket',70,12,3,'n','bawA'],['Hornet Lancer','hornet',82,15,3,'n','Aa'],['Honey Badger','badger',104,15,3,'n','aadA'],
  ['Wasp Paladin','wasp',90,14,3,'n','Aad'],['Moth Eclipse','moth',84,14,3,'n','awbA'],['Ant Praetor','ant',86,14,3,'n','aabA'],
  ['Spider Duchess','spider',92,15,3,'n','avwA'],['Beetle Cathedral','beetle',132,13,3,'e','ddAd'],['Mantis Seraph','mantis',108,17,3,'e','AaAA'],
  ['Hornet Regent','hornet',104,16,3,'e','Aa bA'],['Wasp Inquisitor','wasp',100,16,3,'e','AavA'],['Badger Matriarch','badger',126,16,3,'e','aadAA'],
  ['Mite Leviathan','mite',112,14,3,'e','avvAA'],['Ant Worldmother','ant',116,15,3,'e','aabAA'],['Spider Starweaver','spider',110,16,3,'e','avwAA'],
  // 12 bosses, four per act
  ['Vespa, First Sting','hornet',120,13,1,'b','Aa bA'],['The Paper Court','wasp',132,12,1,'b','aabAA'],
  ['Mother of Moths','moth',126,12,1,'b','awbAA'],['Baron Bumble','bee',140,13,1,'b','aadAA'],
  ['Kessig the Bee Wolf','wasp',168,15,2,'b','AaAA'],['The Ant Throne','ant',176,14,2,'b','aabAAA'],
  ['Widow of the Comb','spider',172,15,2,'b','avwAA'],['Saint Mantis','mantis',180,16,2,'b','AaAAA'],
  ['Vespa Returned','hornet',220,17,3,'b','Aa bAA'],['The Honey Badger King','badger',240,16,3,'b','aadAAA'],
  ['Empress of Ants','ant',232,16,3,'b','aabAAAA'],['The Exterminator','keeper',260,18,3,'b','AawAAA'],
];
export const FOES = [...FOES_A, ...FOES_B].map(([name, family, hp, atk, act, kind, pattern], i) =>
  ({ id: i, name, family, hp, atk, act, kind, pattern: pattern.replace(/ /g, '') }));

// [name, icon, effect, value] — every relic does what its text says.
const RELICS_A = [
  ['Amber Sting','◆','sting',1],['Wax Heart','♥','maxhp',8],['Honey Flask','⬢','healBattle',3],
  ['Iron Veil Pin','⛨','blockStart',6],['Pollen Lens','◎','drawFirst',1],['Nectar Vial','⬣','energyFirst',1],
  ['Keeper\'s Grip','✊','str',1],['Silk Gloves','✋','dex',1],['Propolis Coat','♜','thorns',2],
  ['Golden Comb','⬡','goldBonus',15],['Warm Blanket','☾','healRest',10],['Bee Dance Chart','↻','cardReward',1],
  ['Market Token','●','shopDiscount',20],['First Sting Bell','♪','stingTurn1',2],['Venom Sac','☣','venomStart',2],
  ['Saffron Thread','◆','sting',1],['Comb Crown','♛','maxhp',10],['Honeycomb Charm','⬢','healBattle',4],
  ['Wax Shield','⛨','blockStart',8],['Meadow Map','◎','drawFirst',1],['Sugar Cube','⬣','energyFirst',1],
  ['Iron Hive Tool','✊','str',1],['Petal Boots','✋','dex',1],['Thorn Mantle','♜','thorns',3],
  ['Amber Coin','●','goldBonus',20],['Lavender Pillow','☾','healRest',12],['Drafting Lens','↻','cardReward',1],
  ['Keeper\'s Purse','●','shopDiscount',25],['Dawn Bell','♪','stingTurn1',3],['Hornet Venom','☣','venomStart',3],
  ['Queen\'s Sting','◆','sting',2],['Royal Jelly Jar','♥','maxhp',12],['Eternal Honey','⬢','healBattle',5],
  ['Cathedral Wax','⛨','blockStart',10],['Pollen Compass','◎','drawFirst',2],['Nectar Heart','⬣','energyFirst',1],
  ['Bram\'s Hammer','✊','str',2],['Wren\'s Ribbon','✋','dex',2],['Mabel\'s Veil','♜','thorns',4],
  ['Saffron Crown','♛','maxhp',14],['Hive Ledger','●','goldBonus',25],['Moonlit Comb','☾','healRest',15],
  ['Swarm Banner','↻','cardReward',1],['Golden Token','●','shopDiscount',30],['War Bell','♪','stingTurn1',4],
  ['Empress Venom','☣','venomStart',4],['Sting of Ages','◆','sting',2],['First Hive Shard','♥','maxhp',16],
  ['Honey Sun','⬢','healBattle',6],['Wax Bastion','⛨','blockStart',12],['Meadow Telescope','◎','drawFirst',2],
  ['Nectar Sun','⬣','energyFirst',2],['Keeper of Keepers','✊','str',2],['Wind Ribbon','✋','dex',2],
  ['Propolis Throne','♜','thorns',5],['Apiary Deed','●','goldBonus',30],['Dream Comb','☾','healRest',18],
  ['Sting Finale Bell','♪','stingTurn1',5],['Royal Venom','☣','venomStart',5],['The Last Sting','◆','sting',3],
];
const RELICS_B = [
  ['Copper Smoker','♨','blockStart',5],['Pine Resin','♜','thorns',2],['Dried Lavender','☾','healRest',8],
  ['Clay Honey Pot','♥','maxhp',7],['Canvas Veil','⛨','blockStart',6],['Bee Balm','⬢','healBattle',3],
  ['Wooden Frame','✋','dex',1],['Old Hive Tool','✊','str',1],['Sugar Water Flask','⬣','energyFirst',1],
  ['Seed Packet','◎','drawFirst',1],['Garden Gate Key','●','goldBonus',12],['Market Basket','●','shopDiscount',15],
  ['Sting Practice Doll','◆','sting',1],['Morning Bell','♪','stingTurn1',2],['Mite Venom','☣','venomStart',2],
  ['Honey Dipper','⬢','healBattle',3],['Wax Candle','◎','drawFirst',1],['Propolis Seal','⛨','blockStart',7],
  ['Iron Bands','♜','thorns',2],['Keeper\'s Journal','↻','cardReward',1],['Amber Bead','♥','maxhp',8],
  ['Pollen Pocket','◎','drawFirst',1],['Nectar Dropper','⬣','energyFirst',1],['Smoker\'s Gloves','✋','dex',1],
  ['Bellows Charm','✊','str',1],['Honeycomb Tile','⬡','goldBonus',15],['Lavender Sachet','☾','healRest',10],
  ['Bee Escape Ring','●','shopDiscount',20],['Sting Metronome','♪','stingTurn1',2],['Wasp Venom','☣','venomStart',2],
  ['Golden Frame','♥','maxhp',10],['Royal Comb','⬢','healBattle',4],['Silk Veil','⛨','blockStart',8],
  ['Meadow Bell','♪','stingTurn1',3],['Crown Jewel','◆','sting',1],['Honey Throne Cushion','☾','healRest',12],
  ['Extractor Gear','✊','str',1],['Queen Cage Key','↻','cardReward',1],['Apiary Sign','●','goldBonus',18],
  ['Wax Wings','✋','dex',1],['Propolis Armor','♜','thorns',3],['Nectar Flask','⬣','energyFirst',1],
  ['Pollen Crown','♥','maxhp',11],['Sting Manual','◆','sting',1],['Hive Mind Stone','◎','drawFirst',1],
  ['Golden Apiary Key','●','shopDiscount',25],['Dream Honey','☾','healRest',14],['Venom Crown','☣','venomStart',3],
  ['Amber Heart','♥','maxhp',12],['Honey Cathedral Bell','♪','stingTurn1',4],['Wax Throne','⛨','blockStart',10],
  ['Swarm Signal Flag','↻','cardReward',1],['Keeper\'s Oath Stone','✊','str',2],['Wind Veil','✋','dex',2],
  ['Thorn Crown','♜','thorns',4],['Eternal Comb','⬢','healBattle',5],['Nectar of Ages','⬣','energyFirst',2],
  ['Sting Eternal','◆','sting',2],['First Queen\'s Crown','♛','maxhp',15],['Honey Empire Seal','●','goldBonus',35],
];
export const RELICS = [...RELICS_A, ...RELICS_B].map(([name, icon, fx, value], i) =>
  ({ id: i, name, icon, fx, value }));
export const RELIC_TEXT = {
  sting: (v) => `+${v} sting for the run`, maxhp: (v) => `+${v} max HP`,
  healBattle: (v) => `Heal ${v} after each battle`, blockStart: (v) => `Start battles with ${v} block`,
  drawFirst: (v) => `Draw +${v} on turn 1`, energyFirst: (v) => `+${v} energy on turn 1`,
  str: (v) => `+${v} strength`, dex: (v) => `+${v} dexterity`, thorns: (v) => `+${v} thorns`,
  goldBonus: (v) => `+${v}% gold`, healRest: (v) => `Rest heals +${v}`,
  cardReward: () => 'One extra card choice', shopDiscount: (v) => `Shop ${v}% cheaper`,
  stingTurn1: (v) => `+${v} sting on turn 1`, venomStart: (v) => `Foes start with ${v} venom`,
};

// [title, story, choice A, effect A, choice B, effect B]
// effects: healN dmgN goldN maxhpN card relic remove upgrade stingN
const EVENTS_A = [
  ['The Abandoned Hive','Frames hum with nobody home. Honey drips, slow and gold.','Harvest it','gold70','Rest inside','heal14'],
  ['A Wasp Truce','A wasp captain lands, unarmed, and bows. "Trade?"','Trade honey','gold50','Learn her sting','sting1'],
  ['The Pollen Flood','A golden river of pollen pours through the comb.','Ride it','card','Bottle it','gold60'],
  ['Old Keeper\'s Ghost','She points at your deck. "That one. Let it go."','Remove a card','remove','Ask for blessing','maxhp6'],
  ['The Wax Shrine','Candles of beeswax, a thousand years of wishes.','Pray','heal16','Melt an offering','upgrade'],
  ['A Trapped Queen','A young queen buzzes in a spider\'s web.','Free her','relic','Take her crown','gold80;curse'],
  ['The Smoke Room','Sweet smoke. Everything slows. Everything heals.','Breathe deep','heal18','Train in the haze','upgrade'],
  ['Honey Rain','It rains honey for exactly one minute.','Open your mouth','heal12','Fill every jar','gold65'],
  ['The Mite Market','Tiny merchants, tinier prices, suspicious goods.','Buy a relic','relic','Haggle','gold55'],
  ['A Singing Comb','The comb hums a tune your hands remember.','Hum along','card','Carve it out','gold60'],
  ['The Broken Frame','One frame, split clean. Something glints inside.','Reach in','dmg6;relic','Leave it','heal8'],
  ['Bee Dance Lesson','An old scout teaches the waggle dance.','Learn the steps','drawcard','Sell tickets','gold50'],
  ['The Nectar Well','A well of pure nectar, guarded by nobody.','Drink','maxhp8','Fill flasks','gold70'],
  ['A Hornet\'s Apology','"Sorry about the stinging," says the hornet.','Forgive','heal14','Demand tribute','gold75;curse'],
  ['The Wax Museum','Keepers of every age, frozen mid-smile.','Study them','upgrade','Rob the gift shop','gold60'],
  ['Pollen Ghosts','Bees of light drift through the walls.','Follow them','card','Rest among them','heal15'],
  ['The Sting Dojo','A mantis sensei bows. "Again. Harder."','Train','sting1','Spar for gold','dmg8;gold90;curse'],
  ['Honeycomb Maze','The walls rearrange when unobserved.','Trust the bees','relic','Mark your path','gold55'],
  ['A Dying Scout','She whispers coordinates with her last buzz.','Follow them','gold85','Comfort her','heal10;card'],
  ['The Royal Pantry','Jars labeled with years before your birth.','Taste the oldest','maxhp7','Sell the vintage','gold95;curse'],
  ['Wax Wings','A pair of wings, exactly your size. Suspicious.','Try them','card','Melt them down','gold60'],
  ['The Quiet Apiary','No buzzing. Just warm, breathing silence.','Sleep','heal20','Meditate','upgrade'],
  ['A Moth\'s Bargain','"Your shadow for my lantern-light," she offers.','Trade','relic','Refuse politely','heal9'],
  ['The Comb Library','Every cell holds a tiny written memory.','Read one','upgrade','Read them all','dmg5;card'],
  ['Sugar Storm','Crystals fall like sweet hail.','Catch them','gold65','Shelter and heal','heal13'],
  ['The First Sting','A monument to the first bee who ever stung.','Touch it','sting1','Leave honey','heal12'],
  ['Ant Diplomats','Ants in tiny suits present a treaty.','Sign it','gold70','Demand a card','card'],
  ['The Honey Vault','A door of solid wax, a keyhole of amber.','Force it','dmg7;gold110;curse','Knock politely','relic'],
  ['Veil of Petals','Petals drift down, soft as held breath.','Rest','heal16','Gather petals','gold50'],
  ['The Old Smoker','It still works. It remembers every keeper.','Take it','relic','Clean it for gold','gold55'],
  ['A Queenless Swarm','Ten thousand bees, looking for a leader.','Lead them','sting1','Point them home','heal14'],
  ['The Amber Room','Bees frozen in amber, mid-dance, forever.','Free one','card','Chip a souvenir','gold75;curse'],
  ['Meadow Shrine','Clover, sunlight, a bowl of honey left for you.','Drink','heal15','Leave an offering','upgrade'],
  ['The Wasp Nursery','Eggs, warm and humming. Future enemies, maybe friends.','Guard them','maxhp6','Steal the royal jelly','gold80;curse'],
  ['Keeper\'s Lost Journal','Your handwriting. You don\'t remember writing it.','Read the last page','upgrade','Sell it','gold65'],
  ['The Sting Orchard','Fruit that stings back. Delicious, allegedly.','Eat one','dmg5;maxhp9','Harvest carefully','gold70'],
];
const EVENTS_B = [
  ['A Spider\'s Web','A web strung with dewdrops and one gold coin.','Take the coin','gold60','Admire the craft','heal10'],
  ['The Honey Falls','A waterfall of honey, roaring sweetly.','Swim','heal18','Bottle the falls','gold85'],
  ['Moth Lanterns','Moths carry tiny lanterns through the dark comb.','Follow','card','Trade stories','heal12'],
  ['The Wax Oracle','She reads your future in melted wax.','Hear it','upgrade','Ask about gold','gold70'],
  ['A Beetle\'s Hoard','Shiny things, guarded by a very proud beetle.','Challenge him','dmg8;gold100;curse','Flatter him','gold55'],
  ['The Pollen Archive','Dust of a thousand summers, filed by year.','Study','card','Sneeze','heal9'],
  ['Queen\'s Old Crown','Too big for you. Perfect for selling.','Wear it anyway','maxhp7','Sell it','gold90'],
  ['The Sting Choir','Bees harmonize. Your skin prickles, pleasantly.','Join in','sting1','Record and sell','gold60'],
  ['Honeycomb Cathedral','Light through wax windows, gold on gold.','Pray','heal17','Take a candle','relic'],
  ['A Snail\'s Pace','A snail offers a ride. It will take all day.','Ride','heal14','Race him','gold50'],
  ['The Venom Garden','Beautiful flowers. Do not touch. Touching anyway?','Touch','dmg6;card','Photograph','gold55'],
  ['Old Frames','Frames from the first hive, still warm.','Restore one','upgrade','Burn for smoke','heal12'],
  ['The Bee Parliament','Ten thousand bees debate your fate.','Address them','card','Bribe the speaker','gold65'],
  ['Nectar Mirage','A lake of nectar that may not exist.','Drink anyway','heal13','Test with a coin','gold60'],
  ['The Keeper\'s Trial','A door that opens only for the patient.','Wait','relic','Force it','dmg9;gold80'],
  ['Wax Sculptor','She sculpts your likeness in beeswax.','Pose','maxhp6','Commission a relic','relic'],
  ['The Sting Museum','Every famous sting, preserved in amber.','Study technique','sting1','Gift shop','gold58'],
  ['Honey Moon','A second moon, made entirely of honey.','Make a wish','heal16','Harvest moonlight','gold72'],
  ['A Mantis Tea House','The mantis pours. The tea is excellent.','Drink','heal14','Ask for secrets','card'],
  ['The Comb Bank','Bees deposit honey. Interest is generous.','Deposit','gold75','Rob it','dmg10;gold130;curse'],
  ['Pollen Snow','Soft gold snow, warm to the touch.','Play in it','heal12','Shovel and sell','gold62'],
  ['The Last Flower','One flower left in the whole meadow.','Protect it','maxhp8','Pick it','gold88;curse'],
  ['Wasp Poetry','A wasp recites. It is, annoyingly, beautiful.','Applaud','card','Critique it','dmg6;gold70'],
  ['The Honey Throne','Empty. Waiting. It fits you perfectly.','Sit','sting1','Sell the cushion','gold68'],
  ['Amber Rain','Amber drops, each holding a tiny bee.','Catch one','relic','Catch many','gold78'],
  ['The Quiet Comb','A comb where sound goes to rest.','Rest','heal19','Listen closely','upgrade'],
  ['A Frog\'s Advice','"Ribbit," says the frog, wisely.','Heed it','card','Pay for more','gold52'],
  ['The Sting Festival','Bees celebrate the first sting of spring.','Dance','heal13','Win the contest','dmg5;gold95;curse'],
  ['Wax River','A river of warm wax, flowing uphill.','Float','heal15','Pan for amber','gold74'],
  ['The Keeper\'s Mirror','You, but older. She winks.','Ask her secret','upgrade','Ask about gold','gold66'],
  ['Honeycomb Heart','The hive\'s heart, beating slow and gold.','Touch it','maxhp9','Listen','heal16'],
  ['A Cricket\'s Song','The song makes your hands steadier.','Learn it','upgrade','Tip the singer','gold48'],
  ['The Final Frame','One frame left unharvested, by ancient law.','Harvest it','gold120;curse','Honor the law','heal18'],
  ['Bee Ghost Parade','Translucent bees march, banners high.','March with them','sting1','Watch and rest','heal14'],
  ['The Nectar Thief','Caught red-handed, a very small mouse.','Forgive','heal11','Fine him','gold64'],
  ['Sunlit Apiary','Your home, exactly as you left it. Almost.','Rest at home','heal21','Check the stores','gold82'],
];
export const EVENTS = [...EVENTS_A, ...EVENTS_B].map(([title, text, a, fxA, b, fxB], i) =>
  ({ id: i, title, text, choices: [{ label: a, fx: fxA }, { label: b, fx: fxB }] }));

// [name, icon, effect, value, hue] — 24 potions for a 3-slot belt.
// Every bottle does what its label says the moment it is drunk in
// battle: mend, armour, energy, draw, a sharper sting this turn (or
// for the run), a swarm blast, or a status poured over every foe.
const POTION_ROWS = [
  ['Honey Draught', '♥', 'heal', 18, '#e23b3b'],
  ['Wax Tonic', '⛨', 'block', 16, '#2b6cb0'],
  ['Nectar Shot', '⬣', 'energy', 2, '#d98e04'],
  ['Pollen Snuff', '◎', 'draw', 3, '#7c4dbd'],
  ['Sting Venom', '◆', 'stingT', 3, '#d64570'],
  ['Swarm Flask', '⚔', 'dmgAll', 14, '#f2762e'],
  ['Amber Acid', '▼', 'vulnAll', 2, '#6b46c1'],
  ['Smoke Bomb', '☁', 'weakAll', 2, '#5b6b7a'],
  ['Royal Jelly', '♛', 'str', 2, '#b7791f'],
  ['Silk Oil', '✋', 'dex', 2, '#2a9d8f'],
  ['Propolis Brew', '♜', 'thorns', 5, '#5e8c31'],
  ['Hornet Poison', '☣', 'venomAll', 6, '#7cb518'],
  ['Queen’s Cordial', '♥', 'heal', 26, '#c2185b'],
  ['Cathedral Wax', '⛨', 'block', 24, '#1d4e89'],
  ['Sun Nectar', '⬣', 'energy', 3, '#e8a13c'],
  ['Bee Dance Dust', '◎', 'draw', 4, '#9b5de5'],
  ['Empire Venom', '◆', 'stingT', 5, '#a4133c'],
  ['Honey Avalanche', '⚔', 'dmgAll', 20, '#d95d14'],
  ['Cleanse Cordial', '✿', 'cleanse', 10, '#57a64b'],
  ['Golden Elixir', '●', 'gold', 60, '#c99700'],
  ['Heart of the Comb', '⬢', 'maxhp', 6, '#e25822'],
  ['Sting Eternal Drop', '◆', 'stingRun', 1, '#8e2447'],
  ['Ghost Veil Mist', '☁', 'weakAll', 3, '#4a5568'],
  ['Final Harvest', '⚔', 'dmgAll', 26, '#b91c1c'],
];
export const POTIONS = POTION_ROWS.map(([name, icon, fx, value, hue], i) =>
  ({ id: i, name, icon, fx, value, hue }));
export const POTION_TEXT = {
  heal: (v) => `Heal ${v}`, block: (v) => `Gain ${v} block`,
  energy: (v) => `Gain ${v} energy`, draw: (v) => `Draw ${v} cards`,
  stingT: (v) => `+${v} sting this turn`, stingRun: (v) => `+${v} sting for the run`,
  dmgAll: (v) => `Deal ${v} to ALL foes`, vulnAll: (v) => `ALL foes +${v} vulnerable`,
  weakAll: (v) => `ALL foes +${v} weak`, venomAll: (v) => `ALL foes +${v} venom`,
  str: (v) => `+${v} strength`, dex: (v) => `+${v} dexterity`,
  thorns: (v) => `+${v} thorns`, cleanse: (v) => `Heal ${v}, clear venom and weak`,
  gold: (v) => `Gain ${v} gold`, maxhp: (v) => `+${v} max HP`,
};

// [name, icon, condition, metric, target] — 24 trophies, each a real
// threshold over the run ledger (stings, foes down, heat, grade…), so a
// climb earns visible honours on the way up, not only a score at the end.
const ACHIEVEMENT_ROWS = [
  ['First Sting', '◆', 'land 1 sting', 'stings', 1],
  ['Swarm Hand', '🐝', 'land 50 stings in a run', 'stings', 50],
  ['Full Hive', '⬢', 'land 120 stings in a run', 'stings', 120],
  ['Honey Storm', '🌩', 'deal 500 sting damage', 'stingDamage', 500],
  ['Hive Tempest', '🌀', 'deal 1,500 sting damage', 'stingDamage', 1500],
  ['Foe Breaker', '⚔', 'down 10 foes', 'foesDown', 10],
  ['Court Cleaner', '♜', 'down 25 foes', 'foesDown', 25],
  ['Battle Tested', '⛨', 'win 5 battles', 'battles', 5],
  ['Long Climb', '🪜', 'reach floor 10', 'floor', 10],
  ['Top Comb', '👑', 'reach floor 15', 'floor', 15],
  ['Relic Keeper', '✦', 'hold 5 relics', 'relics', 5],
  ['Relic Engine', '⚙', 'hold 8 relics', 'relics', 8],
  ['Full Frames', '▦', 'grow the deck to 16 cards', 'deck', 16],
  ['Honey Rich', '●', 'hold 250 gold', 'gold', 250],
  ['Bottle Opener', '🧪', 'drink 5 potions', 'potionsUsed', 5],
  ['Wax Smith', '⚒', 'forge 3 cards', 'forged', 3],
  ['Heat Walker', '🔥', 'climb at HIVE HEAT 5+', 'heat', 5],
  ['Exterminator’s Season', '☠', 'climb at HIVE HEAT 10', 'heat', 10],
  ['Royal Sting', '♛', 'raise sting to 10 per held card', 'stingValue', 10],
  ['Untouched Veil', '✿', 'reach floor 5 at full hp', 'untouched', 1],
  ['Grade B Keeper', 'B', 'score 8,500 points', 'score', 8500],
  ['Grade S Keeper', 'S', 'score 16,000 points', 'score', 16000],
  ['Hive Saved', '🏆', 'sting the Exterminator down', 'victory', 1],
  ['Season’s Crown', '🌟', 'win at HIVE HEAT 5+', 'hotVictory', 1],
];
export const ACHIEVEMENTS = ACHIEVEMENT_ROWS.map(([name, icon, text, metric, target], i) =>
  ({ id: i, name, icon, text, metric, target }));

// Elite mutations: every elite foe wears one of twelve named affixes,
// previewed on its map node before you choose the route and printed
// under its feet in battle. Each is a real engine rule, never a label:
// armour that regrows, thorns that answer the sting, a veil that sheds
// statuses, a cracked shell the sting punishes, and so on.
const MUTATION_ROWS = [
  ['ARMORED', '⛨', 'starts +12 block, +6 every turn', '#5b7fa6'],
  ['THORNY', '🌵', 'sting and cards bite back 3', '#3f9d63'],
  ['VENOMOUS', '☣', 'its hits add 2 venom', '#7ac74f'],
  ['ENRAGED', '🔥', 'below half hp: +2 strength', '#d92b2b'],
  ['VAMPIRIC', '🩸', 'heals half the damage it deals', '#b03060'],
  ['SWIFT', '💨', 'strikes twice, second at half', '#3aa6a0'],
  ['REGENERATING', '✿', 'heals 6 every turn', '#e58bb1'],
  ['VEILED', '◐', 'immune to vulnerable and weak', '#6b5a8f'],
  ['GREEDY', '●', 'its hits steal 15 gold', '#c9930a'],
  ['CRACKED', '💥', 'held-card sting deals +50%', '#f2762e'],
  ['SWARMING', '🐝', '+1 strength per living ally', '#d9a404'],
  ['COLOSSAL', '♜', '+30% hp, +2 attack', '#8a5a2b'],
];
export const MUTATIONS = MUTATION_ROWS.map(([name, icon, text, hue], i) =>
  ({ id: i, name, icon, text, hue }));

// Dawn gifts: the opening choice. Every run is dealt three of these
// twelve at the hive gate and keeps exactly one — a relic, a sharper
// sting, a thinner deck, gold with a curse riding along — so the
// first decision of the climb already bends the whole build.
const GIFT_ROWS = [
  ['Queen’s Relic', '✦', 'gain a random relic', 'relic', '#b7791f'],
  ['Gilded Curse', '●', '+180 gold, gain a curse card', 'goldcurse', '#6b46c1'],
  ['Ghost’s Snip', '✂', 'remove 2 starter cards', 'snip', '#5b6b7a'],
  ['Deep Comb', '♥', '+12 max HP', 'maxhp', '#e23b3b'],
  ['Sharper Dawn', '♛', '+1 sting for the run', 'sting', '#d64570'],
  ['Full Belt', '🧪', 'fill the potion belt, +40 gold', 'belt', '#2a9d8f'],
  ['Twin Forge', '⚒', 'forge your 2 best cards', 'forge', '#f2762e'],
  ['Royal Draft', '▦', 'add a random rare card', 'rare', '#7c4dbd'],
  ['Honey Purse', '●', '+120 gold', 'gold', '#c99700'],
  ['Wax Armour', '⛨', 'start every battle +6 block', 'block', '#2b6cb0'],
  ['Pollen Satchel', '✋', 'draw +2 on turn 1 of every battle', 'draw', '#3f9d63'],
  ['Thorn Crown', '🌵', '+3 thorns every battle', 'thorns', '#5e8c31'],
];
export const GIFTS = GIFT_ROWS.map(([name, icon, text, fx, hue], i) =>
  ({ id: i, name, icon, text, fx, hue }));

// The eleven statuses, one table for keeper and foe alike: block,
// vulnerable, weak and venom ride both sides; strength, dexterity,
// thorns and sting surge are the keeper's engine (foes wear strength
// too); marked, fog and chained are what held curses leave behind.
// Every plate in battle and every row in the guide reads this table,
// so a status can never mean one thing on a card and another at feet.
const STATUS_ROWS = [
  ['block', '⛨', 'BLOCK', 'soaks first', '#2b6cb0'],
  ['vuln', '◎', 'VULNERABLE', '+50% taken', '#d64570'],
  ['weak', '▼', 'WEAK', 'atk −25%', '#6b46c1'],
  ['venom', '☣', 'VENOM', 'ticks hp/turn', '#5e8c31'],
  ['str', '▲', 'STRENGTH', '+atk each', '#f2762e'],
  ['dex', '✋', 'DEXTERITY', '+block/cards', '#2a9d8f'],
  ['thorns', '🌵', 'THORNS', 'hits back', '#5e8c31'],
  ['sting', '◆', 'STING SURGE', 'this turn', '#d98e04'],
  ['mark', '✚', 'MARKED', 'hits harder', '#b91c1c'],
  ['fog', '≋', 'POLLEN FOG', 'draw fewer', '#5b6b7a'],
  ['chain', '⛓', 'CHAINED', 'less energy', '#4a2c04'],
];
export const STATUSES = STATUS_ROWS.map(([key, icon, name, text, hue]) =>
  ({ key, icon, name, text, hue }));
export const STATUS_BY_KEY = Object.fromEntries(STATUSES.map((s) => [s.key, s]));

export const COUNTS = {
  keepers: KEEPERS.length,
  cards: CARDS.filter((c) => c.type !== 'X').length,
  curses: CARDS.filter((c) => c.type === 'X').length,
  foes: FOES.length,
  mutations: MUTATIONS.length,
  bosses: FOES.filter((f) => f.kind === 'b').length,
  relics: RELICS.length, events: EVENTS.length, potions: POTIONS.length,
  trophies: ACHIEVEMENTS.length, gifts: GIFTS.length, statuses: STATUSES.length,
  floors: 15, acts: 3,
};
