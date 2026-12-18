import { NextResponse } from "next/server";
import { createHmac, randomBytes } from "node:crypto";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { sendWhatsAppTemplate } from "@/lib/whatsapp-cloud";

export async function POST(request: Request) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET ?? "";
  const signature = request.headers.get("x-razorpay-signature") ?? "";
  const rawBody = await request.text();

  if (!secret || !signature) {
    return NextResponse.json({ error: "Missing webhook signature" }, { status: 401 });
  }

  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  if (expected !== signature) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const event = JSON.parse(rawBody) as {
    event?: string;
    payload?: {
      payment?: {
        entity?: {
          id?: string;
          amount?: number;
          notes?: Record<string, string>;
        };
      };
    };
  };

  if (event.event !== "payment.captured") {
    return NextResponse.json({ ok: true, ignored: event.event });
  }

  const payment = event.payload?.payment?.entity;
  const paymentRef = payment?.id ?? "";
  const notes = payment?.notes ?? {};
  const skuSlug = notes.sku_slug ?? "";
  const skuId = notes.sku_id ?? "";
  const guestPhoneHash = notes.guest_phone_hash ?? "";
  const splitEnabled = notes.split_enabled === "true";
  const durationHours = Number(notes.duration_hours ?? 72);

  const admin = getSupabaseAdmin();
  if (!admin || !paymentRef || !skuId) {
    return NextResponse.json({ ok: true, note: "Missing Supabase or SKU metadata" });
  }

  const splitCode = splitEnabled
    ? `CL-${randomBytes(3).toString("hex").toUpperCase()}`
    : null;
  const expiresAt = new Date(
    Date.now() + durationHours * 3600 * 1000
  ).toISOString();

  await admin.from("student_sachet_entitlements").upsert(
    {
      guest_phone_hash: guestPhoneHash,
      sachet_sku_id: skuId,
      payment_ref: paymentRef,
      amount_paid_inr: Math.round((payment?.amount ?? 0) / 100),
      split_invite_code: splitCode,
      expires_at: expiresAt,
    },
    { onConflict: "payment_ref" }
  );

  // Soft-fail WhatsApp receipt/split notification
  if (notes.phone) {
    await sendWhatsAppTemplate({
      to: notes.phone,
      templateName: "colab_sachet_receipt",
      params: [skuSlug, splitCode ?? "N/A"],
    });
  }

  return NextResponse.json({
    ok: true,
    splitCode,
    accessUrl: `/colab/sprint/${skuSlug}?ref=${paymentRef}`,
  });
}
