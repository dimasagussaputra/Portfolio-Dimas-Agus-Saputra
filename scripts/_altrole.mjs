import { chromium } from '@playwright/test';
const outDir = 'C:/Users/acer/AppData/Local/Temp/opencode/portfolio-review';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
for (const width of [320, 360, 390, 768, 1024, 1440]) {
  const context = await browser.newContext({ viewport: { width, height: width < 500 ? 844 : 900 }, reducedMotion: 'reduce', isMobile: width < 768, hasTouch: width < 1024 });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:5174', { waitUntil: 'domcontentloaded', timeout: 20000 });
  await page.waitForSelector('.hero h1', { timeout: 15000 });
  await page.waitForFunction(() => {
    const el = document.querySelector('.hero-last-line');
    return el && el.textContent.includes('Infrastructure') && [...el.querySelectorAll('span')].every((s) => Number(getComputedStyle(s).opacity) > 0.9);
  }, null, { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(400);
  const m = await page.evaluate(() => {
    const h1 = document.querySelector('.hero h1');
    const line = document.querySelector('.hero-last-line');
    const chars = [...line.querySelectorAll('span')];
    const tops = [...new Set(chars.map((c) => Math.round(c.getBoundingClientRect().top)))];
    const rect = (s) => { const e = document.querySelector(s); const b = e.getBoundingClientRect(); return [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)]; };
    return {
      role: line.textContent,
      fs: getComputedStyle(h1).fontSize,
      lineTops: tops,
      lineCount: tops.length,
      h1: rect('.hero h1'),
      words: rect('.hero-words'),
      lastLineRect: (() => { const b = line.getBoundingClientRect(); return [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)]; })(),
      charsWidth: Math.round(chars.reduce((a, c) => Math.max(a, c.getBoundingClientRect().right), 0) - chars[0].getBoundingClientRect().left),
      cta: rect('.hero-actions'),
      lanyardTop: rect('.hero-lanyard')[1],
      badgeTop: rect('.identity-badge')[1],
    };
  });
  console.log(width, JSON.stringify(m));
  if ([390, 1440].includes(width)) {
    await page.screenshot({ path: `${outDir}/altrole-${width}.png` });
    await page.evaluate(() => document.querySelector('#skills')?.scrollIntoView());
  }
  await context.close();
}
await browser.close();
process.exit(0);
