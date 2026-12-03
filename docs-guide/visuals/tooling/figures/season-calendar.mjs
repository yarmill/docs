// Figure spec for the Season calendar page — what compose.mjs turns the raw
// captures in raw/season-calendar/ into.
//
// Same rules as figures/medical.mjs: the whole window or a zoom ANCHORED to one
// of nine positions; `size` is the crop in raw px (captures are 3200×2000).
// Crops and callout anchors were set against the real raws (shot 2026-12-02 on
// the seeded AFC Richmond 2026/27 season), not estimated. Whatever a callout
// says, the MDX `alt` must say too.
export const module = 'season-calendar';

export const FIGURES = {
  // The hero: Entire Group at the default zoom — August 2026 to May 2027, the
  // season the seed is built around. No callouts: the wall is the point, and
  // the page names its parts right under it.
  'wall': { src: 'wall.png', align: 'center', size: [3200, 2000], hero: true },

  // Zoomed in: full titles, the three-lane November international break
  // (squad + two call-ups), and the zoom buttons. Centre crop, 2000 wide —
  // callout cards scale with the figure's width, so a full-window figure
  // would get cards twice the size of the app beside them (same as Medical).
  'wall-in': {
    src: 'wall-in.png', align: 'center', size: [2000, 2000],
    callouts: [
      // Anchored on rows whose leaders cross no other event: the last day of
      // the break (17 Nov, empty across Dec–Feb) and MD16 (19 Dec).
      // No Zoom callout: the tool bar's row has MD27 on it, so its leader
      // would strike through a title. The prose covers zoom.
      { at: [930, 1100], label: 'Overlapping events', sub: 'Sit side by side' },
      { at: [1790, 1261], label: 'Colour', sub: 'Comes from the event type' },
    ],
  },

  // Bottom: a new event with its Type picker open — the team's seven types
  // and their colours. Readable as is; no callouts. The form opens bottom
  // centre, so 'bottom' keeps it in the middle of the figure.
  'new-event-types': { src: 'new-event-types.png', align: 'bottom', size: [2000, 1500] },

  // Bottom: the winter camp, every field filled.
  'event-detail': {
    // 1700 wide: the panel's right edge sits by the crop's, so the leaders
    // cross a sliver of wall instead of a row of matchdays.
    src: 'event-detail.png', align: 'bottom', size: [1700, 1500],
    callouts: [
      { at: [2340, 1211], label: 'Location', sub: 'Picked from a map search' },
      { at: [2340, 1412], label: 'Accommodation', sub: 'Where the squad stays' },
      { at: [1885, 1528], label: 'Attendees', sub: 'The whole group unless you change it' },
    ],
  },

  // Bottom: the Attendees list on a new event, group unticked, one athlete
  // ticked. The form is cancelled after the shot; nothing was saved.
  'attendees': {
    src: 'attendees.png', align: 'bottom', size: [1700, 1200],
    callouts: [
      { at: [2058, 1051], label: 'The group', sub: 'Untick it to clear everyone' },
      { at: [2058, 1442], label: 'One athlete', sub: 'Tick who the event is for' },
    ],
  },

  // Bottom: Display options — type filters and the PDF export.
  'display-options': {
    src: 'display-options.png', align: 'bottom', size: [1700, 900],
    callouts: [
      { at: [2150, 1653], label: 'Event types', sub: 'Click one to hide it' },
      { at: [1850, 1894], label: 'Export to PDF', sub: 'The whole season on one page' },
    ],
  },

  // Top-left: the same matchday in Jamie's Plan, on Saturday's daily goal.
  // Old UI shell on this instance; the crop keeps the athlete list for context.
  'plan-week': {
    src: 'plan-week.png', align: 'top-left', size: [1700, 1560],
    callouts: [
      { at: [930, 1133], label: 'The event', sub: 'On its day, from the Season calendar' },
    ],
  },

  // The whole window from Jamie's own session: the athlete's calendar (no group list,
  // no Entire Group) with the event the athlete added open — editable, and no
  // Attendees field. No callouts; the page says what's missing.
  'athlete-event': { src: 'athlete-event.png', align: 'center', size: [3200, 2000] },
};

// Shot but deliberately NOT published:
// - `wall-out.png` — June to June on one screen, but every title truncates;
//   the default zoom reads better as the hero and the zoomed-in shot carries
//   the zoom.
// - `athlete-wall.png` — the coach's view of Jamie's wall; `athlete-event`
//   shows the same wall from Jamie's own login, which is the stronger story.
// - `athlete-view.png` — Jamie's wall with nothing open; superseded by
//   `athlete-event`.
// - `event-library.png` — the library isn't used by any client yet, so the page
//   leaves it out (module notes §8).
