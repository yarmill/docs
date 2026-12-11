// iPhone figures from iOS Simulator captures (real status bar, Dynamic Island and
// home-screen web app), framed in Apple's own device bezel: assets/iphone-18-pro-black-portrait.png,
// "iPhone 18 Pro - Black - Portrait" from Apple's iOS and iPadOS 27 Figma kit (450×920 pt at 3×,
// side buttons included; screen opening 402×874 pt at 24,23). Videos: sim-frame.sh, same asset.
//
//   node compose-sim-phones.mjs hero <module> <out> <rawTop> <rawBottom> [--publish]
//     Two phones side by side (no overlap) on a transparent landscape canvas: the first
//     shows its top (cut at the canvas bottom), the second its bottom (cut at the canvas
//     top). Place with <Frame variant="marketing" bleed="top bottom">.
//     raw/<module>/<rawX>.png are `xcrun simctl io <udid> screenshot` PNGs (1206×2622,
//     iPhone 18 Pro, 402×874 pt at 3×).
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import os from 'os';
import { HERE, REPO, openLocal } from './yarmill.mjs';

const [mode, ...args] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const publish = process.argv.includes('--publish');

// Geometry in points: Apple's bezel is 450×920 with the 402×874 screen at 24,23.
const BW = 450, BH = 920, SX = 24, SY = 23, SW = 402, SH = 874;
const BEZEL_PNG = path.join(HERE, 'assets', 'iphone-18-pro-black-portrait.png');
// The screen's own rounded shape (the simulator device type's framebuffer mask), so the
// capture's square corners don't poke out past the bezel's rounder outer edge.
const SCREEN_MASK_PDF = (() => {
  const dt = '/Library/Developer/CoreSimulator/Profiles/DeviceTypes/iPhone 18 Pro.simdevicetype/Contents/Resources';
  return path.join(dt, fs.readdirSync(dt).find((f) => f.endsWith('.pdf') && !f.includes('sensor_bar')));
})();

if (mode === 'hero') {
  const [mod, name, rawTop, rawBot] = args;
  const img = (n) => 'data:image/png;base64,' + fs.readFileSync(path.join(HERE, 'raw', mod, `${n}.png`)).toString('base64');
  const bezel = 'data:image/png;base64,' + fs.readFileSync(BEZEL_PNG).toString('base64');
  const maskPng = path.join(os.tmpdir(), 'iphone-18-pro-screen-mask.png');
  execFileSync('sips', ['-s', 'format', 'png', SCREEN_MASK_PDF, '--out', maskPng], { stdio: 'ignore' });
  const screenMask = 'data:image/png;base64,' + fs.readFileSync(maskPng).toString('base64');
  const W = 1100, H = 588, M = 48, GAP = 64;
  const left = (W - (2 * BW + GAP)) / 2;
  const html = `<!doctype html><html><head><style>
    html, body { margin: 0; background: transparent; }
    body { width: ${W}px; height: ${H}px; position: relative; overflow: hidden; }
    .p { position: absolute; width: ${BW}px; height: ${BH}px;
         filter: drop-shadow(0 40px 40px rgba(10,6,40,.42)) drop-shadow(0 12px 12px rgba(10,6,40,.28)); }
    .p .screen { position: absolute; left: ${SX}px; top: ${SY}px; width: ${SW}px; height: ${SH}px;
                 -webkit-mask: url(${screenMask}) 0 0 / 100% 100%; mask: url(${screenMask}) 0 0 / 100% 100%; }
    .p .bezel { position: absolute; inset: 0; width: ${BW}px; height: ${BH}px; }
    .a { left: ${left}px; top: ${M}px; }
    .b { left: ${left + BW + GAP}px; top: ${H - M - BH}px; }
  </style></head><body>
    <div class="p a"><img class="screen" src="${img(rawTop)}"><img class="bezel" src="${bezel}"></div>
    <div class="p b"><img class="screen" src="${img(rawBot)}"><img class="bezel" src="${bezel}"></div>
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
} else {
  console.error('usage: compose-sim-phones.mjs hero <module> <out> <rawTop> <rawBottom> [--publish]');
  process.exit(1);
}
