import fs from 'fs';

const html = fs.readFileSync('pinterest_board.html', 'utf8');

// Search for pin data or images
const pinMatches = [];
let pos = 0;
while ((pos = html.indexOf('dominant_color', pos)) !== -1) {
  const start = Math.max(0, pos - 200);
  const end = Math.min(html.length, pos + 800);
  pinMatches.push(html.substring(start, end));
  pos += 15;
}

console.log('Dominant color occurrences:', pinMatches.length);
pinMatches.slice(0, 10).forEach((chunk, i) => {
  console.log(`\n--- Pin #${i + 1} ---`);
  // Try to find image url, title, alt, or color
  const img = chunk.match(/https:\/\/[^"'\s]+\.(jpg|png|webp)/);
  const color = chunk.match(/#([0-9a-fA-F]{6})/);
  const title = chunk.match(/"title":"([^"]+)"|"alt":"([^"]+)"|"name":"([^"]+)"/);
  console.log('Color:', color ? '#' + color[1] : 'none');
  console.log('Image:', img ? img[0] : 'none');
  console.log('Title/Alt:', title ? (title[1] || title[2] || title[3]) : 'none');
  console.log('Snippet:', chunk.substring(150, 450));
});
