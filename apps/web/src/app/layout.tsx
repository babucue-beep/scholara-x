import type { Metadata } from "next";
import Link from "next/link";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { ButtonHintBubble } from "@/components/SimpleCopyHint";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "Scholara X — CBSE Class 10 Live Tuition",
  description:
    "Gamified real-time private online tuition platform for CBSE Class 10 (2026–27 board batch).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#05070B" />
      </head>
      <body className="min-h-screen bg-[#0A0A12] text-slate-100 antialiased">
        <ServiceWorkerRegister />
        <header className="no-print sticky top-0 z-20 border-b border-white/10 bg-[#0A0A12]/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2.5 font-extrabold text-white">
              <span className="rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                SX
              </span>
              <span className="tracking-tight">Scholara X</span>
              <span className="hidden rounded-full bg-indigo-500/20 px-2 py-0.5 text-[11px] font-semibold text-indigo-300 ring-1 ring-indigo-400/30 sm:inline">
                Class 10 • 2026–27
              </span>
            </Link>
            <nav className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-300 sm:gap-3 sm:text-sm">
              <Link
                href="/syllabus"
                className="rounded-lg px-2 py-1 hover:bg-white/10 hover:text-white"
              >
                All 57 Chapters
              </Link>
              <Link
                href="/planner"
                className="rounded-lg px-2 py-1 hover:bg-white/10 hover:text-white"
              >
                School Exam Calendar
              </Link>
              <Link
                href="/squad"
                className="hidden rounded-lg px-2 py-1 hover:bg-white/10 hover:text-white sm:inline"
              >
                Squad
              </Link>
              <Link
                href="/dashboard"
                className="rounded-lg px-2 py-1 hover:bg-white/10 hover:text-white"
              >
                Dashboard
              </Link>
              <Link
                href="/login"
                className="rounded-lg border border-white/15 px-2.5 py-1 text-slate-200 hover:bg-white/10"
              >
                Login
              </Link>
              <ButtonHintBubble hint="See a 1-minute tour of how it works">
                <Link
                  href="/demo"
                  className="rounded-lg bg-fuchsia-500/20 px-2.5 py-1 text-fuchsia-300 ring-1 ring-fuchsia-400/30 hover:bg-fuchsia-500/30"
                >
                  Walkthrough Demo
                </Link>
              </ButtonHintBubble>
              <ButtonHintBubble hint="Add a new student for the 30-seat pilot">
                <Link
                  href="/onboarding"
                  className="rounded-lg bg-indigo-600 px-2.5 py-1 font-bold text-white hover:bg-indigo-500"
                >
                  Onboard Student
                </Link>
              </ButtonHintBubble>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-6 pb-24 sm:pb-8">{children}</main>
        <nav className="no-print fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-white/10 bg-[#0A0A12]/90 py-2 backdrop-blur-xl sm:hidden">
          <Link href="/" className="flex flex-col items-center text-[11px] font-bold text-indigo-400">
            <span>🏠</span>
            <span>Hub</span>
          </Link>
          <Link href="/squad" className="flex flex-col items-center text-[11px] font-bold text-slate-400">
            <span>🏆</span>
            <span>Squad</span>
          </Link>
          <Link href="/scheduler" className="flex flex-col items-center text-[11px] font-bold text-slate-400">
            <span>📅</span>
            <span>Mocks</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center text-[11px] font-bold text-slate-400">
            <span>⚡</span>
            <span>Profile</span>
          </Link>
        </nav>
      </body>
    </html>
  );
}
