import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
await page.goto('http://127.0.0.1:5174', { waitUntil: 'domcontentloaded', timeout: 15000 });
await page.waitForSelector('.hero h1');
const data = await page.evaluate(() => {
  const root = document.getElementById('root');
  const out = [];
  for (const sheet of document.styleSheets) {
    let rules; try { rules = sheet.cssRules; } catch { continue; }
    for (const rule of rules) {
      if (rule.selectorText && rule.style && /color/.test(rule.style.cssText)) {
        try { if (root.matches(rule.selectorText) || document.body.matches(rule.selectorText)) out.push({ sel: rule.selectorText, css: rule.style.cssText.slice(0, 200) }); } catch {}
      }
    }
  }
  return { rootStyle: root.getAttribute('style'), bodyStyle: document.body.getAttribute('style'), out };
});
console.log(JSON.stringify(data, null, 2));
await browser.close();
process.exit(0);
