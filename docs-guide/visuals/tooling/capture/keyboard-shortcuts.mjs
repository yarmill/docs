// Raw captures for the Keyboard shortcuts page (/en/get-started/keyboard-shortcuts).
// Coach session only (session.json, Ted Lasso). Writes raw/keyboard-shortcuts/*.png.
//
// Verified by hand on 2026-12-10 (Mac, Chrome) before scripting:
//   - ⌘K opens the quick menu ("Write command…"); typing a name lists that
//     athlete's modules ("Go to Plan / AFC Richmond / Tartt Jamie", …).
//   - In the Plan Week grid, ⌘-click on a day header selects that day's editable
//     cells (calculated rows like Total Time are skipped); ⌫ / Delete clears them.
//
// Scratch data: the select-day shot types a few numbers into Entire Group's plan
// (the coach's private sandbox — athletes see nothing until Copy plan, which this
// script never touches), shoots, and clears them again in the same run.
import { open, BASE } from '../yarmill.mjs';
import { shooter, dismissAnnouncements } from '../capture-lib.mjs';
import { GROUP } from '../cast.mjs';
import fs from 'fs';
import path from 'path';
import { HERE } from '../yarmill.mjs';

const shot = shooter('keyboard-shortcuts');
const WEEK = '2026-12-10';                   // Mon 07/12 – Sun 13/12; Saturday has a League match
// ONLY=hints node capture.mjs keyboard-shortcuts  → just that shot (no writes).
const ONLY = process.env.ONLY;
const want = (name) => !ONLY || ONLY === name;
const MOD = process.platform === 'darwin' ? 'Meta' : 'Control';

// A plausible group plan for three days — enough that the selected day stands
// out against filled neighbors and the Total column has sums in it.
const PLAN = {
  Tue: { 'Training Days': 1, 'Sessions': 1, 'Gym / Strength': 45 },
  Wed: { 'Training Days': 1, 'Sessions': 2, 'Gym / Strength': 30, 'I1': 40, 'KM': 8 },
  Thu: { 'Training Days': 1, 'Sessions': 1, 'I2': 20, 'KM': 5 },
};

async function step(label, fn) {
  try { await fn(); }
  catch (e) { console.log(`  !! ${label}: ${e.message.split('\n')[0].slice(0, 120)}`); }
}

async function openPlanWeek(page) {
  await page.goto(`${BASE}/plan/week?group=${GROUP}&week=${WEEK}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);
  await dismissAnnouncements(page);
  if (/\/login/i.test(page.url())) throw new Error('session expired — see check-session.mjs');
}

// Center of an element whose own text is exactly `text` (first match, visible).
async function centerOf(page, text, { within } = {}) {
  return page.evaluate(({ text, within }) => {
    const root = within ? document.querySelector(within) : document;
    const els = [...root.querySelectorAll('*')].filter((el) => {
      if (el.children.length) return false;
      if ((el.textContent || '').trim() !== text) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.x > window.innerWidth * 0.45;   // the grid is on the right
    });
    if (!els.length) return null;
    const r = els[0].getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  }, { text, within });
}

// The grid cell for a day column (by its header, e.g. "Wed") and a row (by its label).
async function cell(page, day, row) {
  const h = await centerOf(page, day);
  const r = await centerOf(page, row);
  if (!h || !r) throw new Error(`no cell for ${day} × ${row}`);
  return { x: h.x, y: r.y };
}

async function typeCell(page, day, row, value) {
  const c = await cell(page, day, row);
  await page.mouse.click(c.x, c.y);
  await page.waitForTimeout(250);
  await page.keyboard.type(String(value), { delay: 15 });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(500);
}

async function modClick(page, text) {
  const c = await centerOf(page, text);
  if (!c) throw new Error(`no "${text}" to click`);
  await page.keyboard.down(MOD);
  await page.mouse.click(c.x, c.y);
  await page.keyboard.up(MOD);
  await page.waitForTimeout(800);
}

async function clearDays(page, days) {
  for (const d of days) {
    await modClick(page, d);
    await page.keyboard.press('Backspace');
    await page.waitForTimeout(1500);
  }
}

if (!fs.existsSync(path.join(HERE, 'session.json'))) {
  console.log('  (no session.json — coach shots skipped)');
} else {
  const { browser, page } = await open();
  page.on('dialog', (d) => d.dismiss());

  // 1. Where shortcuts are shown: a new Season calendar event (N), the Event type
  //    dropdown opened — its search field shows the T hint and lists the team's
  //    types, and the form's buttons show Cancel Esc / Create event ⌘↵. The form
  //    is canceled, never saved.
  if (want('hints')) await step('hints', async () => {
    await page.goto(`${BASE}/planner/calendar?group=${GROUP}&week=${WEEK}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(5000);
    await dismissAnnouncements(page);
    if (/\/login/i.test(page.url())) throw new Error('session expired — see check-session.mjs');
    await page.locator('[data-cy="planner-new-event"]').click();
    await page.waitForTimeout(1800);
    await page.locator('[data-cy="planner-event-type"]').click();
    await page.waitForTimeout(1200);
    await page.mouse.move(5, 500);
    await shot(page, 'hints');
    await page.keyboard.press('Escape');                 // close the dropdown
    await page.waitForTimeout(600);
    const cancel = page.getByRole('button', { name: /^Cancel/ }).first();
    if (await cancel.count()) await cancel.click();      // cancel the form
    await page.waitForTimeout(1000);
  });

  // 2. Wednesday selected with ⌘-click on its header. Scratch data, cleared after.
  if (want('select-day')) await step('select-day', async () => {
    await openPlanWeek(page);
    for (const [day, rows] of Object.entries(PLAN)) {
      for (const [row, v] of Object.entries(rows)) await typeCell(page, day, row, v);
    }
    await page.waitForTimeout(2500);               // let "Updated" settle and fade
    await modClick(page, 'Wed');
    await page.mouse.move(5, 500);                 // keep the pointer out of the figure
    await page.waitForTimeout(800);
    await shot(page, 'select-day');
    await page.keyboard.press('Backspace');
    await page.waitForTimeout(1500);
    await shot(page, 'select-day-cleared');
  });

  // Always leave the sandbox week empty, whatever happened above.
  if (want('select-day')) await step('cleanup', async () => {
    await openPlanWeek(page);
    await clearDays(page, Object.keys(PLAN));
    const left = await page.evaluate(() => document.body.innerText.match(/\b(30|40|45)\b/g));
    console.log('  cleanup done' + (left ? ` (check: ${left.join(',')} still on page)` : ''));
  });

  await browser.close();
}
