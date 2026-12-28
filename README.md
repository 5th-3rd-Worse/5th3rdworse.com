# 5th3rdworse.com

Static site built with [Eleventy](https://www.11ty.dev/).

    npm install
    npm run dev     # local preview, with ad slot placeholders
    npm run build   # writes the finished site to docs/

`docs/` is committed on purpose: serve it from any static host. There are no GitHub Actions workflows.

- **Hosting:** GitHub Pages serves `docs/` from `main`. When the domain is ready, set `customDomain: true` in `src/_data/site.js` and rebuild.
- **Ads:** put your AdSense publisher ID and ad unit IDs in `src/_data/site.js`, then build. Empty slots render nothing.
- **Figures:** `src/_data/transfers.json` holds dates and amounts only. Never commit the bank's raw export; `.gitignore` blocks CSV files.
- **Edits:** change `updated` in `src/_data/site.js` when you publish.
