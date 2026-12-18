import { SIM_WIDGETS } from "@scholara-x/sim-engine";
import type { SubjectCode } from "@scholara-x/schemas";

export const APP_NAME = "Scholara X";
export const SUPPORTED_SUBJECTS: SubjectCode[] = [
  "MATH_041",
  "MATH_241",
  "SCI_086",
  "SST_087",
  "ENG_184",
  "LANG_IT",
];

export function getRegisteredWidgetsCount(): number {
  return SIM_WIDGETS.length;
}
