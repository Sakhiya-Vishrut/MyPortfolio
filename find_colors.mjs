import fs from 'fs';
import path from 'path';

function findFiles(dir, exts, results = []) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      findFiles(full, exts, results);
    } else if (exts.some(e => f.endsWith(e))) {
      results.push(full);
    }
  }
  return results;
}

const files = findFiles('src', ['.html', '.ts', '.css']);
console.log('Total files to check:', files.length);

const colorRegex = /(#[0-9a-fA-F]{3,8}|oklch\([^)]+\)|rgb\([^)]+\)|rgba\([^)]+\)|bg-\[|text-\[|border-\[)/g;

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(colorRegex);
  if (matches && !file.includes('styles.css')) {
    console.log(`\nIn ${file}:`);
    console.log([...new Set(matches)]);
  }
}
