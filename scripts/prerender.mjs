// Écrit le texte du site dans le HTML (français à la racine, anglais dans /en),
// pour les moteurs de recherche et les aperçus qui n'exécutent pas le JavaScript.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const { body, head } = await import('../dist-ssr/prerender.js');
const page = readFileSync('dist/index.html', 'utf8');

const remplacer = (texte, motif, valeur) => {
  if (!motif.test(texte)) throw new Error(`Repère absent de index.html : ${motif}`);
  return texte.replace(motif, () => valeur);
};

for (const lang of ['fr', 'en']) {
  let html = remplacer(page, /<html lang="[^"]*">/, `<html lang="${lang}">`);
  html = remplacer(html, /<title>.*<\/title>/, head(lang));
  html = remplacer(html, /<div id="root"><\/div>/, `<div id="root">${body(lang)}</div>`);
  const dossier = lang === 'fr' ? 'dist' : 'dist/en';
  mkdirSync(dossier, { recursive: true });
  writeFileSync(`${dossier}/index.html`, html);
}
rmSync('dist-ssr', { recursive: true });
