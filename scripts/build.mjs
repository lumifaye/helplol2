import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { categories, guides } from '../content/guides.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const ids = new Set();
for (const guide of guides) {
  if (!/^[a-z0-9-]+$/.test(guide.id) || ids.has(guide.id) || !categories.some(category => category.id === guide.category) || !guide.title || !guide.summary || !guide.first || guide.steps.length < 3 || guide.branches.length < 2 || !guide.next) {
    throw new Error(`invalid guide: ${guide.id}`);
  }
  if (guide.source && !guide.source.url.startsWith('https://')) throw new Error(`invalid source: ${guide.id}`);
  ids.add(guide.id);
}

function commandIndex(prefix) {
  const home = `${prefix}index.html`;
  const commands = [
    { title: 'browse all guides', keywords: 'home index topics', href: `${home}#guides` },
    ...categories.map(category => ({ title: category.title, keywords: category.description, href: `${home}#${category.id}` })),
    ...guides.map(guide => ({ title: guide.title, keywords: `${guide.keywords} ${guide.category}`, href: `${prefix}guides/${guide.id}.html` })),
    { title: 'about this site', keywords: 'help information purpose', href: `${home}#about` }
  ];
  return `<nav hidden aria-label="search destinations">\n${commands.map(command => `    <a href="${escape(command.href)}" data-command="${escape(command.title)}" data-keywords="${escape(command.keywords)}">${escape(command.title)}</a>`).join('\n')}\n  </nav>`;
}

function layout({ title, description, content, prefix = '', home = false }) {
  const index = home ? '' : `${prefix}index.html`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(description)}">
  <title>${escape(title)} | help lol</title>
  <link rel="stylesheet" href="${prefix}styles.css">
  <noscript><style>[data-open-palette],.note-shortcut{display:none}</style></noscript>
  <script type="module" src="${prefix}app.mjs"></script>
</head>
<body>
  <a class="skip-link" href="#main">skip to content</a>
  <header class="site-header">
    <div class="header-inner">
      <a class="wordmark" href="${index}#main" aria-label="help lol, home"><span class="mark" aria-hidden="true">✳</span> help lol<span class="wordmark-dot">.</span></a>
      <nav class="header-nav" aria-label="main navigation"><a href="${index}#guides">the guides</a><a href="${index}#about">about</a></nav>
      <button class="palette-trigger" type="button" data-open-palette aria-haspopup="dialog" aria-controls="command-palette"><span>find a fix</span><kbd>ctrl / ⌘ K</kbd></button>
    </div>
  </header>
${content}
  <footer class="site-footer wrap"><a class="wordmark" href="${index}#main"><span class="mark" aria-hidden="true">✳</span> help lol<span class="wordmark-dot">.</span></a><p>small fixes for big sighs.</p><a href="#main">back to top ↑</a></footer>
  ${commandIndex(prefix)}
  <dialog id="command-palette" aria-labelledby="palette-title">
    <div class="palette-header"><h2 id="palette-title">find a fix</h2><button type="button" class="close-palette" aria-label="close search">esc</button></div>
    <div class="search-wrap"><span aria-hidden="true">⌕</span><input id="palette-search" type="search" role="combobox" aria-label="search guides" aria-autocomplete="list" aria-expanded="true" aria-controls="palette-results" autocomplete="off" placeholder="what’s going on?"></div>
    <p class="results-label">jump to</p>
    <div id="palette-results" role="listbox" aria-label="matching guides"></div>
    <p id="result-status" class="sr-only" aria-live="polite"></p>
    <p id="no-results" class="no-results" role="status" hidden>no matches. try a different word.</p>
    <div class="palette-footer"><span><kbd>↑</kbd> <kbd>↓</kbd> to move</span><span><kbd>↵</kbd> to open</span><span><kbd>esc</kbd> to close</span></div>
  </dialog>
</body>
</html>
`;
}

function indexPage() {
  const sections = categories.map(category => {
    const items = guides.filter(guide => guide.category === category.id);
    return `      <section class="topic-group" id="${category.id}" tabindex="-1" aria-labelledby="${category.id}-title">
        <div class="topic-heading"><div><p class="eyebrow">${String(categories.indexOf(category) + 1).padStart(2, '0')} / ${escape(category.title)}</p><h3 id="${category.id}-title">${escape(category.title)}</h3></div><p>${escape(category.description)}</p></div>
        <div class="guide-index">${items.map((guide, index) => `\n          <a id="${guide.id}" href="guides/${guide.id}.html"><span class="index-number">${String(index + 1).padStart(2, '0')}</span><span><strong>${escape(guide.title)}</strong><small>${escape(guide.summary)}</small></span><span class="index-arrow" aria-hidden="true">↗</span></a>`).join('')}
        </div>
      </section>`;
  }).join('\n');
  const content = `  <main id="main" tabindex="-1">
    <section class="hero wrap" aria-labelledby="hero-title">
      <div class="hero-copy"><p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span> a little help for everyday life</p><h1 id="hero-title">things going wrong?<br><em>let’s figure it out.</em></h1><p class="hero-description">clear, practical help for tech troubles, household hiccups, and the life admin you didn’t ask for.</p><a class="primary-link" href="#guides">browse the guides <span aria-hidden="true">↘</span></a></div>
      <aside class="start-note" aria-label="a good place to start"><div class="note-top"><span>the short version</span><span aria-hidden="true">✳</span></div><p class="note-title">not sure where to start?</p><p>pick a topic below. each guide has steps, different situations, and what to do next.</p><button type="button" class="note-search" data-open-palette aria-haspopup="dialog" aria-controls="command-palette"><span><span aria-hidden="true">⌕</span> search the guides</span><span aria-hidden="true">↗</span></button><p class="note-shortcut">tip: press <kbd>ctrl</kbd> + <kbd>k</kbd> or <kbd>⌘</kbd> + <kbd>k</kbd></p></aside>
    </section>
    <section class="guide-section wrap" id="guides" tabindex="-1" aria-labelledby="guides-title"><div class="section-heading"><div><p class="eyebrow">the useful stuff</p><h2 id="guides-title">what’s going on?</h2></div><p>${guides.length} practical guides.<br>one step at a time.</p></div><nav class="topic-nav" aria-label="browse guide topics">${categories.map(category => `<a href="#${category.id}">${escape(category.title)} <span aria-hidden="true">↓</span></a>`).join('')}</nav>
${sections}
    </section>
    <section class="about wrap" id="about" tabindex="-1" aria-labelledby="about-title"><div><p class="eyebrow">a note from us</p><h2 id="about-title">help, without the headache.</h2></div><p>these guides are starting points, not a substitute for a qualified professional or official support. some processes vary by location, device, or provider. when in doubt, put safety first and ask someone you trust.</p></section>
  </main>`;
  return layout({ title: 'everyday help', description: 'practical guides for tech, home, and everyday life.', content, home: true });
}

function guidePage(guide) {
  const category = categories.find(item => item.id === guide.category);
  const related = guides.filter(item => item.category === guide.category && item.id !== guide.id).slice(0, 2);
  const content = `  <main id="main" class="wrap guide-page" tabindex="-1">
    <a class="back-link" href="../index.html#${category.id}">← all ${escape(category.title)} guides</a>
    <div class="article-layout">
      <article class="article-body" aria-labelledby="article-title">
        <header class="article-header"><p class="eyebrow">${escape(category.title)} / a practical guide</p><h1 id="article-title">${escape(guide.title)}</h1><p class="article-summary">${escape(guide.summary)}</p></header>
        <section class="first-note" id="start"><h2>first, a quick note</h2><p>${escape(guide.first)}</p></section>
        <section class="article-section" id="steps"><p class="eyebrow">start here</p><h2>what to do</h2><ol class="article-steps">${guide.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol></section>
        <section class="article-section" id="situations"><p class="eyebrow">depending on the situation</p><h2>if this sounds like you</h2><div class="branch-list">${guide.branches.map(branch => `<div><h3>${escape(branch.label)}</h3><p>${escape(branch.text)}</p></div>`).join('')}</div></section>
        <section class="article-section" id="next"><p class="eyebrow">still stuck?</p><h2>what to do next</h2><p>${escape(guide.next)}</p>${guide.source ? `<p class="source-link">read more: <a href="${escape(guide.source.url)}">${escape(guide.source.label)} ↗</a></p>` : ''}</section>
      </article>
      <aside class="article-sidebar" aria-label="on this page"><p class="eyebrow">on this page</p><nav><a href="#start">first, a quick note</a><a href="#steps">what to do</a><a href="#situations">different situations</a><a href="#next">what to do next</a></nav><p>take it one step at a time. stop if something feels unsafe.</p></aside>
    </div>
    <section class="related" aria-labelledby="related-title"><div class="section-heading"><div><p class="eyebrow">while you’re here</p><h2 id="related-title">more in ${escape(category.title)}</h2></div><a href="../index.html#${category.id}">see all guides ↗</a></div><div class="guide-index">${related.map((item, index) => `<a href="${item.id}.html"><span class="index-number">0${index + 1}</span><span><strong>${escape(item.title)}</strong><small>${escape(item.summary)}</small></span><span class="index-arrow" aria-hidden="true">↗</span></a>`).join('')}</div></section>
  </main>`;
  return layout({ title: guide.title, description: guide.summary, content, prefix: '../' });
}

const outputs = new Map([['index.html', indexPage()], ...guides.map(guide => [`guides/${guide.id}.html`, guidePage(guide)])]);
const guideDir = path.join(root, 'guides');
if (check) {
  let stale = false;
  for (const [name, content] of outputs) {
    let actual;
    try { actual = await readFile(path.join(root, name), 'utf8'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
    if (actual !== content) { console.error(`missing or stale page: ${name}`); stale = true; }
  }
  let existing = [];
  try { existing = await readdir(guideDir); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  for (const file of existing.filter(name => name.endsWith('.html'))) {
    if (!outputs.has(`guides/${file}`)) { console.error(`unexpected guide page: guides/${file}`); stale = true; }
  }
  if (stale) process.exitCode = 1;
  else console.log(`verified ${outputs.size} generated pages`);
} else {
  await mkdir(guideDir, { recursive: true });
  for (const [name, content] of outputs) await writeFile(path.join(root, name), content);
  console.log(`wrote ${outputs.size} pages`);
}
