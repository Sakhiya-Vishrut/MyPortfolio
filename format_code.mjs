import fs from 'fs';

const code = fs.readFileSync('reference_assets/app_code.js', 'utf8');

// Basic beautifier for minified JS
let out = '';
let indent = 0;
let inString = false;
let stringChar = '';

for (let i = 0; i < code.length; i++) {
  const ch = code[i];
  const prev = code[i - 1];

  if (inString) {
    out += ch;
    if (ch === stringChar && prev !== '\\') {
      inString = false;
    }
    continue;
  }

  if (ch === '"' || ch === "'" || ch === '`') {
    inString = true;
    stringChar = ch;
    out += ch;
    continue;
  }

  if (ch === '{') {
    indent++;
    out += '{\n' + '  '.repeat(indent);
  } else if (ch === '}') {
    indent = Math.max(0, indent - 1);
    out += '\n' + '  '.repeat(indent) + '}';
  } else if (ch === ';') {
    out += ';\n' + '  '.repeat(indent);
  } else {
    out += ch;
  }
}

fs.writeFileSync('reference_assets/app_code_pretty.js', out, 'utf8');
console.log('Saved app_code_pretty.js');
