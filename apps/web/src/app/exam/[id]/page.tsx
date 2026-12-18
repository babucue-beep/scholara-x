import { notFound } from "next/navigation";
import { PILOT_MODULES } from "@/data/pilot-modules";
import { ExamRunnerClient } from "@/components/ExamRunnerClient";

export default async function ExamPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const mod = PILOT_MODULES[id];
  if (!mod) notFound();

  return <ExamRunnerClient module={mod} />;
}
