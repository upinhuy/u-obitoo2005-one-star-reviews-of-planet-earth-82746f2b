import { mkdirSync, writeFileSync } from "node:fs";

// One-Star Reviews of Planet Earth — entry program.
// Writes a single-line, 1-star review of Planet Earth to /output/entry.txt.
// Gate: UTF-8 text, 1 to 159 characters, not only whitespace.
const ENTRY =
  "1/5 stars: gorgeous planet, but 70% of it is water you can't drink and you still pay rent just to stand on it. Would not live here again.";

// The sealed gate only accepts 1 to 159 characters of non-blank UTF-8 text:
// fail loudly here instead of shipping an entry the judge never sees.
if (ENTRY.length < 1 || ENTRY.length > 159 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters; the gate needs 1-159`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
