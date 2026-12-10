// build-icons.mjs — draws public/apple-touch-icon.png from public/favicon.svg.
//
//   node scripts/build-icons.mjs
//
// iPhones use the PNG for home-screen bookmarks and round its corners
// themselves, so the teal runs to the square's edges here.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const svg = readFileSync(join(ROOT, 'public/favicon.svg'), 'utf8').replace(' rx="6"', '');

await sharp(Buffer.from(svg), { density: 600 })
  .resize(180, 180)
  .png()
  .toFile(join(ROOT, 'public/apple-touch-icon.png'));
console.log('Wrote public/apple-touch-icon.png (180x180).');
