import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', isMobile: true, hasTouch: true });
const page = await context.newPage();
await page.goto('http://127.0.0.1:5174', { waitUntil: 'domcontentloaded', timeout: 20000 });
await page.waitForSelector('.hero h1', { timeout: 15000 });
await page.waitForTimeout(700);
const info = await page.evaluate(() => {
  const root = document.getElementById('root');
  const cs = getComputedStyle(root);
  const anims = document.getAnimations().filter((a) => {
    const t = a.effect && a.effect.target;
    return t && (t === root || t === document.body || t === document.documentElement || root.contains(t) === false);
  }).map((a) => ({ target: a.effect.target.tagName + '#' + a.effect.target.id, prop: a.transitionProperty, current: a.currentTime, dur: a.effect.getTiming().duration }));
  const rootAnims = root.getAnimations().map((a) => ({ prop: a.transitionProperty, current: a.currentTime, dur: a.effect.getTiming().duration, target: a.effect.target.tagName }));
  return { rootColor: cs.color, bodyColor: getComputedStyle(document.body).color, htmlColor: getComputedStyle(document.documentElement).color, rootAnims, anims: anims.slice(0, 12), totalAnims: document.getAnimations().length, theme: document.documentElement.dataset.theme };
});
console.log(JSON.stringify(info, null, 2));
const client = await page.context().newCDPSession(page);
await client.send('DOM.enable');
await client.send('CSS.enable');
const { root } = await client.send('DOM.getDocument', { depth: 1 });
const { nodeId } = await client.send('DOM.querySelector', { nodeId: root.nodeId, selector: '#root' });
const matched = await client.send('CSS.getMatchedStylesForNode', { nodeId });
console.log('rules', JSON.stringify(matched.matchedCSSRules.map((m) => ({ sel: m.rule.selectorList.text.slice(0, 80), style: m.rule.style.cssProperties.filter((p) => p.name === 'color' || p.name === 'transition' || p.name === 'animation').map((p) => p.name + ':' + p.value) })).filter((r) => r.style.length)));
await browser.close();
process.exit(0);
