# linkpeek

Find the links in a piece of text and fetch each page's title.

```bash
npx linkpeek "Read https://example.com and https://www.iana.org/help/example-domains."
```

```
https://example.com  Example Domain
https://www.iana.org/help/example-domains  Example Domains
```

## Use it in code

```js
const { findLinks, isLink, peek } = require("linkpeek");

findLinks("See https://example.com and www.example.org/guide.");
// ["https://example.com", "www.example.org/guide"]

isLink("https://example.com/path?q=1"); // true

await peek("Read https://example.com");
// [{ link: "https://example.com", title: "Example Domain" }]
```

- `findLinks(text)`: every distinct link, in order, without the full stop or comma that ends a sentence.
- `isLink(value)`: true when the whole string is one link.
- `titleOf(html)`: the page title, cut to 80 characters, or `null`.
- `peek(text)`: fetches each link and gives its title, or the error it hit.

## Develop

```bash
npm install
npm test
```

Needs Node.js 22 or later.

## Licence

MIT
