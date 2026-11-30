// Generates cover images for blog posts at build time.
//   public/images/covers/<slug>-og.png     1200x630, with title: og:image for LinkedIn/Slack/X
//   public/images/covers/<slug>-thumb.png  800x500, no title: list thumbnail and featured image
// A post with its own `cover` in frontmatter keeps it; generated files are skipped for it.
// Frontmatter used: title, date, place, event (optional), logo (optional: an id from lib/event-brands.json,
// or measurecamp | analytics-pioneers for the white-only marks),
// headline (optional: the big word on the thumbnail; defaults to the place, which suits event notes).
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import opentype from 'opentype.js';

const root = process.cwd();
const BLOG = path.join(root, 'content', 'blog');
const OUT = path.join(root, 'public', 'images', 'covers');
const ASSETS = path.join(root, 'scripts', 'cover-assets');

const C = { bg: '#0b1220', surface: '#131c2f', fg: '#eef1f6', muted: '#96a2b8', line: '#28344d', accent: '#46dea0' };
const fonts = [
  { name: 'Geist', data: fs.readFileSync(path.join(ASSETS, 'Geist-SemiBold.ttf')), weight: 600, style: 'normal' },
  { name: 'Geist', data: fs.readFileSync(path.join(ASSETS, 'Geist-Medium.ttf')), weight: 500, style: 'normal' },
  { name: 'Geist Mono', data: fs.readFileSync(path.join(ASSETS, 'GeistMono-Regular.ttf')), weight: 400, style: 'normal' }
];
// Single-colour fallbacks (white masks) for events without a colour logo
const MONO = {
  measurecamp: { file: 'measurecamp-white.png', ratio: 1268 / 160 },
  'analytics-pioneers': { file: 'analytics-pioneers-white.png', ratio: 402 / 160 }
};
// Colour logos + brand colours, shared with the post page (lib/event-brands.json)
const BRANDS = JSON.parse(fs.readFileSync(path.join(root, 'lib', 'event-brands.json'), 'utf-8'));
const BRAND_DIR = path.join(root, 'public', 'images', 'event-logos');
const pngSize = (buf) => ({ w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) });
const dataUri = (buf) => `data:image/png;base64,${buf.toString('base64')}`;

// Logo fitted inside a box, keeping its ratio
function logo(fm, boxW, boxH) {
  const b = BRANDS[fm.logo];
  if (b) {
    const buf = fs.readFileSync(path.join(BRAND_DIR, b.file));
    const { w, h: hh } = pngSize(buf);
    const k = Math.min(boxW / w, boxH / hh);
    return { type: 'img', props: { src: dataUri(buf), width: Math.round(w * k), height: Math.round(hh * k), style: { borderRadius: b.radius ? Math.round(b.radius * k * 2) : 0 } } };
  }
  const m = MONO[fm.logo];
  if (m) {
    const height = Math.min(boxH, Math.round(boxW / m.ratio));
    return img(dataUri(fs.readFileSync(path.join(ASSETS, m.file))), Math.round(height * m.ratio), height);
  }
  return null;
}
const accentOf = (fm) => BRANDS[fm.logo]?.color ?? C.accent;

const h = (type, style, children) => ({ type, props: { style: { display: 'flex', ...style }, children } });
const img = (src, width, height) => ({ type: 'img', props: { src, width, height } });

const fmtDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

// Event identity: logo if we have one, otherwise the event name set in type.
const identity = (fm, boxW, boxH, nameSize) =>
  logo(fm, boxW, boxH) ??
  (fm.event ? h('div', { fontFamily: 'Geist', fontWeight: 500, fontSize: nameSize, color: C.fg }, fm.event) : null);

const kind = (fm) => (fm.event ? 'Event notes' : 'Essay');

function ogTree(fm) {
  return h('div', { width: 1200, height: 630, background: C.bg, padding: '64px 72px', flexDirection: 'column', justifyContent: 'space-between', borderBottom: `10px solid ${accentOf(fm)}` }, [
    h('div', { justifyContent: 'space-between', alignItems: 'center', fontFamily: 'Geist Mono', fontSize: 24, color: C.muted }, [
      h('div', { color: accentOf(fm) }, kind(fm).toUpperCase()),
      h('div', {}, 'lrusso.it')
    ]),
    // Title is typeset by resvg after layout (see titleSvg): satori ignores Geist's kerning and leaves uneven gaps
    h('div', { height: 10 }, ''),
    h('div', { justifyContent: 'space-between', alignItems: 'flex-end' }, [
      h('div', { flexDirection: 'column' }, [
        h('div', { fontFamily: 'Geist', fontWeight: 500, fontSize: 30, color: C.fg }, 'Luigi Russo'),
        h('div', { fontFamily: 'Geist Mono', fontSize: 22, color: C.muted, marginTop: 8 }, [fm.place, fmtDate(fm.date)].filter(Boolean).join(' · '))
      ]),
      identity(fm, 300, 120, 30) ?? h('div', {}, '')
    ])
  ]);
}

function thumbTree(fm) {
  const word = fm.headline || fm.place || 'Online';
  const size = word.length > 12 ? 76 : 96;
  const mark = logo(fm, 300, 200);
  return h('div', { width: 800, height: 500, background: C.bg, padding: '48px 52px', flexDirection: 'column', justifyContent: 'space-between', borderLeft: `10px solid ${accentOf(fm)}`, position: 'relative' }, [
    h('div', { flexDirection: 'column', fontFamily: 'Geist Mono', fontSize: 22, color: C.muted }, [
      h('div', { color: accentOf(fm) }, kind(fm).toUpperCase()),
      h('div', { marginTop: 8 }, fmtDate(fm.date))
    ]),
    // Colour logo sits top-right, clear of the text column and the big word below
    mark ? h('div', { position: 'absolute', top: 44, right: 52, width: 300, height: 200, justifyContent: 'flex-end', alignItems: 'center' }, [mark]) : null,
    h('div', { flexDirection: 'column' }, [
      h('div', { fontFamily: 'Geist', fontWeight: 600, fontSize: size, lineHeight: 1, color: C.fg }, word),
      h('div', { marginTop: 22, fontFamily: mark ? 'Geist' : 'Geist Mono', fontWeight: 500, fontSize: mark ? 30 : 24, color: C.muted }, fm.event || (fm.tags || []).slice(0, 3).join(' / '))
    ])
  ].filter(Boolean));
}

const SEMIBOLD = path.join(ASSETS, 'Geist-SemiBold.ttf');
const titleFont = opentype.parse(fs.readFileSync(SEMIBOLD).buffer.slice(0));
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Wrap with kerned widths, then emit <text> lines centred in the band between the top row and the byline
function titleSvg(title) {
  const size = title.length > 90 ? 52 : title.length > 60 ? 60 : 68;
  const maxW = 1040;
  const lines = [];
  for (const word of title.split(/\s+/)) {
    const next = lines.length ? `${lines[lines.length - 1]} ${word}` : word;
    if (lines.length && titleFont.getAdvanceWidth(next, size, { kerning: true }) <= maxW) lines[lines.length - 1] = next;
    else lines.push(word);
  }
  const lh = Math.round(size * 1.1);
  const top = 110, bottom = 450;
  const y0 = Math.round(top + (bottom - top - lh * lines.length) / 2 + size * 0.85);
  return lines
    .map((l, i) => `<text x="72" y="${y0 + i * lh}" font-family="Geist" font-weight="600" font-size="${size}" fill="${C.fg}">${esc(l)}</text>`)
    .join('');
}

async function render(tree, width, height, file, title) {
  let svg = await satori(tree, { width, height, fonts });
  if (title) svg = svg.replace(/<\/svg>\s*$/, `${titleSvg(title)}</svg>`);
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: width }, font: { fontFiles: [SEMIBOLD], loadSystemFonts: false, defaultFontFamily: 'Geist' } }).render().asPng();
  fs.writeFileSync(file, png);
}

// Drafts get covers only in `npm run dev:drafts`, never during a build (prebuild), so no draft image ships
const drafts = process.env.SHOW_DRAFTS === '1' && process.env.npm_lifecycle_event !== 'prebuild';
fs.mkdirSync(OUT, { recursive: true });
let n = 0;
for (const f of fs.readdirSync(BLOG).filter((f) => /\.mdx?$/.test(f))) {
  const slug = f.replace(/\.mdx?$/, '');
  const { data: fm } = matter(fs.readFileSync(path.join(BLOG, f), 'utf-8'));
  if ((fm.hidden && !drafts) || fm.cover) continue;
  await render(ogTree(fm), 1200, 630, path.join(OUT, `${slug}-og.png`), fm.title);
  await render(thumbTree(fm), 800, 500, path.join(OUT, `${slug}-thumb.png`));
  n++;
}
console.log(`covers: generated ${n} post cover sets in public/images/covers`);
