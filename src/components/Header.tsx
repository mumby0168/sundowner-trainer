import { RACE_DATE, RACE_NAME, RACE_LOCATION, POOL } from "../data/plan";
import { daysBetween } from "../lib/helpers";

export function Header({ today }: { today: Date }) {
  const race = new Date(RACE_DATE + "T00:00:00");
  const daysToGo = daysBetween(new Date(today), new Date(race));
  const weeksToGo = Math.max(0, Math.ceil(daysToGo / 7));

  return (
    <header className="relative overflow-hidden border-b border-white/5">
      {/* Sundown horizon band */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 opacity-70"
        style={{
          background:
            "radial-gradient(60% 120% at 50% 0%, rgba(255,157,60,0.35) 0%, rgba(249,115,22,0.12) 40%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-3xl px-5 pb-8 pt-10 sm:pt-14">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-sun-400">
          10-week plan
        </div>
        <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
          {RACE_NAME}
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          {RACE_LOCATION} {"\u00b7"} Sat 12 Sep 2026
        </p>

        <div className="mt-6 flex flex-wrap items-end gap-x-8 gap-y-4">
          <div>
            <div className="font-display text-5xl font-bold tabular-nums text-white sm:text-6xl">
              {daysToGo > 0 ? daysToGo : 0}
            </div>
            <div className="text-xs uppercase tracking-wider text-slate-400">
              days to go
            </div>
          </div>
          <div>
            <div className="font-display text-3xl font-semibold tabular-nums text-sun-400">
              {weeksToGo}
            </div>
            <div className="text-xs uppercase tracking-wider text-slate-400">
              weeks left
            </div>
          </div>
          <div className="ml-auto text-right text-xs text-slate-400">
            <div className="font-mono text-water">750m {"\u00b7"} 20km {"\u00b7"} 5km</div>
            <div className="mt-1">swim {"\u00b7"} bike {"\u00b7"} run</div>
            <div className="mt-2 text-[11px] text-slate-500">{POOL}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
