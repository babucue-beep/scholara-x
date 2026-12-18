import { createClient, type RealtimeChannel } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export async function joinBatchWithInvite(
  inviteCode: string,
  dpdpMinorConsent: boolean
) {
  if (!supabase) {
    throw new Error("Supabase environment variables are not configured.");
  }
  const { data, error } = await supabase.rpc("join_batch_with_invite", {
    p_invite_code: inviteCode,
    p_dpdp_minor_consent: dpdpMinorConsent,
  });
  if (error) throw error;
  return data as string;
}

export function subscribeToClassroomCanvas(
  batchId: string,
  moduleId: string,
  onState: (payload: Record<string, unknown>) => void
): RealtimeChannel | null {
  if (!supabase) return null;
  const channel = supabase
    .channel(`classroom:${batchId}:${moduleId}`)
    .on("broadcast", { event: "canvas_state" }, ({ payload }) => {
      onState(payload as Record<string, unknown>);
    })
    .subscribe();
  return channel;
}
