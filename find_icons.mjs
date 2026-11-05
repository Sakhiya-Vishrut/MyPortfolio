import fs from 'fs';

const js = fs.readFileSync('reference_assets/index.js', 'utf8');

// Find all icons created with Se("IconName", ...) or SVG paths
const lucideIcons = js.match(/Se\("[^"]+",\[[^\]]+\]\)/g);
console.log('Lucide icons:', lucideIcons);

// Let's also find Github and Linkedin SVG icons
// Search for Github SVG (path containing github or linkedin)
const ghIdx = js.indexOf('https://github.com');
console.log('Github context:');
console.log(js.substring(ghIdx - 600, ghIdx + 400));
