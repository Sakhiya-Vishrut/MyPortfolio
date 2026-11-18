import http from 'http';
import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';

const baseDir = path.resolve('dist/portfolio/browser');
const artifactDir = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\8dad0286-9c1c-45bc-bd3f-2d5328876bde';

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/') reqPath = '/index.html';
  let filePath = path.join(baseDir, reqPath);

  if (!fs.existsSync(filePath)) {
    filePath = path.join(baseDir, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  try {
    const data = fs.readFileSync(filePath);
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  } catch (err) {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(5678, () => {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const outFull = path.join(artifactDir, 'desktop_full_8500.png');

  console.log('Capturing full page 8500px...');
  execFile(
    chromePath,
    [
      '--headless',
      '--screenshot=' + outFull,
      '--window-size=1280,8800',
      '--hide-scrollbars',
      'http://localhost:5678/'
    ],
    () => {
      server.close(() => {
        console.log('Finished capturing 8500px screenshot!');
        process.exit(0);
      });
    }
  );
});
