# Stewart Homeschooling Resources

This repository is the family site at https://stewarthomeschool.com/. Keep the custom domain, GitHub Pages deployment from `main`, and existing activity URLs.

## Catalog

[`catalog.js`](catalog.js) is the single catalog for Home, Library, Printables, videos, and month views. Add a new item by appending one object to `apps`, `printables`, or `videos`. Do not rename published `href` paths.

## Offline downloads are required for every catalog item

Every current and future catalog item must be available to download for offline use. This includes activities, printable PDFs, videos, and any other resource type the site lists.

The same rule applies to later changes inside an existing item: new poems, images, audio, scripts, fonts, and other assets must be included in that item's download, and a device that already saved the item must be able to detect the update.

Do not depend on a contributor remembering to rebuild `offline-manifest.json`. The live download code in `offline.js` must discover the files from the catalog and the item's pages, including dynamically loaded assets and three.js add-ons. Rebuilding the manifest is optional help for sizes, not the switch that makes an item downloadable.

GitHub Pages currently publishes `main` directly. Do not change that repository setting yourself. If Pages is later switched to GitHub Actions, the deploy workflow must rebuild the manifest before publishing so the first deploy is complete.

Downloads stay optional. The site must not automatically download full-size activities, PDFs, or videos. Existing saved downloads must keep working. No profiles or tracking.

After adding or changing catalog content, run:

```bash
npm install
npm run test:offline
```

## Other standing constraints

- Branding is Stewart Homeschooling Resources.
- The whole site remains one installable web app.
- Use local bundled fonts and assets. The only allowed external links are lds.org and churchofjesuschrist.org.
- Save controls must not cover activity controls on desktop, iPad, or iPhone.
