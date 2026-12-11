// Figure spec for the Keyboard shortcuts page (/en/get-started/keyboard-shortcuts) —
// what compose.mjs turns raw/keyboard-shortcuts/* into. Raws shot 2026-12-10 on
// AFC Richmond (coach Ted Lasso), Plan week 07/12–13/12/2026, Entire Group.
//
// Same rules as the other specs: whole window or a zoom ANCHORED to one of nine
// positions; `size` is the crop in raw px (captures are 3200×2000); whatever a
// callout says, the MDX `alt` says too.
export const module = 'keyboard-shortcuts';

export const FIGURES = {
  // Bottom, FULL WIDTH: the Season calendar's new-event form with the Event type
  // dropdown open — where shortcuts are shown (button labels, a dropdown's search
  // field). Full width on purpose: the form opens near the middle of the window,
  // and a narrower crop made it look docked to the right (rejected 12/2026).
  // Callout anchors are set against the raw once it's shot.
  'hints': { src: 'hints.png', align: 'bottom', size: [3200, 1150] },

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
