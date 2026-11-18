import fs from 'fs';

const raw = fs.readFileSync('pinterest_data.json', 'utf8');
const data = JSON.parse(raw);

// Find pins in the data
function findPins(obj, results = []) {
  if (!obj || typeof obj !== 'object') return results;
  
  if (obj.grid_title || obj.title || obj.dominant_color || obj.rich_metadata) {
    if (obj.images || obj.dominant_color) {
      results.push({
        title: obj.title || obj.grid_title || obj.auto_alt_text || 'No title',
        dominant_color: obj.dominant_color,
        description: obj.description || obj.rich_metadata?.description,
        link: obj.link,
        image: obj.images?.orig?.url || obj.images?.['736x']?.url || obj.images?.['474x']?.url
      });
    }
  }

  for (const key of Object.keys(obj)) {
    if (key !== 'props' || results.length < 50) {
      findPins(obj[key], results);
    }
  }
  return results;
}

const pins = findPins(data);
console.log('Total pins found:', pins.length);

// Deduplicate by image or dominant_color + title
const uniquePins = [];
const seen = new Set();
for (const p of pins) {
  const k = p.image || (p.dominant_color + p.title);
  if (!seen.has(k)) {
    seen.add(k);
    uniquePins.push(p);
  }
}

console.log('Unique pins count:', uniquePins.length);
console.log(JSON.stringify(uniquePins.slice(0, 15), null, 2));

fs.writeFileSync('extracted_pins.json', JSON.stringify(uniquePins, null, 2));
