// Demo data for AFC Richmond — Medical module (Injuries & Illnesses).
// The prose version (and the reasoning behind the status spread) is
// docs-guide/visuals/demo-data/medical-afc-richmond.md.
//
// Seeded on the live app. Re-based on **2026-12-07** (first seeded 2026-09-20):
// the open records read as "now" on that date — Jamie's hamstring a week and a
// half old, Sam's infection two days old, Roy's knee three days overdue — and
// the dates agree with the Season calendar seed (ankle sprain at MD3, back
// after the return-to-play test; hamstring at MD13).
//
// `statusLog` drives the record's **Status log**: segments of [from, status],
// each running until the next one starts, up to today or the closure date.
// Status is 'No' | 'Modified' | 'Full' (No / Modified / Full training). Days
// after today are the app's own projection and can't be set.
//
// Field notes for the driver:
//
// - `statusLog` replaced `limitation` in 12/2026, when Status moved out of
//   Properties into the record's own Status log (see the header).
// - `diagnosis.query` is the string typed into the OSIICS search box;
//   `diagnosis.code` is the code expected in the result list. Every code below
//   was read out of the **OSIICS version 16 workbook** published on
//   johnorchard.com (the current release, 1 Nov 2025) — none is invented. What
//   is still unverified is which OSIICS version *Yarmill* ships: if the picker
//   is on an earlier version a code may be absent or carry a different label,
//   so the driver must treat a code it cannot find as skippable (log it, leave
//   the record without a diagnosis) rather than picking the nearest hit. A
//   wrong OSIICS code in a published screenshot is worse than no diagnosis.
//   Illness codes all begin with M; injury codes begin with the body region.
// - `circumstances` are `[category, value]` pairs over the categories
//   Activity · Injury mechanism · Location · Severity · Surface. These codelists
//   are **configured per instance**; the values below are the ones AFC Richmond
//   actually offers, read out of the live picker on 2026-09-20:
//     Activity           Warmup · Training · Gym · Competition · Not related to sport · Unknown · Other
//     Injury mechanism   Contact · Non-contact · Indirect contact
//     Location           Domestic training environment · Training camp · Competition · Unknown · Other
//     Severity           Mild · Moderate · Severe
//     Surface            Artificial turf · Grass · Gym · Indoor · Concrete · Terrain
//   Another instance will have different ones, so the driver still treats a
//   missing category or value as skippable (log it and carry on), not a failure.
// - `closureDate` appears on closed records. It is an **extra key beyond the
//   agreed shape**: the Closure date may be auto-set to the day the record is
//   closed and may not be editable (TODO(verify) in the live app). If it is not
//   editable, ignore this field — the closed records will then all carry the
//   seeding date instead of their real closure dates, which costs the "closed
//   months ago" reading but nothing else.
// - `comments` are posted into Activity from whichever session is seeding
//   (the coach, Lasso Ted). Athlete-voice comments would need Jamie's login.
export const SEED = {
  // ── The lead athlete. Two open problems + four closed, so the Open/Closed
  // split reads as a real career log, and the ankle sprain is the hero shot.
  'Tartt Jamie': [
    {
      // The hero: open, a week and a half old, with the Status log showing
      // the days out, the days modified, and the projection to the return.
      title: 'Right hamstring strain (grade 1)',
      type: 'Injury',
      classification: 'New',
      treatment: 'Open',
      statusLog: [['2026-11-28', 'No'], ['2026-12-04', 'Modified']],
      startDate: '2026-11-28',
      expectedReturn: '2026-12-19',
      diagnosis: { query: 'biceps femoris', code: 'TMB', side: 'Right' }, // TMB Biceps femoris strain grade 1 - 2
      circumstances: [['Activity', 'Competition'], ['Injury mechanism', 'Non-contact'], ['Location', 'Competition'], ['Severity', 'Mild'], ['Surface', 'Grass']],
      staff: 'Club physiotherapist',
      note: 'Felt the right hamstring tighten sprinting onto a through ball in the second half and came off as a precaution. Grade 1 on the scan. Bike and isometrics first, then a graded running program; aiming for the squad on the 19th.',
      comments: [
        'Pain-free walking, isometrics at full effort. Bike only until Thursday.',
        'Straight-line running at 60% today, no reaction. Sprints next week if it holds.',
      ],
    },
    {
      title: 'Right ankle sprain (lateral)',
      type: 'Injury',
      classification: 'New',
      treatment: 'Closed',
      statusLog: [['2026-09-06', 'No'], ['2026-09-21', 'Modified']],
      startDate: '2026-09-06',
      expectedReturn: '2026-10-04',
      closureDate: '2026-10-04', // back after the return-to-play test on 2 Oct (Season calendar)
      diagnosis: { query: 'ankle sprain', code: 'AL1', side: 'Right' }, // AL1 Sprain lateral collateral ligament ankle — the one confirmed code
      circumstances: [['Activity', 'Competition'], ['Injury mechanism', 'Contact'], ['Location', 'Domestic training environment'], ['Severity', 'Moderate'], ['Surface', 'Grass']],
      staff: 'Club physiotherapist',
      note: 'Rolled the ankle landing after an aerial challenge in the second half; walked off unaided. Lateral ligament, no bony tenderness. Walking boot for the first week, then pool and bike. Return to running once he is pain-free on stairs.',
      comments: [
        'Forty-eight hours in the boot, swelling already down. Pool and bike from Wednesday.',
        'Pain-free on stairs today, started straight-line running on grass. Still on track for the 4th.',
      ],
    },
    {
      title: 'Left Achilles tendon soreness',
      type: 'Injury',
      classification: 'Recurring',
      treatment: 'Open',
      statusLog: [['2026-09-14', 'Modified'], ['2026-09-20', 'Full']],
      startDate: '2026-09-14',
      expectedReturn: null, // leave empty — the overview needs one "–" in the expected-return column
      diagnosis: { query: 'Achilles tendinopathy', code: 'QTA', side: 'Left' }, // QTA Achilles tendinopathy
      circumstances: [['Activity', 'Training'], ['Injury mechanism', 'Non-contact'], ['Severity', 'Mild']],
      staff: 'Club physiotherapist',
      note: 'Same left Achilles as last November. Stiff for the first ten minutes of a session, then settles. Training in full, eccentric loading three times a week, monitored.',
      comments: [],
    },
    {
      title: 'Influenza',
      type: 'Illness',
      classification: 'New',
      treatment: 'Closed',
      statusLog: [['2026-01-12', 'No'], ['2026-01-18', 'Modified']],
      startDate: '2026-01-12',
      expectedReturn: '2026-01-20',
      closureDate: '2026-01-21',
      diagnosis: { query: 'influenza', code: 'MPII', side: 'Unknown' }, // MPII Influenza virus — an illness code (they all start M)
      circumstances: [], // illnesses: leave the circumstance picker empty
      staff: 'Club doctor',
      note: 'Fever and a productive cough. Isolated from the group, cleared by the club doctor before returning to running.',
      comments: [],
    },
    {
      title: 'Left Achilles tendon soreness',
      type: 'Injury',
      classification: 'New',
      treatment: 'Closed',
      statusLog: [['2025-11-03', 'Modified']],
      startDate: '2025-11-03',
      expectedReturn: '2025-11-21',
      closureDate: '2025-11-24',
      diagnosis: { query: 'Achilles tendinopathy', code: null, side: 'Left' }, // TODO(verify): code from the live picker
      circumstances: [['Activity', 'Training'], ['Injury mechanism', 'Non-contact']],
      staff: 'Club physiotherapist',
      note: 'Soreness after a block of three matches in eight days. Three weeks of modified running volume and calf loading.',
      comments: [],
    },
    {
      title: 'Left hamstring strain (grade 2)',
      type: 'Injury',
      classification: 'New',
      treatment: 'Closed',
      statusLog: [['2025-02-08', 'No'], ['2025-03-01', 'Modified']],
      startDate: '2025-02-08',
      expectedReturn: '2025-03-15',
      closureDate: '2025-03-21',
      diagnosis: { query: 'hamstring', code: 'TM1', side: 'Left' }, // TM1 Hamstring strain/tear
      circumstances: [['Activity', 'Competition'], ['Injury mechanism', 'Non-contact'], ['Severity', 'Severe']],
      staff: 'Club physiotherapist',
      note: 'Felt it sprinting in the 70th minute. Grade 2 strain of the left biceps femoris. Six weeks from injury to full training, back through a graded running program.',
      comments: ['Forty-one days out in the end. This is the one the availability goal is measured against.'],
    },
    {
      title: 'Lower back stiffness',
      type: 'Injury',
      classification: 'New',
      treatment: 'Closed',
      statusLog: [['2024-09-18', 'Modified']],
      startDate: '2024-09-18',
      expectedReturn: '2024-10-01',
      closureDate: '2024-10-02',
      diagnosis: { query: 'lumbar', code: 'LMT', side: 'Unknown' }, // LMT Lumbar soreness or muscle spasm
      circumstances: [['Activity', 'Training'], ['Injury mechanism', 'Non-contact']],
      staff: 'Club physiotherapist',
      note: 'Stiffness after a heavy landing in training. Two weeks of modified gym work and manual therapy, no neurological signs.',
      comments: [],
    },
  ],

  // ── The overdue row, and the recurring pattern: an open knee problem that
  // repeats a closed one from the previous season. Do NOT push the expected
  // return forward — the overdue rendering is the point.
  'Kent Roy': [
    {
      title: 'Right knee patellofemoral pain',
      type: 'Injury',
      classification: 'Recurring',
      treatment: 'Open',
      statusLog: [['2026-08-10', 'Modified']],
      startDate: '2026-08-10',
      expectedReturn: '2026-12-04', // deliberately just past → the one "N days overdue" row in the overview
      diagnosis: { query: 'patellofemoral', code: 'KCP', side: 'Right' }, // KCP Patellofemoral joint chondral pain
      circumstances: [['Activity', 'Training'], ['Injury mechanism', 'Non-contact'], ['Severity', 'Mild']],
      staff: 'Club doctor',
      note: 'Anterior knee pain that builds through the week and is worst the morning after a full session. No swelling, no mechanical symptoms. Managed with load control plus quad and glute strength work.',
      comments: ['Missed the return date — trained through a heavy week and the pain came back. Reassessed with the club doctor; new target to be set after the break.'],
    },
    {
      title: 'Right knee cartilage irritation',
      type: 'Injury',
      classification: 'New',
      treatment: 'Closed',
      statusLog: [['2025-03-02', 'Modified']],
      startDate: '2025-03-02',
      expectedReturn: '2025-04-14',
      closureDate: '2025-04-20',
      diagnosis: { query: 'knee cartilage', code: 'KC1', side: 'Right' }, // KC1 Knee articular cartilage damage — the earlier episode KCP recurs from
      circumstances: [['Activity', 'Competition'], ['Injury mechanism', 'Contact']],
      staff: 'Consultant orthopaedic surgeon',
      note: 'Irritation on the medial femoral condyle after a heavy block. Six weeks of load management, no surgery.',
      comments: [],
    },
  ],

  // ── The open illness, so injury vs illness is visible side by side on the overview.
  'Obisanya Sam': [
    {
      title: 'Acute tonsillitis',
      type: 'Illness',
      classification: 'New',
      treatment: 'Closed',
      statusLog: [['2026-09-18', 'No']],
      startDate: '2026-09-18',
      expectedReturn: '2026-09-24',
      closureDate: '2026-09-24',
      diagnosis: { query: 'tonsillitis', code: 'MPIT', side: 'Unknown' }, // MPIT Tonsillitis — an illness code
      circumstances: [],
      staff: 'Club doctor',
      note: 'Fever and a sore throat, seen by the club doctor and started on antibiotics. No training until 48 hours fever-free.',
      comments: [],
    },
    {
      title: 'Upper respiratory tract infection',
      type: 'Illness',
      classification: 'New',
      treatment: 'Open',
      statusLog: [['2026-12-05', 'No']],
      startDate: '2026-12-05',
      expectedReturn: '2026-12-09',
      diagnosis: { query: 'upper respiratory', code: 'MPIX' }, // MPIX Other upper respiratory tract infection
      circumstances: [],
      staff: 'Club doctor',
      note: 'Sore throat and a temperature after the trip back from the away game. Kept away from the group, rest and fluids; the club doctor reviews on Wednesday.',
      comments: [],
    },
  ],

  // ── The green pill with an open record: a managed problem that costs no training.
  'Rojas Dani': [
    {
      title: 'Right groin adductor tightness',
      type: 'Injury',
      classification: 'Recurring',
      treatment: 'Open',
      statusLog: [['2026-09-11', 'Modified'], ['2026-09-28', 'Full']],
      startDate: '2026-09-11',
      expectedReturn: null, // back in full training, still monitored — no return date left to show
      diagnosis: { query: 'groin', code: 'GP1', side: 'Right' }, // GP1 Chronic non specific / functional groin pain
      circumstances: [['Activity', 'Competition'], ['Injury mechanism', 'Non-contact']],
      staff: 'Club physiotherapist',
      note: 'Tightness that returns in weeks with two matches. Training in full with a modified gym program and daily adductor work.',
      comments: [],
    },
  ],

  // ── History only: "No health problems" on the overview, but a Closed record
  // behind it — the empty overview row does not mean an empty file.
  'McAdoo Isaac': [
    {
      title: 'Left fifth metacarpal fracture',
      type: 'Injury',
      classification: 'New',
      treatment: 'Closed',
      statusLog: [['2026-02-14', 'No'], ['2026-03-14', 'Modified']],
      startDate: '2026-02-14',
      expectedReturn: '2026-03-28',
      closureDate: '2026-04-02',
      diagnosis: { query: 'metacarpal', code: 'PFE', side: 'Left' }, // PFE Fifth metacarpal fracture
      circumstances: [['Activity', 'Competition'], ['Injury mechanism', 'Contact'], ['Surface', 'Grass']],
      staff: 'Hand clinic — orthopaedics',
      note: 'Fracture of the fifth metacarpal blocking a shot. Managed conservatively, back in team training in a protective cast.',
      comments: [],
    },
  ],

  // 'Bumbercatch Moe' intentionally has no records at all — the empty athlete,
  // same as in the Goals seed. Do not give him one.
};
