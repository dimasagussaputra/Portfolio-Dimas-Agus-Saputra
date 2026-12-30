import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
await page.goto('http://127.0.0.1:5174', { waitUntil: 'domcontentloaded', timeout: 20000 });
await page.waitForSelector('.hero h1', { timeout: 10000 });
for (const wait of [500, 1500, 1500]) {
  await page.waitForTimeout(wait);
  const d = await page.evaluate(() => {
    const h1 = document.querySelector('.hero h1');
    const root = document.getElementById('root');
    const anims = document.getAnimations().map((a) => ({ target: a.effect?.target?.tagName + '.' + (a.effect?.target?.className || ''), prop: a.transitionProperty, playState: a.playState, current: a.currentTime, dur: a.effect?.getTiming().duration }));
    return { h1: getComputedStyle(h1).color, root: getComputedStyle(root).color, rootStyle: root.getAttribute('style'), rootClass: root.className, theme: document.documentElement.dataset.theme, htmlStyle: document.documentElement.getAttribute('style'), htmlClass: document.documentElement.className, anims: anims.slice(0, 10), nAnims: anims.length, text: document.querySelectorAll('.hero-line')[1].innerText };
  });
  console.log(JSON.stringify(d));
}
await browser.close();
process.exit(0);
