import Link from "next/link";

const BADGES = [
  { icon: "🔥", title: "7-Day Streak", desc: "Studied 7 days in a row" },
  { icon: "📐", title: "Parabola Pro", desc: "Mastered Discriminant Lab" },
  { icon: "🔭", title: "Optics Ace", desc: "Solved Mirror Formula with 0 sign errors" },
  { icon: "🛡️", title: "DPDP Verified", desc: "Parent consent active" },
];

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 p-6 text-white shadow-xl">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 text-2xl font-extrabold shadow-md">
            DS
          </div>
          <div>
            <h1 className="text-xl font-extrabold sm:text-2xl">Demo Student</h1>
            <p className="text-xs font-semibold text-indigo-200">
              CBSE Class 10 • Batch CBSE-2027-ALPHA
            </p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-extrabold text-amber-300">
            🔥 7d Streak
          </span>
          <span className="rounded-full bg-emerald-500/20 px-3 py-1 font-mono text-xs font-extrabold text-emerald-300">
            ⚡ 1,240 XP
          </span>
          <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-extrabold text-cyan-300">
            🏆 Rank #3 in Squad
          </span>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {BADGES.map((b) => (
          <div
            key={b.title}
            className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white p-4 shadow-sm"
          >
            <span className="text-2xl">{b.icon}</span>
            <div>
              <p className="text-sm font-extrabold text-slate-900">{b.title}</p>
              <p className="text-xs text-slate-500">{b.desc}</p>
            </div>
          </div>
        ))}
      </section>

      <Link
        href="/digest"
        className="inline-flex min-h-[44px] items-center rounded-2xl border-b-4 border-indigo-800 bg-indigo-600 px-5 py-2 text-sm font-extrabold text-white active:translate-y-1 active:border-b-0"
      >
        Open 1-Page Parent Digest →
      </Link>
    </div>
  );
}
