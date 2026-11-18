import fs from 'fs';

const raw = fs.readFileSync('pinterest_data.json', 'utf8');
const data = JSON.parse(raw);

console.log('Top keys:', Object.keys(data));
if (data.props) console.log('props keys:', Object.keys(data.props));
if (data.props?.initialReduxState) console.log('initialReduxState keys:', Object.keys(data.props.initialReduxState));

// Let's search for "pins" or "boards" or "color"
function searchKeys(obj, path = '') {
  if (!obj || typeof obj !== 'object') return;
  for (const k of Object.keys(obj)) {
    const curPath = path ? `${path}.${k}` : k;
    if (k.toLowerCase().includes('pin') || k.toLowerCase().includes('board') || k.toLowerCase().includes('feed')) {
      console.log('Found key:', curPath, Array.isArray(obj[k]) ? `Array(${obj[k].length})` : typeof obj[k]);
    }
    if (typeof obj[k] === 'object' && curPath.split('.').length < 4) {
      searchKeys(obj[k], curPath);
    }
  }
}
searchKeys(data);
