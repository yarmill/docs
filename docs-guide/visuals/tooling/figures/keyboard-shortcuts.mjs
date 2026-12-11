// Figure spec for the Keyboard shortcuts page (/en/get-started/keyboard-shortcuts) —
// what compose.mjs turns raw/keyboard-shortcuts/* into. Raws shot 2026-12-10 on
// AFC Richmond (coach Ted Lasso), Plan week 07/12–13/12/2026, Entire Group.
//
// Same rules as the other specs: whole window or a zoom ANCHORED to one of nine
// positions; `size` is the crop in raw px (captures are 3200×2000); whatever a
// callout says, the MDX `alt` says too.
export const module = 'keyboard-shortcuts';

export const FIGURES = {
  // Bottom: the Season calendar's new-event form with the Location dropdown open —
  // where shortcuts are shown (button labels, a dropdown's search field). Shot
  // 2026-12-11; the form spans x ≈ 1350–2400, y ≈ 1050–1950, so a bottom-anchored
  // 1800×1100 crop holds it with a margin of calendar around it.
  'hints': {
    src: 'hints.png', align: 'bottom', size: [1800, 1100],
    callouts: [
      { at: [2112, 1560], label: 'In a search field', sub: 'L opens this dropdown' },
      { at: [2375, 1882], label: 'On a button', sub: 'Esc cancels, ⌘↵ creates' },
    ],
  },

  // Top right: the Week grid with Wednesday selected by ⌘-click on its header.
  // 1560 wide starts the crop just right of the day cards. Tue/Thu are filled so the selection reads against neighbors; the gray
  // calculated rows (Total Time, Run, Bike…) stay unselected.
  'select-day': {
    src: 'select-day.png', align: 'top-right', size: [1560, 1400],
    callouts: [
      { at: [2322, 340], label: '⌘-click the day', sub: 'Selects every editable cell' },
      // Dot just past the grid's right edge on the Total Time row, so the leader
      // runs through the window margin instead of striking through the totals.
      { at: [3095, 929], label: 'Calculated rows', sub: 'Skipped; they update on their own' },
    ],
  },
};
