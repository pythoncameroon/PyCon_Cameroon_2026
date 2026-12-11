# PyCon Cameroon website

Every edition of [PyCon Cameroon](https://cm.pycon.org) in one repository, served from one Firebase Hosting site.

| Edition | Folder | Stack | URL |
| --- | --- | --- | --- |
| 2027, Douala | [`editions/2027`](editions/2027) | Next.js 15, static export | https://cm.pycon.org/2027/en |
| 2026, Yaoundé | [`editions/2026`](editions/2026) | Vite + React SPA | https://cm.pycon.org/2026/en |

`https://cm.pycon.org/`, `/en` and `/fr` go to the current edition (2027). The 2027 history was brought in with `git subtree` from `pythoncameroon/PyCon_Cameroon_2027`.

## Build and run

Node.js 22.

```sh
npm run setup    # install both editions
npm run build    # build both and assemble dist/
npm run serve    # Firebase Hosting emulator on dist/, with the real redirects
npm run check    # typecheck 2027
```

Each edition also runs on its own with `npm run dev` in its folder.

## How `dist/` is put together

[`scripts/assemble.mjs`](scripts/assemble.mjs):

- Each edition owns its folder: 2026 is built with Vite `base: '/2026/'`, 2027 with `basePath: '/2027'`. The build fails if any page, stylesheet or script of an edition points to a file outside its year.
- `/2027/index.html` sends visitors to `/2027/en` or `/2027/fr` from their saved choice or browser language.
- The 2027 404 page becomes the site-wide `404.html`, and `robots.txt` points to the current edition's sitemap.

[`firebase.json`](firebase.json) holds the redirects: `/`, `/en`, `/fr` → current edition (302, so the default can move next year); old `/en/...`, `/fr/...`, `/reports/...` and un-prefixed 2026 page URLs → `/2026/...` (301). `/2026/**` falls back to the 2026 SPA. [`wsgi.py`](wsgi.py) applies the same rules on the PythonAnywhere mirror.

## Deploy

- Push to `main`: GitHub Actions builds and deploys to Firebase project `pyconcameroon26` and to PythonAnywhere.
- Pull request: a Firebase preview channel (`pr-<number>`), after the typecheck.

## Adding the next edition

1. Add `editions/<year>` with `basePath: '/<year>'`.
2. Add its build to `package.json` and copy it to `dist/<year>` in `scripts/assemble.mjs`; set `CURRENT_EDITION`.
3. Point the `/`, `/en` and `/fr` redirects in `firebase.json` and `CURRENT_EDITION` in `wsgi.py` to the new year.
