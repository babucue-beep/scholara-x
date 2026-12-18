import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ModuleSchema } from "./index.ts";

const __dirname = dirname(fileURLToPath(import.meta.url));
const templatePath = resolve(__dirname, "../MODULE_TEMPLATE.json");
const raw = JSON.parse(readFileSync(templatePath, "utf-8"));

const parsed = ModuleSchema.safeParse(raw);
if (!parsed.success) {
  console.error("MODULE_TEMPLATE.json validation failed:", parsed.error.format());
  process.exit(1);
}

console.log(`Validated MODULE_TEMPLATE.json (${parsed.data.id} — ${parsed.data.title})`);
