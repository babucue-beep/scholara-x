import React from "react";

export default function ColabLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="min-h-screen bg-[#F7F8FA] text-[#0B0F17]"
      style={
        {
          "--colab-surface": "#F7F8FA",
          "--colab-ink": "#0B0F17",
          "--colab-primary": "#1D4ED8",
          "--colab-caution": "#D97706",
          "--colab-verified": "#15803D",
          "--colab-error": "#DC2626",
        } as React.CSSProperties
      }
    >
      <div className="mx-auto max-w-3xl px-3 py-4 sm:px-4">{children}</div>
    </div>
  );
}
