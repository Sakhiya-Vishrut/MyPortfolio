import fs from 'fs';

const css = fs.readFileSync('reference_assets/index.css', 'utf8');
const idx = css.indexOf('.reveal');
console.log(css.substring(idx - 50, idx + 400));
