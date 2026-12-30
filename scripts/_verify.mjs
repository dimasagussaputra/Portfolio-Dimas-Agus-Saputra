import { chromium } from '@playwright/test';
const outDir = 'C:/Users/acer/AppData/Local/Temp/opencode/portfolio-review';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });

// --- mobile menu + light theme at 390 ---
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', isMobile: true, hasTouch: true });
  const page = await context.newPage();
  page.on('pageerror', (e) => console.log('PAGEERROR menu', e.message));
  await page.goto('http://127.0.0.1:5174', { waitUntil: 'domcontentloaded', timeout: 20000 });
  await page.waitForSelector('.hero h1', { timeout: 15000 });
  await page.waitForTimeout(500);

  await page.locator('.mobile-menu-toggle').click();
  await page.waitForTimeout(400);
  const menu = await page.evaluate(() => {
    const d = document.querySelector('dialog.mobile-menu');
    const links = [...document.querySelectorAll('.mobile-menu-link')].map((a) => {
      const b = a.getBoundingClientRect();
      return { text: a.textContent.trim().slice(0, 20), h: Math.round(b.height), w: Math.round(b.width) };
    });
    const close = document.querySelector('.mobile-menu-top .icon-button')?.getBoundingClientRect();
    const cs = d ? getComputedStyle(d) : null;
    return {
      open: d?.open,
      display: cs?.display,
      rect: d ? [Math.round(d.getBoundingClientRect().x), Math.round(d.getBoundingClientRect().y), Math.round(d.getBoundingClientRect().width), Math.round(d.getBoundingClientRect().height)] : null,
      links,
      closeSize: close ? [Math.round(close.width), Math.round(close.height)] : null,
      sw: document.documentElement.scrollWidth,
    };
  });
  console.log('MENU', JSON.stringify(menu));
  await page.screenshot({ path: `${outDir}/verify-menu-390.png` });

  // theme toggle inside the menu
  await page.locator('dialog.mobile-menu .text-button').click();
  await page.waitForTimeout(400);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  const afterTheme = await page.evaluate(() => ({
    open: document.querySelector('dialog.mobile-menu')?.open,
    theme: document.documentElement.dataset.theme,
    h1Color: getComputedStyle(document.querySelector('.hero h1')).color,
    lineColors: [...document.querySelectorAll('.hero-line > span')].slice(0, 3).map((e) => getComputedStyle(e).color),
  }));
  console.log('THEME', JSON.stringify(afterTheme));
  await page.screenshot({ path: `${outDir}/verify-light-390.png` });
  await context.close();
}

// --- certificates tab + modal at 390 ---
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', isMobile: true, hasTouch: true });
  const page = await context.newPage();
  page.on('pageerror', (e) => console.log('PAGEERROR cert', e.message));
  await page.goto('http://127.0.0.1:5174', { waitUntil: 'domcontentloaded', timeout: 20000 });
  await page.waitForSelector('.hero h1', { timeout: 15000 });
  await page.getByRole('tab', { name: /Certificates/i }).click();
  await page.waitForTimeout(700);
  await page.locator('.projects-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const grid = await page.evaluate(() => {
    const g = document.querySelector('.projects-grid');
    const cards = [...document.querySelectorAll('.certificate-card')].map((c) => Math.round(c.getBoundingClientRect().width));
    return { cols: getComputedStyle(g).gridTemplateColumns, cards: cards.slice(0, 4), sw: document.documentElement.scrollWidth };
  });
  console.log('CERTS', JSON.stringify(grid));
  await page.screenshot({ path: `${outDir}/verify-certs-390.png` });
  await page.locator('.certificate-card').first().click();
  await page.waitForTimeout(600);
  const modal = await page.evaluate(() => {
    const d = document.querySelector('dialog.image-modal');
    if (!d) return { open: false };
    const r = d.getBoundingClientRect();
    const inner = d.querySelector('.modal-inner')?.getBoundingClientRect();
    const img = d.querySelector('img');
    const close = d.querySelector('.modal-close')?.getBoundingClientRect();
    const navBtns = [...d.querySelectorAll('.viewer-nav .icon-button')].map((b) => { const x = b.getBoundingClientRect(); return [Math.round(x.width), Math.round(x.height)]; });
    return {
      open: d.open,
      rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
      inner: inner ? [Math.round(inner.x), Math.round(inner.y), Math.round(inner.width), Math.round(inner.height)] : null,
      img: img ? { w: Math.round(img.getBoundingClientRect().width), h: Math.round(img.getBoundingClientRect().height), nw: img.naturalWidth } : null,
      close: close ? [Math.round(close.width), Math.round(close.height)] : null,
      navBtns,
      innerScroll: d.querySelector('.modal-inner')?.scrollHeight,
      sw: document.documentElement.scrollWidth,
    };
  });
  console.log('CERTMODAL', JSON.stringify(modal));
  await page.screenshot({ path: `${outDir}/verify-cert-modal-390.png` });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  console.log('CERTCLOSED', await page.evaluate(() => !document.querySelector('dialog.image-modal')));
  await context.close();
}

// --- detail zoom modal at 390 ---
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', isMobile: true, hasTouch: true });
  const page = await context.newPage();
  page.on('pageerror', (e) => console.log('PAGEERROR zoom', e.message));
  await page.goto('http://127.0.0.1:5174/projects/smart-maggot-monitoring-system', { waitUntil: 'domcontentloaded', timeout: 20000 });
  await page.waitForSelector('.detail-heading', { timeout: 15000 });
  await page.waitForTimeout(500);
  await page.locator('.detail-zoom').scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  await page.locator('.detail-zoom').click();
  await page.waitForTimeout(600);
  const zoom = await page.evaluate(() => {
    const d = document.querySelector('dialog.image-modal');
    if (!d) return { open: false };
    const r = d.getBoundingClientRect();
    const img = d.querySelector('img');
    const close = d.querySelector('.modal-close')?.getBoundingClientRect();
    return {
      open: d.open,
      rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
      img: img ? { w: Math.round(img.getBoundingClientRect().width), h: Math.round(img.getBoundingClientRect().height), nw: img.naturalWidth } : null,
      close: close ? [Math.round(close.width), Math.round(close.height)] : null,
      sw: document.documentElement.scrollWidth,
    };
  });
  console.log('ZOOM', JSON.stringify(zoom));
  await page.screenshot({ path: `${outDir}/verify-zoom-modal-390.png` });
  await context.close();
}

// --- 360 & 320 top screenshots ---
for (const width of [360, 320]) {
  const context = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion: 'reduce', isMobile: true, hasTouch: true });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:5174', { waitUntil: 'domcontentloaded', timeout: 20000 });
  await page.waitForSelector('.hero h1', { timeout: 15000 });
  await page.waitForTimeout(600);
  const info = await page.evaluate(() => {
    const b = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; };
    return { sw: document.documentElement.scrollWidth, h1: b('.hero h1'), h1Color: getComputedStyle(document.querySelector('.hero h1')).color, badge: b('.identity-badge'), lanyard: b('.hero-lanyard'), words: b('.hero-words'), copy: b('.hero-copy'), cta: b('.hero-actions') };
  });
  console.log('TOP' + width, JSON.stringify(info));
  await page.screenshot({ path: `${outDir}/verify-top-${width}.png` });
  await context.close();
}
await browser.close();
process.exit(0);
