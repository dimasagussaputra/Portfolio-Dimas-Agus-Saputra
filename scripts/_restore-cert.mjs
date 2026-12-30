import { readFileSync, writeFileSync } from 'node:fs';
const dataPath = 'src/data/portfolioData.ts';
let src = readFileSync(dataPath, 'utf8');
if (src.includes('"certificates"')) {
  console.log('certificates already present');
  process.exit(0);
}
const arr = JSON.parse(readFileSync('scripts/_certificates.json', 'utf8'));
const json = JSON.stringify(arr, null, 2);
const indented = json
  .split('\n')
  .map((line, i) => (i === 0 ? '  "certificates": ' + line : '  ' + line))
  .join('\n');
const marker = '  "settings": {';
if (!src.includes(marker)) throw new Error('settings marker not found');
src = src.replace(marker, indented + ',\n' + marker);
writeFileSync(dataPath, src);
console.log('restored certificates to', dataPath);
