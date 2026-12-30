import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', isMobile: true, hasTouch: true });
await page.goto('http://127.0.0.1:5174', { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
const data = await page.evaluate(() => {
  const lines = [...document.querySelectorAll('.hero-line')].map((line) => {
    const r = line.getBoundingClientRect();
    const inner = line.firstElementChild;
    const ch = line.querySelector('span span');
    const cs = getComputedStyle(line);
    return {
      html: line.outerHTML.slice(0, 220),
      text: line.innerText,
      rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
      color: cs.color,
      opacity: cs.opacity,
      innerColor: inner ? getComputedStyle(inner).color : null,
      innerOpacity: inner ? getComputedStyle(inner).opacity : null,
      innerTransform: inner ? getComputedStyle(inner).transform : null,
      charColor: ch ? getComputedStyle(ch).color : null,
      charOpacity: ch ? getComputedStyle(ch).opacity : null,
      charRect: ch ? (() => { const cr = ch.getBoundingClientRect(); return [Math.round(cr.x), Math.round(cr.y), Math.round(cr.width), Math.round(cr.height)]; })() : null,
    };
  });
  return lines;
});
console.log(JSON.stringify(data, null, 2));
await browser.close();
