import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { categories, guides } from '../content/guides.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pages = ['index.html', ...guides.map(guide => `guides/${guide.id}.html`)];

test('the checked-in pages are up to date with the guide content', () => {
  assert.match(execFileSync(process.execPath, ['scripts/build.mjs', '--check'], { cwd: root, encoding: 'utf8' }), new RegExp(`verified ${guides.length + 1} generated pages`));
});

test('guides cover several topics with actionable steps and situations', () => {
  assert.ok(guides.length >= 19);
  assert.equal(new Set(guides.map(guide => guide.id)).size, guides.length);
  for (const category of categories) assert.ok(guides.filter(guide => guide.category === category.id).length >= 5);
  for (const guide of guides) {
    assert.ok(guide.steps.length >= 4, guide.id);
    assert.ok(guide.branches.length >= 2, guide.id);
    assert.ok(guide.first && guide.next, guide.id);
  }
});

test('every page has unique ids, a complete palette, and working local links', async () => {
  for (const page of pages) {
    const html = await readFile(path.join(root, page), 'utf8');
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, page);
    assert.equal([...html.matchAll(/\bdata-command=/g)].length, guides.length + categories.length + 2, page);
    assert.match(html, /<main\b[^>]*id="main"/);
    assert.match(html, /<dialog\b[^>]*id="command-palette"/);
    for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const link = match[1];
      if (link.startsWith('https://')) continue;
      const [file, hash] = link.split('#');
      const target = file ? path.resolve(root, path.dirname(page), file) : path.join(root, page);
      assert.ok(target.startsWith(root + path.sep), `${page}: ${link}`);
      assert.ok((await stat(target)).isFile(), `${page}: ${link}`);
      if (hash) {
        const targetHtml = await readFile(target, 'utf8');
        assert.ok(targetHtml.includes(`id="${hash}"`), `${page}: ${link}`);
      }
    }
  }
});

test('original guide anchors and direct guide pages remain available', async () => {
  const home = await readFile(path.join(root, 'index.html'), 'utf8');
  for (const id of ['wifi', 'slow-device', 'password', 'storage', 'app', 'suspicious']) {
    assert.match(home, new RegExp(`id="${id}" href="guides/${id}\\.html"`));
    const html = await readFile(path.join(root, 'guides', `${id}.html`), 'utf8');
    assert.match(html, /id="steps"/);
    assert.match(html, /id="situations"/);
  }
});
