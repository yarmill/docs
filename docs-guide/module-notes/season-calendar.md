# Module Spec: Season calendar — internal

> Internal specification. NOT published. Source for `site/content/docs/plan/season-calendar.mdx`
> and its figures. Rewritten from scratch on 2026-12-02 from a fresh live pass; the June 2026
> notes (biathlon instance, "Planner", auto-draft on open, GROUP-panel scoping, lock) are
> superseded — several of those behaviours are gone.

## 0. Meta
- **Module:** Season calendar (*Termínovka*). Formerly "Planner" — never use that name.
- **Route:** `/planner/calendar?group={id}[&athlete={id}]&week={yyyy-mm-dd}` — the view starts
  a few months before `week` (`week=2026-09-01` shows August 2026 → May 2027).
- **Nav:** main menu → **Planning** → **Season calendar** (GUI 2.0 shell, light).
- **Roles:** coach (group + athletes), athlete (own calendar).
- **Config-dependence:** event types + colours, attributes, document types; possibly season
  boundaries (see §8).
- **Verified:** 2026-12-02 on **AFC Richmond** (group 14) — coach session Ted Lasso, athlete
  session Jamie Tartt. Seed: `tooling/seed/season-calendar.mjs` (+ `-lib.mjs`); plan:
  [`../visuals/demo-data/season-calendar-afc-richmond.md`](../visuals/demo-data/season-calendar-afc-richmond.md).

## 1. The wall
- Months as **columns**, days as **rows**; each event is a block over its dates, coloured by
  its **type**. Weekend day numbers shaded; today's day + month highlighted (indigo).
- Header: **"Season 2026"** + faint next-season label; 1 January carries a marker,
  "Start of season 2027". On this instance seasons = calendar years.
- **◀ Today ▶** top right (`planner-calendar-prev` / `-today` / `-next`).
- Overlaps: on **Entire Group** they split into **side-by-side lanes** (e.g. squad
  international break + two call-ups = three lanes). On an athlete's wall, short events render
  as inset chips on top of a long block (matchdays over Jamie's rehab).
- Multi-month events render as one block per month column.
- **Floating tool bar** (bottom centre): **New event** `N` (`planner-new-event`) · **Event
  library** (`planner-event-library`) · **Display options** (`planner-display-options`) ·
  zoom **−/+** (`planner-zoom-out` / `-in`).
- **Zoom:** three levels — out (June→June, ~13 months, every row visible, titles truncate) ·
  default (~10 months) · in (4 months, full titles). Resets on page load.
- Clicking an empty day does **not** open a form. Events have a resize handle on their end
  (`planner-calendar-event-resize-zone-end`) — drag-to-resize not exercised.

## 2. The event form (New event / Event detail)
Dark panel, bottom centre. Fields in order, with hooks:

| Label | Hook | Notes |
|---|---|---|
| Title | `planner-event-title` | placeholder "Event title" |
| Type | `planner-event-type` | picker with search ("Change event type…"); default *Competition event* |
| Date | `planner-event-start-date` → `planner-event-end-date` | inputs take ISO via fill; each opens a calendar popover that must be closed; default today → today |
| Location | `planner-add-location` → `planner-location-value` | map search (Google-style suggestions); saved value has a ↗ link |
| Accommodation | `planner-add-accommodation` (house icon, footer) → `planner-accommodation-value` | map search; row appears only once set |
| Attendees | `planner-attendees` | **Entire Group events only**. Checklist: "Group AFC Richmond" row (toggles all) + each athlete; "Change or add attendees…" search. Shows a count + avatars (one attendee = bare avatar) |
| Attributes | `planner-add-attribute` | list empty on AFC Richmond [CONFIG] |
| Note | `planner-event-notes` | textarea |
| (files) | `planner-add-attachment` | `<input type=file>`, aria-label "Attach file" (paperclip) |
| (documents) | `planner-add-document` | "Choose document type" → *Training camp evaluation* (`planner-add-document-training-camp-evaluation`) [CONFIG]; not exercised |

- New: **Cancel `ESC`** · **Create event `CTRL ↵`** (`planner-save-event`). Nothing is saved
  before Create event — **no auto-draft** (the June "stray New event" is gone).
- Open event ("Event detail"): **⋯** (`planner-event-more`) → **Delete event** · ✕
  (`planner-close-form`) · **Cancel `ESC`** · **Save `CTRL ↵`**.
- Delete is immediate, with an **Undo** toast. No confirmation, no native dialog.
- **No lock** anywhere (coach or athlete), no per-event recolour.

## 3. Types (AFC Richmond) [CONFIG]
Competition event (purple) · Competition (orange-red) · Training camp (amber) · Training
(mauve) · Vacation (lime) · Test (blue) · Other (cyan).

## 4. Scope — where an event lives
- **Made on Entire Group** → has **Attendees** (default: whole group). Shows on Entire Group and
  on each attendee's wall only. **Edited only on Entire Group**: from an athlete's wall it opens
  read-only (no inputs) — for the coach too — though ⋯ still lists Delete event.
- **Made on an athlete's wall** (by the coach or the athlete) → **no Attendees**; belongs to
  that athlete; shows on their wall and on Entire Group; editable from either, by coach and
  athlete.

## 5. Athlete view (Jamie Tartt, own session)
- Lands on `/planner/calendar?group=14&athlete=1074…`; sidebar has **no group dropdown, no
  athlete list, no Entire Group**.
- Sees group events they attend + their own (63 of 65 on the demo set).
- Has New event, Event library, Display options, zoom. Form: no Attendees, **no Add
  document**; accommodation + attach file present.
- Group events open read-only (⋯ still lists Delete event — not exercised).

## 6. Plan
Every event appears in the **Plan** (`/plan/week`, classic shell on this instance) **on each of
its days**, as a chip with a calendar icon in the day's *daily goal* field — for its attendees
and on the group's plan, not for other athletes (Jamie's rehab: 7/7 days for Jamie and Entire
Group, 0 for Roy). Not editable there (per the Plan page; not re-tested).

## 7. Display options & export
- **Event types**: one chip per type (`planner-event-type-filter`, `aria-pressed`); click to hide
  that type from the wall, again to show it.
- **Export view → Export to PDF**: downloads `Season calendar - AFC Richmond - 2026.pdf` — the
  season in the header (Jan–Dec 2026 here) on one landscape page, header "Season 2026 · AFC
  Richmond", footer "Export by Yarmill".

## 8. Open questions (asked 2026-12-02)
1. **Event library** ("Events calendar 2024") — what picking an item does. Not clicked (might
   write to the calendar).
2. **Add document** — what it creates; are document types per team?
3. **Lock** — the Master Reference mentioned an admin lock; none found. Removed?
4. **Season boundaries** — configurable per team (e.g. August start for football)?
5. **Attributes** — anything beyond per-team tags?
6. Read-only events still offer **Delete event** in ⋯ — intended?

## 9. Figures (DONE 2026-12-02)
`tooling/capture/season-calendar.mjs` → `figures/season-calendar.mjs` →
`site/public/images/season-calendar/`: wall (hero) · wall-in · new-event-types ·
event-detail · attendees · display-options · plan-week · athlete-event.
