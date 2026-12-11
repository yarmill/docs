// Raw captures for the "Yarmill on your phone" page (/en/get-started/yarmill-on-your-phone).
// Athlete session only (session-jamie.json, Jamie Tartt). Read-only: nothing is written.
//
// The app at iPhone size, the way it looks once it's on the home screen (full-screen,
// no browser bar). Playwright's iPhone 14 profile: 390×664 CSS viewport at 3×, mobile
// user agent, touch. Viewport height is the phone's full screen (844) so the shot shows
// what a home-screen app shows: no Safari toolbar.
//
// ONLY=<shot> node capture.mjs yarmill-on-your-phone  → just that shot.
import { chromium, devices } from 'playwright';
import { LAUNCH, BASE, HERE } from '../yarmill.mjs';
import { shooter, dismissAnnouncements } from '../capture-lib.mjs';
import path from 'path';

const shot = shooter('yarmill-on-your-phone');
const ONLY = process.env.ONLY;
const want = (name) => !ONLY || ONLY === name;
const PROBE = process.env.PROBE;          // PROBE=<path> → screenshot whatever loads, then stop

const browser = await chromium.launch(LAUNCH);
const ctx = await browser.newContext({
  ...devices['iPhone 14'],
  viewport: { width: 390, height: 797 },        // 844 minus the 47px iOS status bar compose-phone draws
  storageState: path.join(HERE, 'session-jamie.json'),
  locale: 'en-GB',
  timezoneId: 'Europe/London',
});
const page = await ctx.newPage();

try {
  await page.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(3000);
  await dismissAnnouncements(page);
  if (PROBE) {
    // PROBE=<dir> PATHS="/a,/b" → one screenshot per path, nothing else.
    const paths = (process.env.PATHS || '/').split(',');
    for (const [i, p] of paths.entries()) {
      await page.goto(BASE + p, { waitUntil: 'networkidle', timeout: 60000 });
      await page.waitForTimeout(2500);
      await dismissAnnouncements(page);
      console.log(i, page.url());
      await page.screenshot({ path: path.join(PROBE, `probe-${i}.png`), scale: 'css' });
    }
  } else if (want('phone-calendar')) {
    // Hero: the Season calendar at phone size. Jamie's diary is empty in the demo, and
    // the calendar shows real AFC Richmond events in color plus the mobile toolbar.
    await page.goto(BASE + '/planner/calendar?group=14&athlete=1074', { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(2500);
    await dismissAnnouncements(page);
    await shot(page, 'phone-calendar');
  }
  if (!PROBE && want('phone-event')) {
    // An event opened from the Season calendar (read-only: opened, shot, closed).
    await page.goto(BASE + '/planner/calendar?group=14&athlete=1074', { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(2500);
    await dismissAnnouncements(page);
    await page.getByText(process.env.EVENT || 'League Cup · QF (H)').first().click();
    await page.waitForTimeout(2000);
    await shot(page, 'phone-event');
    await page.keyboard.press('Escape');
  }
  if (!PROBE && want('phone-yollanda')) {
    // Yollanda opened from the toolbar, before anything is asked (read-only).
    await page.goto(BASE + '/planner/calendar?group=14&athlete=1074', { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(2500);
    await dismissAnnouncements(page);
    const btns = page.locator('button:visible');
    const n = await btns.count();
    // The Yollanda button is the last one in the floating toolbar.
    await btns.nth(n - 1).click();
    await page.waitForTimeout(2500);
    await shot(page, 'phone-yollanda');
    if (process.env.ASK) {
      // ASK="…" → ask Yollanda as Jamie (writes only a chat to Jamie's demo account),
      // wait for the answer to finish streaming, shoot.
      await page.getByPlaceholder('Just ask Yollanda').fill(process.env.ASK);
      await page.waitForTimeout(500);
      await page.locator('button:visible').last().click();   // the send arrow
      let last = '', stable = 0;
      for (let i = 0; i < 60 && stable < 4; i++) {
        await page.waitForTimeout(1000);
        const t = await page.locator('body').innerText();
        stable = t === last ? stable + 1 : 0;
        last = t;
      }
      await shot(page, 'phone-yollanda-answer');
    }
  }
} finally {
  await browser.close();
}
