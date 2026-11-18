import https from 'https';
import fs from 'fs';

function downloadFile(url, dest) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      console.log(`GET ${url} -> ${res.statusCode}`);
      if (res.statusCode === 200 || res.statusCode === 302 || res.statusCode === 301) {
        if (res.headers.location) {
          downloadFile(res.headers.location, dest).then(resolve);
          return;
        }
        const file = fs.createWriteStream(dest);
        res.pipe(file);
        file.on('finish', () => {
          file.close(() => {
            console.log(`Saved ${dest} (${fs.statSync(dest).size} bytes)`);
            resolve();
          });
        });
      } else {
        resolve();
      }
    }).on('error', (e) => {
      console.error(e);
      resolve();
    });
  });
}

async function run() {
  await downloadFile('https://i.pinimg.com/originals/02/c5/6b/02c56b58b2111b204807f7d918c8a555.jpg', 'pinterest_demo_pin.jpg');
  await downloadFile('https://habib277672.github.io/Personal-Portfolio/', 'demo_site.html');
}
run();
