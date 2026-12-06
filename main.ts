// The Friday Ship Lie-Off — writes the entry line to entry.txt.
//
// One line, 140 characters or fewer: the most convincing lie a developer
// tells themselves right before shipping on a Friday. No randomness, no
// network, no clock: the same line every run, byte for byte.
//
// Output directory: $MAKEFUN_OUTPUT_DIR when set, else /output (the
// sandbox default the grader mounts).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "If I ship it now, anything that breaks happens while I'm asleep, which legally makes it a dream, not an incident.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
