// Raw captures for the Season calendar page. Needs the seeded AFC Richmond
// season (node seed.mjs season-calendar) and the coach session (session.json,
// Ted Lasso); the athlete shots additionally need session-jamie.json.
// Writes raw/season-calendar/*.png.
//
// Hooks are the real ones, read off the live app on 2026-12-02 — see the header
// of ../seed/season-calendar-lib.mjs for the flows that aren't obvious. Every
// shot runs inside step(), so a broken click path costs one raw, not the run.
// Nothing here saves: the New event forms are cancelled, and the event library
// is only opened, never applied.
import { open, HERE, BASE } from '../yarmill.mjs';
import { cy, shooter, dismissAnnouncements } from '../capture-lib.mjs';
import { openWall } from '../seed/season-calendar-lib.mjs';
import fs from 'fs';
import path from 'path';

const shot = shooter('season-calendar');
const RICH = 'Winter training camp';

async function step(label, fn) {
  try { await fn(); }
  catch (e) { console.log(`  !! ${label}: ${e.message.split('\n')[0].slice(0, 110)}`); }
}

async function assertCalendar(page) {
  if (/\/login/i.test(page.url())) throw new Error('session expired — see check-session.mjs');
  if (!(await page.locator(cy('planner-new-event')).count())) throw new Error(`not on the Season calendar: ${page.url()}`);
}

// The wall remembers its zoom; walk it to a known level. 0 = out, 1 = default, 2 = in.
async function zoom(page, level) {
  const out = page.locator(cy('planner-zoom-out')), inn = page.locator(cy('planner-zoom-in'));
  for (let i = 0; i < 3 && !(await out.isDisabled()); i++) { await out.click(); await page.waitForTimeout(600); }
  for (let i = 0; i < level; i++) { await inn.click(); await page.waitForTimeout(600); }
  await page.waitForTimeout(1200);
}

async function cancelForm(page) {
  const cancel = page.getByRole('button', { name: /^Cancel/ }).first();
  if (await cancel.count()) await cancel.click();
  await page.waitForTimeout(1200);
}

// ---------- coach session ----------
if (!fs.existsSync(path.join(HERE, 'session.json'))) {
  console.log('  (no session.json — coach shots skipped)');
} else {
  const { browser, page } = await open();
  page.on('dialog', (d) => d.dismiss());   // never confirm a leave-page prompt

  // The zoom resets on every page load (it isn't remembered), so each wall
  // shot loads the page first and zooms second.
  await openWall(page);
  await assertCalendar(page);

  // the hero candidates: the season at the default zoom, all of it zoomed out,
  // and the readable close-up zoomed in
  await shot(page, 'wall');
  await step('wall-out', async () => { await zoom(page, 0); await shot(page, 'wall-out'); });
  await step('wall-in', async () => {
    await openWall(page, { week: '2026-12-02' });
    await zoom(page, 2);
    await shot(page, 'wall-in');
  });

  // the rich event, opened on Entire Group (editable there)
  await step('event-detail', async () => {
    await openWall(page);
    await page.locator(cy('planner-calendar-event')).filter({ hasText: RICH }).first().click();
    await page.waitForTimeout(2500);
    await shot(page, 'event-detail');
    await page.locator(cy('planner-close-form')).click();
    await page.waitForTimeout(1000);
  });

  // a new event, type picker open. Cancelled, never created.
  await step('new-event-types', async () => {
    await openWall(page);
    await page.locator(cy('planner-new-event')).click();
    await page.waitForTimeout(1800);
    await page.locator(cy('planner-event-title')).fill('Away trip');
    await page.locator(cy('planner-event-type')).click();
    await page.waitForTimeout(1000);
    await shot(page, 'new-event-types');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(600);
    await cancelForm(page);
  });

  // a new event, attendees picker with only Jamie ticked. Cancelled.
  await step('attendees', async () => {
    await openWall(page);
    await page.locator(cy('planner-new-event')).click();
    await page.waitForTimeout(1800);
    await page.locator(cy('planner-event-title')).fill('Return-to-play test');
    await page.locator(cy('planner-attendees')).click();
    await page.waitForTimeout(1000);
    await page.locator('[role=option]').filter({ hasText: /^\s*Group AFC Richmond\s*$/ }).first().click();
    await page.waitForTimeout(600);
    await page.locator('[role=option]').filter({ hasText: /^\s*Tartt Jamie\s*$/ }).first().click();
    await page.waitForTimeout(1000);
    await shot(page, 'attendees');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(600);
    await cancelForm(page);
  });

  // one athlete's wall: the squad's events plus the athlete's own, nobody else's
  await step('athlete-wall', async () => {
    await openWall(page, { athlete: 'Tartt Jamie' });
    await shot(page, 'athlete-wall');
  });

  await step('display-options', async () => {
    await openWall(page);
    await page.locator(cy('planner-display-options')).click();
    await page.waitForTimeout(1300);
    await shot(page, 'display-options');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(600);
  });

  // opened only — applying an item would write to the calendar
  await step('event-library', async () => {
    await openWall(page);
    await page.locator(cy('planner-event-library')).click();
    await page.waitForTimeout(1500);
    await shot(page, 'event-library');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(600);
  });

  // the same event in the Plan: MD15 on Saturday 12 December
  await step('plan-week', async () => {
    await page.goto(`${BASE}/plan/week?group=14&athlete=1074&week=2026-12-07`,
      { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(7000);
    await dismissAnnouncements(page);
    await page.getByText('League · MD15 (H)').first().scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, -260));
    await page.waitForTimeout(1200);
    await shot(page, 'plan-week');
  });

  await browser.close();
}

// ---------- athlete session ----------
// Jamie's own account: what an athlete sees, and the event they added.
if (fs.existsSync(path.join(HERE, 'session-jamie.json'))) {
  const { browser, page } = await open({ session: 'session-jamie.json' });
  page.on('dialog', (d) => d.dismiss());
  // The athlete's calendar: the squad's events and their own, no group or athlete list.
  await step('athlete-view', async () => {
    await openWall(page, { athlete: 'Tartt Jamie' });
    await shot(page, 'athlete-view');
  });
  // The event the athlete added, open: editable, and no Attendees field.
  await step('athlete-event', async () => {
    await openWall(page, { athlete: 'Tartt Jamie', week: '2026-12-02' });
    await page.locator(cy('planner-calendar-event')).filter({ hasText: "Cousin's wedding" }).first().click();
    await page.waitForTimeout(2500);
    await shot(page, 'athlete-event');
    await page.locator(cy('planner-close-form')).click();
    await page.waitForTimeout(800);
  });
  await browser.close();
} else {
  console.log('  (no session-jamie.json — athlete shots skipped)');
}

console.log('season-calendar: raws captured');
