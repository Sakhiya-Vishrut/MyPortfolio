import fs from 'fs';

const html = fs.readFileSync('pinterest_board.html', 'utf8');

const pinLinks = html.match(/\/pin\/\d+\//g);
console.log('Pin links count:', pinLinks ? pinLinks.length : 0);
console.log('Sample pin links:', pinLinks ? [...new Set(pinLinks)].slice(0, 15) : 'none');

// Let's also look for text content, pin titles, board title
const boardTitle = html.match(/<title>([^<]+)<\/title>/);
console.log('Page Title:', boardTitle ? boardTitle[1] : 'none');

// Let's find any alt text on images
const alts = html.match(/alt="([^"]+)"/g);
console.log('Alt texts found:', alts ? [...new Set(alts)].slice(0, 20) : 'none');
