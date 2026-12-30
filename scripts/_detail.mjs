import { chromium } from '@playwright/test';
const outDir = 'C:/Users/acer/AppData/Local/Temp/opencode/portfolio-review';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const url = 'http://127.0.0.1:5174/projects/smart-maggot-monitoring-system';
for (const vp of [
  { n: 'mobile-390', w: 390, h: 844, mobile: true },
  { n: 'tablet-768', w: 768, h: 1024 },
  { n: 'tablet-1024', w: 1024, h: 768 },
  { n: 'desktop-1440', w: 1440, h: 900 },
]) {
  console.log('start ' + vp.n);
  const context = await browser.newContext({
    viewport: { width: vp.w, height: vp.h },
    reducedMotion: 'reduce',
    isMobile: !!vp.mobile,
    hasTouch: vp.w < 1024,
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
  await page.waitForSelector('.detail-heading', { timeout: 10000 });
  await page.waitForTimeout(700);
  const m = await page.evaluate(() => {
    const q = (s) => document.querySelector(s);
    const r = (s) => {
      const e = q(s);
      if (!e) return null;
      const b = e.getBoundingClientRect();
      return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) };
    };
    const f = (s) => {
      const e = q(s);
      return e ? getComputedStyle(e).fontSize : null;
    };
    const overflow = [];
    document.querySelectorAll('body *').forEach((el) => {
      const b = el.getBoundingClientRect();
      if (b.width > 0 && (b.right > innerWidth + 1 || b.left < -1)) {
        const cs = getComputedStyle(el);
        if (cs.position !== 'fixed' && cs.visibility !== 'hidden')
          overflow.push(el.tagName + '.' + String(el.className).slice(0, 30) + ' [' + Math.round(b.left) + ',' + Math.round(b.right) + ']');
      }
    });
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth,
      heading: r('.detail-heading'),
      title: r('.detail-title-row h1'),
      titleFont: f('.detail-title-row h1'),
      titleText: q('.detail-title-row h1')?.innerText,
      headingPadTop: getComputedStyle(q('.detail-heading')).paddingTop,
      summaryFont: f('.detail-heading > p'),
      facts: r('.detail-facts'),
      factsCols: getComputedStyle(q('.detail-facts')).gridTemplateColumns,
      cover: r('.detail-cover'),
      coverImg: r('.detail-cover > img'),
      storyCols: getComputedStyle(q('.detail-story')).gridTemplateColumns,
      storyFont: f('.detail-story p'),
      galleryCols: getComputedStyle(q('.detail-gallery')).gridTemplateColumns,
      galleryImg: r('.detail-gallery-image'),
      nextTitleFont: f('.next-project h2'),
      overflow: overflow.slice(0, 8),
    };
  });
  console.log(JSON.stringify(m, null, 1));
  await page.screenshot({ path: outDir + '/detail-' + vp.n + '-top.png' });
  console.log('shot ' + vp.n);
  await context.close();
}
await browser.close();
process.exit(0);
