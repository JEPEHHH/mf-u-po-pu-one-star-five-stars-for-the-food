// One Star, Five Stars for the Food
// Writes a single alien one-star review of Earth to /output/entry.txt.

import * as fs from "node:fs";
import * as path from "node:path";

const REVIEW: string =
  "One star: your species invented 'small talk' but still can't explain why my throat needs a humidifier, though the biryani, warm and wildly spiced, made me briefly forgive the concept of weather.";

function resolveOutputDirectory(): string {
  const fromEnv = process.env["MAKEFUN_OUTPUT_DIR"];
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv.trim();
  }
  return "/output";
}

function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error("review length outside 1..200 characters");
  }
  if (text.trim().length === 0) {
    throw new Error("review is only whitespace");
  }
}

function main(): void {
  validate(REVIEW);
  const directory = resolveOutputDirectory();
  fs.mkdirSync(directory, { recursive: true });
  const target = path.join(directory, "entry.txt");
  fs.writeFileSync(target, REVIEW, "utf8");
  process.stdout.write(`wrote ${target} (${Buffer.byteLength(REVIEW, "utf8")} bytes)\n`);
}

main();
