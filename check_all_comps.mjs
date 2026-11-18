import fs from 'fs';

const comps = ['hero', 'about', 'experience', 'skills', 'projects', 'how-i-build', 'things-built', 'education', 'contact'];

for (const c of comps) {
  const htmlPath = `src/app/components/${c}/${c}.component.html`;
  const cssPath = `src/app/components/${c}/${c}.component.css`;
  console.log(`\n=== ${c} ===`);
  if (fs.existsSync(htmlPath)) {
    const lines = fs.readFileSync(htmlPath, 'utf8').split('\n');
    console.log(`HTML lines: ${lines.length}, first 3:`, lines.slice(0, 3).join(' '));
  }
  if (fs.existsSync(cssPath)) {
    const cssLines = fs.readFileSync(cssPath, 'utf8').split('\n');
    console.log(`CSS lines: ${cssLines.length}, first 3:`, cssLines.slice(0, 3).join(' '));
  }
}
