import https from 'https';
import fs from 'fs';

const options = {
  hostname: 'in.pinterest.com',
  path: '/pin/894457176004691054/',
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
    fs.writeFileSync('target_pin.html', data);
    
    // Find title, description, link, images
    const titleMatch = data.match(/<title>([^<]+)<\/title>/);
    console.log('Title:', titleMatch ? titleMatch[1] : 'none');
    
    const descMatch = data.match(/name="description" content="([^"]+)"/);
    console.log('Description:', descMatch ? descMatch[1] : 'none');

    const ogImg = data.match(/property="og:image" content="([^"]+)"/);
    console.log('OG Image:', ogImg ? ogImg[1] : 'none');

    const link = data.match(/"link":"([^"]+)"/);
    console.log('Link:', link ? link[1] : 'none');

    const canonical = data.match(/rel="canonical" href="([^"]+)"/);
    console.log('Canonical:', canonical ? canonical[1] : 'none');

    // Find any 736x or orig images
    const origImages = data.match(/https:\/\/i\.pinimg\.com\/(?:736x|originals)\/[a-zA-Z0-9_\-\.\/]+/g);
    console.log('Pin images:', origImages ? [...new Set(origImages)] : 'none');
  });
}).on('error', (e) => console.error(e));
