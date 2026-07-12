// The Sundowner Sprint training plan.
// Race: 12 September 2026, Allerthorpe Lakeland Park.
// Sprint distances: 750m swim (30 lengths @ 25m), 20km bike, 5km run.
// Pool: Total Fitness Hull, 25m main pool.

export type Discipline = "swim" | "bike" | "run" | "brick" | "rest";

export interface Session {
  discipline: Discipline;
  title: string;
  summary: string;
  detail: string[];
  drill?: string;
}

export interface Week {
  number: number;
  start: string; // Monday of this week (ISO date)
  theme: string;
  intent: string;
  sessions: {
    day: string; // e.g. "Mon"
    session: Session;
  }[];
}

export const RACE_DATE = "2026-09-12"; // Saturday
export const RACE_NAME = "Sundowner Sprint Triathlon";
export const RACE_LOCATION = "Allerthorpe Lakeland Park, Pocklington";
export const POOL = "Total Fitness Hull \u00b7 25m main pool";
export const LENGTHS_750 = 30;

export interface Drill {
  name: string;
  what: string;
  why: string;
  how: string[];
}

export const DRILLS: Record<string, Drill> = {
  "catch-up": {
    name: "Catch-up",
    what: "One arm stays stretched out front until the other hand touches it before you pull.",
    why: "Forces a longer, calmer stroke and kills the frantic windmilling that gasses you out after two lengths. The single most useful drill for you.",
    how: [
      "Push off and glide with both arms out front.",
      "Pull with one arm through to your hip and recover it back to the front.",
      "Only when that hand catches up and touches the waiting hand do you pull with the other arm.",
      "Breathe as the pulling arm passes your face. Keep it slow.",
    ],
  },
  "breathing-3": {
    name: "Bilateral breathing (every 3)",
    what: "Breathe every third stroke, alternating sides.",
    why: "Builds a calm, rhythmic breath so you never feel starved of air. You run out of breath long before you run out of fitness.",
    how: [
      "Exhale steadily underwater through nose and mouth \u2014 never hold your breath.",
      "Turn your head just enough to clear your mouth, keep one goggle in the water.",
      "Every third arm stroke, switch the side you breathe on.",
      "If every-3 feels too long early on, breathe every 2 and focus on the steady exhale.",
    ],
  },
  "kick-float": {
    name: "Kick with float",
    what: "Hold a float out front, gently flutter-kick a length.",
    why: "Fixes body position \u2014 sinking legs are the biggest drag. Teaches you to stay flat and high in the water.",
    how: [
      "Hold the float at arm's length in front of you.",
      "Small, fast kicks from the hip, not big knee-bends.",
      "Press your chest down slightly so your hips and legs rise.",
      "Face down, look at the bottom, lift head only to breathe.",
    ],
  },
  "single-arm": {
    name: "Single-arm swim",
    what: "Swim a length pulling with one arm only, the other resting out front.",
    why: "Isolates each side so you feel the full length of the stroke and time the breath cleanly.",
    how: [
      "One arm stays extended forward the whole length.",
      "The other does the full stroke: catch, pull to hip, recover.",
      "Breathe to the side of the working arm.",
      "Swap arms each length.",
    ],
  },
  none: {
    name: "No drill \u2014 just swim",
    what: "Straight continuous swimming, easy effort.",
    why: "By now the technique is grooved. These sessions are about proving the distance is routine.",
    how: [
      "Warm up 4 easy lengths, mixing strokes.",
      "Swim the main set at a pace you could hold a conversation.",
      "Mix front crawl and breaststroke freely \u2014 breaststroke is legal in the race.",
      "Finish feeling like you could have done a couple more.",
    ],
  },
};

// Weekly check-ins: the same four questions after every week, so improvement
// is directly comparable. Answers get committed here once a week is done —
// the app stays a static reference, no accounts or tracking.
export interface Assessment {
  /** Sessions completed out of 4. */
  completed: number;
  /** Longest unbroken swim, in 25m lengths (race = 30). */
  longestSwim: number;
  /** 1 gasping · 2 working hard · 3 mostly calm · 4 comfortable */
  swimComfort: 1 | 2 | 3 | 4;
  /** One-line feel for the bike and run. */
  bikeRun: string;
  /** What actually happened, in your words. */
  notes: string[];
  /** One thing to carry into next week. */
  focus?: string;
}

export const SWIM_COMFORT = [
  "Gasping",
  "Working hard",
  "Mostly calm",
  "Comfortable",
] as const;

export const ASSESSMENTS: Record<number, Assessment> = {
  1: {
    completed: 4,
    longestSwim: 2,
    swimComfort: 2,
    bikeRun: "Bike mostly fine. Run fine — even used it to practise the long swim exhale.",
    notes: [
      "All four sessions done, but the two swims ran back-to-back (Mon/Tue) rather than spread across the week.",
      "Breathing rhythm was the hard part: exhaling for long periods felt unusual, and exhaling through the nose is limited by hayfever and a lifelong swollen nasal passage.",
    ],
    focus:
      "Exhale steadily through the mouth — a mouth-only exhale is completely fine and sidesteps the blocked nose. And spread the two swims apart so technique settles between them.",
  },
};

const warmup = "Warm up: 4 lengths easy, mixing crawl and breaststroke.";

export const PLAN: Week[] = [
  {
    number: 1,
    start: "2026-07-06",
    theme: "Break the ceiling",
    intent: "Get comfortable repeating short swims. Establish the four weekly slots.",
    sessions: [
      { day: "Mon", session: { discipline: "swim", title: "Technique + short reps", summary: "5 \u00d7 2 lengths, rest 20\u201330s. ~10 lengths.", drill: "catch-up", detail: [warmup, "Drill: 2 lengths of catch-up.", "Main set: swim 2 lengths, rest 20\u201330s at the wall, repeat 5 times.", "Alternate a crawl length with a breaststroke length if crawl tires you.", "Calm and repeatable, not fast. ~10 lengths total."] } },
      { day: "Wed", session: { discipline: "bike", title: "Steady endurance", summary: "30\u201340 min steady on gym bike or MTB.", detail: ["Easy 5 min to warm the legs.", "30 min at a steady, sustainable effort \u2014 breathing raised but in control.", "Smooth cadence, 80\u201390 rpm if the bike shows it.", "The race bike leg is 20km flat, so time in the saddle is the target."] } },
      { day: "Fri", session: { discipline: "swim", title: "Distance building", summary: "5 \u00d7 2 lengths, aim less rest.", drill: "breathing-3", detail: [warmup, "Drill: 2 lengths focusing on a steady underwater exhale.", "Main set: 5 \u00d7 2 lengths, trim rest to ~15s where you can.", "Pick one rep to try breathing every 3 strokes."] } },
      { day: "Sun", session: { discipline: "run", title: "Easy build", summary: "25\u201330 min easy, walk breaks fine.", detail: ["Run at a conversational pace \u2014 you should be able to talk.", "Walk 1 min whenever you need it, then run again.", "Total 25\u201330 min. The race run is 5km and flat."] } },
    ],
  },
  {
    number: 2,
    start: "2026-07-13",
    theme: "Break the ceiling",
    intent: "More total swim volume in short reps. Bike and run edge up.",
    sessions: [
      { day: "Mon", session: { discipline: "swim", title: "Technique + reps", summary: "6 \u00d7 2 lengths. ~12 total.", drill: "kick-float", detail: [warmup, "Drill: 2 lengths kicking with a float, hips high.", "Main set: 6 \u00d7 2 lengths, rest 20s.", "More crawl than last week if it feels manageable."] } },
      { day: "Wed", session: { discipline: "bike", title: "Steady endurance", summary: "40 min steady.", detail: ["5 min easy warm-up.", "40 min steady, smooth cadence.", "Add a couple of 1-min slightly harder pushes if you feel good."] } },
      { day: "Fri", session: { discipline: "swim", title: "Distance building", summary: "4 \u00d7 3 lengths, short rest.", drill: "catch-up", detail: [warmup, "Drill: 2 lengths catch-up.", "Main set: 4 \u00d7 3 lengths continuous, rest 20\u201330s.", "First time linking 3 without stopping \u2014 slow it right down."] } },
      { day: "Sun", session: { discipline: "run", title: "Easy build", summary: "30 min, fewer walk breaks.", detail: ["30 min easy running.", "Run more of it continuously than last week."] } },
    ],
  },
  {
    number: 3,
    start: "2026-07-20",
    theme: "Link lengths",
    intent: "Start joining lengths into unbroken swims of 3\u20134.",
    sessions: [
      { day: "Mon", session: { discipline: "swim", title: "Link 3\u20134 lengths", summary: "4 \u00d7 4 lengths continuous. ~16 total.", drill: "single-arm", detail: [warmup, "Drill: 2 lengths single-arm, swapping each length.", "Main set: 4 \u00d7 4 lengths continuous, rest 30s.", "Aim for most of it as front crawl now."] } },
      { day: "Wed", session: { discipline: "bike", title: "Endurance", summary: "45 min steady.", detail: ["45 min continuous, steady effort.", "Roughly the race bike duration \u2014 get used to it."] } },
      { day: "Fri", session: { discipline: "swim", title: "Distance building", summary: "3 \u00d7 4 + 1 \u00d7 6 lengths.", drill: "breathing-3", detail: [warmup, "Drill: 2 lengths bilateral breathing.", "Main set: 3 \u00d7 4 lengths, then 1 \u00d7 6 lengths continuous.", "The 6 is your longest unbroken swim yet."] } },
      { day: "Sun", session: { discipline: "run", title: "Toward 5k", summary: "35 min / ~4\u20135km easy.", detail: ["35 min easy, or run a measured ~4\u20135km.", "Walk breaks only if you truly need them now."] } },
    ],
  },
  {
    number: 4,
    start: "2026-07-27",
    theme: "Link lengths",
    intent: "Consolidate 4-length swims, nudge toward continuous 200m.",
    sessions: [
      { day: "Mon", session: { discipline: "swim", title: "Longer reps", summary: "2 \u00d7 6 + 1 \u00d7 4 lengths.", drill: "catch-up", detail: [warmup, "Drill: 2 lengths catch-up, long and slow.", "Main set: 2 \u00d7 6 lengths, then 1 \u00d7 4, rest 30s between."] } },
      { day: "Wed", session: { discipline: "bike", title: "Endurance + efforts", summary: "45 min with 4 \u00d7 1 min harder.", detail: ["45 min steady.", "Inside it, 4 \u00d7 1 min at a harder push, 2 min easy between."] } },
      { day: "Fri", session: { discipline: "swim", title: "Continuous 200m", summary: "8 lengths continuous, then 4 more.", drill: "none", detail: [warmup, "Main set: 8 lengths (200m) continuous \u2014 mix strokes as needed.", "Rest 45s, then 4 more lengths.", "You just swam a third of the race distance without stopping."] } },
      { day: "Sun", session: { discipline: "run", title: "5k", summary: "Run a full 5km easy.", detail: ["Run 5km continuously at an easy pace.", "Race run distance \u2014 banking it now takes the pressure off."] } },
    ],
  },
  {
    number: 5,
    start: "2026-08-03",
    theme: "Build continuous",
    intent: "Push continuous swim to 250\u2013300m. First brick.",
    sessions: [
      { day: "Mon", session: { discipline: "swim", title: "Continuous 250m", summary: "10 lengths continuous + 6 more.", drill: "none", detail: [warmup, "Main set: 10 lengths (250m) continuous.", "Rest 45s, then 6 lengths.", "Settle into a rhythm you could hold all day."] } },
      { day: "Wed", session: { discipline: "brick", title: "First brick", summary: "40 min bike \u2192 10 min run.", detail: ["40 min steady bike.", "Then change shoes fast and run 10 min straight off the bike.", "Legs feel like jelly for the first ~5 min. Everyone gets it, and it passes.", "This is the session that kills the fear of stringing the legs together."] } },
      { day: "Fri", session: { discipline: "swim", title: "Distance", summary: "2 \u00d7 8 lengths continuous.", drill: "single-arm", detail: [warmup, "Drill: 2 lengths single-arm.", "Main set: 2 \u00d7 8 lengths continuous, rest 45s."] } },
      { day: "Sun", session: { discipline: "run", title: "Easy 5k", summary: "5km relaxed.", detail: ["5km at an easy, comfortable pace. Recover well."] } },
    ],
  },
  {
    number: 6,
    start: "2026-08-10",
    theme: "Build continuous",
    intent: "Reach 20 lengths in a session. Sharpen the brick.",
    sessions: [
      { day: "Mon", session: { discipline: "swim", title: "Continuous 300m", summary: "12 lengths continuous + 8 more. 20 total.", drill: "none", detail: [warmup, "Main set: 12 lengths (300m) continuous.", "Rest 60s, then 8 lengths.", "20 lengths total \u2014 two-thirds of race distance."] } },
      { day: "Wed", session: { discipline: "brick", title: "Brick", summary: "45 min bike \u2192 12 min run.", detail: ["45 min bike, steady, a touch harder in the final 10.", "Straight into 12 min run.", "Notice the jelly-legs fading faster than last time."] } },
      { day: "Fri", session: { discipline: "swim", title: "Distance", summary: "16 lengths continuous.", drill: "breathing-3", detail: [warmup, "Drill: 2 lengths bilateral breathing.", "Main set: 16 lengths (400m) continuous, mixing strokes."] } },
      { day: "Sun", session: { discipline: "run", title: "5k with pickups", summary: "5km, last 1km quicker.", detail: ["5km easy, then lift the pace for the final 1km.", "Teaches you to finish strong."] } },
    ],
  },
  {
    number: 7,
    start: "2026-08-17",
    theme: "Hit race distance",
    intent: "Swim the full 30 lengths. Open water if you can.",
    sessions: [
      { day: "Mon", session: { discipline: "swim", title: "20 + 10", summary: "20 lengths, rest, 10 more.", drill: "none", detail: [warmup, "Main set: 20 lengths (500m) continuous.", "Rest 60\u201390s, then 10 more lengths.", "30 lengths of work \u2014 race distance, in two blocks."] } },
      { day: "Wed", session: { discipline: "brick", title: "Race-sim brick", summary: "45 min bike \u2192 15 min run.", detail: ["45 min bike at race-like steady effort.", "15 min run straight off \u2014 settle into 5k race pace."] } },
      { day: "Fri", session: { discipline: "swim", title: "Full 750m", summary: "30 lengths straight. The big one.", drill: "none", detail: [warmup, "Main set: 30 lengths (750m) continuous \u2014 the full race swim.", "Go easy. Front crawl where you can, breaststroke whenever you want to reset.", "Once you've done this in the pool, race day is just doing it in a lake.", "If you can get to an open-water session near Hull, even better."] } },
      { day: "Sun", session: { discipline: "run", title: "Easy 5k", summary: "5km relaxed recovery.", detail: ["Easy 5km. Legs should feel fresh by the end."] } },
    ],
  },
  {
    number: 8,
    start: "2026-08-24",
    theme: "Hit race distance",
    intent: "Repeat the full swim, more relaxed. Open water priority.",
    sessions: [
      { day: "Mon", session: { discipline: "swim", title: "Full 750m", summary: "30 lengths continuous, easier than last time.", drill: "none", detail: [warmup, "Main set: 30 lengths (750m) continuous.", "Aim for it to feel routine, not heroic.", "Note how much you now do as front crawl vs breaststroke."] } },
      { day: "Wed", session: { discipline: "brick", title: "Full race-sim", summary: "Bike 20km effort \u2192 run 5km.", detail: ["Ride ~45\u201360 min at race effort (the 20km feel).", "Run 5km off the bike.", "Dress rehearsal for the back half of the race."] } },
      { day: "Fri", session: { discipline: "swim", title: "Open water or 30 lengths", summary: "Open-water session if possible.", drill: "none", detail: ["If you can get to open water: swim 15\u201320 min, practise sighting (looking forward to spot a buoy) every 6\u20138 strokes.", "No walls to rest on, so breaststroke is your reset. It's colder \u2014 expect a gasp on entry and let it settle.", "If no open water: 30 lengths continuous in the pool."] } },
      { day: "Sun", session: { discipline: "run", title: "Easy 5k", summary: "5km easy.", detail: ["Easy 5km, staying loose."] } },
    ],
  },
  {
    number: 9,
    start: "2026-08-31",
    theme: "Consolidate",
    intent: "Prove the distance is routine. Start easing volume.",
    sessions: [
      { day: "Mon", session: { discipline: "swim", title: "Comfortable 750m", summary: "30 lengths easy, controlled.", drill: "none", detail: [warmup, "Main set: 30 lengths at genuinely easy effort.", "Practise a smooth start \u2014 don't sprint the first few lengths on race day."] } },
      { day: "Wed", session: { discipline: "brick", title: "Sharpener brick", summary: "30 min bike \u2192 10 min run, race pace.", detail: ["Shorter but at race intensity.", "30 min bike, 10 min run. Race pace, but short enough to leave you fresh."] } },
      { day: "Fri", session: { discipline: "swim", title: "Skills + short swim", summary: "20 lengths with sighting practice.", drill: "none", detail: [warmup, "20 lengths, lifting your eyes to sight forward every 6\u20138 strokes.", "Keep it light \u2014 leave with plenty in the tank."] } },
      { day: "Sun", session: { discipline: "run", title: "Easy 4k", summary: "Short and easy.", detail: ["4km relaxed. Legs staying fresh for race week."] } },
    ],
  },
  {
    number: 10,
    start: "2026-09-07",
    theme: "Taper & race",
    intent: "Freshen up. Arrive at the start line rested and ready.",
    sessions: [
      { day: "Mon", session: { discipline: "swim", title: "Short & sharp", summary: "15 lengths easy, a few faster.", drill: "none", detail: [warmup, "12\u201315 lengths easy, with 2\u20133 lengths slightly quicker to feel snappy.", "Leave the pool wanting more."] } },
      { day: "Wed", session: { discipline: "brick", title: "Primer", summary: "20 min bike \u2192 5 min run, easy.", detail: ["Short and easy just to keep everything ticking over.", "20 min bike, 5 min run. Nothing hard this week."] } },
      { day: "Thu", session: { discipline: "run", title: "Shakeout", summary: "15 min very easy.", detail: ["Optional gentle 15 min jog to stay loose.", "Then rest up. Sort kit, race licence and transition bag."] } },
      { day: "Sat", session: { discipline: "brick", title: "\uD83C\uDFC1 RACE DAY", summary: "750m swim \u00b7 20km bike \u00b7 5km run. You're ready.", detail: ["Registration and racking in the morning; Sprint start from 2:45pm.", "Swim: start at the back or side, go easy, breaststroke whenever you want to reset. You've done 30 lengths straight in training.", "Bike: 20km flat. Settle in, eat/drink if you can, spin the legs.", "Run: 5km flat trail round the lake. Jelly legs for 5 min, then they come back \u2014 you've practised exactly this.", "Enjoy it. Finisher's medal at the end."] } },
    ],
  },
];
