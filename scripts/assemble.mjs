import { cpSync, copyFileSync, mkdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';

const CURRENT_EDITION = '2027';
const ORIGIN = 'https://cm.pycon.org';
const DIST = 'dist';

const languageChooser = (edition) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>PyCon Cameroon ${edition}</title>
<link rel="canonical" href="${ORIGIN}/${edition}/en">
<script>
(function () {
  var lang = 'en';
  try {
    var saved = localStorage.getItem('pycon:lang');
    lang = saved === 'fr' || saved === 'en' ? saved : (navigator.language || '').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en';
  } catch (e) {}
  location.replace('/${edition}/' + lang + location.search + location.hash);
})();
</script>
</head>
<body>
<p><a href="/${edition}/en">English</a> · <a href="/${edition}/fr">Français</a></p>
</body>
</html>
`;

rmSync(DIST, { recursive: true, force: true });

cpSync('editions/2026/dist', DIST, { recursive: true });
mkdirSync(`${DIST}/2026`, { recursive: true });
renameSync(`${DIST}/index.html`, `${DIST}/2026/index.html`);

cpSync('editions/2027/out', `${DIST}/2027`, { recursive: true });
writeFileSync(`${DIST}/2027/index.html`, languageChooser('2027'));

copyFileSync(`${DIST}/${CURRENT_EDITION}/404.html`, `${DIST}/404.html`);
writeFileSync(`${DIST}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/${CURRENT_EDITION}/sitemap.xml\n`);

console.log(`Assembled ${DIST}/ with 2026 and 2027; / points to ${CURRENT_EDITION}.`);
