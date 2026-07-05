import * as Dialog from "@radix-ui/react-dialog";
import { DRILLS } from "../data/plan";

export function DrillDialog({ drillKey }: { drillKey: string }) {
  const drill = DRILLS[drillKey];
  if (!drill) return null;

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button className="inline-flex items-center gap-1.5 rounded-full border border-water/30 bg-water/10 px-3 py-1 text-xs font-medium text-water transition hover:bg-water/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-water">
          Drill: {drill.name}
          <span aria-hidden>{"\u2197"}</span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-dusk-950/80 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-water/20 bg-dusk-900 p-6 shadow-2xl focus:outline-none">
          <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-water">
            Swim drill
          </div>
          <Dialog.Title className="font-display text-xl font-semibold text-white">
            {drill.name}
          </Dialog.Title>
          <Dialog.Description className="mt-2 text-sm text-slate-300">
            {drill.what}
          </Dialog.Description>

          <div className="mt-4 rounded-lg border border-sun-400/20 bg-sun-400/5 p-3 text-sm text-sun-400">
            <span className="font-semibold">Why it matters. </span>
            <span className="text-slate-200">{drill.why}</span>
          </div>

          <div className="mt-4">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              How to do it
            </div>
            <ol className="space-y-2">
              {drill.how.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-200">
                  <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-water/15 font-mono text-xs text-water">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <Dialog.Close asChild>
            <button className="mt-6 w-full rounded-lg bg-water/15 py-2 text-sm font-medium text-water transition hover:bg-water/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-water">
              Close
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
