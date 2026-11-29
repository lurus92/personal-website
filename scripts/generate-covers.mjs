// Generates cover images for blog posts at build time.
//   public/images/covers/<slug>-og.png     1200x630, with title: og:image for LinkedIn/Slack/X
//   public/images/covers/<slug>-thumb.png  800x500, no title: list thumbnail and featured image
// A post with its own `cover` in frontmatter keeps it; generated files are skipped for it.
// Frontmatter used: title, date, place, event (optional), logo (optional: measurecamp | analytics-pioneers),
// headline (optional: the big word on the thumbnail; defaults to the place, which suits event notes).
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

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
const LOGOS = {
  measurecamp: { file: 'measurecamp-white.png', ratio: 1268 / 160 },
  'analytics-pioneers': { file: 'analytics-pioneers-white.png', ratio: 402 / 160 }
};
const logoData = (id) => `data:image/png;base64,${fs.readFileSync(path.join(ASSETS, LOGOS[id].file)).toString('base64')}`;

const h = (type, style, children) => ({ type, props: { style: { display: 'flex', ...style }, children } });
const img = (src, width, height) => ({ type: 'img', props: { src, width, height } });

const fmtDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

// Event identity: logo if we have one, otherwise the event name set in type.
const identity = (fm, logoH, nameSize) =>
  fm.logo && LOGOS[fm.logo]
    ? img(logoData(fm.logo), Math.round(logoH * LOGOS[fm.logo].ratio), logoH)
    : fm.event
      ? h('div', { fontFamily: 'Geist', fontWeight: 500, fontSize: nameSize, color: C.fg }, fm.event)
      : null;

const kind = (fm) => (fm.event ? 'Event notes' : 'Essay');

function ogTree(fm) {
  const len = fm.title.length;
  const size = len > 90 ? 52 : len > 60 ? 60 : 68;
  return h('div', { width: 1200, height: 630, background: C.bg, padding: '64px 72px', flexDirection: 'column', justifyContent: 'space-between', borderBottom: `10px solid ${C.accent}` }, [
    h('div', { justifyContent: 'space-between', alignItems: 'center', fontFamily: 'Geist Mono', fontSize: 24, color: C.muted }, [
      h('div', { color: C.accent }, kind(fm).toUpperCase()),
      h('div', {}, 'lrusso.it')
    ]),
    h('div', { fontFamily: 'Geist', fontWeight: 600, fontSize: size, lineHeight: 1.08, color: C.fg, maxWidth: 1040 }, fm.title),
    h('div', { justifyContent: 'space-between', alignItems: 'flex-end' }, [
      h('div', { flexDirection: 'column' }, [
        h('div', { fontFamily: 'Geist', fontWeight: 500, fontSize: 30, color: C.fg }, 'Luigi Russo'),
        h('div', { fontFamily: 'Geist Mono', fontSize: 22, color: C.muted, marginTop: 8 }, [fm.place, fmtDate(fm.date)].filter(Boolean).join(' · '))
      ]),
      identity(fm, 40, 30) ?? h('div', {}, '')
    ])
  ]);
}

function thumbTree(fm) {
  const place = fm.headline || fm.place || 'Online';
  const placeSize = place.length > 12 ? 76 : 96;
  return h('div', { width: 800, height: 500, background: C.bg, padding: '48px 52px', flexDirection: 'column', justifyContent: 'space-between', borderLeft: `10px solid ${C.accent}` }, [
    h('div', { justifyContent: 'space-between', alignItems: 'center', fontFamily: 'Geist Mono', fontSize: 22, color: C.muted }, [
      h('div', { color: C.accent }, kind(fm).toUpperCase()),
      h('div', {}, fmtDate(fm.date))
    ]),
    h('div', { flexDirection: 'column' }, [
      h('div', { fontFamily: 'Geist', fontWeight: 600, fontSize: placeSize, lineHeight: 1, letterSpacing: '-0.04em', color: C.fg }, place),
      h('div', { marginTop: 28, height: 52, alignItems: 'center' }, [identity(fm, 44, 34) ?? h('div', { fontFamily: 'Geist Mono', fontSize: 24, color: C.muted }, (fm.tags || []).slice(0, 3).join(' / '))])
    ])
  ]);
}

async function render(tree, width, height, file) {
  const svg = await satori(tree, { width, height, fonts });
  fs.writeFileSync(file, new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng());
}

fs.mkdirSync(OUT, { recursive: true });
let n = 0;
for (const f of fs.readdirSync(BLOG).filter((f) => /\.mdx?$/.test(f))) {
  const slug = f.replace(/\.mdx?$/, '');
  const { data: fm } = matter(fs.readFileSync(path.join(BLOG, f), 'utf-8'));
  if (fm.hidden || fm.cover) continue;
  await render(ogTree(fm), 1200, 630, path.join(OUT, `${slug}-og.png`));
  await render(thumbTree(fm), 800, 500, path.join(OUT, `${slug}-thumb.png`));
  n++;
}
console.log(`covers: generated ${n} post cover sets in public/images/covers`);
