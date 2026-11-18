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

server.listen(4321, () => {
  console.log('Server started on port 4321');
  try {
    console.log('Capturing desktop screenshot...');
    const cmd1 = '"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" --headless=new --no-sandbox --disable-gpu --virtual-time-budget=3000 --screenshot="D:\\.NET\\MyPortfolio\\new_palette_desktop.png" --window-size=1280,1400 "http://localhost:4321/"';
    execSync(cmd1);
    console.log('Desktop captured:', fs.statSync('D:\\.NET\\MyPortfolio\\new_palette_desktop.png').size);

    console.log('Capturing mobile screenshot...');
    const cmd2 = '"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" --headless=new --no-sandbox --disable-gpu --virtual-time-budget=3000 --screenshot="D:\\.NET\\MyPortfolio\\new_palette_mobile.png" --window-size=390,844 "http://localhost:4321/"';
    execSync(cmd2);
    console.log('Mobile captured:', fs.statSync('D:\\.NET\\MyPortfolio\\new_palette_mobile.png').size);
  } catch (e) {
    console.error('Error taking screenshot:', e.message);
  } finally {
    server.close();
    console.log('Server closed.');
  }
});
