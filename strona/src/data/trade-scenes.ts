// Illustrations for the Trades section (TradeScenes.astro): one hand-drawn SVG scene per trade, all from the same kit,
// so they read as one set. Rules: viewBox 960x500, subject on the right (x 420-940), the left stays clear for the
// headline; black 4px outlines; lime, white, black and greys carry the scene; cobalt (water, rain) and coral (sparks,
// tape, a few bricks) only as small ornaments. Moving parts carry a class that trade-scenes.css animates; parts that
// pop in when a scene opens carry data-p with a --d delay. No text inside the drawings.

const C = { lime: '#DFFE02', ink: '#000', grey: '#E8E8E8', mid: '#BDBDBD', paper: '#fff', blue: '#2F6BFF', coral: '#FF5A36' };
const S = `stroke="${C.ink}" stroke-linejoin="round" stroke-linecap="round"`;
const O = `${S} stroke-width="4"`;
const pop = (d: number) => `data-p style="--d:${d}ms"`;

/** A limb or pipe: a thick black stroke with a thinner coloured stroke on top, so it reads as an outlined tube. */
const tube = (d: string, fill: string, w = 16) =>
  `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${w + 8}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

/** An arm from the shoulder (0,0 in its own group) to the hand at (x,y), with an optional tool drawn from the hand. */
const arm = (sx: number, sy: number, x: number, y: number, cls = '', tool = '') =>
  `<g transform="translate(${sx} ${sy})"><g class="${cls}">${tool}${tube(`M0 0 L${x} ${y}`, C.paper, 12)}` +
  `<circle cx="${x}" cy="${y}" r="10" fill="${C.paper}" ${O}/></g></g>`;

type Hat = 'cap' | 'hard';
/** The Tradesbury mascot, feet at (x,y): white shirt, black overalls, lime hat. Arms come in as finished strings. */
const mascot = (x: number, y: number, hat: Hat, back: string, front: string, s = 1) => {
  const hatSvg = hat === 'hard'
    ? `<path d="M-36 -160 a36 34 0 0 1 72 0 z" fill="${C.lime}" ${O}/><path d="M-44 -160 H44" ${S} stroke-width="8"/><path d="M0 -192 v14" ${O}/>`
    : `<path d="M-32 -164 a32 30 0 0 1 64 0 z" fill="${C.lime}" ${O}/><path d="M24 -164 H52" ${S} stroke-width="8"/>`;
  return `<g class="sc-m" transform="translate(${x} ${y}) scale(${s})">` +
    `<ellipse cx="0" cy="2" rx="46" ry="7" fill="${C.ink}" opacity=".12"/>` +
    back +
    `<path d="M-22 -52 V-4 M18 -52 V-4" ${S} stroke-width="20"/>` +
    `<path d="M-34 -2 h26 M8 -2 h28" ${S} stroke-width="12"/>` +
    `<rect x="-38" y="-122" width="76" height="80" rx="22" fill="${C.paper}" ${O}/>` +
    `<path d="M-30 -98 H30 V-58 a10 10 0 0 1 -10 10 H-20 a10 10 0 0 1 -10 -10 z" fill="${C.ink}"/>` +
    `<rect x="-12" y="-88" width="24" height="16" rx="4" fill="${C.lime}"/>` +
    `<path d="M-26 -98 L-30 -118 M26 -98 L30 -118" ${S} stroke-width="6"/>` +
    `<g class="sc-head"><circle cx="0" cy="-150" r="30" fill="${C.paper}" ${O}/>` +
    `<circle cx="-10" cy="-152" r="3.6" fill="${C.ink}"/><circle cx="10" cy="-152" r="3.6" fill="${C.ink}"/>` +
    `<path d="M-9 -138 q9 8 18 0" fill="none" ${S} stroke-width="3.5"/>` +
    `<circle cx="-19" cy="-141" r="5" fill="${C.coral}" opacity=".55"/><circle cx="19" cy="-141" r="5" fill="${C.coral}" opacity=".55"/>` +
    hatSvg + `</g>` +
    front + `</g>`;
};

/** Shared backdrop: a white disc behind the subject, a dotted patch, the floor line and a couple of sparkles. */
const stage = (cx: number, cy: number, r: number) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.paper}" ${pop(0)} class="sc-disc"/>` +
  `<g fill="${C.ink}" opacity=".22">${Array.from({ length: 30 }, (_, i) => `<circle cx="${cx - r - 40 + (i % 6) * 14}" cy="${cy + r - 70 + Math.floor(i / 6) * 14}" r="2.2"/>`).join('')}</g>` +
  `<path d="M300 452 H960" ${O}/>`;

const sparkle = (x: number, y: number, fill: string, s = 1, cls = 'sc-tw') =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path class="${cls}" d="M0 -16 C2 -4 4 -2 16 0 C4 2 2 4 0 16 C-2 4 -4 2 -16 0 C-4 -2 -2 -4 0 -16z" fill="${fill}" ${S} stroke-width="3"/></g>`;

const drop = (x: number, y: number, cls: string, d = 0) =>
  `<g transform="translate(${x} ${y})"><path class="${cls}" style="--dl:${d}ms" d="M0 -12 C6 -4 9 1 9 5 a9 9 0 0 1 -18 0 C-9 1 -6 -4 0 -12z" fill="${C.blue}" ${S} stroke-width="3"/></g>`;

const plumber = () => {
  const pipe = 'M960 120 H760 V262 H640 V352';
  return stage(700, 270, 200) +
    `<g ${pop(80)}>${tube(pipe, C.lime, 34)}</g>` +
    `<path class="sc-flow" d="${pipe}" fill="none" stroke="${C.blue}" stroke-width="7" stroke-linecap="round" stroke-dasharray="12 26"/>` +
    // fittings
    `<g ${pop(160)}><rect x="736" y="96" width="48" height="48" rx="10" fill="${C.paper}" ${O}/><rect x="736" y="238" width="48" height="48" rx="10" fill="${C.paper}" ${O}/>` +
    `<rect x="864" y="98" width="16" height="44" rx="4" fill="${C.ink}"/></g>` +
    // valve wheel
    `<g transform="translate(760 190)" ${pop(240)}><g class="sc-spin"><circle r="30" fill="${C.coral}" ${O}/><circle r="17" fill="${C.grey}" ${O}/>` +
    `<path d="M0 -30 V30 M-30 0 H30" ${O}/><circle r="6" fill="${C.ink}"/></g></g>` +
    // tap spout
    `<g ${pop(300)}><rect x="614" y="340" width="52" height="22" rx="6" fill="${C.paper}" ${O}/><path d="M640 362 v12" ${S} stroke-width="10"/></g>` +
    drop(640, 392, 'sc-drip', 0) + drop(640, 392, 'sc-drip', 900) +
    // bucket
    `<g ${pop(360)}><path d="M600 412 H680 L672 452 H608 Z" fill="${C.lime}" ${O}/><path d="M600 412 q40 -30 80 0" fill="none" ${O}/>` +
    `<path d="M612 424 H668" stroke="${C.blue}" stroke-width="6" stroke-linecap="round"/></g>` +
    mascot(520, 452, 'cap',
      arm(-34, -108, -30, 54),
      arm(34, -108, 70, -30, 'sc-twist', `<g transform="translate(70 -30) rotate(-20)"><path d="M0 0 H56" ${S} stroke-width="12"/><path d="M48 -14 a16 16 0 1 1 0 28" fill="${C.mid}" ${O}/></g>`)) +
    sparkle(880, 360, C.lime, 1.2) + sparkle(560, 150, C.coral, .9) +
    `<circle cx="904" cy="420" r="8" fill="${C.blue}" ${S} stroke-width="3" class="sc-tw"/>`;
};

const builder = () => {
  const rows = [
    [0, 6, 'llwlcl'], [32, 5, 'lclwl'], [0, 6, 'wlllwl'], [32, 5, 'llcwl'], [0, 6, 'lwllll'],
  ] as const;
  const fills: Record<string, string> = { l: C.lime, w: C.paper, c: C.coral };
  let bricks = '';
  let k = 0;
  rows.forEach(([off, n, pat], r) => {
    const y = 452 - (r + 1) * 34;
    for (let i = 0; i < n; i++) {
      const x = 596 + off + i * 64;
      bricks += `<rect x="${x}" y="${y}" width="60" height="30" rx="4" fill="${fills[pat[i]]}" ${O} ${pop(80 + k * 45)}/>`;
      k++;
    }
  });
  return stage(780, 280, 190) + bricks +
    // crane hook with a swinging brick
    `<g transform="translate(860 0)"><g class="sc-swing"><path d="M0 0 V150" ${O}/><path d="M-12 150 h24 v14 a12 12 0 1 1 -24 0z" fill="${C.ink}"/>` +
    `<path d="M0 176 L-34 206 M0 176 L34 206" ${O}/><rect x="-36" y="206" width="72" height="34" rx="5" fill="${C.coral}" ${O}/></g></g>` +
    // trowel spot of mortar
    `<path d="M600 270 q30 -12 64 0" fill="none" stroke="${C.mid}" stroke-width="10" stroke-linecap="round" ${pop(400)}/>` +
    mascot(500, 452, 'hard',
      arm(-34, -108, -26, 54),
      arm(34, -108, 78, -42, 'sc-trowel', `<g transform="translate(78 -42)"><path d="M0 0 L22 -10" ${S} stroke-width="10"/><path d="M18 -6 L64 -24 L50 6 Z" fill="${C.mid}" ${O}/></g>`)) +
    sparkle(540, 120, C.lime, 1.1) + sparkle(940, 250, C.coral, .8);
};

const electrician = () => {
  let toggles = '';
  for (let i = 0; i < 6; i++) {
    const x = 682 + i * 26;
    toggles += `<rect x="${x}" y="140" width="18" height="40" rx="4" fill="${C.paper}" ${S} stroke-width="3"/>` +
      `<rect class="sc-tog" style="--dl:${i * 260}ms" x="${x + 4}" y="146" width="10" height="13" rx="2" fill="${C.ink}"/>`;
  }
  const wire = 'M720 90 V40 H540 V150';
  return stage(700, 270, 200) +
    `<path d="${wire}" fill="none" ${S} stroke-width="7" ${pop(60)}/>` +
    `<path class="sc-current" d="${wire}" fill="none" stroke="${C.lime}" stroke-width="4" stroke-linecap="round" stroke-dasharray="10 30"/>` +
    // consumer unit
    `<g ${pop(120)}><rect x="660" y="90" width="200" height="126" rx="14" fill="${C.lime}" ${O}/><rect x="672" y="124" width="176" height="68" rx="8" fill="${C.grey}" ${S} stroke-width="3"/>` +
    `<rect x="676" y="100" width="40" height="12" rx="4" fill="${C.ink}"/>${toggles}</g>` +
    // bulb
    `<g ${pop(220)}><rect x="528" y="150" width="24" height="22" rx="4" fill="${C.ink}"/>` +
    `<circle class="sc-glow" cx="540" cy="206" r="70" fill="${C.lime}" opacity=".55"/>` +
    `<path d="M540 172 c-26 0 -38 22 -30 42 c4 10 12 14 14 24 h32 c2 -10 10 -14 14 -24 c8 -20 -4 -42 -30 -42z" fill="${C.paper}" ${O}/>` +
    `<path d="M532 238 v-20 l8 -10 l8 10 v20" fill="none" ${S} stroke-width="3"/><rect x="526" y="238" width="28" height="12" rx="4" fill="${C.mid}" ${S} stroke-width="3"/></g>` +
    // bolt ornaments
    `<path class="sc-zap" d="M612 118 l-18 26 h14 l-6 22 l22 -30 h-14 l8 -18z" fill="${C.coral}" ${S} stroke-width="3"/>` +
    `<path class="sc-zap" style="--dl:700ms" d="M900 300 l-14 20 h11 l-5 17 l17 -23 h-11 l6 -14z" fill="${C.lime}" ${S} stroke-width="3"/>` +
    mascot(740, 452, 'cap',
      arm(-34, -108, -60, -40, 'sc-press', `<g transform="translate(-60 -40) rotate(-30)"><rect x="-8" y="-40" width="16" height="34" rx="5" fill="${C.coral}" ${S} stroke-width="3"/><path d="M0 -40 v-14" ${O}/></g>`),
      arm(34, -108, 26, 56)) +
    sparkle(500, 400, C.coral, .9) + sparkle(910, 150, C.lime, 1.1);
};

const roofer = () => {
  // tiles: scallop rows clipped to the roof
  let tiles = '';
  for (let r = 0; r < 6; r++) {
    const y = 170 + r * 24;
    let d = `M380 ${y}`;
    for (let x = 380; x < 900; x += 32) d += ` q16 22 32 0`;
    tiles += `<path d="${d}" fill="none" ${S} stroke-width="3"/>`;
  }
  const roof = 'M440 306 L660 136 L880 306 Z';
  return stage(660, 250, 210) +
    // house
    `<g ${pop(60)}><rect x="478" y="296" width="364" height="156" fill="${C.paper}" ${O}/>` +
    `<rect x="520" y="330" width="70" height="58" rx="6" fill="${C.grey}" ${O}/><path d="M555 330 v58 M520 359 h70" ${S} stroke-width="3"/>` +
    `<rect x="730" y="330" width="70" height="58" rx="6" fill="${C.grey}" ${O}/><path d="M765 330 v58 M730 359 h70" ${S} stroke-width="3"/>` +
    `<path d="M636 452 V372 a24 24 0 0 1 48 0 V452" fill="${C.ink}"/></g>` +
    `<g ${pop(120)}><rect x="760" y="156" width="40" height="80" fill="${C.mid}" ${O}/><rect x="752" y="146" width="56" height="16" rx="4" fill="${C.paper}" ${O}/></g>` +
    `<clipPath id="sc-roof"><path d="${roof}"/></clipPath>` +
    `<g ${pop(160)}><path d="${roof}" fill="${C.lime}"/><g clip-path="url(#sc-roof)">${tiles}</g><path d="${roof}" fill="none" ${S} stroke-width="5"/></g>` +
    // the tile going in
    `<path class="sc-tile" d="M600 222 q16 22 32 0 v-10 h-32 z" fill="${C.coral}" ${S} stroke-width="3"/>` +
    // ladder
    `<g ${pop(240)}><path d="M900 452 L872 250 M940 452 L912 250" ${S} stroke-width="6"/>` +
    Array.from({ length: 6 }, (_, i) => { const t = (i + 0.6) / 6.4; return `<path d="M${900 - 28 * t} ${452 - 202 * t} H${940 - 28 * t}" ${O}/>`; }).join('') + `</g>` +
    // storm cloud
    `<g class="sc-cloud"><path d="M840 96 a22 22 0 0 1 40 -14 a26 26 0 0 1 48 12 a18 18 0 0 1 -4 36 H846 a18 18 0 0 1 -6 -34z" fill="${C.paper}" ${O}/>` +
    drop(860, 160, 'sc-rain', 0) + drop(892, 160, 'sc-rain', 500) + drop(920, 160, 'sc-rain', 250) + `</g>` +
    mascot(560, 222, 'hard',
      arm(-34, -108, -40, 40),
      arm(34, -108, 64, 10, 'sc-hammer', `<g transform="translate(64 10)"><path d="M0 0 L-10 -44" ${S} stroke-width="8"/><rect x="-34" y="-62" width="44" height="18" rx="4" fill="${C.ink}" transform="rotate(-12 -10 -52)"/></g>`), .72) +
    sparkle(470, 110, C.lime, 1.1) + sparkle(940, 230, C.coral, .7);
};

const painter = () =>
  stage(700, 260, 200) +
  // wall, part painted, masking tape
  `<g ${pop(60)}><rect x="560" y="86" width="340" height="366" fill="${C.paper}" ${O}/>` +
  `<rect x="562" y="88" width="120" height="362" fill="${C.lime}"/>` +
  `<rect class="sc-paint" x="682" y="88" width="70" height="362" fill="${C.lime}"/>` +
  `<path d="M562 88 H898" stroke="${C.coral}" stroke-width="14"/><path d="M560 86 H900 V452 H560 Z" fill="none" ${O}/></g>` +
  `<g ${pop(160)}><rect x="800" y="140" width="72" height="56" rx="4" fill="${C.grey}" ${O}/><path d="M808 186 l18 -22 l14 14 l10 -10 l14 18" fill="none" ${S} stroke-width="3"/></g>` +
  // drips
  `<path class="sc-drip2" d="M690 300 v26 a6 6 0 0 0 12 0 v-26z" fill="${C.lime}" ${S} stroke-width="3"/>` +
  // tray
  `<g ${pop(240)}><path d="M440 436 H540 L524 452 H456 Z" fill="${C.ink}"/><path d="M450 436 H530" stroke="${C.lime}" stroke-width="8" stroke-linecap="round"/></g>` +
  `<g ${pop(280)}><rect x="868" y="392" width="56" height="60" rx="8" fill="${C.lime}" ${O}/><path d="M868 410 H924" ${S} stroke-width="3"/><path d="M876 392 q20 -26 40 0" fill="none" ${O}/></g>` +
  mascot(600, 452, 'cap',
    arm(-34, -108, -24, 56),
    arm(34, -108, 46, -60, 'sc-roll', `<g transform="translate(46 -60)"><path d="M0 0 V-60 H40" fill="none" ${S} stroke-width="7"/><rect x="36" y="-94" width="34" height="68" rx="10" fill="${C.lime}" ${O}/></g>`)) +
  sparkle(500, 120, C.coral, 1) + sparkle(930, 300, C.lime, 1.1) +
  `<circle cx="520" cy="200" r="7" fill="${C.blue}" ${S} stroke-width="3" class="sc-tw"/>`;

const handyman = () => {
  let holes = '';
  for (let y = 112; y < 290; y += 22) for (let x = 600; x < 900; x += 22) holes += `<circle cx="${x}" cy="${y}" r="2.4"/>`;
  return stage(720, 260, 200) +
    `<g ${pop(60)}><rect x="586" y="96" width="320" height="200" rx="12" fill="${C.grey}" ${O}/><g fill="${C.ink}" opacity=".35">${holes}</g></g>` +
    // hammer
    `<g class="sc-sway" ${pop(140)}><path d="M640 130 V250" ${S} stroke-width="12"/><path d="M640 130 V250" stroke="${C.lime}" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M612 118 h52 a8 8 0 0 1 0 22 h-52z" fill="${C.ink}"/></g>` +
    // screwdriver
    `<g class="sc-sway" style="--dl:400ms" ${pop(200)}><rect x="702" y="124" width="22" height="58" rx="9" fill="${C.coral}" ${O}/><path d="M713 182 V262" ${S} stroke-width="6"/></g>` +
    // saw
    `<g class="sc-sway" style="--dl:800ms" ${pop(260)}><path d="M770 130 h28 v36 h-28z" fill="${C.lime}" ${O}/><path d="M790 166 L872 170 L870 216 L786 200 Z" fill="${C.paper}" ${O}/>` +
    `<path d="M790 200 l6 6 l6 -5 l6 6 l6 -5 l6 6 l6 -5 l6 6 l6 -5 l6 6 l6 -5 l6 6 l6 -5" fill="none" ${S} stroke-width="2.5"/></g>` +
    // shelf + level
    `<g ${pop(320)}><path d="M600 352 H900" ${S} stroke-width="10"/><path d="M640 352 v26 M860 352 v26" ${S} stroke-width="6"/>` +
    `<rect x="680" y="318" width="150" height="26" rx="6" fill="${C.lime}" ${O}/><rect x="736" y="324" width="40" height="14" rx="7" fill="${C.paper}" ${S} stroke-width="3"/>` +
    `<circle class="sc-bubble" cx="756" cy="331" r="4.5" fill="${C.blue}"/></g>` +
    // toolbox
    `<g ${pop(380)}><rect x="760" y="396" width="150" height="56" rx="8" fill="${C.ink}"/><rect x="760" y="396" width="150" height="16" fill="${C.lime}" ${O}/>` +
    `<path d="M808 396 v-14 h54 v14" fill="none" ${S} stroke-width="6"/></g>` +
    mascot(520, 452, 'cap',
      arm(-34, -108, -26, 54),
      arm(34, -108, 70, -24, '', `<g transform="translate(70 -24)"><rect x="-6" y="-24" width="64" height="34" rx="8" fill="${C.lime}" ${O}/><rect x="2" y="6" width="20" height="40" rx="5" fill="${C.ink}"/>` +
        `<g transform="translate(58 -7)"><g class="sc-bit"><path d="M0 0 H30" ${S} stroke-width="6"/><path d="M6 -6 l6 12 M16 -6 l6 12" ${S} stroke-width="2.5"/></g></g></g>`)) +
    sparkle(470, 170, C.lime, 1.2) + sparkle(930, 330, C.coral, .8);
};

export const SCENES: Record<string, () => string> = {
  plumber, plumbers: plumber,
  builder, construction: builder,
  electrician, electricians: electrician,
  roofer, roofers: roofer,
  painter,
  handyman,
};

/** True when every item of a Trades section has a scene, so TradePage can switch to the illustrated layout. */
export const hasScenes = (keys: string[]) => keys.every((k) => k in SCENES);
