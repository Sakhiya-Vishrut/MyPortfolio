import fs from 'fs';

const css = fs.readFileSync('demo_styles.css', 'utf8');

const blobIdx = css.indexOf('.blob-animate');
console.log(css.substring(blobIdx - 50, blobIdx + 1200));
