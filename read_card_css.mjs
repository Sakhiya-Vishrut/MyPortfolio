import fs from 'fs';

const css = fs.readFileSync('demo_styles.css', 'utf8');

const pIdx = css.indexOf('.projects__card');
console.log(css.substring(pIdx, pIdx + 1500));
