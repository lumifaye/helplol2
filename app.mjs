import { filterCommands, isPaletteShortcut, nextIndex } from './palette.mjs';

const dialog = document.querySelector('#command-palette');
const input = document.querySelector('#palette-search');
const results = document.querySelector('#palette-results');
const noResults = document.querySelector('#no-results');
const resultStatus = document.querySelector('#result-status');
const commands = Array.from(document.querySelectorAll('[data-command]'), element => ({
  href: element.getAttribute('href'),
  title: element.dataset.command,
  keywords: element.dataset.keywords || ''
}));
let matches = [];
let selected = -1;
let previousFocus = null;
let destination = null;

function renderResults() {
  matches = filterCommands(commands, input.value);
  selected = matches.length ? 0 : -1;
  results.replaceChildren();
  matches.forEach((command, index) => {
    const option = document.createElement('div');
    option.id = `palette-option-${index}`;
    option.className = 'palette-option';
    option.setAttribute('role', 'option');
    const title = document.createElement('span');
    title.textContent = command.title;
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    option.append(title, arrow);
    option.addEventListener('click', () => choose(index));
    results.append(option);
  });
  noResults.hidden = matches.length > 0;
  resultStatus.textContent = matches.length ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'} available.` : '';
  updateSelection();
}

function updateSelection() {
  Array.from(results.children).forEach((option, index) => {
    option.setAttribute('aria-selected', String(index === selected));
  });
  if (selected < 0) {
    input.removeAttribute('aria-activedescendant');
  } else {
    const option = results.children[selected];
    input.setAttribute('aria-activedescendant', option.id);
    option.scrollIntoView({ block: 'nearest' });
  }
}

function openPalette() {
  if (dialog.open) return;
  previousFocus = document.activeElement;
  destination = null;
  input.value = '';
  dialog.showModal();
  renderResults();
  input.focus();
}

function choose(index) {
  if (!matches[index]) return;
  destination = matches[index];
  dialog.close();
}

document.querySelectorAll('[data-open-palette]').forEach(button => {
  button.addEventListener('click', openPalette);
});
document.querySelector('.close-palette').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  if (destination) {
    const url = new URL(destination.href, window.location.href);
    const current = new URL(window.location.href);
    if (url.origin === current.origin && url.pathname === current.pathname && url.hash) {
      window.location.hash = url.hash;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (target) {
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: 'start' });
      }
    } else {
      window.location.assign(url.href);
    }
    destination = null;
  } else if (previousFocus?.isConnected) {
    previousFocus.focus();
  }
});
input.addEventListener('input', renderResults);
input.addEventListener('keydown', event => {
  if (event.isComposing) return;
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    selected = nextIndex(selected, event.key === 'ArrowDown' ? 1 : -1, matches.length);
    updateSelection();
  } else if (event.key === 'Enter') {
    event.preventDefault();
    choose(selected);
  }
});
document.addEventListener('keydown', event => {
  const target = event.target;
  const editable = target instanceof Element && Boolean(target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'));
  if (!isPaletteShortcut(event, editable)) return;
  event.preventDefault();
  if (dialog.open) dialog.close();
  else openPalette();
});
