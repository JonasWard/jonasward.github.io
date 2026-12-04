// the full cvs, with the phone, street address and birth data of .env.local: printed from the dev server (the only
// thing that reads them) into private/, which is git-ignored and never deployed
//   bun run pdf:private            -> every cv
//   bun run pdf:private cv cv-max  -> only these
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dev } from 'astro';
import { chromium } from 'playwright';
import { printCv } from './cvPdf.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const outDir = join(root, 'private');
const ALL = ['cv', 'cv-longer', 'cv-max', 'cv-product-designer', 'cv-living-lab-hil'];
const cvs = process.argv.length > 2 ? process.argv.slice(2) : ALL;
if (!existsSync(join(root, '.env.local'))) throw new Error('no .env.local to read the private details from, see .env.example');
mkdirSync(outDir, { recursive: true });

const server = await dev({ root, logLevel: 'warn', server: { port: 4396 } });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const cv of cvs) {
    const url = `http://localhost:${server.address.port}/${cv}/`;
    const response = await page.goto(url);
    if (!response.ok()) throw new Error(`${url}: ${response.status()}`);
    const name = `Van_den_Bulcke_Jonas_${cv}.pdf`;
    await printCv(page, url, join(outDir, name));
    console.log(`pdf: private/${name}`);
  }
} finally {
  await browser.close();
  await server.stop();
}
