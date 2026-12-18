import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Scholara X — CBSE Class 10 Live Tuition",
  description:
    "Real-time private online tuition platform for CBSE Class 10 (2026–27 board batch).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <header className="no-print sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2 font-bold text-indigo-700">
              <span className="rounded-lg bg-indigo-600 px-2 py-1 text-xs text-white">
                SX
              </span>
              <span>Scholara X</span>
              <span className="hidden text-xs font-normal text-slate-500 sm:inline">
                CBSE Class 10 (2026–27)
              </span>
            </Link>
            <nav className="flex items-center gap-4 text-sm font-medium text-slate-600">
              <Link href="/modules/math-ch04-quadratic-equations" className="hover:text-indigo-600">
                Maths
              </Link>
              <Link href="/modules/sci-ch09-light-reflection-refraction" className="hover:text-indigo-600">
                Science
              </Link>
              <Link href="/digest" className="hover:text-indigo-600">
                Parent Digest
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
