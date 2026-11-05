import fs from 'fs';

const js = fs.readFileSync('reference_assets/index.js', 'utf8');

const lenisIdx = js.indexOf('Lenis');
console.log('Lenis found:', lenisIdx !== -1);
if (lenisIdx !== -1) {
  console.log(js.substring(lenisIdx - 50, lenisIdx + 300));
}
