// Gera a lista de arquivos usada quando o servidor não lista diretórios.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(process.argv[2] || __dirname);
const patterns = { mds: /\.md$/i, htmls: /\.html?$/i };
const catalog = Object.fromEntries(Object.entries(patterns).map(([dir, pattern]) => [
  dir,
  fs.readdirSync(path.join(root, dir), { withFileTypes: true })
    .filter(entry => entry.isFile() && pattern.test(entry.name))
    .map(entry => entry.name)
    .sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true }))
]));
fs.writeFileSync(path.join(root, 'arquivos.json'), JSON.stringify(catalog, null, 2) + '\n');
console.log('Catálogo gerado:', catalog.mds.length, 'MDs e', catalog.htmls.length, 'HTMLs.');
