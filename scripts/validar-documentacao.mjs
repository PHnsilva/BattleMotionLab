import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, extname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const path = resolve(dir, entry.name);
  return entry.isDirectory() ? walk(path) : [path];
});
const docs = walk(resolve(root, 'docs'));
const markdown = [resolve(root, 'README.md'), resolve(root, 'AGENTS.md'), ...docs.filter(p => extname(p) === '.md')];

test('links locais dos documentos existem', () => {
  for (const file of markdown) {
    const content = readFileSync(file, 'utf8');
    for (const match of content.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)) {
      const target = match[1].split('#')[0];
      if (!target || /^(https?:|mailto:|\/)/i.test(target)) continue;
      assert.ok(existsSync(resolve(dirname(file), decodeURIComponent(target))),
        `${relative(root, file)} aponta para ${target}`);
    }
  }
});

test('documentos de docs têm PDF correspondente', () => {
  for (const file of docs.filter(p => extname(p) === '.md')) {
    const pdf = file.slice(0, -3) + '.pdf';
    assert.ok(existsSync(pdf), `PDF ausente para ${relative(root, file)}`);
    assert.equal(readFileSync(pdf).subarray(0, 5).toString(), '%PDF-');
  }
});

test('diagramas publicados são PNG válidos', () => {
  for (const name of ['casos-de-uso', 'catalogo-pokedex', 'efeitos-de-campo', 'implantacao']) {
    const file = resolve(root, 'docs/arquitetura/diagramas', name + '.png');
    assert.equal(readFileSync(file).subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  }
});

test('README declara revisão e limites de publicação', () => {
  const content = readFileSync(resolve(root, 'README.md'), 'utf8');
  assert.match(content, /líder técnico/i);
  assert.match(content, /Somente Pedro envia branches/i);
});

test('cartões da equipe incluem links GitHub', () => {
  const content = readFileSync(resolve(root, 'README.md'), 'utf8');
  for (const account of ['PHnsilva', 'GabrielJSV', 'GpNonato']) {
    assert.ok(content.includes('href="https://github.com/' + account + '">@' + account + '</a>'));
  }
});
