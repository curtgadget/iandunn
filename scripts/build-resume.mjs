// build-resume.mjs — prints resume/resume.html to public/ian-dunn-resume.pdf
// with headless Chrome, then refuses the result if it carries a phone number
// or an email address.
//
//   npm run resume
//
// Needs Google Chrome. Set CHROME to its path if it is not in the usual
// macOS place. The Cloudflare build never runs this; the PDF is committed.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, unlinkSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = join(ROOT, 'resume/resume.html');
const OUT = join(ROOT, 'public/ian-dunn-resume.pdf');
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const PHONE = /\(?\b\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b/;
// A real address ends in a dotted domain with letters (so a font URL's
// "wght@9..144" is not one).
const EMAIL = /[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}\b/i;

function refuse(where, text) {
  if (PHONE.test(text) || EMAIL.test(text)) {
    console.error(`${where} contains a phone number or an email address. Remove it; this file is public.`);
    process.exit(1);
  }
}

// The source must be clean before anything is printed.
refuse('resume/resume.html', readFileSync(SOURCE, 'utf8').replace(/<!--[\s\S]*?-->/g, ''));

if (!existsSync(CHROME)) {
  console.error(`Chrome not found at ${CHROME}. Set CHROME to its path.`);
  process.exit(1);
}

execFileSync(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--no-pdf-header-footer',
  // Give the web fonts time to load before printing.
  '--virtual-time-budget=10000',
  `--print-to-pdf=${OUT}`,
  pathToFileURL(SOURCE).href,
], { stdio: 'ignore' });

// Check the printed text too, if pdftotext is installed.
try {
  const text = execFileSync('pdftotext', [OUT, '-'], { encoding: 'utf8' });
  try {
    refuse('The printed PDF', text);
  } catch (e) {
    unlinkSync(OUT);
    throw e;
  }
  const pages = execFileSync('pdfinfo', [OUT], { encoding: 'utf8' }).match(/Pages:\s+(\d+)/)?.[1];
  console.log(`Wrote public/ian-dunn-resume.pdf (${pages} pages, no phone number or email address).`);
} catch (e) {
  if (e?.code === 'ENOENT') console.log('Wrote public/ian-dunn-resume.pdf (pdftotext not installed, so the printed text was not checked).');
  else throw e;
}
