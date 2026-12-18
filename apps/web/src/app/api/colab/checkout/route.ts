import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { COLAB_SKUS } from "@/data/colab-skus";
import { getSupabaseAdmin, hashPhone } from "@/lib/supabase-admin";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      skuSlug?: string;
      phone?: string;
      splitEnabled?: boolean;
    };

    const skuSlug = body.skuSlug?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const splitEnabled = Boolean(body.splitEnabled);

    if (!skuSlug) {
      return NextResponse.json({ error: "skuSlug is required" }, { status: 400 });
    }

    const admin = getSupabaseAdmin();
    let priceInr: number | null = null;
    let durationHours = 72;
    let skuId: string | null = null;

    if (admin) {
      const { data } = await admin
        .from("sachet_skus")
        .select("id, price_inr, duration_hours")
        .eq("slug", skuSlug)
        .eq("is_active", true)
        .maybeSingle();

      if (data) {
        skuId = data.id as string;
        priceInr = data.price_inr as number;
        durationHours = (data.duration_hours as number) ?? 72;
      }
    }

    if (priceInr === null) {
      const fallback = COLAB_SKUS.find((s) => s.slug === skuSlug);
      if (!fallback) {
        return NextResponse.json({ error: "SKU not found" }, { status: 404 });
      }
      priceInr = fallback.price_inr;
      durationHours = fallback.duration_hours;
    }

    const keyId = process.env.RAZORPAY_KEY_ID ?? "";
    const keySecret = process.env.RAZORPAY_KEY_SECRET ?? "";
    const guestPhoneHash = hashPhone(phone || "guest");

    if (keyId && keySecret) {
      const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
      const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: priceInr * 100,
          currency: "INR",
          receipt: `colab_${Date.now()}`,
          notes: {
            sku_slug: skuSlug,
            sku_id: skuId ?? "",
            guest_phone_hash: guestPhoneHash,
            split_enabled: String(splitEnabled),
            duration_hours: String(durationHours),
          },
        }),
      });

      if (!rzpRes.ok) {
        const errText = await rzpRes.text();
        return NextResponse.json(
          { error: `Razorpay order failed: ${errText}` },
          { status: 502 }
        );
      }

      const order = (await rzpRes.json()) as { id: string; amount: number };
      return NextResponse.json({
        mode: "razorpay",
        keyId,
        orderId: order.id,
        amount: order.amount,
        currency: "INR",
        skuSlug,
      });
    }

    // Test-mode fallback when Razorpay keys are not configured
    const allowTest =
      process.env.NEXT_PUBLIC_COLAB_TEST_MODE === "true" || !keyId;
    if (!allowTest) {
      return NextResponse.json(
        { error: "Payment gateway not configured" },
        { status: 503 }
      );
    }

    const splitCode = splitEnabled
      ? `CL-${randomBytes(3).toString("hex").toUpperCase()}`
      : null;

    if (admin && skuId) {
      const expiresAt = new Date(
        Date.now() + durationHours * 3600 * 1000
      ).toISOString();
      await admin.from("student_sachet_entitlements").insert({
        guest_phone_hash: guestPhoneHash,
        sachet_sku_id: skuId,
        payment_ref: `test_${Date.now()}`,
        amount_paid_inr: priceInr,
        split_invite_code: splitCode,
        expires_at: expiresAt,
      });
    }

    return NextResponse.json({
      mode: "test",
      skuSlug,
      splitCode,
      redirectUrl: `/colab/sprint/${skuSlug}`,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Checkout failed" },
      { status: 500 }
    );
  }
}
