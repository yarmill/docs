// Demo data for AFC Richmond — Season calendar. Generated, then reviewed by hand;
// the reasoning is in docs-guide/visuals/demo-data/season-calendar-afc-richmond.md.
//
// The 2026/27 season, August 2026 to May 2027 — the stretch the wall shows by
// default ("Today" puts the current month fifth, August first). Seasons on this
// instance are calendar years, so the wall crosses the "Start of season 2027"
// marker on 1 January; that's the instance's setting, not part of the data.
//
// Types are the instance's own list, read off the picker on 2026-12-02:
// Competition event · Competition · Training camp · Training · Vacation · Test · Other.
// Locations go through a map search, so they must be real places.
// An event with no `attendees` is for the whole group (the form's default).
// Dates line up with the Medical seed: Jamie's sprain is MD3 (Sun 6 Sep, home),
// Dani's adductor MD4 (Fri 11 Sep), Roy's reassessment the day after the
// October break, Isaac's suspension is MD13 (28 Nov).
// Jamie's own event (OWN, below) is NOT in SEED: it is created from the athlete's own
// session (session-jamie.json), so the "athletes add their own events" story
// is real — see seedOwn() in season-calendar-lib.mjs.
export const SEED = {
  "AFC Richmond": [
    {
      "title": "Pre-season training camp",
      "type": "Training camp",
      "start": "2026-08-01",
      "end": "2026-08-07",
      "location": {
        "query": "Bad Ragaz",
        "match": "Switzerland"
      },
      "note": "Altitude-free conditioning block. Two sessions a day, Wednesday afternoon off. Flights Sat 1 Aug from Heathrow; kit and medical bags travel Friday."
    },
    {
      "title": "Friendly (H)",
      "type": "Competition",
      "start": "2026-08-08",
      "end": "2026-08-08"
    },
    {
      "title": "Pre-season testing",
      "type": "Test",
      "start": "2026-08-10",
      "end": "2026-08-10",
      "note": "Body composition, CMJ, 30 m sprint, Yo-Yo IR2."
    },
    {
      "title": "Double sessions",
      "type": "Training",
      "start": "2026-08-11",
      "end": "2026-08-14"
    },
    {
      "title": "Friendly (A)",
      "type": "Competition",
      "start": "2026-08-15",
      "end": "2026-08-15"
    },
    {
      "title": "Media day",
      "type": "Other",
      "start": "2026-08-20",
      "end": "2026-08-20"
    },
    {
      "title": "League · MD1 (H)",
      "type": "Competition",
      "start": "2026-08-22",
      "end": "2026-08-22"
    },
    {
      "title": "League Cup · R2 (A)",
      "type": "Competition event",
      "start": "2026-08-26",
      "end": "2026-08-26"
    },
    {
      "title": "League · MD2 (A)",
      "type": "Competition",
      "start": "2026-08-29",
      "end": "2026-08-29"
    },
    {
      "title": "League · MD3 (H)",
      "type": "Competition",
      "start": "2026-09-06",
      "end": "2026-09-06"
    },
    {
      "title": "League · MD4 (A)",
      "type": "Competition",
      "start": "2026-09-11",
      "end": "2026-09-11"
    },
    {
      "title": "League · MD5 (H)",
      "type": "Competition",
      "start": "2026-09-19",
      "end": "2026-09-19"
    },
    {
      "title": "League Cup · R3 (H)",
      "type": "Competition event",
      "start": "2026-09-23",
      "end": "2026-09-23"
    },
    {
      "title": "League · MD6 (A)",
      "type": "Competition",
      "start": "2026-09-26",
      "end": "2026-09-26"
    },
    {
      "title": "International break",
      "type": "Other",
      "start": "2026-09-28",
      "end": "2026-10-06"
    },
    {
      "title": "League · MD7 (H)",
      "type": "Competition",
      "start": "2026-10-10",
      "end": "2026-10-10"
    },
    {
      "title": "League · MD8 (A)",
      "type": "Competition",
      "start": "2026-10-17",
      "end": "2026-10-17"
    },
    {
      "title": "League · MD9 (H)",
      "type": "Competition",
      "start": "2026-10-24",
      "end": "2026-10-24"
    },
    {
      "title": "League Cup · R4 (A)",
      "type": "Competition event",
      "start": "2026-10-28",
      "end": "2026-10-28"
    },
    {
      "title": "League · MD10 (A)",
      "type": "Competition",
      "start": "2026-10-31",
      "end": "2026-10-31"
    },
    {
      "title": "League · MD11 (H)",
      "type": "Competition",
      "start": "2026-11-07",
      "end": "2026-11-07"
    },
    {
      "title": "International break",
      "type": "Other",
      "start": "2026-11-09",
      "end": "2026-11-17"
    },
    {
      "title": "League · MD12 (A)",
      "type": "Competition",
      "start": "2026-11-21",
      "end": "2026-11-21"
    },
    {
      "title": "League · MD13 (H)",
      "type": "Competition",
      "start": "2026-11-28",
      "end": "2026-11-28"
    },
    {
      "title": "League · MD14 (A)",
      "type": "Competition",
      "start": "2026-12-05",
      "end": "2026-12-05"
    },
    {
      "title": "League · MD15 (H)",
      "type": "Competition",
      "start": "2026-12-12",
      "end": "2026-12-12"
    },
    {
      "title": "League Cup · QF (H)",
      "type": "Competition event",
      "start": "2026-12-16",
      "end": "2026-12-16"
    },
    {
      "title": "League · MD16 (A)",
      "type": "Competition",
      "start": "2026-12-19",
      "end": "2026-12-19"
    },
    {
      "title": "Squad days off",
      "type": "Vacation",
      "start": "2026-12-24",
      "end": "2026-12-25"
    },
    {
      "title": "League · MD17 (H)",
      "type": "Competition",
      "start": "2026-12-26",
      "end": "2026-12-26"
    },
    {
      "title": "League · MD18 (A)",
      "type": "Competition",
      "start": "2026-12-30",
      "end": "2026-12-30"
    },
    {
      "title": "League · MD19 (H)",
      "type": "Competition",
      "start": "2027-01-01",
      "end": "2027-01-01"
    },
    {
      "title": "FA Cup · R3 (H)",
      "type": "Competition event",
      "start": "2027-01-06",
      "end": "2027-01-06"
    },
    {
      "title": "League · MD20 (A)",
      "type": "Competition",
      "start": "2027-01-09",
      "end": "2027-01-09"
    },
    {
      "title": "Winter training camp",
      "type": "Training camp",
      "start": "2027-01-11",
      "end": "2027-01-15",
      "location": {
        "query": "Marbella",
        "match": "Spain"
      },
      "accommodation": {
        "query": "Marbella Club Hotel",
        "match": "Marbella"
      },
      "note": "Warm-weather block between the FA Cup tie and the Saturday match. Double sessions Tuesday to Thursday."
    },
    {
      "title": "League · MD21 (H)",
      "type": "Competition",
      "start": "2027-01-16",
      "end": "2027-01-16"
    },
    {
      "title": "League · MD22 (A)",
      "type": "Competition",
      "start": "2027-01-23",
      "end": "2027-01-23"
    },
    {
      "title": "League · MD23 (H)",
      "type": "Competition",
      "start": "2027-01-30",
      "end": "2027-01-30"
    },
    {
      "title": "Mid-season retest",
      "type": "Test",
      "start": "2027-02-01",
      "end": "2027-02-01"
    },
    {
      "title": "League · MD24 (A)",
      "type": "Competition",
      "start": "2027-02-06",
      "end": "2027-02-06"
    },
    {
      "title": "FA Cup · R4 (A)",
      "type": "Competition event",
      "start": "2027-02-10",
      "end": "2027-02-10"
    },
    {
      "title": "League · MD25 (H)",
      "type": "Competition",
      "start": "2027-02-13",
      "end": "2027-02-13"
    },
    {
      "title": "League · MD26 (A)",
      "type": "Competition",
      "start": "2027-02-20",
      "end": "2027-02-20"
    },
    {
      "title": "League · MD27 (H)",
      "type": "Competition",
      "start": "2027-02-27",
      "end": "2027-02-27"
    },
    {
      "title": "League · MD28 (A)",
      "type": "Competition",
      "start": "2027-03-06",
      "end": "2027-03-06"
    },
    {
      "title": "League · MD29 (H)",
      "type": "Competition",
      "start": "2027-03-13",
      "end": "2027-03-13"
    },
    {
      "title": "League · MD30 (A)",
      "type": "Competition",
      "start": "2027-03-20",
      "end": "2027-03-20"
    },
    {
      "title": "International break",
      "type": "Other",
      "start": "2027-03-22",
      "end": "2027-03-30"
    },
    {
      "title": "League · MD31 (H)",
      "type": "Competition",
      "start": "2027-04-03",
      "end": "2027-04-03"
    },
    {
      "title": "League · MD32 (A)",
      "type": "Competition",
      "start": "2027-04-10",
      "end": "2027-04-10"
    },
    {
      "title": "League · MD33 (H)",
      "type": "Competition",
      "start": "2027-04-17",
      "end": "2027-04-17"
    },
    {
      "title": "League · MD34 (A)",
      "type": "Competition",
      "start": "2027-04-24",
      "end": "2027-04-24"
    },
    {
      "title": "League · MD35 (H)",
      "type": "Competition",
      "start": "2027-05-01",
      "end": "2027-05-01"
    },
    {
      "title": "League · MD36 (A)",
      "type": "Competition",
      "start": "2027-05-08",
      "end": "2027-05-08"
    },
    {
      "title": "League · MD37 (H)",
      "type": "Competition",
      "start": "2027-05-15",
      "end": "2027-05-15"
    },
    {
      "title": "League · MD38 (A)",
      "type": "Competition",
      "start": "2027-05-22",
      "end": "2027-05-22"
    },
    {
      "title": "End-of-season screening",
      "type": "Test",
      "start": "2027-05-25",
      "end": "2027-05-25"
    },
    {
      "title": "Summer break",
      "type": "Vacation",
      "start": "2027-05-26",
      "end": "2027-06-27"
    }
  ],
  "Tartt Jamie": [
    {
      "title": "Ankle rehab",
      "type": "Training",
      "start": "2026-09-07",
      "end": "2026-10-01",
      "attendees": [
        "Tartt Jamie"
      ],
      "note": "Right lateral ankle sprain (MD3). Boot first week, then pool and bike; running from week three."
    },
    {
      "title": "Return-to-play test",
      "type": "Test",
      "start": "2026-10-02",
      "end": "2026-10-02",
      "attendees": [
        "Tartt Jamie"
      ]
    }
  ],
  "Kent Roy": [
    {
      "title": "Knee reassessment",
      "type": "Test",
      "start": "2026-10-07",
      "end": "2026-10-07",
      "attendees": [
        "Kent Roy"
      ]
    }
  ],
  "Obisanya Sam": [
    {
      "title": "Nigeria call-up",
      "type": "Other",
      "start": "2026-11-09",
      "end": "2026-11-17",
      "attendees": [
        "Obisanya Sam"
      ]
    }
  ],
  "Rojas Dani": [
    {
      "title": "Mexico call-up",
      "type": "Other",
      "start": "2026-11-09",
      "end": "2026-11-17",
      "attendees": [
        "Rojas Dani"
      ]
    }
  ],
  "McAdoo Isaac": [
    {
      "title": "Suspended",
      "type": "Other",
      "start": "2026-11-28",
      "end": "2026-11-28",
      "attendees": [
        "McAdoo Isaac"
      ],
      "note": "Fifth booking of the season — misses MD13."
    }
  ]
};

// Created by the athlete, from the athlete's own login. Sunday after the away
// game at MD16, so the note is a real question to the coach.
export const OWN = {
  'Tartt Jamie': [{
    title: "Cousin's wedding",
    type: 'Vacation',
    start: '2026-12-20',
    end: '2026-12-20',
    location: { query: 'Manchester', match: 'UK' },
    note: 'Driving up straight after Saturday\'s game, back for Monday training. Can I do the recovery session on my own Sunday morning?',
  }],
};
