import { NextResponse } from "next/server";
import { PILOT_MODULES } from "@/data/pilot-modules";

export type StepStatus = "pass" | "partial" | "fail";
export type SnapErrorTag =
  | "sign_error"
  | "unit_mismatch"
  | "concept_gap"
  | "formula_error"
  | "incomplete_step";

export interface SnapStepResult {
  step: "Given" | "Formula" | "Working" | "Final Answer";
  status: StepStatus;
  mark_awarded: number;
  mark_possible: number;
  error_tag: SnapErrorTag | null;
  plain_english_fix: string;
}

export interface SnapCheckResponse {
  step_results: SnapStepResult[];
  total_awarded: number;
  total_possible: number;
}

const MAX_BYTES = 2 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      module_slug?: string;
      question_id?: string;
      imageBase64?: string;
      mimeType?: string;
    };

    const moduleSlug = body.module_slug?.trim() ?? "";
    const questionId = body.question_id?.trim() ?? "";
    const imageBase64 = body.imageBase64 ?? "";
    const mimeType = body.mimeType ?? "image/jpeg";

    const mod = PILOT_MODULES[moduleSlug];
    if (!mod) {
      return NextResponse.json(
        { error: "Unknown module_slug" },
        { status: 404 }
      );
    }

    if (!imageBase64) {
      return NextResponse.json(
        { error: "imageBase64 is required" },
        { status: 400 }
      );
    }

    const approxBytes = Math.floor((imageBase64.length * 3) / 4);
    if (approxBytes > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image exceeds 2MB limit" },
        { status: 413 }
      );
    }

    const question =
      mod.questions.find((q) => q.id === questionId) ?? mod.questions[0];

    const geminiKey = process.env.GEMINI_API_KEY ?? "";
    if (!geminiKey) {
      const demo: SnapCheckResponse = {
        step_results: [
          {
            step: "Given",
            status: "pass",
            mark_awarded: 0.5,
            mark_possible: 0.5,
            error_tag: null,
            plain_english_fix: "Clear given values.",
          },
          {
            step: "Formula",
            status: "pass",
            mark_awarded: 0.5,
            mark_possible: 0.5,
            error_tag: null,
            plain_english_fix: "Correct formula stated.",
          },
          {
            step: "Working",
            status: "partial",
            mark_awarded: 0.5,
            mark_possible: 1,
            error_tag: "sign_error",
            plain_english_fix: "Check + / − sign when transposing terms.",
          },
          {
            step: "Final Answer",
            status: "fail",
            mark_awarded: 0,
            mark_possible: 1,
            error_tag: "unit_mismatch",
            plain_english_fix: "Write the final unit clearly.",
          },
        ],
        total_awarded: 1.5,
        total_possible: 3,
      };
      return NextResponse.json(demo);
    }

    const promptText = `Grade this handwritten CBSE Class 10 solution for "${mod.title}" (${question?.prompt ?? ""}) against the 4 steps: Given, Formula, Working, Final Answer. Return ONLY JSON matching { "step_results": [{ "step": "Given"|"Formula"|"Working"|"Final Answer", "status": "pass"|"partial"|"fail", "mark_awarded": number, "mark_possible": number, "error_tag": "sign_error"|"unit_mismatch"|"concept_gap"|"formula_error"|"incomplete_step"|null, "plain_english_fix": string }], "total_awarded": number, "total_possible": number }.`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: promptText },
                { inline_data: { mime_type: mimeType, data: imageBase64 } },
              ],
            },
          ],
          generationConfig: { responseMimeType: "application/json" },
        }),
      }
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: `Gemini Vision error (${res.status})` },
        { status: 502 }
      );
    }

    const payload = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };
    const text = payload.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
    const parsed = JSON.parse(text) as SnapCheckResponse;
    return NextResponse.json(parsed);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Snap check failed" },
      { status: 500 }
    );
  }
}
