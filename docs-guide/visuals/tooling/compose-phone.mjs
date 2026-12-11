// Put a phone-size raw capture into a drawn iPhone frame, on a transparent landscape
// canvas, for a <Frame variant="marketing"> hero.
//
//   node compose-phone.mjs <module> <shot> [--publish]
//     raw/<module>/<shot>.png  (390×844 CSS at 3×, from a capture with the iPhone 14 profile)
//   → out/<module>/<shot>.png  (+ site/public/images/<module>/<shot>.png with --publish)
//
// The screen content is the real app; the device frame and the iOS status bar (9:41,
// signal, battery) are drawn, so pages using this keep a NOTE(yarmill) saying so.
// The app's own header starts at the top of the capture, so the status bar sits above
// it, the way a home-screen web app leaves room for it: capture at 390×797 so the
// app (and its bottom toolbar) fills the rest of the 844px screen.
import fs from 'fs';
import path from 'path';
import { HERE, REPO, openLocal } from './yarmill.mjs';

const [mod, name] = process.argv.slice(2);
const publish = process.argv.includes('--publish');
if (!mod || !name) { console.error('usage: node compose-phone.mjs <module> <shot> [--publish]'); process.exit(1); }

const raw = fs.readFileSync(path.join(HERE, 'raw', mod, `${name}.png`)).toString('base64');

// Options (env):
//   SHOW=bottom:520 | top:520  → show only that many CSS px of the phone from its bottom
//                                (or top) edge; the other end is cut (Frame bleed that side).
//   STATUS=dark                → white status-bar text on STATUS_BG, for screens whose top
//                                is a dark overlay (a sheet/modal is open).
//   STATUS_BG=#rrggbb          → status-bar background (default #f7f8fa, the app header).
//   W=<px>                     → canvas width (default 1520 whole phone, 1000 cropped).
// Canvas in CSS px, rendered at 2×. Landscape so the figure isn't a tall strip in
// the docs column.
const PHONE_H = 868, MARGIN = 56;
const [showSide, showPx] = (process.env.SHOW || '').split(':');
const VIS = showPx ? Number(showPx) : 0;
const W = Number(process.env.W) || (VIS ? 1000 : 1520);
const H = VIS ? VIS + MARGIN : 960;
const DARK = process.env.STATUS === 'dark';
const SB_BG = process.env.STATUS_BG || '#f7f8fa';
const INK = DARK ? '#fff' : '#111';
const placePhone = !VIS ? 'display: grid; place-items: center;'
  : 'position: relative; overflow: hidden;';
const phonePos = !VIS ? ''
  : showSide === 'bottom'
    ? `position: absolute; left: ${(W - 414) / 2}px; top: ${H - MARGIN - PHONE_H}px;`
    : `position: absolute; left: ${(W - 414) / 2}px; top: ${MARGIN}px;`;
const html = `<!doctype html><html><head><style>
  html, body { margin: 0; background: transparent; }
  body { width: ${W}px; height: ${H}px; ${placePhone}
         font-family: -apple-system, 'SF Pro Text', Inter, system-ui, sans-serif; }
  .phone { ${phonePos} }
  .body { width: 414px; height: 868px; border-radius: 64px; background: #16151f;
          padding: 12px; box-sizing: border-box; position: relative;
          box-shadow: 0 0 0 2px #3a3950, 0 40px 80px rgba(10, 6, 40, .45), 0 12px 24px rgba(10, 6, 40, .3); }
  .screen { width: 390px; height: 844px; border-radius: 52px; overflow: hidden;
            position: relative; background: #f7f8fa; }
  .status { height: 47px; display: flex; align-items: center; justify-content: space-between;
            padding: 6px 30px 0 44px; box-sizing: border-box; font-weight: 600; font-size: 16px;
            color: ${INK}; background: ${SB_BG}; }
  .island { position: absolute; top: 11px; left: 50%; transform: translateX(-50%);
            width: 120px; height: 34px; border-radius: 20px; background: #000; z-index: 2; }
  .icons { display: flex; gap: 6px; align-items: center; }
  .bars { display: flex; gap: 2px; align-items: flex-end; height: 11px; }
  .bars i { width: 3px; background: ${INK}; border-radius: 1px; display: block; }
  .batt { width: 24px; height: 11px; border: 1.5px solid ${DARK ? 'rgba(255,255,255,.5)' : 'rgba(17,17,17,.45)'}; border-radius: 3.5px;
          padding: 1.5px; box-sizing: border-box; position: relative; }
  .batt::before { content: ''; display: block; height: 100%; width: 80%; background: ${INK}; border-radius: 1.5px; }
  .batt::after { content: ''; position: absolute; right: -4px; top: 3px; width: 2px; height: 4px;
                 background: ${DARK ? 'rgba(255,255,255,.5)' : 'rgba(17,17,17,.45)'}; border-radius: 0 1px 1px 0; }
  .app { height: ${844 - 47}px; overflow: hidden; }
  .app img { width: 390px; display: block; }
  .home { position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%);
          width: 134px; height: 5px; border-radius: 3px; background: #111; z-index: 2; }
</style></head><body>
  <div class="phone"><div class="body"><div class="screen">
    <div class="island"></div>
    <div class="status"><span>9:41</span>
      <span class="icons"><span class="bars"><i style="height:4px"></i><i style="height:6px"></i><i style="height:8px"></i><i style="height:11px"></i></span>
      <span class="batt"></span></span></div>
    <div class="app"><img src="data:image/png;base64,${raw}"></div>
    <div class="home"></div>
  </div></div></div>
</body></html>`;

const { browser, page } = await openLocal({ width: W, height: H, scale: 2 });
await page.setContent(html, { waitUntil: 'load' });
const outDir = path.join(HERE, 'out', mod);
fs.mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, `${name}.png`);
await page.screenshot({ path: out, omitBackground: true });
await browser.close();
console.log('out/' + mod + '/' + name + '.png');
if (publish) {
  const dest = path.join(REPO, 'site/public/images', mod, `${name}.png`);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(out, dest);
  console.log('  → ' + path.relative(REPO, dest));
}
