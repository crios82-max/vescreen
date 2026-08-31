import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const BASE = 'http://127.0.0.1:8765/index.html';
const OUT = path.resolve('canva-export/slides');

await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
await page.goto(BASE, { waitUntil: 'networkidle' });

for (let i = 1; i <= 10; i++) {
  if (i > 1) await page.click('#nextBtn');
  await page.waitForTimeout(500);
  const slide = page.locator('.slide.active');
  await slide.screenshot({
    path: path.join(OUT, `${String(i).padStart(2, '0')}-base-lago-slide.png`),
    type: 'png',
  });
  console.log(`Exported slide ${i}`);
}

await browser.close();
console.log(`Done → ${OUT}`);
