// Fails the build if any page links to a file inside the site that doesn't exist.
// Runs in CI after `astro build`, against the dist/ folder.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const BASE = '/dev';

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return path.endsWith('.html') ? [path] : [];
  });
}

function resolves(href) {
  const clean = decodeURI(href.split('#')[0].split('?')[0]);
  if (!clean.startsWith(BASE)) return false;
  const target = join(DIST, clean.slice(BASE.length));
  return existsSync(target) && (statSync(target).isFile() || existsSync(join(target, 'index.html')));
}

const broken = [];
for (const file of htmlFiles(DIST)) {
  const html = readFileSync(file, 'utf8');
  for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|#|data:)/.test(href)) continue;
    if (!resolves(href)) broken.push(`${relative(DIST, file)} -> ${href}`);
  }
}

if (broken.length) {
  console.error(`Broken internal links (${broken.length}):\n  ${broken.join('\n  ')}`);
  process.exit(1);
}
console.log('All internal links resolve.');
