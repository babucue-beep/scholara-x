import { notFound } from "next/navigation";
import { COLAB_SKUS } from "@/data/colab-skus";
import { DrillRunner } from "@/components/colab/DrillRunner";

export default async function ColabSprintPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sku = COLAB_SKUS.find((s) => s.slug === slug);
  if (!sku) notFound();

  return <DrillRunner sku={sku} />;
}
