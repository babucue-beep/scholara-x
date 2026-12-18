import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { sendWhatsAppTemplate } from "@/lib/whatsapp-cloud";

export async function POST(request: Request) {
  const cronSecret = process.env.CRON_SECRET ?? "";
  const authHeader = request.headers.get("authorization") ?? "";

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = getSupabaseAdmin();
  if (!admin) {
    return NextResponse.json({ ok: true, processed: 0, note: "Supabase not configured" });
  }

  const { data: dueAttempts, error } = await admin
    .from("attempts")
    .select("id, module_id, user_id, remediation_due_at")
    .lte("remediation_due_at", new Date().toISOString())
    .limit(50);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  let notified = 0;
  for (const row of dueAttempts ?? []) {
    const res = await sendWhatsAppTemplate({
      to: "",
      templateName: "scholara_72h_retry_reminder",
      params: [String(row.module_id)],
    });
    if (res.sent) notified++;
  }

  return NextResponse.json({
    ok: true,
    dueCount: dueAttempts?.length ?? 0,
    notified,
  });
}
