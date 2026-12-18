import { notFound } from "next/navigation";
import { COLAB_SKUS } from "@/data/colab-skus";
import { DebriefSheet } from "@/components/colab/DebriefSheet";

export default async function ColabDebriefPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sku = COLAB_SKUS.find((s) => s.slug === slug);
  if (!sku) notFound();

  return <DebriefSheet sku={sku} />;
}
