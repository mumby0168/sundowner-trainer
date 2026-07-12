import { useEffect, useRef, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { PLAN, type Week } from "../data/plan";
import { DISCIPLINE, sessionDate, fmtDate, daysBetween } from "../lib/helpers";
import { DrillDialog } from "./DrillDialog";
import { WeekCheckIn } from "./WeekCheckIn";

type WeekStatus = "past" | "current" | "future";

function weekStatus(week: Week, today: Date): WeekStatus {
  const start = new Date(week.start + "T00:00:00");
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  if (today >= end) return "past";
  if (today >= start) return "current";
  return "future";
}

function DayCard({
  week,
  day,
  today,
}: {
  week: Week;
  day: Week["sessions"][number];
  today: Date;
}) {
  const s = day.session;
  const meta = DISCIPLINE[s.discipline];
  const date = sessionDate(week.start, day.day);
  const offset = daysBetween(new Date(today), new Date(date));
  const isToday = offset === 0;
  const isPast = offset < 0;
  const isRace = s.title.includes("RACE DAY");

  return (
    <div
      className={[
        "rounded-xl border p-4 transition",
        isRace
          ? "border-brick/40 bg-brick/10"
          : "border-white/5 bg-white/[0.02]",
        isToday ? "ring-2 ring-sun-400" : "",
        isPast && !isRace ? "opacity-50" : "",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${meta.text} ring-1 ${meta.ring}`}
            >
              <span className="opacity-90">{meta.icon}</span>
              {meta.label}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
              {fmtDate(date)}
            </span>
            {isToday && (
              <span className="rounded-full bg-sun-400 px-1.5 py-0.5 text-[10px] font-bold text-dusk-950">
                TODAY
              </span>
            )}
          </div>
          <div className="mt-1.5 font-display text-[15px] font-semibold text-white">
            {s.title}
          </div>
          <div className="mt-0.5 text-sm text-slate-400">{s.summary}</div>
        </div>
      </div>

      <ul className="mt-3 space-y-1.5 border-t border-white/5 pt-3">
        {s.detail.map((line, i) => (
          <li key={i} className="flex gap-2 text-[13px] leading-snug text-slate-300">
            <span className={`mt-1.5 h-1 w-1 flex-none rounded-full ${meta.color}`} />
            <span>{line}</span>
          </li>
        ))}
      </ul>

      {s.drill && (
        <div className="mt-3">
          <DrillDialog drillKey={s.drill} />
        </div>
      )}
    </div>
  );
}

function WeekChip({
  week,
  status,
}: {
  week: Week;
  status: WeekStatus;
}) {
  return (
    <Tabs.Trigger
      value={`week-${week.number}`}
      id={`chip-week-${week.number}`}
      className={[
        "group relative flex snap-start flex-col items-center justify-center rounded-xl px-3.5 py-2 outline-none transition",
        "min-w-[3.25rem] focus-visible:ring-2 focus-visible:ring-sun-400",
        // resting look, dimmed for weeks already done
        status === "past"
          ? "text-slate-500 hover:text-slate-300"
          : "text-slate-300 hover:text-white",
        // current week (not selected) keeps a soft ring so you can find "now"
        status === "current"
          ? "ring-1 ring-sun-400/40 data-[state=active]:ring-0"
          : "",
        // selected week fills solid
        "data-[state=active]:bg-sun-500 data-[state=active]:text-dusk-950",
      ].join(" ")}
    >
      <span className="text-[9px] font-medium uppercase tracking-wide opacity-60">
        wk
      </span>
      <span className="font-display text-lg font-bold leading-none">
        {week.number}
      </span>
      {status === "current" && (
        <span
          aria-hidden
          className="mt-1 h-1 w-1 rounded-full bg-sun-400 group-data-[state=active]:bg-dusk-950"
        />
      )}
    </Tabs.Trigger>
  );
}

export function WeekList({ today }: { today: Date }) {
  // Default to the current week, else the next upcoming one, else week 1.
  const initial =
    PLAN.find((w) => weekStatus(w, today) === "current") ??
    PLAN.find((w) => new Date(w.start + "T00:00:00") >= today) ??
    PLAN[0];

  const [value, setValue] = useState(`week-${initial.number}`);
  const didMount = useRef(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Keep the active chip in view within the horizontal strip.
  useEffect(() => {
    const n = value.replace("week-", "");
    document
      .getElementById(`chip-week-${n}`)
      ?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });

    // On a user switch (not first paint), bring the week's sessions up under the strip.
    if (didMount.current) {
      contentRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
    }
    didMount.current = true;
  }, [value]);

  return (
    <Tabs.Root value={value} onValueChange={setValue}>
      {/* Week switcher — sticky so you can jump weeks from anywhere in the scroll. */}
      <div className="sticky top-0 z-20 border-b border-white/5 bg-dusk-950/70 backdrop-blur-md">
        <Tabs.List
          aria-label="Training weeks"
          className="no-scrollbar mx-auto flex max-w-3xl snap-x gap-2 overflow-x-auto px-5 py-3"
        >
          {PLAN.map((week) => (
            <WeekChip
              key={week.number}
              week={week}
              status={weekStatus(week, today)}
            />
          ))}
        </Tabs.List>
      </div>

      <div ref={contentRef} className="mx-auto max-w-3xl scroll-mt-20 px-5 py-6">
        {PLAN.map((week) => {
          const start = sessionDate(week.start, "Mon");
          const status = weekStatus(week, today);
          return (
            <Tabs.Content
              key={week.number}
              value={`week-${week.number}`}
              className="outline-none focus-visible:ring-2 focus-visible:ring-sun-400"
            >
              <div className="mb-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h2 className="font-display text-2xl font-bold text-white">
                    {week.theme}
                  </h2>
                  {status === "current" && (
                    <span className="rounded-full bg-sun-400/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-sun-400">
                      this week
                    </span>
                  )}
                  {status === "past" && (
                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                      done
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-slate-400">
                  Week {week.number} {"·"} {fmtDate(start).replace(/^\w+, /, "")}{" "}
                  {"·"} {week.intent}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {week.sessions.map((day) => (
                  <DayCard key={day.day} week={week} day={day} today={today} />
                ))}
              </div>

              <WeekCheckIn
                weekNumber={week.number}
                isUpcoming={status === "future"}
              />
            </Tabs.Content>
          );
        })}
      </div>
    </Tabs.Root>
  );
}
