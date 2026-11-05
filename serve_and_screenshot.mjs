import http from 'http';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const baseDir = path.resolve('dist/portfolio/browser');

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

server.listen(3000, () => {
  console.log('Static server listening on http://localhost:3000');

  try {
    console.log('Taking screenshot of Angular build...');
    const cmd = '"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" --headless=new --no-sandbox --disable-gpu --virtual-time-budget=4000 --screenshot="D:\\.NET\\MyPortfolio\\angular_app.png" --window-size=1280,1200 "http://localhost:3000/"';
    execSync(cmd);

    if (fs.existsSync('D:\\.NET\MyPortfolio\\angular_app.png')) {
      console.log('File angular_app.png created with size:', fs.statSync('D:\\.NET\\MyPortfolio\\angular_app.png').size);
    }
  } catch (e) {
    console.error('Screenshot error:', e.message);
  } finally {
    server.close();
    console.log('Server closed.');
  }
});
