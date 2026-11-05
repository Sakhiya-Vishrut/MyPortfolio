import fs from 'fs';

const js = fs.readFileSync('reference_assets/index.js', 'utf8');
const idx = js.indexOf('function Iy');
console.log('function Iy index:', idx);
if (idx !== -1) {
  console.log(js.substring(idx, idx + 400));
} else {
  // search for Iy=
  const match = js.match(/([a-zA-Z0-9_$]+)=function\(\)\{[^}]*Lenis/);
  console.log('Match:', match ? match[0] : 'None');
  // or let's search for new Lenis
  const lidx = js.indexOf('new Lenis');
  console.log('new Lenis:', js.substring(lidx - 100, lidx + 300));
}
