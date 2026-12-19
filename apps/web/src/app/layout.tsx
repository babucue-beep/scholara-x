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
  title: "Scholara X — Smart Studies",
  description:
    "57 chapters. 6 subjects. Zero guesswork. Real-time CBSE Class 10 tuition, chapter mastery, and exam-ready notes.",
};

function SolarisLogo() {
  return (
    <svg
      className="h-11 w-11 shrink-0"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sx-ribbon-left" x1="6" y1="8" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A855F7" />
          <stop offset="1" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id="sx-ribbon-right" x1="28" y1="8" x2="8" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#A855F7" />
        </linearGradient>
      </defs>
      <rect
        x="0.75"
        y="0.75"
        width="34.5"
        height="34.5"
        rx="12"
        fill="#181229"
        stroke="rgba(192,132,252,0.18)"
        strokeWidth="1.5"
      />
      <path
        d="M9 10L25 26"
        stroke="url(#sx-ribbon-left)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M25 10L9 26"
        stroke="url(#sx-ribbon-right)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M28 5L29 7.5L31.5 8.5L29 9.5L28 12L27 9.5L24.5 8.5L27 7.5L28 5Z"
        fill="#34D399"
      />
    </svg>
  );
}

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
        <meta name="theme-color" content="#0D0917" />
      </head>
      <body className="min-h-screen bg-[#0D0917] text-[#FAF5FF] antialiased">
        <ServiceWorkerRegister />
        <header className="no-print sticky top-0 z-20 h-20 border-b border-[rgba(192,132,252,0.18)] bg-[#0D0917]/85 backdrop-blur-xl">
          <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-5 sm:px-10">
            <Link href="/" className="flex items-center gap-3">
              <SolarisLogo />
              <div className="leading-tight">
                <span className="block text-xl font-extrabold tracking-tight text-[#FAF5FF]">
                  Scholara X
                </span>
                <span className="block text-[10px] font-semibold text-[#B7ACC9]">
                  Smart Studies
                </span>
              </div>
            </Link>

            <nav className="hidden items-center gap-6 text-xs font-semibold text-[#B7ACC9] md:flex">
              <Link href="/syllabus" className="hover:text-[#FAF5FF]">
                Subjects
              </Link>
              <Link href="/modules/math-ch04-quadratic-equations" className="hover:text-[#FAF5FF]">
                Mistake Mirror
              </Link>
              <Link href="/digest/sample" className="hover:text-[#FAF5FF]">
                Parent Digest
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="inline-flex h-9 items-center rounded-xl border border-[rgba(192,132,252,0.18)] bg-[#181229] px-3.5 text-xs font-semibold text-[#FAF5FF] hover:bg-[#22193A]"
              >
                Log in
              </Link>
              <Link
                href="/onboarding?promo=SCHOLARA27"
                className="inline-flex h-9 items-center rounded-xl bg-gradient-to-r from-[#A855F7] to-[#EC4899] px-3.5 text-xs font-bold text-white hover:brightness-110"
              >
                Start Free
              </Link>
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1440px] px-5 py-6 pb-24 sm:px-10 sm:pb-10">{children}</main>
        <nav className="no-print fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-[rgba(192,132,252,0.18)] bg-[#0D0917]/95 py-2 backdrop-blur-xl sm:hidden">
          <Link href="/" className="flex flex-col items-center text-[11px] font-semibold text-[#A855F7]">
            <span>🏠</span>
            <span>Home</span>
          </Link>
          <Link href="/syllabus" className="flex flex-col items-center text-[11px] font-semibold text-[#B7ACC9]">
            <span>📚</span>
            <span>Subjects</span>
          </Link>
          <Link href="/dashboard" className="flex flex-col items-center text-[11px] font-semibold text-[#B7ACC9]">
            <span>📊</span>
            <span>Progress</span>
          </Link>
          <Link href="/digest/sample" className="flex flex-col items-center text-[11px] font-semibold text-[#B7ACC9]">
            <span>📄</span>
            <span>Digest</span>
          </Link>
        </nav>
      </body>
    </html>
  );
}
