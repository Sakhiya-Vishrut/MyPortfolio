import https from 'https';
import fs from 'fs';

function downloadFile(url, dest) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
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
        console.log(`Failed ${url}: ${res.statusCode}`);
        resolve();
      }
    }).on('error', (e) => {
      console.error(e);
      resolve();
    });
  });
}

async function run() {
  await downloadFile('https://habib277672.github.io/Personal-Portfolio/assets/css/styles.css', 'demo_styles.css');
  await downloadFile('https://habib277672.github.io/Personal-Portfolio/assets/js/main.js', 'demo_main.js');
}
run();
