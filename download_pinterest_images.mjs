import https from 'https';
import fs from 'fs';
import path from 'path';

const images = [
  'https://i.pinimg.com/736x/20/a4/55/20a4553d4e4c98c7e7a23a60d1d41a39.jpg',
  'https://i.pinimg.com/736x/2c/19/e4/2c19e458b969c96aed0eabadd8b56131.jpg',
  'https://i.pinimg.com/736x/38/c3/a8/38c3a8b38bb55473b303f26621f06253.jpg',
  'https://i.pinimg.com/736x/f6/d6/d9/f6d6d977d6e125d8b8546853d234a116.jpg',
  'https://i.pinimg.com/736x/2e/30/dc/2e30dcc1e66f4f6e2fd84d7a9fad1063.jpg'
];

fs.mkdirSync('pinterest_images', { recursive: true });

function download(url, dest) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      if (res.statusCode === 200) {
        const file = fs.createWriteStream(dest);
        res.pipe(file);
        file.on('finish', () => {
          file.close(() => {
            console.log('Saved', dest, fs.statSync(dest).size, 'bytes');
            resolve();
          });
        });
      } else {
        console.log('Status', res.statusCode, 'for', url);
        resolve();
      }
    }).on('error', (e) => {
      console.error(e);
      resolve();
    });
  });
}

async function run() {
  for (let i = 0; i < images.length; i++) {
    await download(images[i], `pinterest_images/img_${i + 1}.jpg`);
  }
}
run();
