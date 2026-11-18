import fs from 'fs';

const css = fs.readFileSync('demo_styles.css', 'utf8');

const wIdx = css.indexOf('.work');
console.log(css.substring(wIdx, wIdx + 1500));
