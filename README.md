# help lol

a small, dependency-free website with practical starting points for everyday tech problems. the guides are general advice, not a replacement for a device maker or service provider.

the [live site](https://lumifaye.github.io/helplol2/) is published by github pages from the root of the `main` branch.

## run locally

serve the repository directory with any static web server, for example:

```sh
python3 -m http.server 8000
```

then open `http://localhost:8000`. the site uses javascript modules, so use a server rather than opening the file directly.

## command palette

select “find a fix” or “search the guides”, press `ctrl` + `k` or `⌘` + `k`, or press `/` outside an editable field. type to filter the guide titles and related words. use the arrow keys and `enter` to open a result, or `escape` to close the palette. the shortcut toggles the palette even while typing in another field.

## checks

run the focused tests with node.js 20 or later:

```sh
node --test
```

there are no dependencies, build step, or lint script. the site needs a browser that supports native modal dialogs and javascript modules. the guides remain available as ordinary links if javascript is disabled.
