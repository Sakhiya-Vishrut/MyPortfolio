import fs from 'fs';

const css = fs.readFileSync('reference_assets/index.css', 'utf8');

const bodyRule = css.match(/body\s*\{[^}]+\}/g);
console.log('Body rule:', bodyRule);

const htmlRule = css.match(/html\s*\{[^}]+\}/g);
console.log('Html rule:', htmlRule);
