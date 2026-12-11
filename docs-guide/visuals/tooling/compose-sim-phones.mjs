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
//
//   node compose-sim-phones.mjs steps <module> <out> <spec.json> [--publish]
//     One row of phones for a how-to, each with the control to tap ringed in brand indigo and
//     numbered in tap order. Geometry is in the capture's own pixels (1206×2622), measured
//     from the pixels with measure-sim-targets.py, and is the ring's INNER edge (the control
//     plus a small gap); the stroke is drawn outside it, so it never covers the control.
//     The number badge never touches the ring: it sits fully outside it in the "badge"
//     direction (t, b, l, r, tl, tr, bl, br), or at "badgeAt": [x, y] (capture px) when the
//     neighborhood needs a hand-picked empty spot. Pick it so it covers nothing you tap.
//     spec.json: { "phones": [ { "raw": "<rawX>", "n": 1, "badge": "tr",
//       "circle": [cx, cy, r] | "rect": [x, y, w, h], "radius": r | [tl, tr, br, bl] } ] }
//     Transparent PNG; place with a plain <Frame> before the steps.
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
} else if (mode === 'steps') {
  const [mod, name, specPath] = args;
  const spec = JSON.parse(fs.readFileSync(path.resolve(specPath), 'utf8'));
  const img = (n) => 'data:image/png;base64,' + fs.readFileSync(path.join(HERE, 'raw', mod, `${n}.png`)).toString('base64');
  // "device": "pixel-10-pro" → the Pixel 10 Pro (Moonstone) from the BRIX Templates
  // Community Figma mockups, exported at 1.4562× so its 1280×2857 screen opening at 63,64
  // takes the emulator's 1280×2856 capture 1:1 (assets/pixel-10-pro-moonstone.png, screen
  // cut out with the camera hole kept; assets/pixel-10-pro-screen-mask.png, corner r 170).
  // Otherwise Apple's iPhone 18 Pro (geometry in points, captures 1206×2622).
  const pixel = spec.device === 'pixel-10-pro';
  const D = pixel
    ? { BW: 1414, BH: 2983, SX: 63, SY: 64, SW: 1280, SH: 2857, SPX: 1280, SPY: 2856 }
    : { BW, BH, SX, SY, SW, SH, SPX: 1206, SPY: 2622 };
  const bezel = 'data:image/png;base64,' + fs.readFileSync(pixel ? path.join(HERE, 'assets', 'pixel-10-pro-moonstone.png') : BEZEL_PNG).toString('base64');
  let maskPng = path.join(HERE, 'assets', 'pixel-10-pro-screen-mask.png');
  if (!pixel) {
    maskPng = path.join(os.tmpdir(), 'iphone-18-pro-screen-mask.png');
    execFileSync('sips', ['-s', 'format', 'png', SCREEN_MASK_PDF, '--out', maskPng], { stdio: 'ignore' });
  }
  const screenMask = 'data:image/png;base64,' + fs.readFileSync(maskPng).toString('base64');
  {
  const { BW, BH, SX, SY, SW, SH } = D;
  // Sized for the docs column (~550–650 px wide, so ~0.45× of this canvas): the stroke shows
  // at ~2 px and the badge at ~18 px there; click-to-zoom shows the full-resolution render.
  const PW = 236, k = PW / BW, PH = Math.round(BH * k);
  const GAP = 26, M = 22, n = spec.phones.length;
  const W = n * PW + (n - 1) * GAP + 2 * M, H = PH + 2 * M;
  const { SPX, SPY } = D, s = (SW * k) / SPX;          // capture px → CSS px
  const STROKE = 4.5, BADGE = 32;                            // CSS px
  const sw = STROKE / s, half = sw / 2;                      // in capture px
  const DIRS = { t: [0, -1], b: [0, 1], l: [-1, 0], r: [1, 0], tl: [-1, -1], tr: [1, -1], bl: [-1, 1], br: [1, 1] };
  const ring = (p) => {
    const BR = BADGE / 2 / s, AIR = 6 / s;                   // badge radius, air to the ring
    if (p.circle) {
      const [cx, cy, r] = p.circle;
      const R = r + half;
      const [dx, dy] = DIRS[p.badge]; const L = Math.hypot(dx, dy);
      const out = R + half + AIR + BR;
      return { svg: `<circle cx="${cx}" cy="${cy}" r="${R}"/>`, bx: cx + dx / L * out, by: cy + dy / L * out };
    }
    const [x0, y0, w0, h0] = p.rect;
    const rad = Array.isArray(p.radius) ? p.radius : [p.radius ?? 0, p.radius ?? 0, p.radius ?? 0, p.radius ?? 0];
    const x = x0 - half, y = y0 - half, w = w0 + sw, h = h0 + sw;
    const [tl, tr, br, bl] = rad.map((r) => r + half);
    const d = `M${x + tl} ${y}H${x + w - tr}A${tr} ${tr} 0 0 1 ${x + w} ${y + tr}V${y + h - br}A${br} ${br} 0 0 1 ${x + w - br} ${y + h}H${x + bl}A${bl} ${bl} 0 0 1 ${x} ${y + h - bl}V${y + tl}A${tl} ${tl} 0 0 1 ${x + tl} ${y}Z`;
    let bx, by;
    {
      const [dx, dy] = DIRS[p.badge];
      const ox = dx ? (dx > 0 ? x + w : x) : x + w / 2, oy = dy ? (dy > 0 ? y + h : y) : y + h / 2;
      const L = Math.hypot(dx, dy), out = half + AIR + BR;
      bx = ox + dx / L * out; by = oy + dy / L * out;
    }
    return { svg: `<path d="${d}"/>`, bx, by };
  };
  const phone = (p, i) => {
    const g = ring(p);
    if (p.badgeAt) [g.bx, g.by] = p.badgeAt;
    const br = BADGE / 2 / s, pad = 8 / s;                   // keep the badge inside the screen
    const bx = Math.min(Math.max(g.bx, br + pad), SPX - br - pad), by = Math.min(Math.max(g.by, br + pad), SPY - br - pad);
    return `<div class="p" style="left:${M + i * (PW + GAP)}px; top:${M}px">
      <img class="screen" src="${img(p.raw)}"><img class="bezel" src="${bezel}">
      <svg class="ring" viewBox="0 0 ${SPX} ${SPY}">${g.svg}</svg>
      <div class="badge" style="left:${SX * k + bx * s - BADGE / 2}px; top:${SY * k + by * s - BADGE / 2}px">${p.n}</div>
    </div>`;
  };
  const html = `<!doctype html><html><head><style>
    html, body { margin: 0; background: transparent; }
    body { width: ${W}px; height: ${H}px; position: relative; }
    .p { position: absolute; width: ${PW}px; height: ${PH}px;
         filter: drop-shadow(0 14px 16px rgba(10,6,40,.2)) drop-shadow(0 3px 5px rgba(10,6,40,.14)); }
    .p .screen, .p .ring { position: absolute; left: ${SX * k}px; top: ${SY * k}px; width: ${SW * k}px; height: ${SH * k}px; }
    .p .screen { -webkit-mask: url(${screenMask}) 0 0 / 100% 100%; mask: url(${screenMask}) 0 0 / 100% 100%; }
    .p .bezel { position: absolute; inset: 0; width: ${PW}px; height: ${PH}px; }
    .ring { overflow: visible; fill: none; stroke: #513ff8; stroke-width: ${sw}; }
    .badge { position: absolute; width: ${BADGE}px; height: ${BADGE}px; border-radius: 50%; background: #513ff8; color: #fff;
             font: 600 ${Math.round(BADGE * 0.58)}px/${BADGE}px Inter, system-ui, sans-serif; text-align: center;
             font-feature-settings: 'tnum'; }
  </style></head><body>${spec.phones.map(phone).join('')}</body></html>`;
  const { browser, page } = await openLocal({ width: W, height: H, scale: 3 }); // 3×: a wide strip zooms to the full screen width only if the file has the pixels (ZoomImage caps at natural size)
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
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
  }
} else {
  console.error('usage: compose-sim-phones.mjs hero <module> <out> <rawTop> <rawBottom> [--publish] | steps <module> <out> <spec.json> [--publish]');
  process.exit(1);
}
