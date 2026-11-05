import { execSync } from 'child_process';
import fs from 'fs';

try {
  console.log('Running Chrome...');
  const cmd = '"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" --headless=new --no-sandbox --disable-gpu --screenshot="D:\\.NET\\MyPortfolio\\ref.png" --window-size=1280,1200 "https://portfolio-site-677.app.orvisai.com/"';
  const res = execSync(cmd);
  console.log('Chrome executed successfully:', res.toString());
  if (fs.existsSync('D:\\.NET\\MyPortfolio\\ref.png')) {
    console.log('File ref.png exists with size:', fs.statSync('D:\\.NET\\MyPortfolio\\ref.png').size);
  } else {
    console.log('File ref.png was NOT created.');
  }
} catch (err) {
  console.error('Error:', err.message);
}
