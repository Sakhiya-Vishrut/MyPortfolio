import fs from 'fs';

const html = fs.readFileSync('demo_site.html', 'utf8');

// Let's find about section
const aboutMatch = html.match(/<!-- ABOUT -->([\s\S]*?)<!-- PROJECTS -->/);
if (aboutMatch) {
  console.log('=== About Section HTML ===');
  console.log(aboutMatch[1].substring(0, 1500));
}

// Let's find a projects card HTML
const projMatch = html.match(/<article class="projects__card[^>]*>([\s\S]*?)<\/article>/);
if (projMatch) {
  console.log('\n=== Sample Project Card HTML ===');
  console.log(projMatch[0]);
}

// Let's find contact section HTML
const contactMatch = html.match(/<!-- CONTACT -->([\s\S]*?)<!-- FOOTER -->/);
if (contactMatch) {
  console.log('\n=== Contact Section HTML ===');
  console.log(contactMatch[1]);
}
