import fs from 'node:fs';
import { renderServicos, renderBarata } from '../.prerender-pages/entry-pages.js';

function writePage(renderFn, outFile) {
  const { body, head } = renderFn();
  let html = fs
    .readFileSync('dist/index.html', 'utf8')
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta[^>]*data-rh="true"[^>]*>/g, '')
    .replace(/<link[^>]*rel="canonical"[^>]*>/g, '');
  html = html
    .replace('</head>', head + '</head>')
    .replace('<div id="root"></div>', '<div id="root">' + body + '</div>');
  fs.writeFileSync(outFile, html);
  console.log('Prerendered', outFile);
}

writePage(renderServicos, 'dist/servicos.html');
writePage(renderBarata, 'dist/otica-barata-curitiba.html');
