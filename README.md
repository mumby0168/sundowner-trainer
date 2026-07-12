# Sundowner Trainer

A 10-week training plan for the **Sundowner Sprint Triathlon** (12 September 2026, Allerthorpe Lakeland Park). Static React app, deployable to GitHub Pages via Actions.

Sprint distances: **750m swim · 20km bike · 5km run**. Swim targets are given in 25m pool lengths (750m = 30 lengths), tuned for Total Fitness Hull.

## What it does

- **Countdown** — live days and weeks to race day.
- **10 weeks, 4 sessions each** — two swims, one bike, one run, becoming bricks in the back half. Every session dated to a real calendar day.
- **Tap a drill** — each swim session links to a drill card explaining what it is, why it matters, and how to do it.
- **Current week** auto-expands and today's session is highlighted.
- **Weekly check-in** — after each week, a short fixed assessment (sessions completed, longest unbroken swim, swim comfort, bike/run feel) appears under that week's sessions, with deltas against the previous week so improvement is visible at a glance.

No accounts or in-app tracking — it's a reference you glance at, by design. Check-in answers are committed to the repo once a week, keeping the app fully static.

## Background

The plan is built around one specific situation rather than a generic template: a decent cyclist and runner who can barely swim (2–3 lengths at the start), with ten weeks and four sessions a week. Every structural choice — two swims a week, easy-effort distance ramps, brick sessions in the back half — follows from that. The reasoning is written up in the docs below so the plan can be adjusted intelligently instead of followed blindly.

- **[docs/goal.md](./docs/goal.md)** — what we're training for, the honest starting point, and what a realistic finish looks like.
- **[docs/why-the-plan.md](./docs/why-the-plan.md)** — why the plan is shaped the way it is: the swim philosophy, why breaststroke is a feature, what bricks are for, and how to adapt the plan when life gets in the way.

## Stack

React 18 · TypeScript · Vite · Radix UI (Accordion, Dialog) · Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

1. Create a repo and push this code to the `main` branch.
2. In the repo, go to **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and deploys automatically.
4. Your site will be at `https://<your-username>.github.io/<repo-name>/`.

The workflow sets Vite's `base` to `/<repo-name>/` automatically, so asset paths resolve correctly on the project site. If you deploy to a custom domain or a user/org site (served from root), set `VITE_BASE=/` in the build step.

## Editing the plan

Everything lives in `src/data/plan.ts`:

- `PLAN` — the ten weeks and their sessions.
- `DRILLS` — the drill library, referenced by key from swim sessions.
- `ASSESSMENTS` — the weekly check-ins, keyed by week number. Add an entry once a week is done and the check-in card appears under that week.
- Race constants (`RACE_DATE`, `POOL`, etc.) at the top.

Change a session's `detail` array, swap a `drill` key, or adjust dates and everything updates.

## Before you rely on it

- Confirm the Total Fitness Hull 25m main pool is open — there have been pool refurbishments across Total Fitness clubs.
- The race requires British Triathlon membership or an £8 single-use race pass, bought with your entry.
- This is a starting structure, not coaching. Build gradually and stop if anything hurts.
