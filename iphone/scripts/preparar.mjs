// Junta a app web e as funções do iPhone na pasta www.
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';
const web = process.env.SOBRA_WEB || '..';
rmSync('www', { recursive: true, force: true }); mkdirSync('www');
for (const f of ['privacidade.html', 'fonts', 'icon-192.png', 'LICENCAS.md']) cpSync(`${web}/${f}`, `www/${f}`, { recursive: true });
let html = readFileSync(`${web}/index.html`, 'utf8');
const swap = (a, b) => { if (html.split(a).length !== 2) throw new Error('Não encontrei uma única vez: ' + a); html = html.replace(a, () => b); };
swap('<link rel="manifest" href="manifest.webmanifest">\n', '');
swap('<script>\n{\nconst $', '<script src="nativo.js"></script>\n<script>\n{\nconst $');
writeFileSync('www/index.html', html);
await build({ entryPoints: ['src/nativo.js'], bundle: true, minify: true, format: 'iife', target: 'safari16', outfile: 'www/nativo.js' });
// a versão do iPhone é a mesma da app
const v = html.match(/VER='(\d+\.\d+\.\d+)'/)[1], p = 'ios/App/App.xcodeproj/project.pbxproj';
writeFileSync(p, readFileSync(p, 'utf8').replace(/MARKETING_VERSION = [^;]+;/g, `MARKETING_VERSION = ${v};`));
console.log('www pronta, versão ' + v);
