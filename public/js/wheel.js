// The wheel, the Story image, and SVG → PNG.

export const esc = (s) =>
  String(s ?? '')
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '') // not allowed in XML
    .replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

export function slicePath(i, mark, { cx = 200, cy = 200, R = 150 } = {}) {
  const r = (R * mark) / 10;
  const a0 = ((i * 45 - 90) * Math.PI) / 180;
  const a1 = (((i + 1) * 45 - 90) * Math.PI) / 180;
  const p = (a) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
  return `M ${cx} ${cy} L ${p(a0)} A ${r} ${r} 0 0 1 ${p(a1)} Z`;
}

const RED = '#C8321F';
const INK = '#1F2A44';
const SOFT = '#5B6478';
const RULE = '#C9D3E6';
const HEAD = "'Baloo Thambi 2', 'Noto Sans Tamil', 'Tamil Sangam MN', system-ui, sans-serif";
const BODY = "'Mukta Malar', 'Noto Sans Tamil', 'Tamil Sangam MN', system-ui, sans-serif";
const PEN = "Kalam, 'Comic Sans MS', cursive";

const middle = (i, r) => {
  const a = ((i * 45 - 67.5) * Math.PI) / 180;
  return [200 + r * Math.cos(a), 200 + r * Math.sin(a)];
};

const rings = [2, 4, 6, 8, 10]
  .map((n) => `<circle class="ring" pathLength="1" cx="200" cy="200" r="${n * 15}" fill="none" stroke="${RULE}" stroke-width="${n === 10 ? 2 : 1}"/>`)
  .join('');
const spokes = Array.from({ length: 8 }, (_, i) => {
  const a = (i * 45 * Math.PI) / 180;
  return `<line class="ring" pathLength="1" x1="200" y1="200" x2="${(200 + 150 * Math.cos(a)).toFixed(2)}" y2="${(200 + 150 * Math.sin(a)).toFixed(2)}" stroke="${RULE}"/>`;
}).join('');

/** Landing: a bumpy wheel that rocks, because its slices are uneven. Decoration, not anyone's marks. */
export const heroWheel = (subjects) => {
  const shape = [7, 4, 8, 6, 9, 5, 3, 7];
  return `<svg class="wheel" viewBox="0 0 400 400" aria-hidden="true"><g class="rock"><circle cx="200" cy="200" r="150" fill="#FFFDF6"/>${rings}${spokes}
    ${subjects.map((s, i) => `<path class="slice" style="--i:${i}" d="${slicePath(i, shape[i])}" fill="${s.color}" stroke="#FFFDF6" stroke-width="2"/>`).join('')}
    ${subjects.map((s, i) => { const [x, y] = middle(i, 176); return `<text x="${x.toFixed(1)}" y="${(y + 9).toFixed(1)}" text-anchor="middle" font-size="26">${s.icon}</text>`; }).join('')}</g></svg>`;
};

/** The wheel on the question screen. It fills as they answer; the slice being asked about is tinted. */
export const liveWheel = (subjects, marks, now) =>
  `<svg class="live" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="150" fill="#FFFDF6"/>${rings}${spokes}
    ${subjects.map((s, i) => (s.id === now ? `<path class="asking" d="${slicePath(i, 10)}" fill="${s.color}"/>` : '')).join('')}
    ${subjects.map((s, i) => `<path data-s="${s.id}" d="${slicePath(i, marks[s.id] || 0.01)}" fill="${s.color}" stroke="#FFFDF6" stroke-width="2"/>`).join('')}
    ${subjects.map((s, i) => { const [x, y] = middle(i, 176); return `<text x="${x.toFixed(1)}" y="${(y + 10).toFixed(1)}" text-anchor="middle" font-size="${s.id === now ? 40 : 26}" opacity="${s.id === now || marks[s.id] ? 1 : 0.45}">${s.icon}</text>`; }).join('')}</svg>`;

/** The full result wheel. `prev` (old marks) is drawn as a dashed outline. */
export function resultWheel(subjects, marks, focus, { prev = null, title = 'Life Wheel' } = {}) {
  const slice = (s, i) =>
    `<path class="slice" style="--i:${i}" d="${slicePath(i, marks[s.id])}" fill="${s.color}" stroke="#FFFDF6" stroke-width="2"/>`;
  const fi = subjects.findIndex((s) => s.id === focus);
  return `<svg class="wheel" viewBox="0 0 400 400" role="img" aria-labelledby="w-title w-desc">
    <title id="w-title">${esc(title)}</title>
    <desc id="w-desc">${esc(subjects.map((s) => `${s.name}: ${marks[s.id]}/10`).join(', '))}</desc>
    <circle cx="200" cy="200" r="150" fill="#FFFDF6"/>${rings}${spokes}
    ${prev ? subjects.map((s, i) => `<path d="${slicePath(i, prev[s.id])}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="5 5"/>`).join('') : ''}
    <g${prev ? ' opacity=".82"' : ''}>${subjects.map(slice).join('')}</g>
    ${fi >= 0 ? `<path class="slice" style="--i:${fi}" d="${slicePath(fi, marks[focus])}" fill="none" stroke="${RED}" stroke-width="5" stroke-linejoin="round"/>` : ''}
    ${subjects.map((s, i) => {
      const [x, y] = middle(i, 176);
      const hot = s.id === focus;
      return `<text x="${x.toFixed(1)}" y="${(y - 2).toFixed(1)}" text-anchor="middle" font-size="19">${s.icon}</text>
        <text x="${x.toFixed(1)}" y="${(y + 18).toFixed(1)}" text-anchor="middle" font-family="${PEN}" font-size="19" font-weight="700" fill="${hot ? RED : INK}">${marks[s.id]}</text>`;
    }).join('')}
  </svg>`;
}

// ───────────── Text fitting ─────────────
let ctx;
function widthOf(text, size, family, weight) {
  ctx ??= document.createElement('canvas').getContext('2d');
  ctx.font = `${weight} ${size}px ${family}`;
  return ctx.measureText(text).width;
}

/** Break text into lines no wider than `max`; words that are too long get split. */
export function wrapTo(text, max, measure) {
  const lines = [];
  let line = '';
  for (let word of String(text).trim().split(/\s+/)) {
    if (line && measure(`${line} ${word}`) <= max) { line = `${line} ${word}`; continue; }
    if (line) lines.push(line);
    while (measure(word) > max) {
      const chars = Array.from(word);
      let n = chars.length - 1;
      while (n > 1 && measure(chars.slice(0, n).join('')) > max) n--;
      if (chars.length < 2) break;
      lines.push(chars.slice(0, n).join(''));
      word = chars.slice(n).join('');
    }
    line = word;
  }
  if (line) lines.push(line);
  return lines;
}

/** Shrink until the text fits in `maxLines`. */
function fit(text, { max, maxLines, size, min, family, weight }) {
  for (let s = size; ; s -= 2) {
    const at = (width) => wrapTo(text, width, (t) => widthOf(t, s, family, weight));
    let lines = at(max);
    if (lines.length > maxLines && s > min) continue;
    // Even out the lines, so the last one is not a single word.
    for (let w = max - 20; w > max / 2; w -= 20) {
      const next = at(w);
      if (next.length > lines.length) break;
      lines = next;
    }
    return { lines: lines.slice(0, maxLines), size: s };
  }
}

const textBlock = ({ lines, size }, x, y, { family, weight, fill, gap = 1.18 }) =>
  lines.map((l, i) => `<text x="${x}" y="${(y + i * size * gap).toFixed(1)}" text-anchor="middle" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${fill}">${esc(l)}</text>`).join('');

// ───────────── Story image ─────────────
// 1080 × 1920. Instagram covers the top 250 px and bottom 300 px, so no text goes there.

/**
 * mode 'resolution': a decorative wheel. The slices are sorted and drawn off-scale, so nobody
 * who knows the subject order can read a family or love mark back from the picture.
 * mode 'all': real slices with names and marks, except Manasu, which is always locked.
 */
function storyWheel(subjects, marks, mode, focus) {
  if (mode !== 'all') {
    const sorted = subjects.map((s) => marks[s.id]).sort((a, b) => a - b);
    return `<circle cx="200" cy="200" r="150" fill="#FFFFFF" stroke="${RULE}" stroke-width="2"/>${spokes}
      ${sorted.map((m, i) => `<path d="${slicePath(i, 3 + 0.7 * m)}" fill="${subjects[i].color}" stroke="#FFFDF6" stroke-width="2"/>`).join('')}`;
  }
  return `<circle cx="200" cy="200" r="150" fill="#FFFFFF"/>${rings}${spokes}
    ${subjects.map((s, i) => {
      const locked = s.id === 'mind';
      const [x, y] = middle(i, 182);
      const [lx, ly] = middle(i, 95);
      const label = locked ? s.name : `${s.name.split(' / ')[0]} ${marks[s.id]}`;
      const hot = s.id === focus && !locked;
      return `${locked
        ? `<path d="${slicePath(i, 10)}" fill="#E9E4F0" stroke="#FFFDF6" stroke-width="2"/><text x="${lx}" y="${ly + 8}" text-anchor="middle" font-size="22">🔒</text>`
        : `<path d="${slicePath(i, marks[s.id])}" fill="${s.color}" stroke="${hot ? RED : '#FFFDF6'}" stroke-width="${hot ? 5 : 2}"/>`}
        <text x="${x}" y="${y - 3}" text-anchor="middle" font-size="19">${s.icon}</text>
        <text x="${x}" y="${y + 14}" text-anchor="middle" font-family="${BODY}" font-size="14.5" font-weight="700" fill="${hot ? RED : INK}">${esc(label)}</text>`;
    }).join('')}`;
}

export function storySVG({ subjects, marks, focus, name, promise, mode, text }) {
  const nameFit = fit(name, { max: 820, maxLines: 1, size: 76, min: 26, family: HEAD, weight: 700 });
  const promiseFit = fit(promise, { max: 840, maxLines: 3, size: 74, min: 40, family: HEAD, weight: 700 });
  const ctaFit = fit(text.cta, { max: 820, maxLines: 2, size: 36, min: 28, family: BODY, weight: 700 });
  const stampSize = 44;
  const stampW = widthOf(text.check, stampSize, HEAD, 700) + 70;
  const promiseY = 1212 + (3 - promiseFit.lines.length) * 28;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920">
    <rect width="1080" height="1920" fill="#FBF3DF"/>
    ${Array.from({ length: 32 }, (_, i) => `<line x1="0" x2="1080" y1="${i * 60 + 30}" y2="${i * 60 + 30}" stroke="${RULE}" stroke-opacity=".55" stroke-width="2"/>`).join('')}
    <line x1="58" x2="58" y1="0" y2="1920" stroke="${RED}" stroke-opacity=".4" stroke-width="3"/>
    <rect x="90" y="200" width="900" height="1470" rx="28" fill="#FFFDF6" stroke="${INK}" stroke-width="5"/>
    <rect x="106" y="216" width="868" height="1438" rx="18" fill="none" stroke="${INK}" stroke-width="2"/>
    <text x="540" y="312" text-anchor="middle" font-family="${HEAD}" font-size="46" font-weight="700" letter-spacing="5" fill="${RED}">${esc(text.label)}</text>
    ${textBlock(nameFit, 540, 394, { family: HEAD, weight: 700, fill: INK })}
    <line x1="190" x2="890" y1="424" y2="424" stroke="${RULE}" stroke-width="4"/>
    <g transform="translate(${mode === 'all' ? '220 426) scale(1.6)' : '200 420) scale(1.7)'}">${storyWheel(subjects, marks, mode, focus)}</g>
    <text x="540" y="1138" text-anchor="middle" font-family="${BODY}" font-size="42" font-weight="700" fill="${SOFT}">${esc(text.resolution)}</text>
    ${textBlock(promiseFit, 540, promiseY, { family: HEAD, weight: 700, fill: INK, gap: 1.12 })}
    <g transform="translate(540 1476) rotate(-4)">
      <rect x="${-stampW / 2}" y="-40" width="${stampW}" height="76" rx="12" fill="none" stroke="#7A3FA0" stroke-width="6"/>
      <text x="0" y="14" text-anchor="middle" font-family="${HEAD}" font-size="${stampSize}" font-weight="700" fill="#7A3FA0">${esc(text.check)}</text>
    </g>
    ${textBlock(ctaFit, 540, 1566, { family: BODY, weight: 700, fill: RED, gap: 1.25 })}
  </svg>`;
}

// ───────────── PNG export (same method as IKIGAI) ─────────────
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Baloo+Thambi+2:wght@700&family=Mukta+Malar:wght@700&family=Kalam:wght@700&display=swap';

let fontCss = '';
async function embeddedFontCss() {
  if (fontCss) return fontCss;
  const load = async () => {
    const css = await (await fetch(FONT_CSS)).text();
    const blocks = [...css.matchAll(/\/\*\s*latin\s*\*\/\s*(@font-face\s*{[^}]*})/g)].map((m) => m[1]);
    const out = await Promise.all(blocks.map(async (block) => {
      const url = block.match(/url\((https:[^)]+)\)/)?.[1];
      if (!url) return '';
      const bytes = new Uint8Array(await (await fetch(url)).arrayBuffer());
      let bin = '';
      for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
      return block.replace(url, `data:font/woff2;base64,${btoa(bin)}`);
    }));
    return out.join('\n');
  };
  try {
    fontCss = await Promise.race([load(), new Promise((r) => setTimeout(r, 6000, ''))]);
  } catch { /* offline: system fonts */ }
  return fontCss;
}

export async function svgToPngBlob(svg, w = 1080, h = 1920) {
  const css = await embeddedFontCss();
  const xml = css ? svg.replace(/>/, `><style>${css}</style>`) : svg;
  const url = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const c = canvas.getContext('2d');
    c.drawImage(img, 0, 0, w, h);
    // Safari can draw before the embedded fonts are ready. A second pass picks them up.
    await new Promise((r) => setTimeout(r, 150));
    c.clearRect(0, 0, w, h);
    c.drawImage(img, 0, 0, w, h);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('no image');
    return blob;
  } finally {
    URL.revokeObjectURL(url);
  }
}
