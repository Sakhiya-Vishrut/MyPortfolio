import fs from 'fs';

// Read styles.css
let css = fs.readFileSync('src/styles.css', 'utf8');

// Replace color tokens in theme layer:
// Old:
// --color-canvas:oklch(96% .015 75);--color-ink:oklch(17% .02 30);--color-accent:oklch(34% .13 25);--color-paper:oklch(99% .01 70)
// New:
// --color-canvas:oklch(97.2% .012 245);--color-ink:oklch(18.5% .035 245);--color-accent:oklch(28% .085 245);--color-paper:#ffffff

const oldTokens = '--color-canvas:oklch(96% .015 75);--color-ink:oklch(17% .02 30);--color-accent:oklch(34% .13 25);--color-paper:oklch(99% .01 70)';
const newTokens = '--color-canvas:oklch(97.2% .012 245);--color-ink:oklch(18.5% .035 245);--color-accent:oklch(28% .085 245);--color-paper:#ffffff';

if (css.includes(oldTokens)) {
  css = css.replace(oldTokens, newTokens);
  console.log('Replaced color tokens successfully.');
} else {
  console.log('Exact oldTokens not found, searching with regex...');
  css = css.replace(/--color-canvas:[^;]+;--color-ink:[^;]+;--color-accent:[^;]+;--color-paper:[^;}]+/g, newTokens);
}

// Update fallback hexes:
// #6c0910 -> #0a2540 (Deep Navy)
// #f8f1e7 -> #f4f7fb (Ice Platinum Canvas)
// #170c0a -> #0b192c (Obsidian Ink)
css = css.replaceAll('#6c0910', '#0a2540');
css = css.replaceAll('#f8f1e7', '#f4f7fb');
css = css.replaceAll('#170c0a', '#0b192c');

// Update corkboard style:
// Old: .corkboard{background-color:var(--color-accent);background-image:radial-gradient(#170c0a2e 1px,#0000 1px);background-size:4px 4px}
// New: .corkboard{background-color:var(--color-accent);background-image:radial-gradient(rgba(56,189,248,0.22) 1.5px,#0000 1.5px);background-size:20px 20px}
css = css.replace(
  /\.corkboard\{[^}]+\}/g,
  '.corkboard{background-color:var(--color-accent);background-image:radial-gradient(rgba(56,189,248,0.22) 1.5px,transparent 1.5px);background-size:20px 20px}'
);

// Update tape style:
// Old: .tape{opacity:.92;background:repeating-linear-gradient(45deg,#e3d5c2cc,#e3d5c2cc 6px,#d3c5b2b3 6px,#d3c5b2b3 12px);width:90px;height:26px;position:absolute;box-shadow:0 1px 3px #170c0a4d}
// New: sleek blueprint frosted washi tape with modern cool tone
css = css.replace(
  /\.tape\{[^}]+\}/g,
  '.tape{opacity:.92;background:repeating-linear-gradient(45deg,rgba(195,215,238,0.75),rgba(195,215,238,0.75) 6px,rgba(170,195,225,0.65) 6px,rgba(170,195,225,0.65) 12px);width:90px;height:26px;position:absolute;box-shadow:0 1px 3px rgba(10,37,64,0.25)}'
);

// Update paper-note shadow:
css = css.replace(
  /\.paper-note\{background:var\(--color-paper\);box-shadow:[^}]+\}/g,
  '.paper-note{background:var(--color-paper);box-shadow:0 10px 24px -8px rgba(10,37,64,0.18),0 2px 6px rgba(10,37,64,0.08)}'
);

// Update dialog backdrop:
css = css.replace(
  /\.case-dialog::backdrop\{background:[^}]+\}/g,
  '.case-dialog::backdrop{background:rgba(10,37,64,0.85)}'
);

fs.writeFileSync('src/styles.css', css, 'utf8');
console.log('Updated src/styles.css successfully.');

// Update index.html theme-color
let indexHtml = fs.readFileSync('src/index.html', 'utf8');
indexHtml = indexHtml.replace(/content="#5a1a14"/g, 'content="#0a2540"');
fs.writeFileSync('src/index.html', indexHtml, 'utf8');
console.log('Updated src/index.html theme-color.');

// Update manifest.webmanifest
let manifest = fs.readFileSync('public/manifest.webmanifest', 'utf8');
manifest = manifest.replace(/"#5a1a14"/g, '"#0a2540"');
fs.writeFileSync('public/manifest.webmanifest', manifest, 'utf8');
console.log('Updated public/manifest.webmanifest theme-color.');
