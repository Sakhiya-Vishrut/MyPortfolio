import fs from 'fs';

// Prettify CSS for easy inspection
const css = fs.readFileSync('reference_assets/index.css', 'utf8');
const prettyCss = css
  .replace(/\{/g, ' {\n  ')
  .replace(/\}/g, '\n}\n')
  .replace(/;/g, ';\n  ');
fs.writeFileSync('reference_assets/index.pretty.css', prettyCss, 'utf8');
console.log('Saved index.pretty.css');

// Let's inspect CSS custom properties and keyframes
const rootVars = css.match(/:root\s*\{[^}]+\}/g);
console.log('Root vars:', rootVars);

// Let's search for fonts, colors, and key classes in CSS
const keyframes = css.match(/@keyframes\s+([a-zA-Z0-9_-]+)/g);
console.log('Keyframes:', keyframes);

// Let's check sections in JS
const js = fs.readFileSync('reference_assets/index.js', 'utf8');
console.log('Searching for section IDs in JS:');
const sectionMatches = js.match(/id:\s*["'][^"']+["']|id=["'][^"']+["']/g);
console.log('IDs:', [...new Set(sectionMatches)].slice(0, 30));
