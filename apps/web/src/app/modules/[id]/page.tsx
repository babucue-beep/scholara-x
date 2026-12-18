import { notFound } from "next/navigation";
import { PILOT_MODULES } from "@/data/pilot-modules";
import { ModuleClassroomClient } from "@/components/ModuleClassroomClient";

export default async function ModulePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const mod = PILOT_MODULES[id];
  if (!mod) notFound();

  return <ModuleClassroomClient module={mod} />;
}
