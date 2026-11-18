import fs from 'fs';

const css = fs.readFileSync('demo_styles.css', 'utf8');

// Look for :root and CSS variables
const rootMatch = css.match(/:root\s*\{[^}]+\}/);
console.log('--- Root CSS Variables ---');
console.log(rootMatch ? rootMatch[0] : 'None');

// Look for fonts
const fonts = css.match(/font-family:[^;]+/g);
console.log('--- Fonts ---');
console.log([...new Set(fonts)]);

// Look for key section classnames
const sections = css.match(/\.(home|about|skills|projects|services|contact|work|qualification|experience)[a-zA-Z0-9_\-]*/g);
console.log('--- Key Classes ---');
console.log([...new Set(sections)]?.slice(0, 30));
