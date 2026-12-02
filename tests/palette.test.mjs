import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { filterCommands, isPaletteShortcut, nextIndex } from '../palette.mjs';

const commands = [
  { title: 'wi-fi won’t connect', keywords: 'wifi internet network' },
  { title: 'forgot your password', keywords: 'login account' },
  { title: 'storage is full', keywords: 'space files' }
];

test('search matches all words across titles and keywords, regardless of case or order', () => {
  assert.deepEqual(filterCommands(commands, '  NETWORK WiFi  '), [commands[0]]);
  assert.deepEqual(filterCommands(commands, 'account password'), [commands[1]]);
  assert.deepEqual(filterCommands(commands, 'storage network'), []);
});

test('empty searches return all commands and unmatched searches return none', () => {
  assert.deepEqual(filterCommands(commands, '  '), commands);
  assert.deepEqual(filterCommands(commands, 'printer'), []);
});

test('arrow navigation wraps and handles empty results', () => {
  assert.equal(nextIndex(0, -1, 3), 2);
  assert.equal(nextIndex(2, 1, 3), 0);
  assert.equal(nextIndex(-1, 1, 0), -1);
  assert.equal(nextIndex(0, 1, 1), 0);
});

const key = (key, overrides = {}) => ({ key, defaultPrevented: false, isComposing: false, repeat: false, altKey: false, metaKey: false, ctrlKey: false, shiftKey: false, ...overrides });
test('shortcuts work without stealing ordinary typing or modified slash', () => {
  assert.equal(isPaletteShortcut(key('k', { ctrlKey: true }), true), true);
  assert.equal(isPaletteShortcut(key('K', { metaKey: true }), true), true);
  assert.equal(isPaletteShortcut(key('/'), false), true);
  assert.equal(isPaletteShortcut(key('/'), true), false);
  assert.equal(isPaletteShortcut(key('/', { ctrlKey: true }), false), false);
  assert.equal(isPaletteShortcut(key('k', { ctrlKey: true, altKey: true }), false), false);
  assert.equal(isPaletteShortcut(key('k', { ctrlKey: true, repeat: true }), false), false);
  assert.equal(isPaletteShortcut(key('k', { ctrlKey: true, isComposing: true }), false), false);
  assert.equal(isPaletteShortcut(key('k', { ctrlKey: true, defaultPrevented: true }), false), false);
});

test('each palette destination and guide index link points to an existing unique section', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  const destinations = [...html.matchAll(/\bid="([^"]+)"[^>]*data-command=/g)].map(match => match[1]);
  assert.equal(destinations.length, 8);
  for (const id of destinations) assert.ok(ids.includes(id));
  const guideLinks = [...html.matchAll(/<a href="#(wifi|slow-device|password|storage|app|suspicious)"/g)].map(match => match[1]);
  assert.equal(guideLinks.length, 6);
  for (const id of guideLinks) assert.ok(destinations.includes(id));
});
