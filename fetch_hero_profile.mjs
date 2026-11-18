import https from 'https';
import fs from 'fs';

function downloadFile(url, dest) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      if (res.statusCode === 200 || res.statusCode === 302) {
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
    }).on('error', resolve);
  });
}

downloadFile('https://habib277672.github.io/Personal-Portfolio/assets/img/hero-profile1.png', 'demo_hero_profile.png');
