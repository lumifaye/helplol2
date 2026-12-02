# help lol

a dependency-free collection of practical guides for tech, home, and everyday life. each guide has its own page, general steps, and advice for different situations. the guidance is a starting point, not a replacement for a qualified professional or official support. some financial and delivery resources are specific to the united states; device menus can vary by model and version.

the [live site](https://lumifaye.github.io/helplol2/) is published by github pages from the root of the `main` branch.

## run locally

serve the repository directory with any static web server, for example:

```sh
python3 -m http.server 8000
```

then open `http://localhost:8000`. the command palette uses javascript modules, so use a server rather than opening the file directly. the guides and their links work without javascript.

## command palette

select “find a fix” or “search the guides”, press `ctrl` + `k` or `⌘` + `k`, or press `/` outside an editable field. type to filter guide titles, topics, and related words. use the arrow keys and `enter` to open a result, or `escape` to close the palette. the shortcut toggles the palette even while typing in another field.

## editing guides

edit the entries in `content/guides.mjs`, then regenerate the checked-in home page and guide pages:

```sh
node scripts/build.mjs
```

commit the generated `index.html` and `guides/` pages alongside the content changes. if a guide is removed or renamed, remove its old html file as well. use `node scripts/build.mjs --check` to find missing, outdated, or extra guide pages. the site is static and needs no build service or dependencies to publish.

## checks

run the tests with node.js 20 or later:

```sh
node --test
```

the tests include a generated-page check, local link checks, and command-palette behavior. there is no lint script. the palette needs a browser that supports native modal dialogs and javascript modules.
