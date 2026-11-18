import fs from 'fs';

const css = fs.readFileSync('demo_styles.css', 'utf8');

const sIdx = css.indexOf('.services');
console.log(css.substring(sIdx, sIdx + 1500));
