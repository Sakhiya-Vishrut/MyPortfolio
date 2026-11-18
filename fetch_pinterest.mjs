import https from 'https';
import fs from 'fs';

const options = {
  hostname: 'in.pinterest.com',
  path: '/javieralexis/portfolio-color-scheme/',
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
  }
};

https.get(options, (res) => {
  console.log('Status:', res.statusCode, res.headers.location);
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Length:', data.length);
    fs.writeFileSync('pinterest_board.html', data);
    const pinData = data.match(/"title":"([^"]+)"/g);
    console.log('Pin titles found:', pinData?.slice(0, 20));
    const dominantColors = data.match(/"dominant_color":"([^"]+)"/g);
    console.log('Dominant colors:', dominantColors?.slice(0, 20));
  });
}).on('error', (e) => console.error(e));
