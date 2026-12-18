import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const syllabusPath = resolve(
  __dirname,
  "../packages/schemas/cbse-10-syllabus-2026-27.json"
);
const syllabus = JSON.parse(readFileSync(syllabusPath, "utf-8")) as Array<{
  id: string;
  subject: string;
}>;

const byId = new Map(syllabus.map((s) => [s.id, s.subject]));

const VERIFIED_ASSETS = [
  {
    module_slug: "math-ch04-quadratic-equations",
    subject_code: "MATH_041",
    lab_key: "quadratic-parabola-explorer",
  },
  {
    module_slug: "sci-ch09-light-reflection-refraction",
    subject_code: "SCI_086",
    lab_key: "ray-optics-bench",
  },
];

let errors = 0;
for (const asset of VERIFIED_ASSETS) {
  const expectedSubject = byId.get(asset.module_slug);
  if (!expectedSubject) {
    console.error(`ERROR: Unknown module_slug "${asset.module_slug}"`);
    errors++;
  } else if (expectedSubject !== asset.subject_code) {
    console.error(
      `ERROR: Subject mismatch for "${asset.module_slug}": expected ${expectedSubject}, got ${asset.subject_code}`
    );
    errors++;
  }
}

if (errors > 0) {
  process.exit(1);
}

console.log(
  `Audit passed: ${VERIFIED_ASSETS.length} verified module assets checked against ${syllabus.length} syllabus chapters.`
);
