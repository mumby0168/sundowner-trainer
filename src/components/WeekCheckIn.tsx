import {
  ASSESSMENTS,
  LENGTHS_750,
  SWIM_COMFORT,
  type Assessment,
} from "../data/plan";

/** Change vs the previous assessed week. Null means no earlier week to compare. */
function Delta({ diff, unit }: { diff: number | null; unit?: string }) {
  if (diff === null)
    return (
      <span className="text-[11px] font-medium text-slate-500">baseline</span>
    );
  if (diff === 0)
    return (
      <span className="text-[11px] font-medium text-slate-500">no change</span>
    );
  const up = diff > 0;
  return (
    <span
      className={`text-[11px] font-semibold ${up ? "text-trail" : "text-brick"}`}
    >
      {up ? "▲" : "▼"} {up ? "+" : ""}
      {diff}
      {unit ? ` ${unit}` : ""}
    </span>
  );
}

function Tile({
  label,
  children,
  delta,
}: {
  label: string;
  children: React.ReactNode;
  delta: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-white/5 bg-dusk-900/60 p-3">
      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </div>
      <div className="mt-1">{children}</div>
      <div className="mt-1.5">{delta}</div>
    </div>
  );
}

export function WeekCheckIn({
  weekNumber,
  isUpcoming,
}: {
  weekNumber: number;
  isUpcoming: boolean;
}) {
  const a: Assessment | undefined = ASSESSMENTS[weekNumber];

  // Future weeks stay clean; past/current weeks show where the check-in will go.
  if (!a) {
    if (isUpcoming) return null;
    return (
      <div className="mt-6 rounded-xl border border-dashed border-white/10 p-4 text-center text-xs text-slate-500">
        No check-in yet — filled in once the week is done.
      </div>
    );
  }

  const prev = Object.keys(ASSESSMENTS)
    .map(Number)
    .filter((n) => n < weekNumber)
    .sort((x, y) => y - x)
    .map((n) => ASSESSMENTS[n])[0];

  const swimPct = Math.max((a.longestSwim / LENGTHS_750) * 100, 2);

  return (
    <section className="mt-6 rounded-xl border border-sun-400/15 bg-white/[0.02] p-4">
      <div className="text-xs font-semibold uppercase tracking-wider text-sun-400">
        Week {weekNumber} check-in
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
        <Tile
          label="Sessions"
          delta={<Delta diff={prev ? a.completed - prev.completed : null} />}
        >
          <div className="font-display text-2xl font-bold text-white">
            {a.completed}
            <span className="text-sm font-medium text-slate-400">/4</span>
          </div>
        </Tile>

        <Tile
          label="Longest swim"
          delta={
            <Delta
              diff={prev ? a.longestSwim - prev.longestSwim : null}
              unit={Math.abs(a.longestSwim - (prev?.longestSwim ?? 0)) === 1 ? "length" : "lengths"}
            />
          }
        >
          <div className="font-display text-2xl font-bold text-white">
            {a.longestSwim}
            <span className="text-sm font-medium text-slate-400">
              /{LENGTHS_750}
            </span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-water"
              style={{ width: `${swimPct}%` }}
            />
          </div>
        </Tile>

        <Tile
          label="Swim comfort"
          delta={
            <Delta diff={prev ? a.swimComfort - prev.swimComfort : null} />
          }
        >
          <div className="font-display text-sm font-semibold leading-6 text-white sm:text-base">
            {SWIM_COMFORT[a.swimComfort - 1]}
          </div>
          <div className="mt-1.5 flex gap-1">
            {SWIM_COMFORT.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-full ${
                  i < a.swimComfort ? "bg-water" : "bg-white/10"
                }`}
              />
            ))}
          </div>
        </Tile>
      </div>

      <div className="mt-3 text-[13px] leading-snug text-slate-300">
        <span className="font-semibold text-slate-200">Bike &amp; run. </span>
        {a.bikeRun}
      </div>

      <ul className="mt-3 space-y-1.5 border-t border-white/5 pt-3">
        {a.notes.map((line, i) => (
          <li
            key={i}
            className="flex gap-2 text-[13px] leading-snug text-slate-400"
          >
            <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-sun-400/60" />
            <span>{line}</span>
          </li>
        ))}
      </ul>

      {a.focus && (
        <div className="mt-3 rounded-lg border border-sun-400/20 bg-sun-400/5 p-3 text-sm">
          <span className="font-semibold text-sun-400">Next week's focus. </span>
          <span className="text-slate-200">{a.focus}</span>
        </div>
      )}
    </section>
  );
}
