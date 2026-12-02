import test from 'node:test';
import assert from 'node:assert/strict';

class Element {
  constructor(id = '', dataset = {}) {
    this.id = id;
    this.dataset = dataset;
    this.children = [];
    this.attributes = {};
    this.listeners = {};
    this.isConnected = true;
    this.value = '';
    this.open = false;
    this.editable = false;
  }
  addEventListener(type, handler) { (this.listeners[type] ??= []).push(handler); }
  emit(type, properties = {}) {
    const event = { target: this, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, ...properties };
    for (const handler of this.listeners[type] ?? []) handler(event);
    return event;
  }
  setAttribute(name, value) { this.attributes[name] = value; }
  getAttribute(name) { return this.attributes[name] ?? null; }
  removeAttribute(name) { delete this.attributes[name]; }
  append(...elements) { this.children.push(...elements); }
  replaceChildren(...elements) { this.children = elements; }
  focus() { document.activeElement = this; }
  scrollIntoView() {}
  closest() { return this.editable ? this : null; }
  showModal() { this.open = true; }
  close() { this.open = false; this.emit('close'); }
}

let run = 0;
async function setup(wifiHref = 'guides/wifi.html') {
  const dialog = new Element('command-palette');
  const input = new Element('palette-search');
  input.editable = true;
  const results = new Element('palette-results');
  const noResults = new Element('no-results');
  const status = new Element('result-status');
  const close = new Element('close');
  const trigger = new Element('trigger');
  const wifi = new Element('wifi', { command: 'wi-fi won’t connect', keywords: 'network internet' });
  const password = new Element('password', { command: 'forgot your password', keywords: 'account login' });
  wifi.setAttribute('href', wifiHref);
  password.setAttribute('href', 'guides/password.html');
  const selectors = { '#command-palette': dialog, '#palette-search': input, '#palette-results': results, '#no-results': noResults, '#result-status': status, '.close-palette': close };
  const doc = new Element();
  doc.querySelector = selector => selectors[selector];
  doc.querySelectorAll = selector => selector === '[data-command]' ? [wifi, password] : [trigger];
  doc.createElement = () => new Element();
  doc.activeElement = trigger;
  globalThis.Element = Element;
  globalThis.document = doc;
  globalThis.window = { location: { href: 'https://example.com/helplol2/index.html', hash: '', assign(url) { this.href = url; } } };
  doc.getElementById = id => ({ wifi, password }[id] ?? null);
  await import(`../app.mjs?test=${run++}`);
  return { doc, dialog, input, results, noResults, close, trigger, wifi, password };
}

const keyboard = (key, extra = {}) => ({ key, altKey: false, ctrlKey: false, metaKey: false, shiftKey: false, isComposing: false, repeat: false, ...extra });

test('palette opens, navigates, and opens the selected guide page', async () => {
  const { doc, dialog, input, results, trigger } = await setup();
  trigger.emit('click');
  assert.equal(dialog.open, true);
  assert.equal(doc.activeElement, input);
  assert.equal(results.children.length, 2);
  assert.equal(input.attributes['aria-activedescendant'], 'palette-option-0');
  input.emit('keydown', keyboard('ArrowDown'));
  assert.equal(input.attributes['aria-activedescendant'], 'palette-option-1');
  input.emit('keydown', keyboard('Enter'));
  assert.equal(dialog.open, false);
  assert.equal(window.location.href, 'https://example.com/helplol2/guides/password.html');
});

test('no results are safe to navigate and dismissal restores focus', async () => {
  const { doc, dialog, input, results, noResults, trigger, close } = await setup();
  trigger.emit('click');
  input.value = 'not a guide';
  input.emit('input');
  assert.equal(results.children.length, 0);
  assert.equal(noResults.hidden, false);
  assert.equal(input.attributes['aria-activedescendant'], undefined);
  input.emit('keydown', keyboard('ArrowUp'));
  input.emit('keydown', keyboard('Enter'));
  assert.equal(dialog.open, true);
  close.emit('click');
  assert.equal(dialog.open, false);
  assert.equal(doc.activeElement, trigger);
});

test('keyboard shortcut toggles the palette and slash does not steal typing', async () => {
  const { doc, dialog, input, trigger } = await setup();
  const ignored = doc.emit('keydown', { ...keyboard('/'), target: input });
  assert.equal(ignored.defaultPrevented, false);
  assert.equal(dialog.open, false);
  const opened = doc.emit('keydown', { ...keyboard('k', { ctrlKey: true }), target: trigger });
  assert.equal(opened.defaultPrevented, true);
  assert.equal(dialog.open, true);
  doc.emit('keydown', { ...keyboard('k', { ctrlKey: true }), target: input });
  assert.equal(dialog.open, false);
  assert.equal(doc.activeElement, trigger);
});

test('pointer selection opens a filtered guide', async () => {
  const { input, results, trigger } = await setup();
  trigger.emit('click');
  input.value = 'network';
  input.emit('input');
  assert.equal(results.children.length, 1);
  results.children[0].emit('click');
  assert.equal(window.location.href, 'https://example.com/helplol2/guides/wifi.html');
});


test('a command pointing to a section on the current page focuses it', async () => {
  const { doc, input, results, trigger, wifi } = await setup('index.html#wifi');
  trigger.emit('click');
  input.value = 'network';
  input.emit('input');
  results.children[0].emit('click');
  assert.equal(window.location.hash, '#wifi');
  assert.equal(doc.activeElement, wifi);
});
