import fs from 'fs';

const files = [
  'src/app/components/hero/hero.component.html',
  'src/app/components/about/about.component.html',
  'src/app/components/skills/skills.component.html'
];

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replaceAll('color="oklch(0.78 0.14 80)"', 'color="#38bdf8"');
  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated stickers in', file);
}
