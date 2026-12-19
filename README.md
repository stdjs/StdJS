# StdJS

Static website for StdJS.

## Localized pages

Each locale directory contains a homepage, download page, project updates page,
and update-details page:

- `/en/` — English
- `/zh-cn/` — Simplified Chinese
- `/ja/` — Japanese
- `/es/` — Spanish

The root `index.html`, `download.html`, `log.html`, and `log.detail.html`
redirect visitors to the matching localized page based on their preferred
browser language. Unsupported languages fall back to English. Each page links
within its current locale directory, while the homepage provides the language
switcher.

The static site does not contain a local news archive; update pages link to the
project's GitHub releases instead.

All localized pages share the original theme assets under `style/common/` and
`javascript/common/`. Root pages use `javascript/language-router.js` to select
the matching locale.

