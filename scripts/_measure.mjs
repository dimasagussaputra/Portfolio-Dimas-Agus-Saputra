import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
await page.goto('http://127.0.0.1:5174', { waitUntil: 'domcontentloaded', timeout: 15000 });
await page.waitForSelector('.hero h1', { timeout: 10000 });
const data = await page.evaluate(async () => {
  await document.fonts.ready;
  const c = document.createElement('canvas').getContext('2d');
  const out = {};
  c.font = '600 100px "Manrope Variable", sans-serif';
  for (const text of ['Development.', 'IT Operations', '& Infrastructure.', 'Infrastructure.', 'Halo, saya Dimas.']) {
    const m = c.measureText(text);
    out[text] = { width: Math.round(m.width), ratio: +(m.width / 100).toFixed(3) };
  }
  return out;
});
console.log(JSON.stringify(data, null, 2));
await browser.close();
