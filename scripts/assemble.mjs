import { cpSync, copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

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

mkdirSync(DIST, { recursive: true });
cpSync('editions/2026/dist', `${DIST}/2026`, { recursive: true });

cpSync('editions/2027/out', `${DIST}/2027`, { recursive: true });
writeFileSync(`${DIST}/2027/index.html`, languageChooser('2027'));

copyFileSync(`${DIST}/${CURRENT_EDITION}/404.html`, `${DIST}/404.html`);
writeFileSync(`${DIST}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/${CURRENT_EDITION}/sitemap.xml\n`);

const filesIn = (dir, extensions) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return filesIn(path, extensions);
    return extensions.some((extension) => entry.name.endsWith(extension)) ? [path] : [];
  });

const FILE = String.raw`(\/[a-z0-9_-][^"'` + '`' + String.raw`)\s,]*\.(?:webp|png|jpe?g|svg|pdf|gif|ico|avif|css|js))`;
const ATTRIBUTE = String.raw`\s(?:src|href|srcSet|content)="|url\(["']?`;
const IN_ATTRIBUTES = new RegExp(`(?:${ATTRIBUTE})${FILE}`, 'gi');
const IN_ANY_STRING = new RegExp(`(?:${ATTRIBUTE}|["'` + '`' + `])${FILE}`, 'gi');

const CHECKS = {
  2026: { extensions: ['.html', '.css', '.js'], pattern: IN_ANY_STRING },
  2027: { extensions: ['.html', '.css'], pattern: IN_ATTRIBUTES },
};

const outsideEdition = Object.entries(CHECKS).flatMap(([edition, { extensions, pattern }]) =>
  filesIn(`${DIST}/${edition}`, extensions).flatMap((file) =>
    [...readFileSync(file, 'utf8').matchAll(pattern)]
      .map((match) => match[1])
      .filter((url) => !url.startsWith(`/${edition}/`))
      .map((url) => `${file}: ${url}`),
  ),
);
if (outsideEdition.length > 0) {
  console.error(`Edition files point outside their year:\n${[...new Set(outsideEdition)].slice(0, 30).join('\n')}`);
  process.exit(1);
}

console.log(`Assembled ${DIST}/ with /2026 and /2027; / points to ${CURRENT_EDITION}.`);
