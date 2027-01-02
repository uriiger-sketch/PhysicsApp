// Every app icon, launch image and favicon, from one drawing: the logo in
// resources/icon.svg, a full-bleed 1024 square made of two groups --
// <g id="bg"> (the ground) and <g id="mark"> (the mark) -- with the radius of
// the circle the mark fits in as data-r on the root.
//
//   node scripts/icon.mjs        (npm run art; Chromium draws every size)
//
// The stores round the corners themselves, so the store icons are the square
// as it is. Android's adaptive icon takes the two groups as its two layers,
// the mark scaled to sit well inside the 66 dp safe circle of the 108 dp
// canvas, so launchers can mask and move them.
//
// Writes:
//   ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png   1024, no alpha
//   ios/App/App/Assets.xcassets/Splash.imageset/splash-2732x2732*.png    launch image
//   android/app/src/main/res/mipmap-*/ic_launcher_{background,foreground}.png   adaptive icon (Android 8+)
//   android/app/src/main/res/mipmap-*/ic_launcher{,_round}.png           Android 7.x icons
//   android/app/src/main/res/drawable-nodpi/splash_logo.png              Android 7-11 launch
//   store/app-store/icon-1024.png, store/google-play/icon-512.png        listing icons
//   resources/icon-rounded-512.png                                       for the store graphics
//   resources/favicon-64.png                                             the pages' favicon
//   resources/touch-icon-180.png                                         the pages' Home Screen icon
//
// The pages carry the logo inside them: after this, `node tools/brand.js` at
// the repository root writes the favicon and the drawing into them.

import fs from 'node:fs';
import path from 'node:path';
import { APP, launch, toRGB, pngInfo } from './_tools.mjs';

const GROUND = '#07101f';          // the course's own background
const MARK_DP = 25;                // the mark's radius on Android's 108 dp canvas (safe circle: 33)
const SRC = fs.readFileSync(path.join(APP, 'resources', 'icon.svg'), 'utf8');
if (!/<g id="bg">/.test(SRC) || !/<g id="mark">/.test(SRC)) throw new Error('resources/icon.svg needs <g id="bg"> and <g id="mark">');
if (!/viewBox="0 0 1024 1024"/.test(SRC)) throw new Error('resources/icon.svg must be drawn on viewBox="0 0 1024 1024"');
const R = Number((/data-r="([\d.]+)"/.exec(SRC) || [])[1]);
if (!(R > 100 && R <= 512)) throw new Error('resources/icon.svg: data-r (the radius of the circle the mark fits in) is missing');

const uri = (svg) => 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
const whole = uri(SRC);
const ground = uri(SRC.replace(/<g id="mark">[\s\S]*?<\/g>\n<\/svg>/, '</svg>'));
// the mark alone, on a canvas wide enough that its radius is MARK_DP of 108
const side = 108 / MARK_DP * R, off = (1024 - side) / 2;
const mark = uri(SRC.replace(/<g id="bg">[\s\S]*?<\/g>\n<g id="mark">/, '<g id="mark">')
  .replace('viewBox="0 0 1024 1024"', `viewBox="${off} ${off} ${side} ${side}"`));
if (ground === whole || mark === whole) throw new Error('resources/icon.svg: could not separate the ground from the mark');

const browser = await launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });

// an n x n picture of `html` (a body of that size); transparent where nothing is drawn
async function shot(n, html, opaque) {
  await page.setViewportSize({ width: n, height: n });
  await page.setContent(`<!DOCTYPE html><html><head><style>html,body{margin:0;width:${n}px;height:${n}px;overflow:hidden;background:${opaque || 'transparent'}}img,div{display:block;position:absolute}</style></head><body>${html}</body></html>`, { waitUntil: 'load' });
  await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
  return page.screenshot({ type: 'png', omitBackground: !opaque, clip: { x: 0, y: 0, width: n, height: n } });
}
const img = (src, n, x = 0, style = '') => `<img alt="" src="${src}" style="left:${x}px;top:${x}px;width:${n}px;height:${n}px;${style}">`;
const square = (n) => shot(n, img(whole, n), GROUND);
// the icon in a rounded square (iOS-like corners) or a circle, transparent around it
const masked = (n, shape, inset = 0) => {
  const m = inset * n, s = n - 2 * m;
  return shot(n, img(whole, s, m, `border-radius:${shape === 'round' ? '50%' : s * 0.2237 + 'px'}`));
};

function save(rel, png) {
  const p = path.join(APP, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, png);
  const i = pngInfo(png);
  console.log(`  ${rel}  ${i.width}x${i.height} ${i.alpha ? 'RGBA' : 'RGB'}`);
}

const icon1024 = toRGB(await square(1024));        // the App Store refuses an alpha channel
save('ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png', icon1024);
save('store/app-store/icon-1024.png', icon1024);
save('store/google-play/icon-512.png', await square(512));   // Play: 32-bit, opaque
save('resources/icon-rounded-512.png', await masked(512, 'rounded'));
save('resources/favicon-64.png', await masked(64, 'rounded'));
save('resources/touch-icon-180.png', toRGB(await square(180)));   // Home Screen (apple-touch-icon): square and opaque, the phone rounds it

// launch images: the rounded icon in the middle of the course's dark ground
const splash = toRGB(await shot(2732, img(whole, 560, (2732 - 560) / 2, `border-radius:${560 * 0.2237}px`), GROUND));
for (const f of ['splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png'])
  save(`ios/App/App/Assets.xcassets/Splash.imageset/${f}`, splash);
save('android/app/src/main/res/drawable-nodpi/splash_logo.png', await masked(420, 'rounded'));

// Android: the adaptive icon's two layers, and the plain icons of Android 7.x
for (const [dpi, s] of [['mdpi', 1], ['hdpi', 1.5], ['xhdpi', 2], ['xxhdpi', 3], ['xxxhdpi', 4]]) {
  const n = 108 * s, legacy = 48 * s;
  save(`android/app/src/main/res/mipmap-${dpi}/ic_launcher_background.png`, toRGB(await shot(n, img(ground, n), GROUND)));
  save(`android/app/src/main/res/mipmap-${dpi}/ic_launcher_foreground.png`, await shot(n, img(mark, n)));
  save(`android/app/src/main/res/mipmap-${dpi}/ic_launcher.png`, await masked(legacy, 'rounded', 1 / 48));
  save(`android/app/src/main/res/mipmap-${dpi}/ic_launcher_round.png`, await masked(legacy, 'round', 1 / 48));
}
await browser.close();
console.log(`icon.mjs: the mark (radius ${R} of 512) drawn at ${MARK_DP} dp of Android's 108`);
