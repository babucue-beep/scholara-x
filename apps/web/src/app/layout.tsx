import type { Metadata } from "next";
import Link from "next/link";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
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
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <header className="no-print sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2.5 font-extrabold text-slate-900">
              <span className="rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                SX
              </span>
              <span className="tracking-tight">Scholara X</span>
              <span className="hidden rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 sm:inline">
                Class 10 • 2026–27
              </span>
            </Link>
            <nav className="flex items-center gap-3 text-xs font-semibold text-slate-600 sm:gap-5 sm:text-sm">
              <Link
                href="/modules/math-ch04-quadratic-equations"
                className="rounded-lg px-2 py-1 hover:bg-indigo-50 hover:text-indigo-700"
              >
                Maths
              </Link>
              <Link
                href="/modules/sci-ch09-light-reflection-refraction"
                className="rounded-lg px-2 py-1 hover:bg-cyan-50 hover:text-cyan-700"
              >
                Science
              </Link>
              <Link
                href="/digest"
                className="rounded-lg px-2 py-1 hover:bg-slate-100 hover:text-slate-900"
              >
                Parent Digest
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-6 pb-24 sm:pb-8">{children}</main>
        <nav className="no-print fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-slate-200 bg-white/95 py-2 backdrop-blur-md sm:hidden">
          <Link href="/" className="flex flex-col items-center text-[11px] font-bold text-indigo-700">
            <span>🏠</span>
            <span>Hub</span>
          </Link>
          <Link href="/modules/math-ch04-quadratic-equations" className="flex flex-col items-center text-[11px] font-bold text-slate-600">
            <span>🧪</span>
            <span>Labs</span>
          </Link>
          <Link href="/exam/math-ch04-quadratic-equations" className="flex flex-col items-center text-[11px] font-bold text-slate-600">
            <span>⚡</span>
            <span>Quiz</span>
          </Link>
          <Link href="/digest" className="flex flex-col items-center text-[11px] font-bold text-slate-600">
            <span>📊</span>
            <span>Digest</span>
          </Link>
        </nav>
      </body>
    </html>
  );
}
