import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
for (const width of [320, 360, 390, 430, 480, 640, 700, 768, 1024, 1200, 1440]) {
  const context = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:5174', { waitUntil: 'domcontentloaded', timeout: 20000 });
  await page.waitForSelector('.hero h1', { timeout: 15000 });
  await page.waitForTimeout(300);
  const r = await page.evaluate(async () => {
    await document.fonts.ready;
    const h1 = document.querySelector('.hero h1');
    const cs = getComputedStyle(h1);
    const words = document.querySelector('.hero-words');
    const cw = words.getBoundingClientRect().width;
    const meas = (text, fs) => {
      const c = document.createElement('canvas').getContext('2d');
      c.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
      const m = c.measureText(text);
      return m.width;
    };
    const fs = parseFloat(cs.fontSize);
    const w2 = meas('& Infrastructure.', fs);
    const w1 = meas('IT Operations', fs);
    const wd = meas('Development.', fs);
    const wg = meas('Halo, saya Dimas.', parseFloat(getComputedStyle(document.querySelector('.hero-greeting')).fontSize));
    return {
      cw: Math.round(cw),
      fs: Math.round(fs * 10) / 10,
      ls: cs.letterSpacing,
      w1: Math.round(w1), w2: Math.round(w2), wd: Math.round(wd), wg: Math.round(wg),
      fits2: w2 <= cw,
      ratio: cw / w2,
      maxCqw2: Math.round((fs * (cw / w2) / cw) * 10000) / 100,
      overflow2: Math.round(w2 - cw),
      lines: [...document.querySelectorAll('.hero-line')].map((l) => Math.round(l.getBoundingClientRect().height)),
    };
  });
  console.log(width, JSON.stringify(r));
  await context.close();
}
await browser.close();
process.exit(0);
