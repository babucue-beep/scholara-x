"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import type { ColabSku } from "@/data/colab-skus";

interface CheckoutDrawerProps {
  sku: ColabSku | null;
  onClose: () => void;
}

const UPI_RAILS = ["GPay", "PhonePe", "Paytm"] as const;

export function CheckoutDrawer({ sku, onClose }: CheckoutDrawerProps) {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [rail, setRail] = useState<(typeof UPI_RAILS)[number]>("GPay");
  const [splitEnabled, setSplitEnabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!sku) return null;

  const splitCode = `CL-${sku.subject_code}-${phone.slice(-4) || "2027"}`;

  const handleUnlock = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/colab/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skuSlug: sku.slug,
          phone: phone.trim() || "guest",
          splitEnabled,
        }),
      });
      const data = (await res.json()) as {
        mode?: "razorpay" | "test";
        splitCode?: string | null;
        redirectUrl?: string;
        error?: string;
      };
      if (!res.ok) throw new Error(data.error ?? "Checkout failed");

      const finalSplitCode = data.splitCode ?? (splitEnabled ? splitCode : null);
      localStorage.setItem(
        `colab:entitlement:${sku.slug}`,
        JSON.stringify({
          slug: sku.slug,
          phone: phone.trim() || "guest",
          rail,
          splitEnabled,
          splitCode: finalSplitCode,
          unlockedAt: new Date().toISOString(),
        })
      );

      router.push(data.redirectUrl ?? `/colab/sprint/${sku.slug}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center">
      <div className="w-full max-w-md rounded-t-[6px] border border-[#CBD5E1] bg-white p-4 text-[#0B0F17] shadow-lg sm:rounded-[6px]">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
          <span className="font-mono text-xs font-bold uppercase text-[#1D4ED8]">
            CO-LAB • TEST-MODE UNLOCK
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-[6px] border border-[#CBD5E1] px-2 py-0.5 text-xs font-semibold text-[#0B0F17]"
          >
            CLOSE
          </button>
        </div>

        <div className="mt-3 space-y-3">
          <div>
            <p className="text-sm font-bold">{sku.title}</p>
            <p className="text-xs text-slate-600">
              Validity:{" "}
              <span className="font-mono tabular-nums font-semibold">
                {sku.duration_hours}h
              </span>{" "}
              • Price:{" "}
              <span className="font-mono tabular-nums font-bold text-[#1D4ED8]">
                {sku.price_label}
              </span>
            </p>
          </div>

          <label className="block text-xs font-semibold text-slate-700">
            Student / Parent Phone (Zero-Password UPI)
            <input
              type="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 h-10 w-full rounded-[6px] border border-[#CBD5E1] bg-[#F7F8FA] px-3 font-mono text-sm text-[#0B0F17] focus:border-[#1D4ED8] focus:outline-none"
            />
          </label>

          <div>
            <span className="block text-xs font-semibold text-slate-700">
              UPI Rail
            </span>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {UPI_RAILS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRail(r)}
                  className={`h-9 rounded-[6px] border text-xs font-bold ${
                    rail === r
                      ? "border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]"
                      : "border-[#CBD5E1] bg-[#F7F8FA] text-[#0B0F17]"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <label className="flex cursor-pointer items-center justify-between rounded-[6px] border border-[#CBD5E1] bg-[#F7F8FA] px-3 py-2 text-xs">
            <span>
              <strong>2-for-1 Co-Lab Split</strong> (share 1 seat with a friend)
            </span>
            <input
              type="checkbox"
              checked={splitEnabled}
              onChange={(e) => setSplitEnabled(e.target.checked)}
              className="h-4 w-4 accent-[#1D4ED8]"
            />
          </label>

          {splitEnabled && (
            <p className="rounded-[6px] border border-[#15803D]/30 bg-[#F0FDF4] px-3 py-1.5 font-mono text-xs text-[#15803D]">
              Split Code: <strong>{splitCode}</strong>
            </p>
          )}

          {error && (
            <p className="rounded-[6px] border border-[#DC2626]/30 bg-[#FEF2F2] px-3 py-1.5 text-xs text-[#DC2626]">
              {error}
            </p>
          )}

          <button
            type="button"
            disabled={loading}
            onClick={handleUnlock}
            className="min-h-[46px] w-full rounded-[6px] bg-[#1D4ED8] px-4 py-2.5 font-mono text-sm font-bold text-white hover:bg-[#1E40AF] disabled:opacity-60"
          >
            {loading ? "PROCESSING..." : `START PREP NOW · ${sku.price_label}`}
          </button>
        </div>
      </div>
    </div>
  );
}
