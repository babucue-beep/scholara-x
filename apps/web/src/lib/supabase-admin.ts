import { createClient } from "@supabase/supabase-js";
import { createHash } from "node:crypto";

export function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function hashPhone(phone: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  return createHash("sha256").update(digits).digest("hex");
}
