// Drives the Season calendar's UI to create the SEED events.
//
// Hooks read off the live app on 2026-12-02 (AFC Richmond, coach Ted Lasso),
// not guessed. Notes on the flows that aren't obvious:
//
// - The wall is /planner/calendar?group=<id>[&athlete=<id>]&week=<date>; the
//   view runs ten months. week=2026-09-01 shows August 2026 to May 2027 —
//   the whole seeded season.
// - "New event" opens a form; nothing is saved until "Create event" (there is
//   no auto-draft). Dates are plain inputs that take ISO dates.
// - Location is a map search: type, then pick a suggestion. `location.match`
//   picks the suggestion containing that text, so "Marbella" can't land in
//   Colombia.
// - Attendees default to the whole group (every athlete ticked). Unticking the
//   "Group AFC Richmond" row clears them all; then tick the one athlete.
// - Delete is More options → "Delete event": immediate, with an Undo toast.
// - On an athlete's wall the coach gets a READ-ONLY event detail (Delete is
//   still in the menu). Events are edited on Entire Group, which also shows
//   every athlete-only event — so the wipe works there, not on the athlete.
//
// The wipe deletes only events whose title is in SEED. Anything else on the
// wall — someone's own event, an event another script made — is left alone.
import { cy, dismissAnnouncements } from '../capture-lib.mjs';
import { GROUP, idOf } from '../cast.mjs';
import { BASE } from '../yarmill.mjs';
import { SEED, OWN } from './season-calendar.mjs';

const P = 700;
const SEASON_VIEW = '2026-09-01';
const GROUP_NAME = 'AFC Richmond';

export async function openWall(page, { athlete, week = SEASON_VIEW } = {}) {
  const a = athlete && athlete !== GROUP_NAME ? `&athlete=${idOf(athlete)}` : '';
  await page.goto(`${BASE}/planner/calendar?group=${GROUP}${a}&week=${week}`,
    { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(6500);
  await dismissAnnouncements(page);
}

const exact = (s) => new RegExp(`^\\s*${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`);

// Remove every event on <name>'s wall whose title belongs to <name>'s SEED list.
export async function wipeAthlete(page, name) {
  return wipeTitles(page, (SEED[name] || []).map((e) => e.title));
}

// The athlete's own events, from the athlete's session (session-jamie.json):
//   node -e "import('./seed/season-calendar-lib.mjs').then(m => m.seedOwn())"
export async function seedOwn(name = 'Tartt Jamie', session = 'session-jamie.json') {
  const { open } = await import('../yarmill.mjs');
  const { browser, page } = await open({ session });
  const evs = OWN[name] || [];
  // An athlete's session has no Entire Group: its wall is ?athlete=<own id>.
  const wall = { athlete: name };
  await wipeTitles(page, evs.map((e) => e.title), wall);
  for (const ev of evs) await seedRecord(page, ev, wall);
  await browser.close();
}

async function wipeTitles(page, list, wall = {}) {
  if (!page.__dialogs) { page.on('dialog', (d) => d.accept()); page.__dialogs = true; }
  const titles = new Set(list);
  await openWall(page, wall);
  let removed = 0;
  for (let guard = 0; guard < 200; guard++) {
    const blocks = page.locator(cy('planner-calendar-event'));
    const texts = await blocks.allInnerTexts();
    const i = texts.findIndex((t) => [...titles].some((x) => t.includes(x)));
    if (i < 0) break;
    const title = [...titles].find((x) => texts[i].includes(x));
    await blocks.nth(i).click();
    await page.waitForTimeout(1500);
    // Re-check the title in the opened event before deleting anything.
    // The detail panel fills a moment after it opens: poll the title.
    let shown = '';
    for (let t = 0; t < 20 && !shown; t++) {
      shown = await page.locator(cy('planner-event-title')).first().inputValue().catch(() => '');
      if (!shown) await page.waitForTimeout(300);
    }
    if (!String(shown).includes(title)) {
      console.log(`    !! opened "${String(shown).slice(0, 40)}", expected "${title}" — stopping the wipe`);
      return { removed, remaining: true };
    }
    await page.locator(cy('planner-event-more')).click();
    await page.waitForTimeout(800);
    await page.locator('[role=menuitem]').filter({ hasText: /^Delete event$/ }).first().click();
    await page.waitForTimeout(2200);
    removed++;
    if (removed % 10 === 0) await openWall(page, wall);
  }
  console.log(`  wiped ${removed} seeded event(s)`);
  return { removed, remaining: false };
}

async function setDate(page, hook, iso) {
  const f = page.locator(cy(hook));
  await f.click();
  await f.fill(iso);
  await page.keyboard.press('Tab');
  await page.waitForTimeout(400);
  const v = await f.inputValue();
  if (v !== iso) throw new Error(`${hook} reads ${v}, wanted ${iso}`);
}

// The house icon in the form's footer: a map search like Location.
export async function addAccommodation(page, { query, match }) {
  await page.locator(cy('planner-add-accommodation')).click();
  await page.waitForTimeout(P);
  await page.keyboard.type(query, { delay: 35 });
  await page.waitForTimeout(2500);
  const opt = page.locator('[role=option]').filter({ hasText: match }).first();
  if (!(await opt.count())) throw new Error(`no accommodation suggestion for ${query} / ${match}`);
  await opt.click();
  await page.waitForTimeout(1000);
}

export async function seedRecord(page, ev, wall = {}) {
  await openWall(page, wall);
  await page.locator(cy('planner-new-event')).click();
  await page.waitForTimeout(1800);
  await page.locator(cy('planner-event-title')).fill(ev.title);
  await page.locator(cy('planner-event-type')).click();
  await page.waitForTimeout(P);
  await page.locator('[role=option]').filter({ hasText: exact(ev.type) }).first().click({ timeout: 8000 });
  await page.waitForTimeout(P);
  // start before end: an end before the current start is refused. Each date
  // input opens a calendar popover that would cover the fields below it, so
  // click back into the title to close it.
  await setDate(page, 'planner-event-start-date', ev.start);
  await setDate(page, 'planner-event-end-date', ev.end);
  await page.locator(cy('planner-event-title')).click();
  await page.waitForTimeout(400);
  for (const [h, v] of [['planner-event-start-date', ev.start], ['planner-event-end-date', ev.end]]) {
    const got = await page.locator(cy(h)).inputValue();
    if (got !== v) throw new Error(`${h} reads ${got} after closing the picker, wanted ${v}`);
  }

  if (ev.location) {
    await page.locator(cy('planner-add-location')).click();
    await page.waitForTimeout(P);
    await page.keyboard.type(ev.location.query, { delay: 35 });
    await page.waitForTimeout(2500);
    const opt = page.locator('[role=option]').filter({ hasText: ev.location.match }).first();
    if (!(await opt.count())) throw new Error(`no location suggestion for ${ev.location.query} / ${ev.location.match}`);
    await opt.click();
    await page.waitForTimeout(1000);
  }

  if (ev.accommodation) await addAccommodation(page, ev.accommodation);

  if (ev.attendees) {
    await page.locator(cy('planner-attendees')).click();
    await page.waitForTimeout(1000);
    await page.locator('[role=option]').filter({ hasText: exact(`Group ${GROUP_NAME}`) }).first().click();
    await page.waitForTimeout(600);
    for (const a of ev.attendees) {
      await page.locator('[role=option]').filter({ hasText: exact(a) }).first().click();
      await page.waitForTimeout(500);
    }
    await page.keyboard.press('Escape');
    await page.waitForTimeout(600);
    // A single attendee shows as a bare avatar; two or more add a count.
    const box = page.locator(cy('planner-attendees'));
    const n = (await box.innerText()).trim();
    const avatars = await box.locator('img').count();
    const got = n ? Number(n) : avatars;
    if (got !== ev.attendees.length) throw new Error(`attendees reads "${n}" (${avatars} avatars), wanted ${ev.attendees.length}`);
  }

  if (ev.note) await page.locator(cy('planner-event-notes')).fill(ev.note);

  // Escape above can close the form itself; make sure it's still open
  if (!(await page.locator(cy('planner-save-event')).count())) throw new Error('form closed before save');
  await page.locator(cy('planner-save-event')).click();
  await page.waitForTimeout(2500);
  console.log(`    + ${ev.start}${ev.end !== ev.start ? '→' + ev.end : ''}  ${ev.title}`);
}
