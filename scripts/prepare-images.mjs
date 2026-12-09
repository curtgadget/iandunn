// prepare-images.mjs — cuts the site's product images from their sources.
//
// The sources live in Ian's other repos (FutAve, TheraBasics, Pare) and are
// far larger than a web page needs. This script joins, crops and resizes them
// into src/assets/, where Astro's image pipeline serves them as WebP at the
// sizes each page asks for. Run it again after a source changes:
//
//   node scripts/prepare-images.mjs
//
// Crops are measured in source pixels. Portraits are copied as they are;
// Astro does the resizing for those.
import { mkdir, copyFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src/assets');
const HOME = homedir();

const FUTAVE = join(HOME, 'dev/futave-apps/apps/mobile/store-assets/social/2026-10-duo-launch');
const MATCH = join(HOME, 'dev/futave-apps/artifacts/store-screenshots/2026-12-06/captures/web-match-19722724-340w@4x.png');
const THERA = join(HOME, 'dev/therabasics/store-upload-2.0.0-nov23/captures');
const PARE = join(HOME, 'dev/pare/docs/images');

const PLASTER = '#fbf3ee';
const PARE_GROUND = '#faf9f7';

async function save(pipeline, rel) {
  const file = join(OUT, rel);
  await mkdir(dirname(file), { recursive: true });
  await pipeline.webp({ quality: 90 }).toFile(file);
  const { width, height } = await sharp(file).metadata();
  console.log(`${rel}  ${width}x${height}`);
}

/** Joins equal-height tiles left to right into one image buffer. */
async function joinTiles(files) {
  const metas = await Promise.all(files.map((f) => sharp(f).metadata()));
  const height = metas[0].height;
  const width = metas.reduce((sum, m) => sum + m.width, 0);
  let left = 0;
  const composite = files.map((input, i) => {
    const part = { input, left, top: 0 };
    left += metas[i].width;
    return part;
  });
  return sharp({ create: { width, height, channels: 4, background: '#ffffff' } })
    .composite(composite)
    .png()
    .toBuffer();
}

/** A rounded-corner mask, so phone captures lose their square black corners. */
function roundMask(width, height, radius) {
  return Buffer.from(
    `<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${radius}" ry="${radius}"/></svg>`,
  );
}

async function rounded(file, width, radius) {
  const resized = await sharp(file).resize({ width }).png().toBuffer();
  const { height } = await sharp(resized).metadata();
  return sharp(resized)
    .composite([{ input: roundMask(width, height, radius), blend: 'dest-in' }])
    .png()
    .toBuffer();
}

/** Lays images side by side, centred on a coloured ground. */
async function spread({ width, height, background, items, gap }) {
  const metas = await Promise.all(items.map((b) => sharp(b).metadata()));
  const total = metas.reduce((s, m) => s + m.width, 0) + gap * (items.length - 1);
  let left = Math.round((width - total) / 2);
  const composite = items.map((input, i) => {
    const part = { input, left, top: Math.round((height - metas[i].height) / 2) };
    left += metas[i].width + gap;
    return part;
  });
  return sharp({ create: { width, height, channels: 4, background } }).composite(composite);
}

// ── Home ───────────────────────────────────────────────────────────────
async function home() {
  for (const [from, to] of [
    ['public/photos/glasses-portrait.jpg', 'portraits/glasses.jpg'],
    ['public/photos/pinterest-seated-full.jpg', 'portraits/seated.jpg'],
    ['public/photos/pinterest-standing.jpg', 'portraits/standing.jpg'],
    ['public/3gforfree-site.png', 'home/3gforfree.png'],
  ]) {
    await mkdir(dirname(join(OUT, to)), { recursive: true });
    await copyFile(join(ROOT, from), join(OUT, to));
    console.log(to);
  }

  // The first Duo of the launch panorama: it runs across tiles 01 and 02.
  const duo = await joinTiles([join(FUTAVE, 'light/01.png'), join(FUTAVE, 'light/02.png')]);
  await save(sharp(duo).extract({ left: 0, top: 290, width: 1920, height: 1215 }).resize({ width: 1600 }), 'home/futave-duo.webp');

  await save(sharp(join(THERA, 'ipad-01-today.png')).resize({ width: 1600 }), 'home/therabasics-today.webp');
  await save(sharp(join(PARE, 'preview-what-changes.png')), 'home/pare-preview.webp');
}

// ── Project pages ──────────────────────────────────────────────────────
async function futave() {
  // Cover: the first two Duos of the light panorama (tiles 01 to 03).
  const light = await joinTiles(['01', '02', '03'].map((n) => join(FUTAVE, `light/${n}.png`)));
  await save(sharp(light).extract({ left: 40, top: 106, width: 3740, height: 1605 }).resize({ width: 2400 }), 'futave/cover.webp');

  await save(sharp(MATCH).extract({ left: 0, top: 0, width: 1388, height: 2520 }).resize({ width: 720 }), 'futave/match.webp');
  await save(sharp(MATCH).extract({ left: 0, top: 2590, width: 1388, height: 1540 }).resize({ width: 1200 }), 'futave/talking-points.webp');

  // The Lineup Builder Duo of the dark panorama runs across tiles 03 and 04.
  const dark = await joinTiles([join(FUTAVE, 'dark/03.png'), join(FUTAVE, 'dark/04.png')]);
  await save(sharp(dark).extract({ left: 1000, top: 250, width: 1760, height: 1300 }).resize({ width: 1400 }), 'futave/lineup.webp');
}

async function therabasics() {
  const phones = await Promise.all(
    ['iphone-01-today', 'iphone-05-journal', 'iphone-12-report'].map((n) => rounded(join(THERA, `${n}.png`), 420, 56)),
  );
  await save(await spread({ width: 2400, height: 1030, background: PLASTER, items: phones, gap: 72 }), 'therabasics/cover.webp');

  for (const [src, out] of [
    ['iphone-02-check-in', 'check-in'],
    ['iphone-08-therapist', 'from-therapist'],
    ['iphone-16-plant', 'plant'],
  ]) {
    await save(sharp(await rounded(join(THERA, `${src}.png`), 720, 96)), `therabasics/${out}.webp`);
  }
}

async function pare() {
  // Cover: the tops of a look decision and a preview page, side by side.
  const tops = await Promise.all(
    ['look-decision', 'preview-what-changes'].map(async (n) => {
      const top = await sharp(join(PARE, `${n}.png`)).extract({ left: 0, top: 0, width: 1640, height: 1300 }).resize({ width: 1060 }).png().toBuffer();
      const { width, height } = await sharp(top).metadata();
      return sharp(top).composite([{ input: roundMask(width, height, 20), blend: 'dest-in' }]).png().toBuffer();
    }),
  );
  await save(await spread({ width: 2400, height: 1030, background: PARE_GROUND, items: tops, gap: 64 }), 'pare/cover.webp');

  const page = join(PARE, 'decision-page.png');
  await save(sharp(page).extract({ left: 95, top: 1886, width: 1450, height: 1700 }).resize({ width: 1200 }), 'pare/decisions.webp');
  await save(sharp(page).extract({ left: 95, top: 222, width: 1450, height: 1640 }).resize({ width: 1200 }), 'pare/today.webp');
  await save(sharp(join(PARE, 'preview-go-ahead.png')).resize({ width: 1200 }), 'pare/go-ahead.webp');
}

const only = process.argv[2];
const jobs = { home, futave, therabasics, pare };
for (const [name, job] of Object.entries(jobs)) {
  if (!only || only === name) await job();
}
