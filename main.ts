// The Useless Invention Pitch Tank — entry 3
// Writes a single-line pitch (<=200 chars) for a completely useless
// everyday invention to /output/entry.txt, exactly as the gate expects.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Investors, meet the Chair That Stands Up For You: the moment you sit, it rises politely, so you're always standing — and it still bills you for the seat.";

// The sealed gate accepts UTF-8 text of 1 to 200 characters, not only
// whitespace. Refuse to write anything outside that window instead of
// shipping an entry the gate would score 0.
const trimmed = PITCH.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`pitch is ${trimmed.length} chars, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed, "utf8");
console.log(`wrote ${trimmed.length} chars to /output/entry.txt`);
