import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const outDir = 'C:/Users/acer/AppData/Local/Temp/opencode/portfolio-review';
mkdirSync(outDir, { recursive: true });
const base = process.env.REVIEW_URL || 'http://127.0.0.1:5174';
const viewports = [
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-360', width: 360, height: 780 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'tablet-1024', width: 1024, height: 768 },
  { name: 'desktop-1440', width: 1440, height: 900 },
];
const sections = ['#home', '#about', '#skills', '#projects', '#contact', '#footer'];
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
for (const vp of viewports) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    reducedMotion: 'reduce',
    deviceScaleFactor: 1,
    isMobile: vp.width < 768,
    hasTouch: vp.width < 1024,
  });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const metrics = await page.evaluate(() => {
    const q = (s) => document.querySelector(s);
    const rect = (s) => {
      const el = q(s);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
    };
    const font = (s) => {
      const el = q(s);
      return el ? getComputedStyle(el).fontSize : null;
    };
    const grid = (s) => {
      const el = q(s);
      return el ? getComputedStyle(el).gridTemplateColumns : null;
    };
    const overflow = [];
    document.querySelectorAll('body *').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > innerWidth + 1 || r.left < -1)) {
        const cs = getComputedStyle(el);
        if (cs.position !== 'fixed' && cs.visibility !== 'hidden') {
          overflow.push(`${el.tagName}.${String(el.className).slice(0, 40)} [${Math.round(r.left)},${Math.round(r.right)}]`);
        }
      }
    });
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth,
      header: rect('.site-header'),
      hero: rect('.hero'),
      heroLanyard: rect('.hero-lanyard'),
      heroTitle: rect('.hero h1'),
      heroTitleFont: font('.hero h1'),
      heroCopyFont: font('.hero-copy'),
      heroHeight: rect('.hero')?.h,
      bodyStart: document.body.innerText.slice(0, 120).replace(/\n/g, ' | '),
      aboutLayout: grid('.about-layout'),
      aboutPortrait: rect('.about-portrait'),
      servicesLayout: grid('.services-layout'),
      frameworkDetail: rect('.frameworks-grid'),
      servicesTitleFont: font('.services-intro h2'),
      serviceTitleFont: font('.service-heading h3'),
      serviceBodyFont: font('.service-body p'),
      projectsGrid: grid('.projects-grid'),
      projectCard: rect('.project-card'),
      projectTitleFont: font('.project-title-row h3'),
      projectCopyFont: font('.project-card > p'),
      frameworksGrid: grid('.frameworks-grid'),
      contactLayout: grid('.contact-layout'),
      inputFont: font('.contact-form input'),
      overflow: overflow.slice(0, 12),
    };
  });
  console.log(`\n=== ${vp.name} ===`);
  console.log(JSON.stringify(metrics, null, 2));
  await page.screenshot({ path: `${outDir}/${vp.name}-top.png` });
  for (const section of sections) {
    const el = page.locator(section);
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(80);
    await el.screenshot({ path: `${outDir}/${vp.name}-${section.slice(1)}.png` });
  }
  await context.close();
}
await browser.close();
