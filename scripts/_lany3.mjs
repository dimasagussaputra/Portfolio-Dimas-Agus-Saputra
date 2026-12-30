import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', isMobile: true, hasTouch: true });
const page = await context.newPage();
await page.goto('http://127.0.0.1:5174', { waitUntil: 'domcontentloaded', timeout: 20000 });
await page.waitForSelector('.hero h1', { timeout: 15000 });
await page.waitForTimeout(900);
const data = await page.evaluate(() => {
  const out = [];
  let el = document.querySelector('.badge-position');
  const chain = [];
  while (el && el !== document.body) {
    const b = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    chain.push({
      cls: String(el.className).slice(0, 30),
      offsetLeft: el.offsetLeft,
      offsetTop: el.offsetTop,
      offsetParent: el.offsetParent ? String(el.offsetParent.className).slice(0, 30) : null,
      rect: [Math.round(b.x * 10) / 10, Math.round(b.y * 10) / 10, Math.round(b.width * 10) / 10, Math.round(b.height * 10) / 10],
      left: cs.left, top: cs.top, transform: cs.transform, position: cs.position,
      scrollLeft: el.scrollLeft,
    });
    el = el.parentElement;
  }
  return chain;
});
console.log(JSON.stringify(data, null, 2));
await browser.close();
process.exit(0);
