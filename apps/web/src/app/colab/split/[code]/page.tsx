"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function ColabSplitRedeemPage() {
  const params = useParams<{ code: string }>();
  const router = useRouter();
  const code = params.code ?? "";

  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/colab/split/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, phone }),
      });
      const data = (await res.json()) as {
        redirectUrl?: string;
        error?: string;
      };
      if (!res.ok || !data.redirectUrl) {
        throw new Error(data.error ?? "Failed to claim split seat");
      }
      router.push(data.redirectUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to claim seat");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md space-y-4">
      <div className="rounded-[6px] border border-[#CBD5E1] bg-white p-4">
        <span className="font-mono text-[11px] font-bold uppercase text-[#15803D]">
          2-FOR-1 CO-LAB SPLIT • FREE SEAT
        </span>
        <h1 className="mt-1 text-lg font-bold text-[#0B0F17]">
          Claim Your Paired Sprint Seat
        </h1>
        <p className="mt-1 font-mono text-xs text-slate-600">
          Invite Code: <strong>{code}</strong>
        </p>

        <form onSubmit={handleClaim} className="mt-4 space-y-3">
          <label className="block text-xs font-semibold text-slate-700">
            Your 10-Digit Phone Number
            <input
              type="tel"
              required
              placeholder="9876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 h-10 w-full rounded-[6px] border border-[#CBD5E1] bg-[#F7F8FA] px-3 font-mono text-sm text-[#0B0F17] focus:border-[#1D4ED8] focus:outline-none"
            />
          </label>

          {error && (
            <p className="rounded-[6px] border border-[#DC2626]/30 bg-[#FEF2F2] px-3 py-2 text-xs text-[#DC2626]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="min-h-[46px] w-full rounded-[6px] bg-[#1D4ED8] px-4 py-2.5 font-mono text-sm font-bold text-white hover:bg-[#1E40AF] disabled:opacity-60"
          >
            {loading ? "CLAIMING..." : "CLAIM FREE SEAT & START →"}
          </button>
        </form>
      </div>
    </div>
  );
}
