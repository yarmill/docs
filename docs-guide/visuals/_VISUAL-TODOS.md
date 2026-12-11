# Visual TODO queue — shot list for the `yarmill-figures` skill

> Built during the live spec-verification pass. Each entry tells a shoot exactly **where to
> go in live Yarmill**, **what state to set up**, **what to capture**, and **how to
> post-process**. Execute with the **`yarmill-figures`** skill and `tooling/` (README there).
>
> Status legend: ☐ todo · ☑ done (image in `site/public/images/<module>/`).
> Crop types map onto the tooling's anchors: **full-window** → `align: 'center'`, whole
> capture · **corner-zoom+callouts** → an edge/corner anchor with `callouts`, `<Frame bleed>`
> on the cut sides · **modal/popover** → anchored where the popover opens, no callouts.
> "Fade" and "callout pills" in older entries are superseded by `demo-cast.md` (no fade;
> indigo cards off the app).
>
> Cast: **AFC Richmond** (Ted Lasso, Jamie Tartt, …) — see
> [`demo-cast.md`](demo-cast.md); writes are allowed **only** in that group. Entries below
> written before 2026-09 still name the old biathlon cast (**National Team** / **Simpson
> Lisa** / Cihlář Adam / Em Krystof / Pe Tomáš); re-cast them to AFC Richmond when shooting.

---

## How each entry is structured
```
### <module> — <shot name>   [crop type]   ☐/☑
- Go to: <live nav path / URL in we.yarmill.com> (role: coach/athlete)
- State: <data/selection/dropdown-open to set before capturing>
- Capture: <which panel/region; what must be visible>
- Callouts (if any): <label → element>, kept horizontal, non-overlapping, short sub-lines
- Post-process: <crop type; backdrop; which edges real vs cut; fade; framing>
- Lands in: images/<module>/<file>.png  →  used by en/<path>.mdx
```

---
<!-- entries appended per module during live verification -->

## season-calendar — DONE (2026-12-02)
> Shot on the live app from the seeded AFC Richmond 2026/27 season, coach **Ted Lasso** and
> athlete **Jamie Tartt** (the athlete's own event created from the athlete's session). The June plan on the
> National Team / Simpson Lisa cast (year-wall, auto-draft toast, recolor palette, Events
> box) is retired. Re-shootable end to end: `tooling/seed/season-calendar.mjs` +
> `seed/season-calendar-lib.mjs` (data; `seedOwn()` for the athlete's event) ·
> `capture/season-calendar.mjs` · `figures/season-calendar.mjs`.
> Seed plan: [`demo-data/season-calendar-afc-richmond.md`](demo-data/season-calendar-afc-richmond.md).

- ☑ `wall` — Entire Group, default zoom, whole window, **hero** (`variant="marketing"`)
- ☑ `wall-in` — zoomed in, `center` 2000 wide, 2 callouts, `bleed="left right"`
- ☑ `new-event-types` — the Type picker on a new event, `bottom`, `bleed="left right top"`
- ☑ `event-detail` — the winter camp, `bottom` 1700 wide, 3 callouts
- ☑ `attendees` — one athlete ticked, `bottom` 1700 wide, 2 callouts
- ☑ `display-options` — type chips + Export to PDF, `bottom` 1700 wide, 2 callouts
- ☑ `plan-week` — MD15 on Saturday in Jamie's Plan, `top-left`, 1 callout, `bleed="right bottom"`
- ☑ `athlete-event` — Jamie's own session, the athlete's own event open, whole window
- Captured but not published: `wall-out`, `athlete-wall`, `athlete-view`, `event-library`
  (reasons in the footer of `figures/season-calendar.mjs`).

## medical — RE-SHOT (2026-12-07)
> Status moved into its own **Status log** (12/2026), so the set was re-shot on re-based demo
> data (today = 2026-12-07; the hero is now Jamie's **right hamstring strain**, the ankle sprain
> is closed). New figure `status-log` (top-right crop of the hero, 3 callouts). The diagnosis
> search now types "hamstring strain" and has 2 callouts (Side dropped — its leader would
> strike through Cancel/Add). `help.png` (the ? menu) is captured, not published.
> ☐ `athlete-view` still from 2026-09 — re-shoot with Jamie's session.

## medical — DONE (2026-09-21)
> Shot on the live app from the seeded AFC Richmond data, coach **Ted Lasso** and athlete
> **Jamie Tartt**. The old rendered mockups on the retired National Team / Simpson Lisa cast
> are gone. Re-shootable end to end: `tooling/seed/medical.mjs` + `seed/medical-lib.mjs`
> (data) · `capture/medical.mjs` (click paths; `RECON=1` dumps the hooks) ·
> `figures/medical.mjs` (anchors, crops, callouts — all measured against the real raws).
> Seed plan: [`demo-data/medical-afc-richmond.md`](demo-data/medical-afc-richmond.md).

- ☑ `record` — the filled ankle-sprain record, whole window, **hero** (`variant="marketing"`)
- ☑ `overview` — Entire Group (DARK), `top` crop, `bleed="bottom"`
- ☑ `quick-entry` — the New entry modal, `bottom-right`, 3 callouts, `bleed="left top"`
- ☑ `diagnosis-picker` — the OSIICS search mid-query, `right`, 3 callouts, `bleed="left"`
- ☑ `record-list` — Jamie's Open (2) / Closed (4), `left`, `bleed="right"`
- ☑ `athlete-view` — Jamie's own session, whole window
- Captured but not published: `new-record`, `create-picker`, `circumstances-picker` (reasons
  in the footer of `figures/medical.mjs`).

## attendance
> Classic light top-nav UI — **render later**, all shots ☐. Live-verified 2026-06-15 on the
> National Team (empty plan → all days "Free"). Shots that need a populated-plan group to set
> up are flagged **BLOCKED**.

### attendance — Week-view grid   [full-window]   ☐
- Go to: `/attendance/week?group=…&week=…&athlete=…` (top-nav **ATTENDANCE**) (role: coach)
- State: Week view active; a week range in the navigator; one row per athlete. Ideally a
  populated week (present/excused/unexcused mix); current demo shows all "Free", totals "-".
- Capture: full top bar + grid — Week|Season toggle, date-range navigator, day columns, totals.
- Callouts: "Week | Season toggle" → toggle · "step weeks" → navigator · "day cell = state
  control" → a day cell · "present / missed / %" → totals columns
- Post-process: full-window; classic UI; traffic lights; no fade.
- Lands in: images/attendance/week-grid.png  →  used by en/reality/attendance.mdx

### attendance — Day cell states (Free + marked)   [corner-zoom+callouts]   ☐
- Go to: `/attendance/week`, hover a day cell (role: coach)
- State: hover a "Free" cell → coffee-cup icon + "Free" tooltip. Ideally also a marked day.
- Capture: zoomed corner of the grid around one or two day cells + their tooltip.
- Callouts: "Free (rest day)" → coffee-cup cell · (when available) "present / excused / unexcused"
- Post-process: corner-zoom; bleed left+bottom; fade; horizontal callout pills.
- Lands in: images/attendance/day-states.png  →  used by en/reality/attendance.mdx

### attendance — Day editor (AM/PM marking)   [modal/popover]   ☐ **BLOCKED: needs populated plan**
- Go to: `/attendance/week`, click a day cell on a **planned** training day (role: coach)
- State: one athlete's day — morning present, afternoon excused. (Not reachable on Free days.)
- Capture: the present/off/excused/unexcused editor with its AM/PM split.
- Callouts: "morning slot" / "afternoon slot" → the two slots · "four states" → the picker
- Post-process: modal/popover; dark overlay; self-contained.
- Lands in: images/attendance/day-editor.png  →  used by en/reality/attendance.mdx

### attendance — Season view   [full-window]   ☐
- Go to: `/attendance/season` (Week|Season → Season) (role: coach)
- State: Season view; year selector at 2026; Jan–Dec columns + totals. Ideally a season with
  marks (else totals show 0 / 0 / "-").
- Capture: full top bar + grid — Week|Season toggle, year selector, Jan–Dec columns, totals.
- Callouts: "year selector" → dropdown · "month-by-month" → Jan–Dec columns · "present / missed / %" → totals
- Post-process: full-window; classic UI; traffic lights; no fade.
- Lands in: images/attendance/season-grid.png  →  used by en/reality/attendance.mdx

### attendance — Export menu   [modal/popover]   ☐
- Go to: `/attendance/week`, click the export pill (download icon + chevron) (role: coach)
- State: export dropdown open — shows "Monthly export to XLSX" item; button labeled "Export to PDF".
- Capture: the export pill + open dropdown menu.
- Callouts: "Export to PDF" → button · "Monthly export to XLSX" → menu item
- Post-process: corner-zoom or modal/popover; fade; horizontal callout pills.
- Lands in: images/attendance/export-menu.png  →  used by en/reality/attendance.mdx

### attendance — Copy plan (from Attendance)   [modal/popover]   ☐ **BLOCKED: needs populated plan**
- Go to: `/attendance/week`, **Copy plan** button (top-right, magenta) (role: coach)
  (TODO(verify) whether this button appears in this view.)
- State: Copy plan dialog with present-only athletes selected. (Needs a populated plan + marks.)
- Capture: the Copy plan dialog.
- Callouts: "present athletes only" → athlete selection · "whole day" → scope note
- Post-process: modal/popover; dark overlay; self-contained.
- Lands in: images/attendance/copy-plan.png  →  used by en/reality/attendance.mdx

## wellness-questionnaire
> Live-verified 2026-06-15 (clean coach session, coach *Bart Simpson*, group *National Team*,
> athlete *Em Krystof* with rich daily data). The coach record table is **classic light top-nav
> UI — render later**; the **input-form wizard is a PRIORITY new-GUI render target** (the clean
> new-design form the team wants imaged). Coach view route: `/evidence/wellness?group={id}&athlete={id}`.

### wellness-questionnaire — Coach record table   [full-window]   ☐ **classic UI — render later**
- Go to: `/evidence/wellness?group=12&athlete=4` (top-nav **OTHER → Wellness questionnaire**;
  athlete via the left group panel) (role: coach)
- State: Em Krystof selected, several days of records filled — Date · Sleep · Stress · Mood ·
  Soreness · Fatigue · Notes. Renders light.
- Capture: full window — title "Wellness questionnaire", top-right **share-link icon** + magenta
  **New record**, the table with funnel-filterable headers and per-row edit/delete.
- Callouts: "New record → wizard" → button · "share link" → chain icon · "one row = one day" → a
  row · "edit / delete" → per-row pencil/trash · "filter a column" → a funnel header
- Post-process: full-window; classic UI; traffic lights; no fade.
- Lands in: images/wellness/coach-table.png  →  used by en/reality/wellness-questionnaire.mdx

### wellness-questionnaire — Input-form wizard (Sleep step)   [full-window]   ☐ **new GUI — PRIORITY**
- Go to: `/evidence/wellness?group=12&athlete=4`, click **New record**, then **Continue** from
  the Date step to the **Sleep** step (role: coach; same wizard athletes fill themselves)
- State: the Sleep step of the 7-step wizard — breadcrumb "Wellness questionnaire > Em Krystof",
  green progress bar, question **"How did you sleep today?"**, the 5 option rows (1 Excellent ·
  2 Good sleep · 3 Neutral · 4 Bad sleep · 5 Very bad sleep), Back/Continue bottom bar. Light.
  Note: not auto-save — don't leave a stray draft; close via "Yes, close" if abandoning.
- Capture: the full window — breadcrumb + green progress bar at top, the question + 5 large
  tappable option rows (number badge + label), the Back/Continue bar at the bottom.
- Callouts: "green progress bar" → bar · "one question per step" → the question · "tap an option
  (number + label)" → an option row · "Back / Continue (↵ Enter)" → bottom bar
- Post-process: clean full-window new-GUI shot; light GUI 2.0 shell; traffic lights; no fade.
- Lands in: images/wellness/input-wizard.png  →  used by en/reality/wellness-questionnaire.mdx

## biathlon — ibu-id
> Queued 2026-07-15 for the new `en/sport-specific/biathlon/ibu-id` page. The Yarmill shot can
> reuse the customer screenshot supplied in chat (Biathlon Canada, athlete "Burke Gavin" —
> anonymize/replace with sandbox data before publishing). The biathlonworld.com flow was
> live-verified in-browser 2026-07-15 (env network policy now allows the domain); **raw
> reference captures** are committed in `docs-guide/visuals/reference/biathlon-ibu-id/`
> (search page + Davidova profile, 1440×900). Note for capture: headless page screenshots have
> no address bar — the URL-bar visual needs the framed-browser-chrome treatment from
> `yarmill-screenshot` (Safari chrome shows the URL). Chromium quirk in the docs env: launch
> with `--ssl-version-max=tls1.2` + `proxy: {server: process.env.HTTPS_PROXY}` or TLS resets.

### ibu-id — IBU ID field in Personal information   [corner-zoom+callouts]   ☐ (a design-style mockup was produced 2026-07-15 but removed from the page per Tomas — wait for a live capture from a biathlon instance; regenerate via the compositor if a mockup is ever wanted again)
- Go to: `/evidence/basicGlobalEvidence?group=…&athlete=…` (top-nav **OTHER → Athlete
  profiles**) (role: coach) — a biathlon instance that configures the IBU ID field
- State: an athlete's card with **Personal information** open and **IBU ID** filled
  (e.g. `BTCZE20301199701`); sandbox athlete, no real personal data visible.
- Capture: the lower part of the Personal information panel around the IBU ID row + pencil.
- Callouts: "IBU ID" → the row · "edit in place" → the pencil
- Post-process: corner-zoom; bleed left+bottom; fade; horizontal callout pills.
- Lands in: images/biathlon/ibu-id-field.png  →  used by en/sport-specific/biathlon/ibu-id.mdx (hero)

### ibu-id — biathlonworld.com athlete URL   [full-window+callout]   ☑ (2026-07-15 — real capture framed in drawn browser chrome with the URL + ID highlighted; also produced a sibling search-page shot → images/biathlon/ibu-id-search.png, embedded in the page. Restyled same day per Tomas — final style is **bottom-docked window**: both top corners rounded and visible, site top menu in frame, bottom edge cut flush with the canvas (no bottom rounding) so the partially-captured page reads as continuing below. Compositor sources: `docs-guide/visuals/reference/biathlon-ibu-id/compositor/` — render via `node render.js field url search` with playwright + the raw captures one level up)
- Go to: `https://www.biathlonworld.com/athlete/davidova-marketa/BTCZE20301199701` (public web)
- State: Marketa Davidova's IBU athlete profile loaded; browser address bar visible.
- Capture: top of the page including the address bar with the full URL.
- Callouts: "the IBU ID — the part after the last slash" → the `BTCZE20301199701` URL segment
- Post-process: corner-zoom on the address bar; fade; horizontal callout pill.
- Lands in: images/biathlon/ibu-id-url.png  →  used by en/sport-specific/biathlon/ibu-id.mdx

### ibu-id — lookup flow video   [motion]   ☑ (2026-07-15 — published cut embedded on the page)
- **Published** → `images/biathlon/ibu-id-flow.mp4` (28 s, 1512×950, +faststart) + poster
  `ibu-id-flow-poster.jpg`: home → **BIATHLETES** → type "Davidova" in the search field →
  profile → click the address bar (URL selects) → double-click the last segment (IBU ID
  selects) → cut-to-zoom on the selected ID. Cookie + notification banners suppressed in-flow.
- How it was made: headed Chromium on Xvfb `:99`, recorded via ffmpeg x11grab; page driven by
  Playwright, address-bar interaction via real X clicks (xdotool); trim + end-zoom in ffmpeg —
  script + raw take: `reference/biathlon-ibu-id/record-headed.js`, `ibu-lookup-with-urlbar.mp4`
  (needs the env TLS quirk from the section note).
- Possible future extension: append the Yarmill half — pasting the ID into the card's pencil
  editor — once a biathlon instance is walkable.

### api-reference — how Yarmill identifies a record   [schematic]   ☐
- Not a screenshot: a hand-authored schematic (biathlon shooting-syntax style) showing the
  composite key — a source row (`originId: 12345`) plus its `originType: lactateTest` combining
  into the identity Yarmill matches on, and a second row with the same `originId` under a
  different `originType` resolving to a *different* record.
- Why schematic, not a capture: this is structure, not a screen — nothing in the product UI
  shows it, and a diagram won't drift as the service ships.
- Labels: "your system's id" → originId · "the data type" → originType · "same id, different
  type = different record" → the contrasting pair.
- Lands in: images/api-reference/record-identity.png  →  used by
  en/api-reference/upload-data.mdx (in "How Yarmill identifies a record")

### api-reference — the two-step file flow   [schematic]   ☐ (blocked)
- A three-box flow: your system → **ms-filestorage** (upload the file, receive the descriptor)
  → **ingest `/api/data/files`** (register the descriptor + source object). Emphasis that the
  file stream never touches the Ingest API.
- **Blocked** on the same gap as the page itself: step 1's endpoint/auth is undocumented, so the
  first box can't be labeled accurately yet. Draw it once that's confirmed.
- Lands in: images/api-reference/file-flow.png  →  used by
  en/api-reference/register-a-file.mdx (hero)
## Phone + keyboard shortcuts pages (migrated from the Notion "Tipy a Triky" page)
> Web-app shots: AFC Richmond, coach Ted Lasso, via `yarmill-figures`. Phone recordings need a
> real device (iOS Safari / Android Chrome); motion follows the `yarmill-visuals` brief.

### yarmill-on-your-phone — iPhone steps   [composition]   ☑ (shot 2026-12-11)
- State: five iOS Simulator frames from the install recording in one row — ☰ menu button, Share,
  View More, Add to Home Screen (sheet at rest, 37.2 s — later frames show the row pressed), Add —
  each control ringed in brand indigo (stroke only, no halo) and numbered 1–5; badges sit clear of
  every tap target. Rings measured from the pixels with `tooling/measure-sim-targets.py`, spec in
  `figures/yarmill-on-your-phone/steps-iphone.json` →
  `node compose-sim-phones.mjs steps yarmill-on-your-phone steps-iphone figures/yarmill-on-your-phone/steps-iphone.json --publish`.
- Lands in: images/yarmill-on-your-phone/steps-iphone.png  →  before the iPhone steps in en/get-started/yarmill-on-your-phone.mdx

### yarmill-on-your-phone — Hero   [composition]   ☑ (shot 2026-12-11)
- State: two iPhones side by side (no overlap) from the home-screen web app on the iOS Simulator
  (Jamie Tartt): Goals (top half) + Yollanda answering "How's my progress on my strength goal?"
  (bottom half: Off track, key-result table), in Apple's iPhone 18 Pro bezel from the iOS 27
  Figma kit (`tooling/assets/`). Earlier: drawn status bar, drawn body, single phone, overlap,
  and the weak "When is our next match?" answer were rejected. raw/…/sim-goals.png +
  sim-yollanda-strength.png →
  `node compose-sim-phones.mjs hero yarmill-on-your-phone phones-goals-yollanda sim-goals sim-yollanda-strength --publish`.
- Lands in: images/yarmill-on-your-phone/phones-goals-yollanda.png  →  used by en/get-started/yarmill-on-your-phone.mdx

### yarmill-on-your-phone — Install on iPhone   [motion: GIF/MP4]   ☑ (recorded 2026-12-11)
- iOS Simulator (iPhone 18 Pro, iOS 27.2), Jamie Tartt, already signed in in Safari: home
  screen → Safari (blank start page) → type "yarmill" → Season calendar from history → ☰ →
  Share → View More → Add to Home Screen → Add → icon on the home screen (held ~2 s).
  `simctl status_bar override --time 9:41`, `recordVideo`, waits cut (and a 1-frame menu flash
  during load), Apple's "iPhone 18 Pro - Black - Portrait" bezel from the iOS and iPadOS 27 Figma kit (`tooling/assets/`), composited by `tooling/sim-frame.sh` into a transparent video with its shadow baked in (HEVC+alpha .mov for Safari, VP9+alpha .webm for the rest) — no CSS mask or filter. Branded cover + end card: `node sim-card.mjs out/yarmill-on-your-phone/card-cover.png cover "Yarmill on your home screen"` and `… card-end.png end "Open it like any app"`, passed as `COVER=… END=… PULSE="21.85:610:399"` (icon pulse) to `sim-frame.sh`; 28.4 s, poster = cover. Tap markers (`sim-frame.sh` 5th arg) at `1.85:281:1443 2.75:340:1465 6.47:390:575 11.2:205:1465 13.33:302:743 15.57:596:1398 17.73:278:1143 20.63:634:180`. Safari's launch zoom (5.5–6.4 s) is cut: segments `3.5:5.45 6.5:6.9 9.6:11.0 13.6:15.8 17.9:20.6 20.9:23.0 24.8:27.0 29.8:32.0 36.2:38.4 40.1:43.0 46.3:47.8` of sim3.mp4.
- Lands in: images/yarmill-on-your-phone/add-to-home-screen-iphone.{mov,webm} + -poster.png  →  used by en/get-started/yarmill-on-your-phone.mdx

### yarmill-on-your-phone — Install on Android   [motion + steps]   ☑ (2026-12-11, Android Emulator)
- Flow (Chrome 158): ⋮ → Install and create shortcut → Install → Install (dialog) → the icon on its own home-screen page. Chrome must be signed in to a Google account (Play) to install a real app (WebAPK, clean icon); without one it falls back to a Chrome-badged shortcut.
- Device: Android Emulator AVD "yarmill-pixel" (pixel_10_pro, Android 16 Play image, 1280×2856), status bar in demo mode (09:41, full battery and Wi-Fi). Recorded with `adb emu screenrecord start --time-limit 40 take.webm`; Jamie Tartt, AFC Richmond, Season calendar. Raws: `tooling/raw/yarmill-on-your-phone/and-step-*.png`.
- Frame: "Pixel 10 Pro/Moonstone" from the BRIX Templates "Google Pixel 10 Pro Free Mockups" Figma Community file (node 896:10457), exported at 1.4562× so the screen opening is 1280×2857 at 63,64; background removed, screen cut out (`tooling/assets/pixel-10-pro-moonstone.png` + `pixel-10-pro-screen-mask.png`).
- Steps picture: `node compose-sim-phones.mjs steps yarmill-on-your-phone steps-android figures/yarmill-on-your-phone/steps-android.json` (`"device": "pixel-10-pro"`).
- Video: `DEVICE=pixel COVER=out/…/card-cover-android.png END=out/…/card-end-android.png PULSE="16.0:196:322" bash sim-frame.sh take.webm add-to-home-screen-android "0:2.35 2.75:15.3 20.05:24.6" 0.8 "2.15:788:2364 5.2:1208:240 7.2:900:2409 9.5:640:2400 11.7:1068:1787"` (taps and pulse in device px; Chrome's launch zoom and the install wait cut).
- Lands in: images/yarmill-on-your-phone/steps-android.png + add-to-home-screen-android.{mov,webm} + -poster.png  →  used by en/get-started/yarmill-on-your-phone.mdx

### keyboard-shortcuts — Quick menu (⌘K)   [dropped]
- Shot 2026-12-11, then removed when the page became a cheat sheet (no hero).

### keyboard-shortcuts — Where shortcuts are shown   [still]   ☑ (shot 2026-12-11)
- State: Season calendar new-event form, Event type dropdown open — the T hint in its search
  field, Create event ⌘↵ on the button. Full window width, no callouts. Canceled, never saved.
- Spec ready: ONLY=hints node capture.mjs keyboard-shortcuts (needs a Ted Lasso session).
- Lands in: images/keyboard-shortcuts/hints.png  →  used by en/get-started/keyboard-shortcuts.mdx

### keyboard-shortcuts — Emoji picker   [dropped]
- The picker is macOS UI, not Yarmill — the headless capture can't show it, and the text
  carries the shortcut on its own. Figure removed from the page.

### keyboard-shortcuts — ⌘-click to clear a day   [still]   ☑
- Shot 2026-12-10: Entire Group week grid, Wednesday selected by ⌘-click (Total Time / Run
  skipped), two callouts. Scratch values typed and cleared in the same capture run.
- Lands in: images/keyboard-shortcuts/select-day.png  →  used by en/plan/plan.mdx (next to the ⌘-click Tip;
  moved there when the shortcuts page became a cheat sheet, 12/2026)
