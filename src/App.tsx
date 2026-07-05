import { Header } from "./components/Header";
import { WeekList } from "./components/WeekList";

export default function App() {
  // Single source of "now" for the whole app. Uses the real current date.
  const today = new Date();

  return (
    <div className="min-h-full">
      <Header today={today} />
      <main>
        <WeekList today={today} />
      </main>
      <footer className="mx-auto max-w-3xl px-5 pb-12 pt-2 text-center text-xs text-slate-600">
        <p>
          Sprint distances: 750m swim {"\u00b7"} 20km bike {"\u00b7"} 5km run.
          Swim targets in 25m pool lengths (750m = 30 lengths).
        </p>
        <p className="mt-1">
          Not a substitute for coaching. Build gradually and stop if anything hurts.
        </p>
      </footer>
    </div>
  );
}
