import fs from 'fs';

const css = fs.readFileSync('demo_styles.css', 'utf8');

// Find home section styles
const homeIdx = css.indexOf('/*=============== HOME ===============*/');
if (homeIdx !== -1) {
  console.log(css.substring(homeIdx, homeIdx + 3000));
} else {
  console.log('Searching .home...');
  const idx = css.indexOf('.home');
  console.log(css.substring(idx, idx + 2000));
}
