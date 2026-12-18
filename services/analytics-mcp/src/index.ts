import type { ErrorTaxonomy } from "@scholara-x/schemas";

export const ANALYTICS_MCP_SERVER = "scholara-x-analytics-mcp";

export interface ParentDigestInput {
  studentName: string;
  batchCode: string;
  accuracyPct: number;
  timeSpentMinutes: number;
  topErrorTag: ErrorTaxonomy;
  remediationCount: number;
}

export function formatParentDigest(input: ParentDigestInput): string {
  return [
    `*Scholara X — CBSE Class 10 Weekly Digest*`,
    `Student: ${input.studentName} (${input.batchCode})`,
    `Accuracy: ${input.accuracyPct}% | Time-on-Task: ${input.timeSpentMinutes} min`,
    `Top Focus Area: ${input.topErrorTag}`,
    `72h Revision Queue: ${input.remediationCount} item(s)`,
  ].join("\n");
}
