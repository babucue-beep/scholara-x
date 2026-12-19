import { notFound } from "next/navigation";
import syllabusData from "../../../../../../../packages/schemas/cbse-10-syllabus-2026-27.json";
import { getCheatSheetContent } from "@/lib/cheat-sheet-data";
import { CheatSheetClient } from "@/components/CheatSheetClient";

interface SyllabusRow {
  id: string;
  subject: string;
  chapter: number;
  title: string;
  marks: number;
  blueprint: string;
}

export default async function CheatSheetPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = (syllabusData as SyllabusRow[]).find((r) => r.id === slug);
  if (!item) notFound();

  const content = getCheatSheetContent(item.id, item.subject);

  return (
    <CheatSheetClient
      slug={item.id}
      subject={item.subject}
      chapter={item.chapter}
      title={item.title}
      marks={item.marks}
      blueprint={item.blueprint}
      content={content}
    />
  );
}
