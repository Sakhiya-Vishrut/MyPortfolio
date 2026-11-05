import fs from 'fs';

const css = fs.readFileSync('reference_assets/index.css', 'utf8');

// Let's find custom classes like .film-strip, .corkboard, .grain, .paper-note, .tape, etc.
const customClasses = [
  'film-strip',
  'corkboard',
  'grain',
  'paper-note',
  'tape',
  'star-sticker',
  'float-chip',
  'hero-in',
  'reveal',
  'case-dialog',
  'nav-focus'
];

customClasses.forEach(cls => {
  const regex = new RegExp(`\\.${cls}[^{]*\\{[^}]+\\}`, 'g');
  const matches = css.match(regex);
  console.log(`\n=== .${cls} ===`);
  if (matches) {
    matches.forEach(m => console.log(m));
  } else {
    console.log('Not found by simple regex, searching index...');
    let idx = css.indexOf(cls);
    if (idx !== -1) {
      console.log(css.substring(Math.max(0, idx - 40), Math.min(css.length, idx + 200)));
    }
  }
});
