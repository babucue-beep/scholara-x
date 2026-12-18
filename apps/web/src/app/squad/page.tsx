import Link from "next/link";

const SQUAD_MEMBERS = [
  { rank: 1, name: "Aarav S.", xp: 1580, streak: 12, badge: "👑 Topper" },
  { rank: 2, name: "Diya M.", xp: 1410, streak: 9, badge: "⚡ Fast Solver" },
  { rank: 3, name: "You (Demo)", xp: 1240, streak: 7, badge: "🔥 On Fire" },
  { rank: 4, name: "Rohan K.", xp: 1120, streak: 5, badge: "🧪 Lab Pro" },
];

export default function SquadPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-violet-950 p-6 text-white shadow-xl">
        <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-extrabold text-indigo-300 ring-1 ring-indigo-400/30">
          🏆 Batch CBSE-2027-ALPHA
        </span>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
          Live Study Squad Leaderboard
        </h1>
        <p className="mt-1 text-sm text-indigo-200">
          Earn XP from Interactive Labs, Module Quizzes, and 72h Comeback Drills.
        </p>
      </section>

      <section className="space-y-3">
        {SQUAD_MEMBERS.map((m) => (
          <div
            key={m.rank}
            className={`flex items-center justify-between rounded-2xl border-2 p-4 shadow-sm ${
              m.rank === 3
                ? "border-indigo-500 bg-indigo-50/70"
                : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 font-mono text-sm font-extrabold text-white">
                #{m.rank}
              </span>
              <div>
                <p className="text-sm font-extrabold text-slate-900">{m.name}</p>
                <p className="text-xs font-semibold text-slate-500">
                  🔥 {m.streak}d streak • {m.badge}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 font-mono text-xs font-extrabold text-emerald-700">
              {m.xp} XP
            </span>
          </div>
        ))}
      </section>

      <Link
        href="/"
        className="inline-flex min-h-[44px] items-center rounded-2xl border-2 border-b-4 border-slate-300 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 active:translate-y-0.5"
      >
        ← Back to Mission Hub
      </Link>
    </div>
  );
}
