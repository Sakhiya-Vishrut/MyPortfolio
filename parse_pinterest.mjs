import fs from 'fs';

const html = fs.readFileSync('pinterest_board.html', 'utf8');

// Pinterest stores its initial state in <script id="__PWS_DATA__" type="application/json">
const pwsMatch = html.match(/<script id="__PWS_DATA__" type="application\/json">([\s\S]+?)<\/script>/);

if (pwsMatch) {
  try {
    const data = JSON.parse(pwsMatch[1]);
    fs.writeFileSync('pinterest_data.json', JSON.stringify(data, null, 2));
    console.log('Saved pinterest_data.json');
  } catch (e) {
    console.error('Error parsing JSON:', e.message);
  }
} else {
  console.log('__PWS_DATA__ not found directly, searching for JSON blobs...');
  const jsonMatches = html.match(/\{"props":[\s\S]+?\}\}<\/script>/);
  if (jsonMatches) {
    fs.writeFileSync('pinterest_data.json', jsonMatches[0].replace('</script>', ''));
    console.log('Saved extracted JSON blob');
  }
}

// Also extract all hex color codes in the page
const hexColors = html.match(/#[0-9a-fA-F]{6}\b/g);
const colorFreq = {};
if (hexColors) {
  for (const c of hexColors) {
    const uc = c.toUpperCase();
    colorFreq[uc] = (colorFreq[uc] || 0) + 1;
  }
}
const sortedColors = Object.entries(colorFreq).sort((a, b) => b[1] - a[1]);
console.log('Top hex colors found in board:', sortedColors.slice(0, 30));

// Search for pin descriptions, titles, or board name
const titles = html.match(/"grid_title":"([^"]+)"|"heading":"([^"]+)"|"description":"([^"]+)"/g);
console.log('Titles / descriptions:', titles?.slice(0, 20));
