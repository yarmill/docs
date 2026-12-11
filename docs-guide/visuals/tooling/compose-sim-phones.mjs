// iPhone figures from iOS Simulator captures (real status bar, Dynamic Island and
// home-screen web app, so only the device body is drawn).
//
//   node compose-sim-phones.mjs hero <module> <out> <rawTop> <rawBottom> [--publish]
//     Two phones side by side (no overlap) on a transparent landscape canvas: the first
//     shows its top (cut at the canvas bottom), the second its bottom (cut at the canvas
//     top). Place with <Frame variant="marketing" bleed="top bottom">.
//     raw/<module>/<rawX>.png are `xcrun simctl io <udid> screenshot` PNGs (1206×2622,
//     iPhone 18 Pro, 402×874 pt at 3×).
//
//   node compose-sim-phones.mjs frame <out.png> [screenW]   (superseded for videos by
//     sim-frame.sh, which uses Xcode's real iPhone 18 Pro chrome; kept for other sizes)
//     A device-body overlay for a screen recording: opaque bezel, transparent rounded
//     screen hole for a screenW-wide recording (default 540, so 540×1174). ffmpeg
//     overlays it on the padded recording; the page rounds the video's outer corners
//     with CSS (video.ym-phone), so the MP4 needs no transparency.
import fs from 'fs';
import path from 'path';
import { HERE, REPO, openLocal } from './yarmill.mjs';

const [mode, ...args] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const publish = process.argv.includes('--publish');

// Geometry in points (iPhone 18 Pro screen 402×874); bezel and radii scale with it.
const SW = 402, SH = 874, BEZEL = 12, SCREEN_R = 60;
const BW = SW + 2 * BEZEL, BH = SH + 2 * BEZEL, BODY_R = SCREEN_R + BEZEL;

const bodyCss = (k) => `
  .body { width: ${BW * k}px; height: ${BH * k}px; border-radius: ${BODY_R * k}px;
          background: #16151f; padding: ${BEZEL * k}px; box-sizing: border-box; position: relative;
          box-shadow: inset 0 0 0 ${2 * k}px #3a3950; }
  .screen { width: ${SW * k}px; height: ${SH * k}px; border-radius: ${SCREEN_R * k}px; overflow: hidden;
            display: block; }`;

if (mode === 'hero') {
  const [mod, name, rawTop, rawBot] = args;
  const img = (n) => 'data:image/png;base64,' + fs.readFileSync(path.join(HERE, 'raw', mod, `${n}.png`)).toString('base64');
  const W = 1100, H = 588, M = 48, GAP = 64;
  const left = (W - (2 * BW + GAP)) / 2;
  const html = `<!doctype html><html><head><style>
    html, body { margin: 0; background: transparent; }
    body { width: ${W}px; height: ${H}px; position: relative; overflow: hidden; }
    ${bodyCss(1)}
    .p { position: absolute; }
    .a { left: ${left}px; top: ${M}px; }
    .b { left: ${left + BW + GAP}px; top: ${H - M - BH}px; }
    .p .body { box-shadow: inset 0 0 0 2px #3a3950, 0 40px 80px rgba(10,6,40,.45), 0 12px 24px rgba(10,6,40,.3); }
  </style></head><body>
    <div class="p a"><div class="body"><img class="screen" src="${img(rawTop)}"></div></div>
    <div class="p b"><div class="body"><img class="screen" src="${img(rawBot)}"></div></div>
  </body></html>`;
  const { browser, page } = await openLocal({ width: W, height: H, scale: 2 });
  await page.setContent(html, { waitUntil: 'load' });
  const outDir = path.join(HERE, 'out', mod);
  fs.mkdirSync(outDir, { recursive: true });
  const out = path.join(outDir, `${name}.png`);
  await page.screenshot({ path: out, omitBackground: true });
  await browser.close();
  console.log(path.relative(HERE, out));
  if (publish) {
    const dest = path.join(REPO, 'site/public/images', mod, `${name}.png`);
    fs.copyFileSync(out, dest);
    console.log('  → ' + path.relative(REPO, dest));
  }
} else if (mode === 'frame') {
  const [out, sw = '540'] = args;
  const k = Number(sw) / SW;
  const W = Math.round(BW * k / 2) * 2, H = Math.round(BH * k / 2) * 2;
  // The hole: everything is bezel except a rounded rect where the screen goes.
  const b = BEZEL * k, r = SCREEN_R * k;
  const html = `<!doctype html><html><head><style>
    html, body { margin: 0; background: transparent; }
    svg { display: block; }
  </style></head><body>
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <path fill="#16151f" fill-rule="evenodd" d="M0 0H${W}V${H}H0Z
        M${b + r} ${b}H${W - b - r}A${r} ${r} 0 0 1 ${W - b} ${b + r}V${H - b - r}A${r} ${r} 0 0 1 ${W - b - r} ${H - b}H${b + r}A${r} ${r} 0 0 1 ${b} ${H - b - r}V${b + r}A${r} ${r} 0 0 1 ${b + r} ${b}Z"/>
    </svg></body></html>`;
  const { browser, page } = await openLocal({ width: W, height: H, scale: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.screenshot({ path: out, omitBackground: true });
  await browser.close();
  console.log(`${out} ${W}x${H} (screen ${Math.round(SW * k)}x${Math.round(SH * k)} at ${Math.round(b)},${Math.round(b)}; body radius ${(BODY_R * k).toFixed(1)}px)`);
} else {
  console.error('usage: compose-sim-phones.mjs hero <module> <out> <rawTop> <rawBottom> [--publish] | frame <out.png> [screenW]');
  process.exit(1);
}
