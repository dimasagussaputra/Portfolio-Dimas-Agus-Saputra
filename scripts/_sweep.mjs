import { chromium } from '@playwright/test';
const outDir = 'C:/Users/acer/AppData/Local/Temp/opencode/portfolio-review';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const widths = [320, 360, 390, 480, 640, 700, 701, 760, 768, 820, 860, 861, 900, 901, 1023, 1024, 1200, 1201, 1600, 1920];
for (const width of widths) {
  const height = width < 500 ? 800 : width < 900 ? 1024 : 768;
  const context = await browser.newContext({
    viewport: { width, height },
    reducedMotion: 'reduce',
    isMobile: width < 768,
    hasTouch: width < 1024,
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:5174', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await page.waitForSelector('.hero h1', { timeout: 10000 });
  await page.waitForTimeout(350);
  const m = await page.evaluate(() => {
    const q = (s) => document.querySelector(s);
    const rect = (s) => {
      const e = q(s);
      if (!e) return null;
      const b = e.getBoundingClientRect();
      return [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)];
    };
    const lines = [...document.querySelectorAll('.hero-line')].map((line) => {
      const b = line.getBoundingClientRect();
      const inner = line.firstElementChild;
      const range = document.createRange();
      range.selectNodeContents(inner);
      const tb = range.getBoundingClientRect();
      return { h: Math.round(b.height), th: Math.round(tb.height), tw: Math.round(tb.width), lh: getComputedStyle(line).lineHeight, color: getComputedStyle(inner).color };
    });
    const h1cs = getComputedStyle(q('.hero h1'));
    const badge = rect('.identity-badge');
    const words = rect('.hero-words');
    const copy = rect('.hero-copy');
    const lanyard = rect('.hero-lanyard');
    const overflow = [];
    document.querySelectorAll('body *').forEach((el) => {
      const b = el.getBoundingClientRect();
      if (b.width > 0 && (b.right > innerWidth + 1 || b.left < -1)) {
        const cs = getComputedStyle(el);
        if (cs.position !== 'fixed' && cs.visibility !== 'hidden' && !el.closest('.hero-lanyard') && !el.closest('.hero-orbit') && !el.classList.contains('hero-orbit') && !el.classList.contains('sr-only') && !el.closest('.sr-only'))
          overflow.push(el.tagName + '.' + String(el.className).slice(0, 24) + '[' + Math.round(b.left) + ',' + Math.round(b.right) + ']');
      }
    });
    const filters = q('.project-filters');
    return {
      sw: document.documentElement.scrollWidth,
      h1: { font: h1cs.fontSize, lines, rect: rect('.hero h1'), color: h1cs.color },
      words,
      copy,
      badge,
      lanyard,
      overlapBadgeCopy: badge && copy && !(badge[0] > copy[0] + copy[2] || copy[0] > badge[0] + badge[2] || badge[1] > copy[1] + copy[3] || copy[1] > badge[1] + badge[3]),
      heroH: rect('.hero')?.[3],
      nav: q('.desktop-nav') ? getComputedStyle(q('.desktop-nav')).display : null,
      toggle: q('.mobile-menu-toggle') ? getComputedStyle(q('.mobile-menu-toggle')).display : null,
      skillsCols: q('.services-layout') ? getComputedStyle(q('.services-layout')).gridTemplateColumns : null,
      projCols: q('.projects-grid') ? getComputedStyle(q('.projects-grid')).gridTemplateColumns.split(' ').length : null,
      filterW: filters ? Math.round(filters.getBoundingClientRect().width) : null,
      filterScroll: filters ? filters.scrollWidth : null,
      overflow: overflow.slice(0, 6),
    };
  });
  console.log(width, JSON.stringify(m));
  if ([320, 700, 701, 860, 861, 901, 1200, 1201].includes(width)) {
    await page.screenshot({ path: `${outDir}/sweep-${width}-top.png` });
  }
  await context.close();
}
await browser.close();
process.exit(0);
