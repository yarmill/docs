# Seed plan: Season Calendar (Planner) — AFC Richmond

The demo data to create in the **Season Calendar (Planner)** for the AFC Richmond group before
shooting the rebuilt Season Calendar page. See [`../demo-cast.md`](../demo-cast.md) for the cast
and the write-scope rule: **Ted Lasso** is the coach, **Jamie Tartt** the athlete (and the
athlete login), **Rebecca Welton** the admin. Field-by-field behaviour is in
[`../../module-notes/season-calendar.md`](../../module-notes/season-calendar.md) — but that spec
was written on a different instance (*National Team / Simpson Lisa*, 2026-06-15), so treat its
event-type list and colours as a guess until AFC Richmond's own picker has been read.

> **PROPOSAL — not seeded.** Nothing below exists in the live app yet. This is a plan to be
> reviewed, then written. The existing season-calendar shots in `_VISUAL-TODOS.md`
> ("Altitude camp — Font Romeu", Lisa's "Family holiday") are retired by this set.

**Reference date: 2026-12-02.** The year wall shows one calendar year, so the plan is for
**2026**. Nothing spills into 2027 (see *Shots it serves* — the empty 2027 wall is useful as is).
If the seed runs much later, shift only the athlete events that are meant to read as
"upcoming" (Jamie's wedding) — the fixture list is history and stays put.

## The scenario

A calendar year in football is two half-seasons with a summer in between, and the wall should
read exactly like that:

- **Jan – May 2026: the 2025/26 run-in.** League matchdays MD20–MD38, three FA Cup ties, a
  short mid-season break in February, the March international break, and a mid-season retest.
  The season ends on **Sun 24 May 2026** — the target date of Jamie's *League appearances* key
  result on the 2025 goal "Finish the season fit".
- **Late May – mid Aug: the summer.** End-of-season screening, five weeks off, pre-season
  testing, ten days of double sessions, a training camp abroad, three friendlies, and a media
  day.
- **Aug – Dec 2026: the first half of 2026/27** (Goals season **"2026"**). MD1–MD18, three
  League Cup ties, two international breaks, the mid-season retest, the Christmas fixtures.

On top of that squad-wide scaffold sit a handful of **athlete-specific events** — Jamie's
ankle rehab and return-to-play test, two international call-ups, Roy's knee reassessment,
Isaac's suspension — and one **event Jamie added himself**: a cousin's wedding the day after
an away game.

**Design rules for the set:**

- **No two squad-wide events share a day.** Overlap rendering is untested (module notes §11),
  so the Entire Group wall has none. Athlete-specific events *do* sit on top of squad events —
  that's deliberate, and it doubles as the overlap test (see *Assumptions*).
- **Type colour does the talking.** No event is recoloured from its type's default; the wall's
  colours *are* the legend.
- **Short titles** (≤ ~22 characters). A matchday is a one-row block; "League · MD14 (A)" is
  about the maximum before it truncates.
- **Generic opponents.** Matchdays are titled by round and venue, not by opponent — no real
  club names baked into figures, and the titles stay short.
- **Fixture dates are illustrative.** They follow the shape of an English season (Saturday
  rounds, midweek cup ties, Boxing Day, a late-August start after the 2026 World Cup) but are
  not the real Premier League or FIFA calendar. Nobody should check them against one.

## Squad-wide events — created with **Entire Group** selected

Created by Ted Lasso. Every one of these appears on every athlete's wall (to verify — see
*Assumptions*) and flows into the Plan.

**Types:** the *Type* column uses descriptive types — *Competition, Training camp, Training,
Vacation, Test, Other*. **The real type list comes from AFC Richmond's live picker**; map each
descriptive type onto it at seeding time (see *Assumptions*, item 1).

**Locations:** home fixtures at **Nelson Road**; tests and training at **Richmond training
ground**; away fixtures left blank (the "(A)" in the title already says it).

### Jan – May 2026 · the 2025/26 run-in

| # | Title | Type | Start | End | Location | Note |
|---|---|---|---|---|---|---|
| S1 | League · MD20 (H) | Competition | Thu 1 Jan 2026 | Thu 1 Jan 2026 | Nelson Road | |
| S2 | League · MD21 (A) | Competition | Wed 7 Jan 2026 | Wed 7 Jan 2026 | | |
| S3 | FA Cup · R3 (H) | Competition | Sat 10 Jan 2026 | Sat 10 Jan 2026 | Nelson Road | |
| S4 | League · MD22 (H) | Competition | Sat 17 Jan 2026 | Sat 17 Jan 2026 | Nelson Road | |
| S5 | League · MD23 (A) | Competition | Sat 24 Jan 2026 | Sat 24 Jan 2026 | | |
| S6 | FA Cup · R4 (A) | Competition | Sat 31 Jan 2026 | Sat 31 Jan 2026 | | |
| S7 | League · MD24 (H) | Competition | Wed 4 Feb 2026 | Wed 4 Feb 2026 | Nelson Road | |
| S8 | League · MD25 (A) | Competition | Sat 7 Feb 2026 | Sat 7 Feb 2026 | | |
| S9 | League · MD26 (H) | Competition | Sat 14 Feb 2026 | Sat 14 Feb 2026 | Nelson Road | |
| S10 | Mid-season break | Vacation | Mon 16 Feb 2026 | Sun 22 Feb 2026 | | Squad off. Back in on Monday 23 Feb. |
| S11 | League · MD27 (A) | Competition | Sat 28 Feb 2026 | Sat 28 Feb 2026 | | |
| S12 | FA Cup · R5 (A) | Competition | Wed 4 Mar 2026 | Wed 4 Mar 2026 | | |
| S13 | League · MD28 (H) | Competition | Sat 7 Mar 2026 | Sat 7 Mar 2026 | Nelson Road | |
| S14 | Mid-season retest | Test | Tue 10 Mar 2026 | Tue 10 Mar 2026 | Richmond training ground | Same protocol as pre-season: CMJ, 10/30 m sprint, Yo-Yo IR1. |
| S15 | League · MD29 (A) | Competition | Sat 14 Mar 2026 | Sat 14 Mar 2026 | | |
| S16 | League · MD30 (H) | Competition | Sat 21 Mar 2026 | Sat 21 Mar 2026 | Nelson Road | |
| S17 | International break | Other | Mon 23 Mar 2026 | Tue 31 Mar 2026 | | No league fixtures. Players not called up train as normal. |
| S18 | League · MD31 (A) | Competition | Sat 4 Apr 2026 | Sat 4 Apr 2026 | | |
| S19 | League · MD32 (H) | Competition | Sat 11 Apr 2026 | Sat 11 Apr 2026 | Nelson Road | |
| S20 | League · MD33 (A) | Competition | Sat 18 Apr 2026 | Sat 18 Apr 2026 | | |
| S21 | League · MD34 (H) | Competition | Sat 25 Apr 2026 | Sat 25 Apr 2026 | Nelson Road | |
| S22 | League · MD35 (A) | Competition | Sat 2 May 2026 | Sat 2 May 2026 | | |
| S23 | League · MD36 (H) | Competition | Sat 9 May 2026 | Sat 9 May 2026 | Nelson Road | |
| S24 | League · MD37 (A) | Competition | Sat 16 May 2026 | Sat 16 May 2026 | | |
| S25 | League · MD38 (H) | Competition | Sun 24 May 2026 | Sun 24 May 2026 | Nelson Road | Final day of 2025/26. |

### May – Aug 2026 · off-season and pre-season

| # | Title | Type | Start | End | Location | Note |
|---|---|---|---|---|---|---|
| S26 | End-of-season screening | Test | Mon 25 May 2026 | Mon 25 May 2026 | Richmond training ground | Body composition and musculoskeletal screen. Off-season programmes handed out. |
| S27 | Off-season | Vacation | Tue 26 May 2026 | Sun 28 Jun 2026 | | Squad on holiday. Individual running programme from week 4. |
| S28 | Pre-season testing | Test | Mon 29 Jun 2026 | Tue 30 Jun 2026 | Richmond training ground | Day 1: body composition, bloods, CMJ. Day 2: 10/30 m sprint, Yo-Yo IR1. Nobody trains before they've tested. |
| S29 | Double sessions | Training | Wed 1 Jul 2026 | Sat 11 Jul 2026 | Richmond training ground | Two sessions a day, Sunday off. |
| **S30** | **Pre-season training camp** | **Training camp** | **Mon 13 Jul 2026** | **Wed 22 Jul 2026** | **Bad Ragaz, Switzerland** | **The rich event — see below.** |
| S31 | Friendly (H) | Competition | Sat 25 Jul 2026 | Sat 25 Jul 2026 | Nelson Road | |
| S32 | Friendly (A) | Competition | Sat 1 Aug 2026 | Sat 1 Aug 2026 | | |
| S33 | Friendly (H) | Competition | Sat 8 Aug 2026 | Sat 8 Aug 2026 | Nelson Road | Last full 90 before the opener. |
| S34 | Media day | Other | Thu 13 Aug 2026 | Thu 13 Aug 2026 | Nelson Road | Squad photo at 10:00 in home kit, then broadcaster interviews. Training in the afternoon. |

### Aug – Dec 2026 · the first half of 2026/27

| # | Title | Type | Start | End | Location | Note |
|---|---|---|---|---|---|---|
| S35 | League · MD1 (H) | Competition | Sat 22 Aug 2026 | Sat 22 Aug 2026 | Nelson Road | Opening day of 2026/27. |
| S36 | League Cup · R2 (A) | Competition | Wed 26 Aug 2026 | Wed 26 Aug 2026 | | |
| S37 | League · MD2 (A) | Competition | Sat 29 Aug 2026 | Sat 29 Aug 2026 | | |
| **S38** | **League · MD3 (H)** | **Competition** | **Sun 6 Sep 2026** | **Sun 6 Sep 2026** | **Nelson Road** | *(no note — bold because Jamie's ankle sprain happens here; see* Coherence*)* |
| S39 | League · MD4 (A) | Competition | Fri 11 Sep 2026 | Fri 11 Sep 2026 | | Friday night, televised. |
| S40 | League Cup · R3 (H) | Competition | Wed 16 Sep 2026 | Wed 16 Sep 2026 | Nelson Road | |
| S41 | League · MD5 (H) | Competition | Sat 19 Sep 2026 | Sat 19 Sep 2026 | Nelson Road | |
| S42 | International break | Other | Mon 21 Sep 2026 | Tue 6 Oct 2026 | | Combined September–October window. No league fixtures. |
| S43 | League · MD6 (A) | Competition | Sat 10 Oct 2026 | Sat 10 Oct 2026 | | |
| S44 | League · MD7 (H) | Competition | Sat 17 Oct 2026 | Sat 17 Oct 2026 | Nelson Road | |
| S45 | League · MD8 (A) | Competition | Sat 24 Oct 2026 | Sat 24 Oct 2026 | | |
| S46 | League Cup · R4 (A) | Competition | Wed 28 Oct 2026 | Wed 28 Oct 2026 | | |
| S47 | League · MD9 (H) | Competition | Sat 31 Oct 2026 | Sat 31 Oct 2026 | Nelson Road | |
| S48 | League · MD10 (A) | Competition | Sat 7 Nov 2026 | Sat 7 Nov 2026 | | |
| S49 | International break | Other | Mon 9 Nov 2026 | Tue 17 Nov 2026 | | No league fixtures. Internationals back in on Wed 18 Nov. |
| S50 | League · MD11 (H) | Competition | Sat 21 Nov 2026 | Sat 21 Nov 2026 | Nelson Road | |
| S51 | Mid-season retest | Test | Tue 24 Nov 2026 | Tue 24 Nov 2026 | Richmond training ground | After the break, so the internationals test with everyone else. Same protocol as pre-season. |
| S52 | League · MD12 (A) | Competition | Sat 28 Nov 2026 | Sat 28 Nov 2026 | | |
| S53 | League · MD13 (H) | Competition | Tue 1 Dec 2026 | Tue 1 Dec 2026 | Nelson Road | |
| S54 | League · MD14 (A) | Competition | Sat 5 Dec 2026 | Sat 5 Dec 2026 | | |
| S55 | League · MD15 (H) | Competition | Sat 12 Dec 2026 | Sat 12 Dec 2026 | Nelson Road | |
| S56 | League · MD16 (A) | Competition | Sat 19 Dec 2026 | Sat 19 Dec 2026 | | |
| S57 | League · MD17 (H) | Competition | Sat 26 Dec 2026 | Sat 26 Dec 2026 | Nelson Road | Boxing Day. |
| S58 | League · MD18 (A) | Competition | Wed 30 Dec 2026 | Wed 30 Dec 2026 | | |

**58 squad-wide events**: 37 league matchdays, 6 cup ties, 3 friendlies, 4 testing days, 3
international breaks, 2 vacations, 1 training block, 1 training camp, 1 media day. Wed 2 Dec
2026 (today) is deliberately empty — see *Notes for seeding*.

### S30 — the rich event (add/edit figure)

The one event with every field filled. It's the subject of the Add-event / Edit-event panel
shot, the type picker, the popover, and the Plan shot.

| Field | Value |
|---|---|
| **Title** | Pre-season training camp |
| **Type** | Training camp *(whatever the live picker calls it)* |
| **Starts** | Mon 13 Jul 2026 |
| **Ends** | Wed 22 Jul 2026 |
| **Location** | Bad Ragaz, Switzerland |
| **Attributes** | *Pre-season* · *Abroad* — **only if** the instance already has those (or similar) attributes configured; see *Assumptions*, item 3. Don't create attributes to fill the shot. |
| **Note** | Fly out Mon 13 Jul from Heathrow, back Wed 22 Jul. Double sessions Tue–Fri, one friendly against a local side on Sat 18 Jul, Sunday afternoon off. Rooming list from the kit room by 1 Jul. Passports to the team manager by 6 Jul. |

The friendly on 18 Jul lives in the note rather than as its own event, so the camp stays one
clean, unbroken amber block (and the wall keeps its no-overlap rule).

## Athlete-specific events — created with the **athlete** selected

The Add-event panel has no participants field; an event's scope follows the GROUP-panel
selection at creation (module notes §4). So each of these is created with that athlete selected
in the GROUP panel, and two athletes on the same call-up are **two separate events**.

### Tartt Jamie — the lead athlete

Two events created by Ted for Jamie, and one Jamie creates himself.

| # | Title | Type | Start | End | Location | Note | Created by |
|---|---|---|---|---|---|---|---|
| J1 | Ankle rehab | Training | Mon 7 Sep 2026 | Thu 1 Oct 2026 | Richmond training ground | Individual programme with the physio. Boot for week one, then pool and bike; running once he's pain-free on stairs. | Ted Lasso |
| J2 | Return-to-play test | Test | Fri 2 Oct 2026 | Fri 2 Oct 2026 | Richmond training ground | Hop tests, change of direction, repeat sprints with the physio. Pass, and he's back in full training on Mon 5 Oct. | Ted Lasso |
| **J3** | **Cousin's wedding** | **Vacation** | **Sun 20 Dec 2026** | **Sun 20 Dec 2026** | **Manchester** | **Driving up straight after the game on Saturday, back for Monday training. Can I do the recovery session on my own on Sunday morning?** | **Jamie Tartt (athlete login)** |

**Why this spread:**

- **J1 + J2 make Jamie's wall visibly different from the squad's** — a long *Training* block
  through September with a test day at its end, sitting on top of MD4, the cup tie and MD5.
  That's the "athlete-specific vs group-wide" figure: same month, two scopes, side by side.
- **J3 is the athlete-created event** — the "athletes add their own events" story, and the
  coach↔athlete communication angle in one line of note: Jamie asks, in the calendar, for the
  Sunday after an away game. It's in the near future relative to 2 Dec, the way an athlete
  would actually use it.
- **Vacation** for the wedding because what he's asking for is time off (the doc term for
  Vacation). If the live list has a better fit (e.g. *Personal*), use it.
- No event duplicates the Medical record; J1 and J2 are the *calendar* side of the same ankle,
  and their dates agree with it (below).

### Obisanya Sam — an international call-up

| # | Title | Type | Start | End | Location | Note |
|---|---|---|---|---|---|---|
| A1 | Nigeria call-up | Competition | Mon 9 Nov 2026 | Tue 17 Nov 2026 | Lagos, Nigeria | Two internationals. Back at the training ground Wed 18 Nov; recovery day first. |

Sits exactly on the squad's November international break (S49) — on Sam's wall the two
overlap, which is the point: the squad has a break, Sam has a trip.

### Rojas Dani — the same window, a separate event

| # | Title | Type | Start | End | Location | Note |
|---|---|---|---|---|---|---|
| A2 | Mexico call-up | Competition | Mon 9 Nov 2026 | Tue 17 Nov 2026 | Mexico City | Two internationals. Back Wed 18 Nov; jet lag plan from the sports science team. |

Same dates as Sam's — two athletes, two events. That's how targeting works with no
participants field, and the docs page can say so with a real example.

### Kent Roy — the knee reassessment

| # | Title | Type | Start | End | Location | Note |
|---|---|---|---|---|---|---|
| A3 | Knee reassessment | Other | Wed 7 Oct 2026 | Wed 7 Oct 2026 | Richmond training ground | With the club doctor, after the break. New return target set here. |

### McAdoo Isaac — a suspension

| # | Title | Type | Start | End | Location | Note |
|---|---|---|---|---|---|---|
| A4 | Suspended | Other | Sat 28 Nov 2026 | Sat 28 Nov 2026 | | One-match ban for accumulated bookings. Trains with the squad as normal. |

Lands on MD12 (S52). Small, sober, and it ties to his failed Goals objective *"Cut out the
cards"*.

### Bumbercatch Moe — squad events only

Deliberately no athlete events, the same as in the Goals and Medical sets: his wall is the
**squad calendar and nothing else**, which is the baseline the athlete-specific figure is
compared against.

### Ted Lasso / Rebecca Welton

No events of their own. Ted creates everything except J3; Rebecca is needed only if the admin
lock turns out to exist (see *Assumptions*, item 9).

## Coherence with the existing AFC Richmond data

| Existing record | This set | How they agree |
|---|---|---|
| Medical: **Jamie — right ankle sprain**, start 6 Sep 2026, activity *Competition*, location *Domestic training environment*, return 4 Oct | **S38** League · MD3 (H), Sun 6 Sep · **J1** rehab 7 Sep – 1 Oct · **J2** return-to-play test Fri 2 Oct | Injured in a home match on the day; rehab starts the next morning; the test lands two days before the expected return, which falls inside the international break (S42) — he's back for MD6 on 10 Oct. |
| Medical: **Dani — groin adductor tightness**, start 11 Sep 2026, activity *Competition*, "returns in weeks with two matches" | **S39** League · MD4 (A), Fri 11 Sep, five days after MD3; S40 cup tie on 16 Sep | A match on the start date, in a two-match week. |
| Medical: **Roy — knee**, overdue since 30 Aug; comment "new target to be set after the break" (written ~20 Sep) | **S42** International break starts Mon 21 Sep · **A3** Knee reassessment Wed 7 Oct, the day after it ends | "The break" in the medical comment is a real event on the wall. |
| Medical: **Sam — tonsillitis**, 18–24 Sep 2026 | S41 MD5 on 19 Sep; his call-up is in **November** (A1), not September | He'd have missed the September window; the call-up is placed where he was fit. |
| Medical: **Isaac — metacarpal fracture**, 14 Feb 2026, activity *Competition* | **S9** League · MD26 (H), Sat 14 Feb | A match on the day. |
| Medical: **Jamie — influenza**, 12–20 Jan 2026 | S4 MD22 on 17 Jan falls inside it | He missed one league game — consistent with 34 of 38 appearances. |
| Goals: **Jamie — "Finish the season fit"** (season 2025), *League appearances* 34 by **24 May 2026** | **S25** League · MD38, Sun 24 May 2026 | The key result's target date is the final matchday. 38 league rounds in the season. |
| Goals: **Sam — "Grow into a leader"**, *Lead the pre-match huddle* 6 by **31 Aug 2026** | S31–S33 friendlies, S35 MD1, S36 League Cup R2, S37 MD2 | Exactly six matches before 31 Aug — the key result is achievable on this calendar. |
| Goals: **Isaac — "Cut out the cards"**, Failed | **A4** Suspended, 28 Nov | The goal's failure has a consequence on the wall. |
| Goals: season **"2026" = 2026/27** | The 2026 wall shows the end of 2025/26 and the first half of 2026/27 | The year wall is a calendar year; the Goals season isn't. Worth one sentence on the docs page. |

## Shots it serves

All coach shots are Ted Lasso's session; wall URLs need the full param set
(`/planner?group=…&athlete=…&week=…`).

1. **Year wall — filled (hero).** Entire Group, year 2026. Twelve columns that read as a
   football year: dense single-day matchdays Jan–May and Aug–Dec, a long green *Off-season*
   block in June, the summer build-up in July, three international breaks, four test days.
2. **Event types in four columns** (zoom, anchor *top*). **May – August** alone holds every
   descriptive type: MD38 (Competition), screening and pre-season testing (Test), Off-season
   (Vacation), Double sessions (Training), the camp (Training camp), friendlies, Media day
   (Other). Doubles as the legend for the type-picker section.
3. **Add / edit event panel.** S30, the training camp, with every field filled. Shoot it as
   *Edit* (open the existing event) rather than *New* — it avoids the create-on-open draft and
   the "✓ Saved" toast becomes optional.
4. **Type picker + colour palette.** Opened from S30, with *Training camp* selected.
5. **Event popover.** Click S30 (or S38) on the wall → title, date range, edit pencil.
6. **Events box / event sets.** Whatever AFC Richmond's Events box lists (see *Assumptions*,
   item 6).
7. **Event in the Plan (locked).** Plan week view for **13–19 Jul 2026** (the camp), or the
   current week **30 Nov – 6 Dec 2026** (MD13 Tue, MD14 Sat) if the camp week has no plan
   content around it.
8. **Group-wide vs athlete-specific.** The **September–October** columns twice: Entire Group
   (MD3, MD4, cup tie, MD5, international break) and Jamie selected (the same, plus *Ankle
   rehab* and *Return-to-play test*). Moe's wall is the control if Entire Group turns out to
   render differently from an athlete's view.
9. **Athlete adds own event.** Jamie's login → New event → *Cousin's wedding*, Vacation, 20 Dec,
   Manchester, note filled.
10. **The coach sees it.** Ted's wall, Jamie selected, **December**: MD14–MD18 and the wedding
    on the Sunday after MD16. The communication-channel claim, demonstrated.
11. **Empty year.** Year selector → **2027**: nothing seeded there, so the empty wall is
    available if the page wants an empty state.

## Notes for seeding

- **Opening "+" creates a draft "New event" on today's date and auto-saves it** (module notes
  §6.2). Wed 2 Dec 2026 is deliberately left empty, so *any* block on 2 Dec after seeding is a
  stray draft — delete it. Check after every session, including Jamie's.
- **Scope = GROUP-panel selection at creation.** Create S1–S58 with **Entire Group** selected;
  J1, J2, A1–A4 with that athlete selected. Getting this wrong silently creates a squad event
  as an athlete event (or the reverse) and is hard to spot on the wall.
- **J3 needs Jamie's own login.** A coach-created "Cousin's wedding" on Jamie's wall would
  defeat the point of shot 9. If the athlete session isn't available, leave J3 out rather than
  fake it.
- **Both date fields default to today** — every event needs STARTS *and* ENDS set; check the
  multi-day ones (S10, S17, S27–S30, S42, S49, J1, A1, A2) span the right days on the wall.
- **Don't recolour anything.** Type default colour only.
- **Don't lock anything** until the lock affordance is confirmed (*Assumptions*, item 9).
- **The Plan fills up too.** Every event flows into all Plan views on its dates, locked. That's
  wanted — the Plan page's figures will show matchdays — but tell whoever shoots the Plan page
  before seeding, so nobody is surprised by 58 locked events.
- **Check the group is empty first.** If AFC Richmond already has Planner events, list them
  before deleting anything — the write scope allows it, but it shouldn't happen blind.
- **58 squad events is a lot to type.** If event sets turn out to be creatable inside AFC
  Richmond, the league fixtures are the obvious candidate for one (and would make shot 6 real);
  otherwise this wants a seed driver like `seed/goals.mjs`, not hand entry.

## Assumptions to verify live

1. **Event types and colours.** The *Type* column is descriptive. The module notes list seven
   types on another instance (*Competition event · Competition · Training camp · Training ·
   Vacation · Test · Other*); AFC Richmond's list may differ. Read the live picker, then map:
   | Descriptive | Used for | If the live list has both *Competition* and *Competition event* |
   |---|---|---|
   | Competition | league, cup, friendlies, call-ups | league + cup → *Competition*; friendlies + call-ups → *Competition event* |
   | Training camp | S30 | — |
   | Training | S29, J1 | — |
   | Vacation | S10, S27, J3 | — |
   | Test | S14, S26, S28, S51, J2 | — |
   | Other | international breaks, media day, A3, A4 | — |
   Then check the hero still has enough colour contrast: if two heavily used types share a hue,
   pick differently rather than recolour.
2. **Location.** Whether the field exists here, and whether it's a map search or free text. If
   it's a map search, *Nelson Road* (fictional) won't resolve — use *Richmond, London* for home
   fixtures and for the training-ground events too.
3. **Attributes.** Whether the attribute picker exists on this instance and what it lists
   (it was empty on the other instance). Use existing attributes on S30 only; creating new ones
   is instance configuration, not demo data. If there are none, the add/edit shot shows the
   empty *Add attributes* control and the docs page marks attributes `[CONFIG]`.
4. **Athlete-created events — who sees them.** Whether Ted sees J3 on Jamie's wall (shot 10
   depends on it), and whether it also shows on the Entire Group wall or on teammates' walls.
5. **Scope rendering.** Whether an athlete's wall shows squad events plus their own (assumed),
   and whether the Entire Group wall shows athlete-specific events too. If Entire Group shows
   everything, shot 8 compares Jamie's wall with **Moe's** instead.
6. **Event sets.** Whether the Events box exists on this instance, what it lists, and whether
   a set can be created and pulled within AFC Richmond. If nothing is there, shot 6 is either
   dropped or kept as an empty panel — decide before shooting.
7. **Overlaps.** How an athlete event renders on days that already carry a squad event (J1 over
   S39–S41, A1/A2 over S49, A4 over S52). If overlaps render badly, move the overlap out of the
   figures (shoot Jamie's December rather than September) — don't change the squad calendar.
8. **Single-day legibility.** Whether a one-day block shows kicker *and* title at the default
   zoom. If titles truncate, zoom figures should feature multi-day blocks (camp, breaks,
   off-season) and the matchday titles may need shortening to "MD14 (A)".
9. **Admin lock.** Not observed in the refreshed UI on the other instance. If Rebecca's login
   shows a lock, S30 is the event to lock for a figure; if not, the page keeps the caveat.
10. **Past dates.** Whether the Planner accepts events dated months in the past (Jan–Nov 2026)
    without complaint — expected, but the whole Jan–May block depends on it.

---

**Executable form:** none yet. A `seed/season-calendar.mjs` literal (and its driver) would
follow the pattern of `seed/goals.mjs` once the type list, location behaviour, and scope
rendering above are confirmed.
