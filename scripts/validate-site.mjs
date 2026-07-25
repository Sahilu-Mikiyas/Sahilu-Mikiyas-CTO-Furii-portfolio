import { readFileSync } from 'node:fs';
const html = readFileSync('index.html', 'utf8');
const css = readFileSync('src/styles.css', 'utf8');
const js = readFileSync('src/main.js', 'utf8');
for (const [name, content] of Object.entries({ html, css, js })) {
  if (!content.trim()) throw new Error(`${name} is empty`);
}
for (const id of ['systems', 'architecture', 'ai', 'about', 'contact']) {
  if (!html.includes(`id="${id}"`)) throw new Error(`Missing #${id}`);
}
console.log('Static portfolio validation passed.');
