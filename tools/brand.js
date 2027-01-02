#!/usr/bin/env node
// The logo inside the pages.
//
// The app's logo is one drawing, mobile-app/resources/icon.svg; the store
// icons and the favicon are made from it (mobile-app/scripts/icon.mjs). The
// pages load nothing from beside them, so they carry the logo within:
//
//   physics_game_v28.html   the favicon (<link rel="icon">) and APP_LOGO, the
//                           drawing shown beside the name
//   index.html              the favicon and the drawing above "loading"
//
//   node tools/brand.js           write the logo into both pages
//   node tools/brand.js --check   exit 1 if a page carries another one
//
// After a change to the logo: `npm run art` in mobile-app/, then this, then
// `node tools/i18n.js build en` (the editions take the logo from the master).
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const RES = path.join(ROOT, 'mobile-app', 'resources');

// the drawing without the spaces between its elements, as a data: URI
const svg = fs.readFileSync(path.join(RES, 'icon.svg'), 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/>\s+</g, '><').trim();
const LOGO = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
const FAVICON = 'data:image/png;base64,' + fs.readFileSync(path.join(RES, 'favicon-64.png')).toString('base64');

const TOUCH_PNG = 'data:image/png;base64,' + fs.readFileSync(path.join(RES, 'touch-icon-180.png')).toString('base64');
// the icon a phone shows when the page is saved to its Home Screen
const TOUCH = [/(<link rel="apple-touch-icon" sizes="180x180" href=")data:image\/png;base64,[A-Za-z0-9+\/=]*(">)/, TOUCH_PNG];
const ICON = [/(<link rel="icon" type="image\/png" href=")data:image\/png;base64,[A-Za-z0-9+\/=]*(">)/, FAVICON];
const PAGES = {
  'physics_game_v28.html': [ICON, TOUCH, [/(\nvar APP_LOGO=')[^']*(';)/, LOGO]],
  'index.html': [ICON, TOUCH, [/(<img class="logo" alt="" src=")[^"]*(">)/, LOGO]],
};

const check = process.argv.includes('--check');
let stale = 0;
for (const [name, subs] of Object.entries(PAGES)) {
  const file = path.join(ROOT, name), src = fs.readFileSync(file, 'utf8');
  let out = src;
  for (const [re, value] of subs) {
    if ((out.match(new RegExp(re.source, 'g')) || []).length !== 1) { console.error(`brand: ${name}: expected exactly one ${re.source.slice(0, 40)}…`); process.exit(1); }
    out = out.replace(re, (m, a, b) => a + value + b);
  }
  if (out === src) { console.log(`brand: ${name} carries the current logo`); continue; }
  if (check) { stale++; console.error(`brand: ${name} carries another logo -- run node tools/brand.js`); continue; }
  fs.writeFileSync(file, out);
  console.log(`brand: ${name} updated`);
}
process.exit(stale ? 1 : 0);
