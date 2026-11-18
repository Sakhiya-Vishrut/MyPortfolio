import fs from 'fs';

const css = fs.readFileSync('demo_styles.css', 'utf8');

// Find media queries
const mq = css.match(/@media[^{]+{/g);
console.log('Media queries in demo_styles.css:');
console.log(mq);

// Find responsive classes for home and projects
const respIdx = css.indexOf('/*=============== BREAKPOINTS ===============*/');
if (respIdx !== -1) {
  console.log(css.substring(respIdx, respIdx + 3000));
}
