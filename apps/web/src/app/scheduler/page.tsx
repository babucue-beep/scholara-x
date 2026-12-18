import Link from "next/link";

const MOCK_EXAMS = [
  {
    id: "math-ch04-quadratic-equations",
    subject: "MATH_041",
    title: "Quadratic Equations — Board Pattern Mock",
    date: "Sunday • 10:00 AM IST",
    duration: "30 min",
    marks: 20,
  },
  {
    id: "sci-ch09-light-reflection-refraction",
    subject: "SCI_086",
    title: "Light: Reflection & Refraction — Numericals Mock",
    date: "Wednesday • 6:00 PM IST",
    duration: "30 min",
    marks: 20,
  },
  {
    id: "sst-ch02-nationalism-in-india",
    subject: "SST_087",
    title: "Nationalism in India — Timeline & Map Mock",
    date: "Friday • 6:00 PM IST",
    duration: "25 min",
    marks: 15,
  },
];

export default function SchedulerPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-cyan-900 via-slate-900 to-emerald-950 p-6 text-white shadow-xl">
        <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-extrabold text-cyan-300 ring-1 ring-cyan-400/30">
          📅 2027 Board Prep
        </span>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
          CBSE Mock Exam Scheduler
        </h1>
        <p className="mt-1 text-sm text-cyan-100">
          Timed board-pattern mocks with offline auto-save and 72h remediation.
        </p>
      </section>

      <section className="space-y-3">
        {MOCK_EXAMS.map((exam) => (
          <div
            key={exam.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-slate-200 bg-white p-4 shadow-sm"
          >
            <div>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-extrabold text-indigo-700">
                {exam.subject} • {exam.marks} Marks
              </span>
              <h2 className="mt-1.5 text-base font-extrabold text-slate-900">
                {exam.title}
              </h2>
              <p className="text-xs font-medium text-slate-500">
                {exam.date} • {exam.duration}
              </p>
            </div>
            <Link
              href={`/exam/${exam.id}`}
              className="inline-flex min-h-[44px] items-center justify-center rounded-2xl border-b-4 border-indigo-800 bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2 text-sm font-extrabold text-white transition hover:brightness-110 active:translate-y-1 active:border-b-0"
            >
              Start Mock →
            </Link>
          </div>
        ))}
      </section>
    </div>
  );
}
