// SPDX-License-Identifier: MIT
// Entry for The Solana One-Liner Open (make.fun).
// Writes a single original one-line pitch for the Solana network
// to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Solana settles a payment before your coffee cools — thousands a second, each for less than a cent.";

// The gate requires 1-200 characters of real text; fail loudly if we drift.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error(`entry line out of bounds: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
