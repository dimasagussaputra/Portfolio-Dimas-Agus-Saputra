import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', isMobile: true, hasTouch: true });
const page = await context.newPage();
page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
await page.goto('http://127.0.0.1:5174', { waitUntil: 'domcontentloaded', timeout: 20000 });
await page.waitForSelector('.hero h1', { timeout: 15000 });
await page.waitForTimeout(700);
const data = await page.evaluate(() => {
  const tr = (s) => {
    const e = document.querySelector(s);
    if (!e) return null;
    const cs = getComputedStyle(e);
    const b = e.getBoundingClientRect();
    return { transform: cs.transform, left: cs.left, top: cs.top, width: cs.width, height: cs.height, origin: cs.transformOrigin, rect: [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)], color: cs.color };
  };
  return {
    rootColor: getComputedStyle(document.getElementById('root')).color,
    hero: tr('.hero'),
    words: tr('.hero-words'),
    lanyard: tr('.hero-lanyard'),
    scale: tr('.lanyard-scale'),
    reveal: tr('.lanyard-reveal'),
    parallax: tr('.lanyard-parallax'),
    strap: tr('.lanyard-strap'),
    badgePos: tr('.badge-position'),
    badgeTilt: tr('.badge-tilt'),
    badge: tr('.identity-badge'),
    h1Color: tr('.hero h1').color,
    heroLines: [...document.querySelectorAll('.hero-line > span')].map((e) => getComputedStyle(e).color),
  };
});
console.log(JSON.stringify(data, null, 2));
await page.screenshot({ path: 'C:/Users/acer/AppData/Local/Temp/opencode/portfolio-review/check-390.png' });
await browser.close();
process.exit(0);
