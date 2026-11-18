import fs from 'fs';

const css = fs.readFileSync('demo_styles.css', 'utf8');

const navIdx = css.indexOf('/* Header Section And Nav */');
console.log(css.substring(navIdx, navIdx + 2000));
