import fs from 'fs';

const js = fs.readFileSync('reference_assets/index.js', 'utf8');

['const ng=', 'const ug=', 'const ag=', 'const eg='].forEach(target => {
  let idx = js.indexOf(target);
  if (idx !== -1) {
    console.log(`=== ${target} ===`);
    console.log(js.substring(idx, idx + 400));
  } else {
    // search with regex
    console.log(`Not exact match for ${target}`);
  }
});
