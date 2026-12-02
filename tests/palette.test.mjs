import test from 'node:test';
import assert from 'node:assert/strict';
import { filterCommands, isPaletteShortcut, nextIndex } from '../palette.mjs';

const commands = [
  { title: 'wi-fi won’t connect', keywords: 'wifi internet network' },
  { title: 'forgot your password', keywords: 'login account' },
  { title: 'storage is full', keywords: 'space files' }
];

test('search matches all words across titles and keywords, regardless of case or order', () => {
  assert.deepEqual(filterCommands(commands, '  NETWORK WiFi  '), [commands[0]]);
  assert.deepEqual(filterCommands(commands, 'account password'), [commands[1]]);
  assert.deepEqual(filterCommands(commands, "wi-fi won't"), [commands[0]]);
  assert.deepEqual(filterCommands(commands, 'wi fi wont'), [commands[0]]);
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
