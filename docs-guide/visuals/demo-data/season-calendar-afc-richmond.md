# Seed plan: Season calendar — AFC Richmond

The demo data behind the Season calendar page's figures. **Seeded 2026-12-02** on the live app
(group 14), coach **Ted Lasso**, athlete **Jamie Tartt** — see [`../demo-cast.md`](../demo-cast.md)
for the cast and the write scope. The data itself lives in
[`../tooling/seed/season-calendar.mjs`](../tooling/seed/season-calendar.mjs); the tables below
are generated from it. Product behaviour: [`../../module-notes/season-calendar.md`](../../module-notes/season-calendar.md).

```
node seed.mjs season-calendar            # squad + athlete events (coach session)
node -e "import('./seed/season-calendar-lib.mjs').then(m => m.seedOwn())"
                                         # Jamie's own event (session-jamie.json)
```

The wipe removes only events whose **title is in the seed** — anything else on the wall is left
alone. Re-running is safe.

## The scenario

**The 2026/27 football season, August 2026 to May 2027** — exactly what the wall shows by
default when opened on 2 December 2026 (`week=2026-09-01`). Pre-season camp in Switzerland,
two friendlies, 38 league matchdays (Saturdays, with a Sunday, a Friday and the festive
midweek fixtures), six cup ties, three international breaks, Christmas days off, a winter camp
in Marbella between the FA Cup tie and the next league match, testing at the start, middle and
end, then the summer break.

**Rules for the set**

- **Generic titles** — matchdays by round and venue ("League · MD15 (H)"), never by opponent.
  Dates follow the shape of an English season; they are not the real fixture list.
- **Squad events never share a day**, so overlaps on the wall are deliberate: athlete events
  on top of squad events (Jamie's rehab over September's matchdays; the call-ups on the
  November break).
- **Type colour does the talking** — every type the team has is used at least once.
- **Locations are real places**, because the field is a map search.

**Coherence with the Medical seed:** Jamie's ankle sprain happens at MD3 (Sun 6 Sep, home);
the rehab and return-to-play test follow it. Dani's adductor is MD4 (Fri 11 Sep). Roy's knee
reassessment is the day after the October break. Isaac's suspension is MD13 (28 Nov).

## Squad events — 58, created on Entire Group (whole group attending)

| Title | Type | Dates | Location |
|---|---|---|---|
| Pre-season training camp | Training camp | Sat, 1 Aug 2026 → Fri, 7 Aug 2026 | Bad Ragaz |
| Friendly (H) | Competition | Sat, 8 Aug 2026 |  |
| Pre-season testing | Test | Mon, 10 Aug 2026 |  |
| Double sessions | Training | Tue, 11 Aug 2026 → Fri, 14 Aug 2026 |  |
| Friendly (A) | Competition | Sat, 15 Aug 2026 |  |
| Media day | Other | Thu, 20 Aug 2026 |  |
| League · MD1 (H) | Competition | Sat, 22 Aug 2026 |  |
| League Cup · R2 (A) | Competition event | Wed, 26 Aug 2026 |  |
| League · MD2 (A) | Competition | Sat, 29 Aug 2026 |  |
| League · MD3 (H) | Competition | Sun, 6 Sept 2026 |  |
| League · MD4 (A) | Competition | Fri, 11 Sept 2026 |  |
| League · MD5 (H) | Competition | Sat, 19 Sept 2026 |  |
| League Cup · R3 (H) | Competition event | Wed, 23 Sept 2026 |  |
| League · MD6 (A) | Competition | Sat, 26 Sept 2026 |  |
| International break | Other | Mon, 28 Sept 2026 → Tue, 6 Oct 2026 |  |
| League · MD7 (H) | Competition | Sat, 10 Oct 2026 |  |
| League · MD8 (A) | Competition | Sat, 17 Oct 2026 |  |
| League · MD9 (H) | Competition | Sat, 24 Oct 2026 |  |
| League Cup · R4 (A) | Competition event | Wed, 28 Oct 2026 |  |
| League · MD10 (A) | Competition | Sat, 31 Oct 2026 |  |
| League · MD11 (H) | Competition | Sat, 7 Nov 2026 |  |
| International break | Other | Mon, 9 Nov 2026 → Tue, 17 Nov 2026 |  |
| League · MD12 (A) | Competition | Sat, 21 Nov 2026 |  |
| League · MD13 (H) | Competition | Sat, 28 Nov 2026 |  |
| League · MD14 (A) | Competition | Sat, 5 Dec 2026 |  |
| League · MD15 (H) | Competition | Sat, 12 Dec 2026 |  |
| League Cup · QF (H) | Competition event | Wed, 16 Dec 2026 |  |
| League · MD16 (A) | Competition | Sat, 19 Dec 2026 |  |
| Squad days off | Vacation | Thu, 24 Dec 2026 → Fri, 25 Dec 2026 |  |
| League · MD17 (H) | Competition | Sat, 26 Dec 2026 |  |
| League · MD18 (A) | Competition | Wed, 30 Dec 2026 |  |
| League · MD19 (H) | Competition | Fri, 1 Jan 2027 |  |
| FA Cup · R3 (H) | Competition event | Wed, 6 Jan 2027 |  |
| League · MD20 (A) | Competition | Sat, 9 Jan 2027 |  |
| Winter training camp | Training camp | Mon, 11 Jan 2027 → Fri, 15 Jan 2027 | Marbella · stay: Marbella Club Hotel |
| League · MD21 (H) | Competition | Sat, 16 Jan 2027 |  |
| League · MD22 (A) | Competition | Sat, 23 Jan 2027 |  |
| League · MD23 (H) | Competition | Sat, 30 Jan 2027 |  |
| Mid-season retest | Test | Mon, 1 Feb 2027 |  |
| League · MD24 (A) | Competition | Sat, 6 Feb 2027 |  |
| FA Cup · R4 (A) | Competition event | Wed, 10 Feb 2027 |  |
| League · MD25 (H) | Competition | Sat, 13 Feb 2027 |  |
| League · MD26 (A) | Competition | Sat, 20 Feb 2027 |  |
| League · MD27 (H) | Competition | Sat, 27 Feb 2027 |  |
| League · MD28 (A) | Competition | Sat, 6 Mar 2027 |  |
| League · MD29 (H) | Competition | Sat, 13 Mar 2027 |  |
| League · MD30 (A) | Competition | Sat, 20 Mar 2027 |  |
| International break | Other | Mon, 22 Mar 2027 → Tue, 30 Mar 2027 |  |
| League · MD31 (H) | Competition | Sat, 3 Apr 2027 |  |
| League · MD32 (A) | Competition | Sat, 10 Apr 2027 |  |
| League · MD33 (H) | Competition | Sat, 17 Apr 2027 |  |
| League · MD34 (A) | Competition | Sat, 24 Apr 2027 |  |
| League · MD35 (H) | Competition | Sat, 1 May 2027 |  |
| League · MD36 (A) | Competition | Sat, 8 May 2027 |  |
| League · MD37 (H) | Competition | Sat, 15 May 2027 |  |
| League · MD38 (A) | Competition | Sat, 22 May 2027 |  |
| End-of-season screening | Test | Tue, 25 May 2027 |  |
| Summer break | Vacation | Wed, 26 May 2027 → Sun, 27 Jun 2027 |  |

The **Winter training camp** is the rich event (every field filled — the event-detail figure).

## Athlete events — created on Entire Group, Attendees narrowed to one athlete

| Athlete | Title | Type | Dates |
|---|---|---|---|
| Tartt Jamie | Ankle rehab | Training | Mon, 7 Sept 2026 → Thu, 1 Oct 2026 |
| Tartt Jamie | Return-to-play test | Test | Fri, 2 Oct 2026 |
| Kent Roy | Knee reassessment | Test | Wed, 7 Oct 2026 |
| Obisanya Sam | Nigeria call-up | Other | Mon, 9 Nov 2026 → Tue, 17 Nov 2026 |
| Rojas Dani | Mexico call-up | Other | Mon, 9 Nov 2026 → Tue, 17 Nov 2026 |
| McAdoo Isaac | Suspended | Other | Sat, 28 Nov 2026 |

## The athlete's own event — created from Jamie's session

| Athlete | Title | Type | Dates | Location |
|---|---|---|---|---|
| Tartt Jamie | Cousin's wedding | Vacation | Sun, 20 Dec 2026 | Manchester |

The note asks the coach a question ("Can I do the recovery session on my own Sunday
morning?") — the coach↔athlete angle in one line.
