import fs from 'fs';

const css = fs.readFileSync('demo_styles.css', 'utf8');

const projIdx = css.indexOf('/*=============== PROJECTS ===============*/');
console.log(css.substring(projIdx, projIdx + 3000));
