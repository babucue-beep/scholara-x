import type { Metadata } from "next";
import Link from "next/link";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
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
    "57 chapters. 6 subjects. Real-time CBSE Class 10 tuition, chapter mastery, and exam-ready notes.",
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
        <meta name="theme-color" content="#090D16" />
      </head>
      <body className="min-h-screen bg-[#090D16] text-slate-100 antialiased">
        <ServiceWorkerRegister />
        <header className="no-print sticky top-0 z-20 border-b border-white/[0.08] bg-[#090D16]/85 backdrop-blur-xl">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2.5 font-extrabold text-white">
              <span className="rounded-xl bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] px-2.5 py-1 text-xs font-bold text-white">
                SX
              </span>
              <span className="tracking-tight">Scholara X</span>
            </Link>
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="inline-flex h-9 items-center rounded-xl border border-white/[0.08] bg-[#111827] px-3.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
              >
                Login
              </Link>
              <Link
                href="/onboarding?promo=SCHOLARA27"
                className="inline-flex h-9 items-center rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] px-3.5 text-xs font-bold text-white hover:brightness-110"
              >
                Start Free
              </Link>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-6 pb-24 sm:pb-10">{children}</main>
        <nav className="no-print fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-white/[0.08] bg-[#090D16]/95 py-2 backdrop-blur-xl sm:hidden">
          <Link href="/" className="flex flex-col items-center text-[11px] font-semibold text-indigo-400">
            <span>🏠</span>
            <span>Home</span>
          </Link>
          <Link href="/syllabus" className="flex flex-col items-center text-[11px] font-semibold text-slate-400">
            <span>📚</span>
            <span>Chapters</span>
          </Link>
          <Link href="/dashboard" className="flex flex-col items-center text-[11px] font-semibold text-slate-400">
            <span>📊</span>
            <span>Progress</span>
          </Link>
          <Link href="/digest/sample" className="flex flex-col items-center text-[11px] font-semibold text-slate-400">
            <span>📄</span>
            <span>Report</span>
          </Link>
        </nav>
      </body>
    </html>
  );
}
