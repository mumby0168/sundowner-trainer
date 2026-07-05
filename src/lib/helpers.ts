import type { Discipline } from "../data/plan";

export const DISCIPLINE: Record<
  Discipline,
  { label: string; color: string; ring: string; text: string; icon: string }
> = {
  swim: { label: "Swim", color: "bg-water", ring: "ring-water/40", text: "text-water", icon: "\u3030\uFE0F" },
  bike: { label: "Bike", color: "bg-road", ring: "ring-road/40", text: "text-road", icon: "\uD83D\uDEB4" },
  run: { label: "Run", color: "bg-trail", ring: "ring-trail/40", text: "text-trail", icon: "\uD83D\uDC5F" },
  brick: { label: "Brick", color: "bg-brick", ring: "ring-brick/40", text: "text-brick", icon: "\uD83E\uDDF1" },
  rest: { label: "Rest", color: "bg-slate-500", ring: "ring-slate-500/40", text: "text-slate-400", icon: "\uD83D\uDE34" },
};

const DAY_INDEX: Record<string, number> = {
  Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6,
};

/** Actual calendar date for a session given the week's Monday start. */
export function sessionDate(weekStartISO: string, day: string): Date {
  const d = new Date(weekStartISO + "T00:00:00");
  d.setDate(d.getDate() + (DAY_INDEX[day] ?? 0));
  return d;
}

export function fmtDate(d: Date): string {
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

export function daysBetween(a: Date, b: Date): number {
  const ms = b.setHours(0, 0, 0, 0) - new Date(a).setHours(0, 0, 0, 0);
  return Math.round(ms / 86400000);
}
