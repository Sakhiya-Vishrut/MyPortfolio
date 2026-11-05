import fs from 'fs';

const css = fs.readFileSync('reference_assets/index.css', 'utf8');

// Search for colors, variables, fonts
console.log('--- Colors and variables ---');
const varMatches = css.match(/--[a-zA-Z0-9_-]+:[^;]+/g);
console.log(varMatches);

console.log('--- Font families ---');
const fontMatches = css.match(/font-family:[^;]+/g);
console.log([...new Set(fontMatches)]);

console.log('--- Keyframes ---');
const kfMatches = css.match(/@keyframes[^{]+{[^}]+({[^}]+}[^}]*)*}/g);
console.log(kfMatches);
