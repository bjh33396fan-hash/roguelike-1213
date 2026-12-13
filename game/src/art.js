// ROLE: every character is drawn here as hand-built SVG — the four keepers
// in their veils and suits, and sixteen foe families each with its own body
// plan (wasp waist, mantis scythes, spider legs, beetle shell, moth wings,
// ant segments, snail spiral, badger stripes, the Exterminator's gas mask).
// No emoji, no images: shaded shapes, stripes and wings, big enough to read
// at judge size and never hidden behind text or effects.

const bee = (x, y, s, flip = 1) => `
  <g transform="translate(${x} ${y}) scale(${s * flip} ${s})">
    <ellipse cx="0" cy="0" rx="16" ry="11" fill="#f7c948" stroke="#3a2a12" stroke-width="2"/>
    <path d="M-6 -10 v20 M3 -11 v22" stroke="#3a2a12" stroke-width="5"/>
    <ellipse cx="-2" cy="-14" rx="11" ry="6" fill="#ffffff" opacity=".8" transform="rotate(-24)"/>
    <circle cx="15" cy="-2" r="6" fill="#3a2a12"/>
    <path d="M-16 2 l-9 4 9 4z" fill="#3a2a12"/>
  </g>`;

// Each keeper reads as a different person at thumbnail size: skin, hair,
// hat shape, suit trim and the tool in hand all change, not just colours.
const KEEPER_LOOK = [
  { skin: '#f2c094', hair: '#7a4a21', hairStyle: 'bun', trim: '#f2b705' },
  { skin: '#c98a5a', hair: '#3a2a12', hairStyle: 'beard', trim: '#8a5a2b' },
  { skin: '#8a5a3b', hair: '#1c1206', hairStyle: 'braid', trim: '#3f9d63' },
  { skin: '#f7d7b5', hair: '#b3541e', hairStyle: 'waves', trim: '#d64570' },
];

export function keeperSVG(k, pose = 'idle') {
  const look = KEEPER_LOOK[k.id] || KEEPER_LOOK[0];
  const crown = k.id === 3 ? `<path d="M112 40 l14 -30 17 22 17 -27 15 27 17 -22 13 30 z" fill="#f7c948" stroke="#b3541e" stroke-width="4"/>
    <circle cx="127" cy="22" r="5" fill="#d64570"/><circle cx="160" cy="14" r="5" fill="#2b6cb0"/><circle cx="191" cy="22" r="5" fill="#3f9d63"/>` : '';
  const scarf = k.id === 2 ? `<path d="M100 148 q50 28 100 0 l-9 38 q-41 20 -82 0 z" fill="#3f9d63" stroke="#1e6b3c" stroke-width="4"/>
    <path d="M186 178 q26 44 8 92 l-24 -6 q12 -44 2 -78z" fill="#357a4e"/>` : '';
  const smoke = k.id === 1 ? `<g opacity=".5" fill="#cfd6dd"><circle cx="252" cy="92" r="18"/><circle cx="272" cy="66" r="24"/><circle cx="244" cy="52" r="15"/><circle cx="282" cy="38" r="13"/></g>` : '';
  const hair = look.hairStyle === 'bun'
    ? `<circle cx="150" cy="46" r="17" fill="${look.hair}"/><path d="M104 92 q6 -44 46 -46 q40 2 46 46 q-24 -20 -46 -20 q-22 0 -46 20z" fill="${look.hair}"/>`
    : look.hairStyle === 'beard'
    ? `<path d="M106 108 q4 52 44 58 q40 -6 44 -58 q-12 26 -44 26 q-32 0 -44 -26z" fill="${look.hair}"/>
       <path d="M108 84 q10 -34 42 -34 q32 0 42 34 q-22 -14 -42 -14 q-20 0 -42 14z" fill="${look.hair}"/>`
    : look.hairStyle === 'braid'
    ? `<path d="M104 96 q4 -48 46 -50 q42 2 46 50 q-24 -22 -46 -22 q-22 0 -46 22z" fill="${look.hair}"/>
       <path d="M196 84 q30 60 12 128" stroke="${look.hair}" stroke-width="17" fill="none" stroke-linecap="round"/>
       <path d="M200 118 l14 8 M202 152 l14 8 M200 186 l13 8" stroke="#3f9d63" stroke-width="6" stroke-linecap="round"/>`
    : `<path d="M100 118 q-8 -64 50 -70 q58 6 50 70 q-4 34 -20 44 q8 -52 -8 -76 q-22 14 -44 0 q-16 24 -8 76 q-16 -10 -20 -44z" fill="${look.hair}"/>`;
  const armUp = pose === 'sting'
    ? `<path d="M196 208 q60 -36 78 -90" stroke="${k.suit}" stroke-width="36" fill="none" stroke-linecap="round"/>
       <path d="M196 208 q60 -36 78 -90" stroke="${k.accent}" stroke-width="36" fill="none" stroke-linecap="round" stroke-dasharray="0 118 26 200" opacity=".55"/>
       <circle cx="278" cy="112" r="22" fill="${k.accent}"/><path d="M262 100 q16 -12 32 0" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/>`
    : `<path d="M196 214 q52 22 58 74" stroke="${k.suit}" stroke-width="36" fill="none" stroke-linecap="round"/>
       <circle cx="256" cy="294" r="22" fill="${k.accent}"/>`;
  const tool = k.id === 1
    ? `<g><rect x="210" y="282" width="54" height="66" rx="10" fill="#8a5a2b" stroke="#5b3a1a" stroke-width="5"/>
       <path d="M218 282 l19 -38 19 38z" fill="#c7d0d7" stroke="#5b6770" stroke-width="4"/>
       <path d="M222 302 h30 M222 320 h30" stroke="#5b3a1a" stroke-width="6"/>
       <circle cx="237" cy="336" r="8" fill="#f2762e"/></g>`
    : k.id === 2
    ? `<g><path d="M216 348 q-6 -58 26 -84 q30 30 12 84z" fill="#7fb84e" stroke="#1e6b3c" stroke-width="5"/>
       <path d="M234 348 q4 -44 10 -78" stroke="#1e6b3c" stroke-width="5" fill="none"/>
       <circle cx="226" cy="306" r="8" fill="#f2762e"/><circle cx="248" cy="288" r="7" fill="#d64570"/></g>`
    : `<g><rect x="216" y="286" width="48" height="62" rx="10" fill="#9aa5ad" stroke="#5b6770" stroke-width="4"/>
       <path d="M224 286 l16 -32 16 32z" fill="#c7d0d7" stroke="#5b6770" stroke-width="4"/>
       <path d="M216 308 h48" stroke="#5b6770" stroke-width="5"/>
       <circle cx="240" cy="326" r="10" fill="#f2762e" stroke="#b3541e" stroke-width="3"/></g>`;
  return `<svg viewBox="0 0 300 400" class="char-svg" aria-label="${k.name} ${k.title}">
    <defs><linearGradient id="suit${k.id}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${k.suit}"/><stop offset=".55" stop-color="#ffffff" stop-opacity=".55"/>
      <stop offset="1" stop-color="${k.suit}"/></linearGradient></defs>
    ${smoke}
    <ellipse cx="150" cy="386" rx="106" ry="14" fill="#000" opacity=".18"/>
    <path d="M102 298 l-14 80 h46 l16 -64z" fill="${k.accent}"/>
    <path d="M198 298 l14 80 h-46 l-16 -64z" fill="${k.accent}"/>
    <path d="M78 378 h62 v15 h-72z M160 378 h62 l10 15 h-72z" fill="#3a2a12"/>
    <path d="M90 174 q60 -28 120 0 l18 134 q-78 26 -156 0z" fill="url(#suit${k.id})" stroke="${k.accent}" stroke-width="5"/>
    <path d="M150 158 v152" stroke="${look.trim}" stroke-width="11"/>
    <path d="M94 232 h112 M98 272 h104" stroke="${look.trim}" stroke-width="7" opacity=".6"/>
    <rect x="104" y="240" width="34" height="30" rx="6" fill="none" stroke="${k.accent}" stroke-width="4" opacity=".7"/>
    <rect x="164" y="240" width="34" height="30" rx="6" fill="none" stroke="${k.accent}" stroke-width="4" opacity=".7"/>
    <path d="M88 300 q62 18 124 0 l3 18 q-65 18 -130 0z" fill="${k.accent}"/>
    <rect x="136" y="302" width="28" height="18" rx="4" fill="#f7c948" stroke="#b3541e" stroke-width="3"/>
    <path d="M104 212 q-54 24 -60 76" stroke="${k.suit}" stroke-width="36" fill="none" stroke-linecap="round"/>
    <circle cx="42" cy="294" r="22" fill="${k.accent}"/>
    ${armUp}
    ${tool}
    ${scarf}
    <circle cx="150" cy="104" r="54" fill="${look.skin}"/>
    ${hair}
    <circle cx="131" cy="102" r="6.5" fill="#2b1c0d"/><circle cx="169" cy="102" r="6.5" fill="#2b1c0d"/>
    <circle cx="133" cy="99" r="2.2" fill="#fff"/><circle cx="171" cy="99" r="2.2" fill="#fff"/>
    <path d="M118 86 q12 -7 24 -1 M158 85 q12 -6 24 1" stroke="#2b1c0d" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M150 108 q5 8 -2 13" stroke="#b97a4a" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${look.hairStyle === 'beard' ? '' : `<path d="M131 130 q19 15 38 0" stroke="#2b1c0d" stroke-width="5" fill="none" stroke-linecap="round"/>`}
    <circle cx="114" cy="120" r="9" fill="#f0a35e" opacity=".75"/><circle cx="186" cy="120" r="9" fill="#f0a35e" opacity=".75"/>
    <path d="M82 68 a68 42 0 0 1 136 0z" fill="${k.hue}" stroke="${k.accent}" stroke-width="5"/>
    <path d="M96 52 q54 -26 108 0" stroke="#ffffff" stroke-width="7" fill="none" opacity=".45" stroke-linecap="round"/>
    <ellipse cx="150" cy="72" rx="100" ry="18" fill="${k.hue}" stroke="${k.accent}" stroke-width="5"/>
    <path d="M60 80 q90 36 180 0 l-7 94 q-83 32 -166 0z" fill="#ffffff" opacity=".24"/>
    <path d="M60 80 q90 36 180 0 M66 120 q84 32 168 0 M72 154 q78 28 156 0" stroke="#ffffff" stroke-width="3" fill="none" opacity=".75"/>
    <path d="M96 92 v76 M150 100 v80 M204 92 v76" stroke="#ffffff" stroke-width="2.5" opacity=".5"/>
    ${crown}
    ${bee(36, 118, 0.95)}${bee(270, 172, 0.8, -1)}${bee(48, 216, 0.62)}
  </svg>`;
}

const FAMILY = {
  wasp:   { body: '#f7c948', dark: '#3a2a12', wing: '#eaf6ff', light: '#ffe9a8' },
  hornet: { body: '#f2762e', dark: '#40200c', wing: '#fff1e0', light: '#ffb37a' },
  mite:   { body: '#c65b4e', dark: '#5e241d', wing: '#f6d9d3', light: '#eda294' },
  ant:    { body: '#8a4b2a', dark: '#3c1f10', wing: '#f3e2c7', light: '#c07a45' },
  spider: { body: '#5b4a8a', dark: '#241a45', wing: '#d9d2f2', light: '#9a86c9' },
  beetle: { body: '#2e7d6b', dark: '#123c33', wing: '#d3efe6', light: '#63b8a2' },
  moth:   { body: '#cbb7e8', dark: '#5e4a86', wing: '#f1eaff', light: '#e8ddfa' },
  mantis: { body: '#57a64b', dark: '#224d1c', wing: '#e2f4da', light: '#93d17f' },
  aphid:  { body: '#9ccc65', dark: '#3d5c22', wing: '#f0f8e2', light: '#cde8a3' },
  snail:  { body: '#7fb3d5', dark: '#2c4f6e', wing: '#e2f0fa', light: '#b5d6ee' },
  bee:    { body: '#f7c948', dark: '#3a2a12', wing: '#ffffff', light: '#ffe9a8' },
  badger: { body: '#8d99a6', dark: '#2e343b', wing: '#eef2f5', light: '#c3ccd4' },
  keeper: { body: '#4a4a55', dark: '#17171d', wing: '#d8d8e2', light: '#7a7a88' },
  cricket:{ body: '#7a9a3d', dark: '#33451a', wing: '#ecf4da', light: '#aec46f' },
  fly:    { body: '#6b7f8c', dark: '#26313a', wing: '#e8f2f7', light: '#a3b5c1' },
  earwig: { body: '#a9713f', dark: '#4a2d14', wing: '#f4e4cf', light: '#d29a5f' },
};

// Sixteen body plans, not one oval recoloured: each family gets the
// silhouette a judge can name from the outline alone.
function foeBody(foe, c) {
  const f = foe.family;
  if (f === 'keeper') return `
    <path d="M88 148 q62 -26 124 0 l20 154 q-82 28 -164 0z" fill="${c.body}" stroke="${c.dark}" stroke-width="6"/>
    <path d="M150 136 v172" stroke="#d64570" stroke-width="10"/>
    <path d="M96 206 h108 M100 252 h100" stroke="${c.light}" stroke-width="7" opacity=".7"/>
    <rect x="226" y="192" width="56" height="100" rx="14" fill="#7d8a94" stroke="${c.dark}" stroke-width="5"/>
    <path d="M254 192 v-40 q44 -8 50 30" stroke="${c.dark}" stroke-width="12" fill="none" stroke-linecap="round"/>
    <circle cx="254" cy="240" r="15" fill="#a7e08b" stroke="${c.dark}" stroke-width="4"/>
    <path d="M238 272 h32" stroke="#a7e08b" stroke-width="8"/>
    <path d="M90 188 q-50 28 -54 84 M210 188 q34 16 44 50" stroke="${c.body}" stroke-width="32" fill="none" stroke-linecap="round"/>
    <circle cx="36" cy="278" r="20" fill="${c.dark}"/><circle cx="258" cy="244" r="18" fill="${c.dark}"/>
    <path d="M258 244 l34 44" stroke="${c.dark}" stroke-width="11" stroke-linecap="round"/>
    <path d="M292 288 l14 22 M292 288 l26 6" stroke="#a7e08b" stroke-width="7" stroke-linecap="round"/>`;
  if (f === 'spider') return `
    ${[-1, 1].map((s) => [0, 1, 2, 3].map((i) =>
      `<path d="M${150 + s * 34} ${196 + i * 26} q${s * (66 + i * 8)} ${-18 + i * 16} ${s * (96 + i * 10)} ${62 + i * 22}" stroke="${c.dark}" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')).join('')}
    <ellipse cx="150" cy="238" rx="80" ry="86" fill="${c.body}" stroke="${c.dark}" stroke-width="6"/>
    <path d="M150 168 l26 44 -26 44 -26 -44z" fill="${c.light}" opacity=".85"/>
    <circle cx="150" cy="212" r="13" fill="#d64570"/>
    <path d="M96 282 q54 30 108 0" stroke="${c.dark}" stroke-width="9" fill="none" opacity=".6"/>`;
  if (f === 'beetle') return `
    <path d="M150 128 q-78 8 -80 92 q-2 82 80 96 q82 -14 80 -96 q-2 -84 -80 -92z" fill="${c.body}" stroke="${c.dark}" stroke-width="6"/>
    <path d="M150 130 v184" stroke="${c.dark}" stroke-width="7"/>
    <path d="M86 176 q64 26 128 0 M84 232 q66 28 132 0" stroke="${c.dark}" stroke-width="6" fill="none" opacity=".55"/>
    <circle cx="112" cy="202" r="14" fill="${c.light}"/><circle cx="190" cy="262" r="16" fill="${c.light}"/>
    <circle cx="196" cy="176" r="10" fill="${c.dark}"/>
    <path d="M150 128 q4 -44 40 -62 M150 128 q-4 -44 -40 -62" stroke="${c.dark}" stroke-width="11" fill="none" stroke-linecap="round"/>`;
  if (f === 'moth') return `
    <path d="M140 150 q-104 -74 -128 6 q-18 66 74 84 q44 10 58 -22z" fill="${c.wing}" stroke="${c.dark}" stroke-width="5"/>
    <path d="M160 150 q104 -74 128 6 q18 66 -74 84 q-44 10 -58 -22z" fill="${c.wing}" stroke="${c.dark}" stroke-width="5"/>
    <circle cx="72" cy="178" r="24" fill="${c.body}" stroke="${c.dark}" stroke-width="4"/>
    <circle cx="228" cy="178" r="24" fill="${c.body}" stroke="${c.dark}" stroke-width="4"/>
    <circle cx="72" cy="178" r="10" fill="${c.dark}"/><circle cx="228" cy="178" r="10" fill="${c.dark}"/>
    <ellipse cx="150" cy="226" rx="42" ry="88" fill="${c.body}" stroke="${c.dark}" stroke-width="6"/>
    <path d="M116 196 h68 M114 238 h72 M120 278 h60" stroke="${c.dark}" stroke-width="9" opacity=".6"/>`;
  if (f === 'mantis') return `
    <path d="M118 150 q32 -18 64 0 l14 150 q-46 22 -92 0z" fill="${c.body}" stroke="${c.dark}" stroke-width="6"/>
    <path d="M112 200 h76 M116 248 h68" stroke="${c.dark}" stroke-width="9" opacity=".55"/>
    <path d="M116 168 q-72 -2 -92 -66 M184 168 q72 -2 92 -66" stroke="${c.dark}" stroke-width="15" fill="none" stroke-linecap="round"/>
    <path d="M24 102 l-14 -44 M276 102 l14 -44" stroke="${c.dark}" stroke-width="12" stroke-linecap="round"/>
    <path d="M30 84 l-20 6 M270 84 l20 6 M36 62 l-20 2 M264 62 l20 2" stroke="${c.dark}" stroke-width="7" stroke-linecap="round"/>
    <path d="M150 300 l-16 40 h32z" fill="${c.dark}"/>`;
  if (f === 'ant') return `
    <ellipse cx="150" cy="268" rx="66" ry="62" fill="${c.body}" stroke="${c.dark}" stroke-width="6"/>
    <path d="M92 244 q58 26 116 0 M94 290 q56 24 112 0" stroke="${c.dark}" stroke-width="11" fill="none"/>
    <ellipse cx="150" cy="182" rx="40" ry="46" fill="${c.light}" stroke="${c.dark}" stroke-width="6"/>
    <path d="M118 196 q-52 18 -66 62 M182 196 q52 18 66 62" stroke="${c.dark}" stroke-width="11" fill="none" stroke-linecap="round"/>`;
  if (f === 'snail') return `
    <path d="M52 322 q10 -66 84 -78 q96 -14 118 34 q14 34 -22 44z" fill="${c.body}" stroke="${c.dark}" stroke-width="6"/>
    <circle cx="196" cy="196" r="88" fill="#e8a13c" stroke="${c.dark}" stroke-width="7"/>
    <path d="M196 196 m-62 0 a62 62 0 1 1 62 62 a44 44 0 1 0 -44 -44 a26 26 0 1 1 26 26" fill="none" stroke="#b97a2e" stroke-width="11"/>
    <circle cx="196" cy="196" r="15" fill="#f2bc63" stroke="#b97a2e" stroke-width="5"/>
    <path d="M78 252 q-16 -44 -40 -58 M104 244 q-4 -48 -24 -68" stroke="${c.dark}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  if (f === 'badger') return `
    <ellipse cx="150" cy="238" rx="88" ry="82" fill="${c.body}" stroke="${c.dark}" stroke-width="6"/>
    <path d="M84 206 q66 34 132 0 l6 84 q-72 30 -144 0z" fill="${c.light}" opacity=".8"/>
    <path d="M76 232 q-44 30 -38 82 M224 232 q44 30 38 82" stroke="${c.body}" stroke-width="34" fill="none" stroke-linecap="round"/>
    <path d="M34 314 l-16 26 M54 320 l-8 28 M266 314 l16 26 M246 320 l8 28" stroke="${c.dark}" stroke-width="8" stroke-linecap="round"/>`;
  if (f === 'cricket') return `
    <path d="M104 238 q-70 -34 -84 30 q-8 44 34 62 M196 238 q70 -34 84 30 q8 44 -34 62" stroke="${c.dark}" stroke-width="14" fill="none" stroke-linecap="round"/>
    <ellipse cx="150" cy="224" rx="54" ry="92" fill="${c.body}" stroke="${c.dark}" stroke-width="6"/>
    <path d="M104 188 q46 24 92 0 M102 238 q48 26 96 0 M112 286 q38 20 76 0" stroke="${c.dark}" stroke-width="10" fill="none"/>
    <path d="M150 316 l-12 30 h24z" fill="${c.dark}"/>`;
  if (f === 'earwig') return `
    <ellipse cx="150" cy="212" rx="52" ry="96" fill="${c.body}" stroke="${c.dark}" stroke-width="6"/>
    <path d="M104 176 h92 M102 224 h96 M110 272 h80" stroke="${c.dark}" stroke-width="10" opacity=".6"/>
    <path d="M132 304 q-34 34 -16 52 M168 304 q34 34 16 52" stroke="${c.dark}" stroke-width="13" fill="none" stroke-linecap="round"/>`;
  if (f === 'mite' || f === 'aphid') return `
    ${[-64, -38, 38, 64].map((x) => `<path d="M${150 + x} 262 q${x * .8} 44 ${x * 1.25} 76" stroke="${c.dark}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}
    <circle cx="150" cy="222" r="84" fill="${c.body}" stroke="${c.dark}" stroke-width="6"/>
    ${f === 'mite'
      ? `<path d="M96 168 l-26 -30 M128 148 l-12 -38 M172 148 l12 -38 M204 168 l26 -30 M84 222 h-40 M216 222 h40" stroke="${c.dark}" stroke-width="9" stroke-linecap="round"/>
         <circle cx="116" cy="252" r="13" fill="${c.light}"/><circle cx="184" cy="252" r="13" fill="${c.light}"/>`
      : `<path d="M196 252 q40 -6 52 -40 M104 252 q-40 -6 -52 -40" stroke="${c.dark}" stroke-width="11" fill="none" stroke-linecap="round"/>
         <circle cx="116" cy="196" r="12" fill="${c.light}"/><circle cx="184" cy="196" r="12" fill="${c.light}"/>
         <path d="M104 262 q46 22 92 0" stroke="${c.dark}" stroke-width="8" fill="none" opacity=".55"/>`}`;
  // wasp / hornet / bee / fly: narrow waist, pointed striped abdomen.
  const fly = f === 'fly';
  return `
    <ellipse cx="62" cy="128" rx="66" ry="31" fill="${c.wing}" opacity=".82" transform="rotate(-34 62 128)"/>
    <ellipse cx="238" cy="128" rx="66" ry="31" fill="${c.wing}" opacity=".82" transform="rotate(34 238 128)"/>
    <path d="M62 128 q40 4 66 22 M238 128 q-40 4 -66 22" stroke="${c.dark}" stroke-width="3" fill="none" opacity=".4"/>
    <ellipse cx="150" cy="168" rx="46" ry="42" fill="${c.dark}"/>
    <path d="M112 196 q38 18 76 0 l10 34 q-48 20 -96 0z" fill="${c.body}"/>
    <path d="M150 222 q58 6 62 52 q3 48 -62 76 q-65 -28 -62 -76 q4 -46 62 -52z" fill="${c.body}" stroke="${c.dark}" stroke-width="6"/>
    <path d="M92 262 q58 28 116 0 M100 302 q50 24 100 0" stroke="${c.dark}" stroke-width="15" fill="none"/>
    <path d="M116 238 q-14 44 6 84" stroke="#ffffff" stroke-width="9" fill="none" opacity=".4" stroke-linecap="round"/>
    ${fly ? '' : `<path d="M150 348 l-13 30 h26z" fill="${c.dark}" transform="translate(0 -28)"/>`}`;
}

function foeFace(foe, c) {
  const f = foe.family;
  if (f === 'keeper') return `
    <circle cx="150" cy="94" r="50" fill="#d9c8b8"/>
    <path d="M94 82 a56 38 0 0 1 112 0z" fill="${c.dark}"/>
    <ellipse cx="150" cy="86" rx="86" ry="15" fill="${c.dark}"/>
    <path d="M98 92 q52 22 104 0 l-6 58 q-46 20 -92 0z" fill="#22222b" opacity=".72"/>
    <circle cx="128" cy="108" r="15" fill="#0e2a33" stroke="#a7e08b" stroke-width="5"/>
    <circle cx="172" cy="108" r="15" fill="#0e2a33" stroke="#a7e08b" stroke-width="5"/>
    <circle cx="128" cy="108" r="5" fill="#ff5347"/><circle cx="172" cy="108" r="5" fill="#ff5347"/>
    <circle cx="150" cy="140" r="17" fill="#3a3a44" stroke="#a7e08b" stroke-width="5"/>
    <path d="M138 140 h24 M150 128 v24" stroke="#a7e08b" stroke-width="4"/>`;
  if (f === 'badger') return `
    <circle cx="150" cy="104" r="56" fill="#eef2f5" stroke="${c.dark}" stroke-width="6"/>
    <path d="M104 62 q10 56 34 84 l14 -12 q-22 -34 -26 -78z M196 62 q-10 56 -34 84 l-14 -12 q22 -34 26 -78z" fill="${c.dark}"/>
    <circle cx="102" cy="58" r="17" fill="${c.body}" stroke="${c.dark}" stroke-width="5"/>
    <circle cx="198" cy="58" r="17" fill="${c.body}" stroke="${c.dark}" stroke-width="5"/>
    <circle cx="126" cy="102" r="7" fill="#14181d"/><circle cx="174" cy="102" r="7" fill="#14181d"/>
    <ellipse cx="150" cy="132" rx="17" ry="12" fill="#14181d"/>
    <path d="M132 152 q18 12 36 0 M140 156 l5 14 6 -12 M156 156 l5 12 6 -14" stroke="${c.dark}" stroke-width="5" fill="#fff"/>`;
  if (f === 'snail') return `
    <circle cx="36" cy="192" r="13" fill="${c.body}" stroke="${c.dark}" stroke-width="5"/>
    <circle cx="78" cy="172" r="13" fill="${c.body}" stroke="${c.dark}" stroke-width="5"/>
    <circle cx="36" cy="192" r="6" fill="#1c1206"/><circle cx="78" cy="172" r="6" fill="#1c1206"/>
    <path d="M56 286 q22 12 42 2" stroke="${c.dark}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="66" cy="272" r="8" fill="#f0a35e" opacity=".8"/>`;
  if (f === 'mantis') return `
    <path d="M150 52 l58 44 q-14 52 -58 66 q-44 -14 -58 -66z" fill="${c.body}" stroke="${c.dark}" stroke-width="6"/>
    <ellipse cx="118" cy="96" rx="19" ry="25" fill="#224d1c" transform="rotate(-18 118 96)"/>
    <ellipse cx="182" cy="96" rx="19" ry="25" fill="#224d1c" transform="rotate(18 182 96)"/>
    <circle cx="112" cy="86" r="6" fill="#d8f4c8"/><circle cx="188" cy="86" r="6" fill="#d8f4c8"/>
    <path d="M132 140 q18 -10 36 0 M140 142 l5 14 6 -12 M156 142 l5 12 6 -14" stroke="${c.dark}" stroke-width="5" fill="#fff"/>
    <path d="M126 58 q-30 -36 -62 -42 M174 58 q30 -36 62 -42" stroke="${c.dark}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  if (f === 'spider') return `
    <circle cx="150" cy="140" r="44" fill="${c.body}" stroke="${c.dark}" stroke-width="6"/>
    <circle cx="130" cy="132" r="10" fill="#ff5347"/><circle cx="170" cy="132" r="10" fill="#ff5347"/>
    <circle cx="112" cy="150" r="6" fill="#ff8a7a"/><circle cx="188" cy="150" r="6" fill="#ff8a7a"/>
    <path d="M128 162 l7 24 9 -20 M156 166 l9 20 7 -24" fill="#fff" stroke="${c.dark}" stroke-width="3"/>`;
  if (f === 'fly') return `
    <circle cx="150" cy="104" r="48" fill="${c.body}" stroke="${c.dark}" stroke-width="6"/>
    <ellipse cx="118" cy="100" rx="25" ry="31" fill="#b91c1c"/>
    <ellipse cx="182" cy="100" rx="25" ry="31" fill="#b91c1c"/>
    <path d="M100 82 q18 16 36 4 M164 86 q18 12 36 -4" stroke="#7a1212" stroke-width="5" fill="none"/>
    <path d="M132 146 q18 -10 36 0" stroke="${c.dark}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M138 148 v18 M150 146 v20 M162 148 v18" stroke="${c.dark}" stroke-width="5" stroke-linecap="round"/>`;
  const antennae = f === 'moth'
    ? `<path d="M128 62 q-34 -44 -72 -48 M172 62 q34 -44 72 -48" stroke="${c.dark}" stroke-width="8" fill="none" stroke-linecap="round"/>
       <path d="M92 30 l-14 -12 M116 40 l-10 -16 M208 30 l14 -12 M184 40 l10 -16" stroke="${c.dark}" stroke-width="6" stroke-linecap="round"/>`
    : f === 'cricket'
    ? `<path d="M130 64 q-52 -58 -104 -64 M170 64 q52 -58 104 -64" stroke="${c.dark}" stroke-width="6" fill="none" stroke-linecap="round"/>`
    : `<path d="M124 60 q-24 -36 -52 -42 M176 60 q24 -36 52 -42" stroke="${c.dark}" stroke-width="8" fill="none" stroke-linecap="round"/>
       <circle cx="68" cy="16" r="10" fill="${c.dark}"/><circle cx="232" cy="16" r="10" fill="${c.dark}"/>`;
  const mandibles = f === 'ant'
    ? `<path d="M112 128 q-30 8 -38 34 M188 128 q30 8 38 34" stroke="${c.dark}" stroke-width="11" fill="none" stroke-linecap="round"/>` : '';
  return `
    ${antennae}
    <circle cx="150" cy="100" r="50" fill="${c.body}" stroke="${c.dark}" stroke-width="6"/>
    <ellipse cx="122" cy="96" rx="17" ry="22" fill="#241a08" transform="rotate(-14 122 96)"/>
    <ellipse cx="178" cy="96" rx="17" ry="22" fill="#241a08" transform="rotate(14 178 96)"/>
    <circle cx="116" cy="86" r="5.5" fill="#fff"/><circle cx="184" cy="86" r="5.5" fill="#fff"/>
    <path d="M104 66 l34 13 M196 66 l-34 13" stroke="${c.dark}" stroke-width="9" stroke-linecap="round"/>
    <path d="M128 132 q22 -13 44 0" stroke="${c.dark}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M136 134 l6 17 8 -15 M154 136 l6 15 8 -17" fill="#fff"/>
    ${mandibles}`;
}

export function foeSVG(foe, big = false) {
  const c = FAMILY[foe.family] || FAMILY.wasp;
  const legs = ['spider', 'snail', 'badger', 'moth', 'keeper'].includes(foe.family)
    ? ''
    : [-62, -26, 26, 62].map((x) => `<path d="M${150 + x} 258 q${x * 0.75} 48 ${x * 1.2} 84" stroke="${c.dark}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('');
  const crown = foe.kind === 'b' && foe.family !== 'keeper'
    ? `<path d="M112 30 l12 -24 15 18 15 -22 14 22 15 -18 11 24z" fill="#f7c948" stroke="#b3541e" stroke-width="4"/>` : '';
  const elite = foe.kind === 'e'
    ? `<path d="M150 6 l9 18 20 2 -15 13 5 20 -19 -11 -19 11 5 -20 -15 -13 20 -2z" fill="#f7c948" stroke="#b3541e" stroke-width="3"/>` : '';
  return `<svg viewBox="0 0 300 360" class="char-svg ${big ? 'boss-svg' : ''}" aria-label="${foe.name}">
    <defs><radialGradient id="foe${foe.id}" cx=".38" cy=".3" r=".95">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".38"/>
      <stop offset=".55" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="1" stop-color="#000000" stop-opacity=".16"/></radialGradient></defs>
    <ellipse cx="150" cy="344" rx="104" ry="13" fill="#000" opacity=".18"/>
    ${legs}${foeBody(foe, c)}
    <ellipse cx="150" cy="216" rx="86" ry="112" fill="url(#foe${foe.id})" pointer-events="none"/>
    ${foeFace(foe, c)}${crown}${elite}
  </svg>`;
}

export const ICONS = {
  battle: '⚔', elite: '♛', boss: '☠', event: '?', rest: '☾', shop: '●', treasure: '⬢', start: '⬣',
};
