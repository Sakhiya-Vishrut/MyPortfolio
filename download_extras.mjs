import https from 'https';
import fs from 'fs';

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      console.log(`GET ${url} -> ${res.statusCode} ${res.headers['content-type']} (${res.headers['content-length']} bytes)`);
      if (res.statusCode === 200) {
        const file = fs.createWriteStream(dest);
        res.pipe(file);
        file.on('finish', () => {
          file.close(resolve);
        });
      } else {
        resolve();
      }
    }).on('error', reject);
  });
}

async function run() {
  fs.mkdirSync('reference_assets/resume', { recursive: true });
  await downloadFile('https://portfolio-site-677.app.orvisai.com/resume/Vishrut-Sakhiya-Resume.pdf', 'reference_assets/resume/Vishrut-Sakhiya-Resume.pdf');
  await downloadFile('https://portfolio-site-677.app.orvisai.com/og-image.jpg', 'reference_assets/og-image.jpg');
}
run();
