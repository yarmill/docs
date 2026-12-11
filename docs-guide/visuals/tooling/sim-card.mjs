// A branded full-screen card for an iPhone simulator video: Yarmill indigo wash, the Dynamic
// Island, a Haffer headline and an Inter line, rendered at the capture's size (1206×2622) so
// sim-frame.sh can crossfade it in as the cover (COVER=) or the end card (END=).
//
//   node sim-card.mjs <out.png> cover|end "<headline>" ["<sub line>"]
//
// cover: the white Yarmill mark above the text, split around the screen's center so the
// browser's play button (centered on the poster, ~110 pt across) covers neither. end: the Yarmill app icon (white squircle,
// indigo mark) above the text. Haffer XH is the licensed brand face and is not in the repo:
// it is read from ~/Library/Fonts (or $HAFFER); without it the headline falls back to Inter.
//
// SCREEN=android renders an Android phone's screen instead (360×801 pt @3×, no Dynamic Island;
// scale it to the recording's size), for DEVICE=pixel sim-frame.sh.
import fs from 'fs';
import os from 'os';
import path from 'path';
import { HERE, REPO, openLocal } from './yarmill.mjs';

const [out, kind, title, sub] = process.argv.slice(2);
if (!out || !['cover', 'end'].includes(kind) || !title) {
  console.error('usage: node sim-card.mjs <out.png> cover|end "<headline>" "<sub line>"');
  process.exit(1);
}
const b64 = (p) => fs.readFileSync(p).toString('base64');
const haffer = process.env.HAFFER || path.join(os.homedir(), 'Library/Fonts/HafferXHVF.ttf');
const hasHaffer = fs.existsSync(haffer);
if (!hasHaffer) console.warn('Haffer not found — headline falls back to Inter');
const mark = 'data:image/png;base64,' + b64(path.join(REPO, 'site/public/brand/yarmill-icon-white.png'));
const markBlue = 'data:image/png;base64,' + b64(path.join(REPO, 'site/public/brand/yarmill-icon-blue.png'));

// Screen in points (402×874 @3×). Dynamic Island measured on a capture: 461,42 → 745,152 px.
const art = kind === 'cover'
  ? `<img class="mark" src="${mark}">`
  : `<div class="app"><img src="${markBlue}"></div>`;
const CLEAR = 74;
const android = process.env.SCREEN === 'android';
const SW = android ? 360 : 402, SH = android ? 801 : 874, MID = Math.round(SH / 2);
const html = `<!doctype html><html><head><style>
  @font-face { font-family: Haffer; src: url(data:font/ttf;base64,${hasHaffer ? b64(haffer) : ''}); font-weight: 100 900; }
  @font-face { font-family: InterV; src: url(data:font/woff2;base64,${b64(path.join(REPO, 'site/public/fonts/InterVariable.woff2'))}); font-weight: 100 900; }
  html, body { margin: 0; }
  body { width: ${SW}px; height: ${SH}px; position: relative; overflow: hidden; color: #fff;
    background:
      radial-gradient(90% 55% at 12% 4%, rgba(255,255,255,.20), transparent 70%),
      radial-gradient(80% 50% at 100% 100%, rgba(18,6,110,.55), transparent 70%),
      #513ff8; }
  .island { display: ${android ? 'none' : 'block'}; position: absolute; left: 153.67px; top: 14px; width: 94.67px; height: 36.67px; border-radius: 18.33px; background: #000; }
  .stack { position: absolute; left: 36px; right: 36px; top: 0; bottom: 40px; display: flex; flex-direction: column;
           align-items: center; justify-content: center; text-align: center; }
  .mark { height: 92px; margin-bottom: 34px; }
  /* Screen center (437 pt on the iPhone) (also the video's center: the device sits mid-canvas); keep
     ±${CLEAR} pt free for the play button. */
  .mark.split { position: absolute; left: 50%; transform: translateX(-50%); top: ${MID - CLEAR - 92}px; margin: 0; }
  .below { position: absolute; left: ${android ? 20 : 36}px; right: ${android ? 20 : 36}px; top: ${MID + CLEAR}px; text-align: center; }
  .app { width: 120px; height: 120px; border-radius: 27px; background: #fff; display: grid; place-items: center; margin-bottom: 36px;
         box-shadow: 0 18px 40px rgba(10,6,60,.35), 0 3px 8px rgba(10,6,60,.2); }
  .app img { height: 74px; }
  h1 { margin: 0; font: 600 ${android ? 40 : 44}px/1.02 ${hasHaffer ? 'Haffer' : 'InterV'}, sans-serif; letter-spacing: -0.025em; text-wrap: balance; }
  p { margin: 18px 0 0; font: 500 17px/1.35 InterV, sans-serif; color: rgba(255,255,255,.8); text-wrap: balance; }
</style></head><body><div class="island"></div>
  ${kind === 'cover'
    ? `<img class="mark split" src="${mark}"><div class="below"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>`
    : `<div class="stack">${art}<h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>`}</body></html>`;
const { browser, page } = await openLocal({ width: SW, height: SH, scale: 3 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.resolve(out) });
await browser.close();
console.log(path.relative(process.cwd(), path.resolve(out)));
