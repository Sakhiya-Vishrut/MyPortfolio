import fs from 'fs';

const html = fs.readFileSync('demo_site.html', 'utf8');

const sections = html.match(/<section[^>]*id="([^"]+)"[^>]*>/g);
console.log('Sections in demo_site.html:');
console.log(sections);

// Let's print out the outline of the sections
const matches = [...html.matchAll(/<section[^>]*class="([^"]+)"[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)];
matches.forEach(m => {
  console.log(`\n=== Section id="${m[2]}" class="${m[1]}" ===`);
  const headings = m[3].match(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/g);
  console.log('Headings:', headings?.map(h => h.replace(/<[^>]+>/g, '').trim()));
});
