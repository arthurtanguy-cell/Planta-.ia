// Copie les fichiers du site (dossier parent) dans app/www, que Capacitor embarque dans l'application.
import { cpSync, rmSync, mkdirSync } from 'node:fs';
const out = new URL('./www/', import.meta.url);
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
for (const f of ['index.html', 'manifest.webmanifest', 'sw.js', 'og.png', 'css', 'js', 'icons'])
  cpSync(new URL('../' + f, import.meta.url), new URL(f, out), { recursive: true });
console.log('Site copié dans app/www');
