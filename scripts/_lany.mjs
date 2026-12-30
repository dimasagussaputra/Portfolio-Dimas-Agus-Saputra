import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
for (const width of [390, 900, 901, 1023, 1024, 1200, 1201]) {
  const context = await browser.newContext({
    viewport: { width, height: width < 500 ? 844 : 900 },
    reducedMotion: 'reduce',
    isMobile: width < 768,
    hasTouch: width < 1024,
  });
  const page = await context.newPage();
  page.on('pageerror', (e) => console.log('PAGEERROR', width, e.message));
  try {
    await page.goto('http://127.0.0.1:5174', { waitUntil: 'domcontentloaded', timeout: 20000 });
    await page.waitForSelector('.hero h1', { state: 'attached', timeout: 15000 });
    await page.waitForTimeout(500);
    const data = await page.evaluate(() => {
      const q = (s) => document.querySelector(s);
      const tr = (s) => {
        const e = q(s);
        if (!e) return null;
        const cs = getComputedStyle(e);
        const b = e.getBoundingClientRect();
        return { transform: cs.transform, left: cs.left, top: cs.top, right: cs.right, rect: [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)], display: cs.display, vis: cs.visibility, op: cs.opacity };
      };
      return {
        lanyard: tr('.hero-lanyard'),
        scale: tr('.lanyard-scale'),
        reveal: tr('.lanyard-reveal'),
        parallax: tr('.lanyard-parallax'),
        badgePos: tr('.badge-position'),
        badgeTilt: tr('.badge-tilt'),
        badge: tr('.identity-badge'),
        hero: tr('.hero'),
        h1: tr('.hero h1'),
        skillsCols: q('.services-layout') ? getComputedStyle(q('.services-layout')).gridTemplateColumns : null,
        sw: document.documentElement.scrollWidth,
      };
    });
    console.log(width, JSON.stringify(data));
    if ([390, 900, 901, 1200].includes(width)) await page.screenshot({ path: `C:/Users/acer/AppData/Local/Temp/opencode/portfolio-review/lany-${width}.png` });
  } catch (err) {
    console.log('ERR', width, err.message.split('\n')[0]);
    await page.screenshot({ path: `C:/Users/acer/AppData/Local/Temp/opencode/portfolio-review/err-${width}.png` }).catch(() => {});
    console.log('title', await page.title().catch(() => ''));
    console.log('body', (await page.evaluate(() => document.body.innerText.slice(0, 200)).catch(() => '')));
  }
  await context.close();
}
await browser.close();
process.exit(0);
