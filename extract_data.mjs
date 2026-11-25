import fs from 'fs';

const js = fs.readFileSync('reference_assets/index.js', 'utf8');

// Let's find project definitions, experience definitions, skills definitions, etc.
// In React bundles built with Vite/Rollup/Webpack, data arrays usually look like:
// [{title: ..., ...}] or similar.

// Let's write a script to find data objects in the JS bundle.
console.log('Extracting sections and text...');

// Let's find occurrences of Logistic Management, Iscon Gathiya, Hats Off Solutions, etc.
const keywords = [
  'Logistic Management',
  'Iscon Gathiya',
  'Draw Management',
  'Hats Off Solutions',
  'Parul University',
  'Saurashtra University',
  'sakhiyavishrut.me@gmail.com',
  '+91',
  'Vishrut',
  'C#',
  'ASP.NET Core',
  'PostgreSQL',
  'Entity Framework'
];

keywords.forEach(kw => {
  let idx = 0;
  while ((idx = js.indexOf(kw, idx)) !== -1) {
    const start = Math.max(0, idx - 150);
    const end = Math.min(js.length, idx + 250);
    console.log(`\n=== Keyword: ${kw} at ${idx} ===`);
    console.log(js.substring(start, end));
    idx += kw.length + 500; // skip a bit
  }
});
