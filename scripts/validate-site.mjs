import { readFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const css = readFileSync('src/styles.css', 'utf8');
const js = readFileSync('src/main.js', 'utf8');

for (const [name, content] of Object.entries({ html, css, js })) {
  if (!content.trim()) throw new Error(`${name} is empty`);
}

for (const id of ['work', 'families', 'clients', 'founder', 'contact']) {
  if (!html.includes(`id="${id}"`)) throw new Error(`Missing #${id}`);
}

for (const phrase of ['Founder &amp; CEO', 'Furii Labs']) {
  if (!html.includes(phrase)) throw new Error(`Missing required phrase: ${phrase}`);
}
if (/\bCTO\b/.test(html)) throw new Error('The title is Founder & CEO, not CTO');

for (const family of ["id: 'software'", "id: 'production'"]) {
  if (!js.includes(family)) throw new Error(`Missing portfolio family: ${family}`);
}

console.log('Static portfolio validation passed.');
