import fs from 'fs';

const js = fs.readFileSync('reference_assets/index.js', 'utf8');
const css = fs.readFileSync('reference_assets/index.css', 'utf8');

console.log('JS length:', js.length);
console.log('CSS length:', css.length);

const jsSourceMap = js.match(/\/\/# sourceMappingURL=(.+)/);
console.log('JS SourceMap:', jsSourceMap ? jsSourceMap[1] : 'None');

const cssSourceMap = css.match(/\/\*# sourceMappingURL=(.+)\*\//);
console.log('CSS SourceMap:', cssSourceMap ? cssSourceMap[1] : 'None');
