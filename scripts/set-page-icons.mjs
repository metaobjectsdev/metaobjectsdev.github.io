// Gives every HTML page under the named folders the site's tab and phone icons.
//
//   node scripts/set-page-icons.mjs www/reference
//
// The pages under www/reference come from two other repositories at deploy time, with the
// old tab icon or none. Only icon <link>s in the <head> change: an existing icon link is
// replaced, and a page's own <img> of the mark is left alone. Running it twice is safe.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ICONS = [
  '<link rel="icon" href="/images/mo-robot-tab-16.png" type="image/png" sizes="16x16">',
  '<link rel="icon" href="/images/mo-robot-tab-32.png" type="image/png" sizes="32x32">',
  '<link rel="icon" href="/images/mo-robot-tab-48.png" type="image/png" sizes="48x48">',
  '<link rel="icon" href="/images/mo-robot-tab.svg" type="image/svg+xml" sizes="any">',
  '<link rel="apple-touch-icon" href="/images/mo-robot-phone-180.png">',
];
const ICON_LINK = /[ \t]*<link\b[^>]*\brel=["'](?:shortcut icon|icon|apple-touch-icon)["'][^>]*>[ \t]*\r?\n?/gi;

const folders = process.argv.slice(2);
if (folders.length === 0) {
  console.error('usage: node scripts/set-page-icons.mjs <folder>...');
  process.exit(1);
}

let pages = 0;
let changed = 0;
for (const folder of folders) {
  for (const name of readdirSync(folder, { recursive: true })) {
    if (!name.endsWith('.html')) continue;
    const file = join(folder, name);
    const html = readFileSync(file, 'utf8');
    const end = html.search(/<\/head>/i);
    if (end === -1) {
      console.warn(`::warning::${file} has no </head>, so it gets no icon`);
      continue;
    }
    pages++;
    const head = html.slice(0, end).replace(ICON_LINK, '');
    const next = head + ICONS.map((link) => `  ${link}\n`).join('') + html.slice(end);
    if (next === html) continue;
    writeFileSync(file, next);
    changed++;
  }
}
console.log(`page icons: ${pages} pages, ${changed} changed`);
