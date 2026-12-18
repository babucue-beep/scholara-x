import { NextResponse } from "next/server";
import { getSupabaseAdmin, hashPhone } from "@/lib/supabase-admin";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { code?: string; phone?: string };
    const code = body.code?.trim().toUpperCase() ?? "";
    const phone = body.phone?.trim() ?? "";

    if (!code || phone.replace(/[^\d]/g, "").length < 10) {
      return NextResponse.json(
        { error: "Valid split code and 10-digit phone are required" },
        { status: 400 }
      );
    }

    const admin = getSupabaseAdmin();
    if (!admin) {
      // Test-mode fallback when Supabase is not configured
      return NextResponse.json({
        ok: true,
        redirectUrl: "/colab/sprint/math-041-quadratic-drop",
      });
    }

    const { data: entitlement, error } = await admin
      .from("student_sachet_entitlements")
      .select("id, expires_at, split_claimed_by, sachet_skus(slug)")
      .eq("split_invite_code", code)
      .maybeSingle();

    if (error || !entitlement) {
      return NextResponse.json({ error: "Invalid split code" }, { status: 404 });
    }

    if (entitlement.split_claimed_by) {
      return NextResponse.json(
        { error: "Split seat already claimed" },
        { status: 409 }
      );
    }

    if (new Date(entitlement.expires_at as string).getTime() < Date.now()) {
      return NextResponse.json(
        { error: "Split code has expired" },
        { status: 410 }
      );
    }

    const peerHash = hashPhone(phone);
    const { error: updateErr } = await admin
      .from("student_sachet_entitlements")
      .update({ split_claimed_by: peerHash })
      .eq("id", entitlement.id)
      .is("split_claimed_by", null);

    if (updateErr) {
      return NextResponse.json(
        { error: "Could not claim split seat" },
        { status: 500 }
      );
    }

    const skuJoin = entitlement.sachet_skus as unknown as { slug?: string } | null;
    const slug = skuJoin?.slug ?? "math-041-quadratic-drop";

    return NextResponse.json({
      ok: true,
      redirectUrl: `/colab/sprint/${slug}`,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Redeem failed" },
      { status: 500 }
    );
  }
}
