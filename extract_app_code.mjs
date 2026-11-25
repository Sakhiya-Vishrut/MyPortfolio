import fs from 'fs';

// Let's inspect the entire JS code from around byte 230,000 to the end,
// because React runtime and libraries are in the first 230 KB, and the application code is at the end!
const js = fs.readFileSync('reference_assets/index.js', 'utf8');

// Find where React runtime ends and app code begins
// Usually React ends around imports or "use client" or the first component.
console.log('Total length:', js.length);

// Let's find "Logistic Management" or "Vishrut Sakhiya"
const appStart = js.indexOf('Vishrut Sakhiya');
console.log('App code around Vishrut Sakhiya at index:', appStart);

// Let's write out the app code portion (e.g. from index 230000 to end)
const appCode = js.slice(Math.max(0, appStart - 10000));
fs.writeFileSync('reference_assets/app_code.js', appCode, 'utf8');
console.log('Saved app_code.js with length:', appCode.length);
