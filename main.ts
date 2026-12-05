// SPDX-License-Identifier: MIT
// One Line, No Mercy: Roast Your Wi-Fi — entry program.
//
// Writes exactly one roast line (at most 180 characters) to
// /output/entry.txt. Fully synchronous and deterministic: the same
// bytes come out on every run, with no input, no network and no
// randomness involved.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "My Wi-Fi has full bars, no internet, and the audacity to ask for " +
  "the password again — it's not a network, it's a gaslighting ex " +
  "with a blinking light.";

const MAX_CHARS = 180;
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

if ([...ROAST].length > MAX_CHARS) {
  throw new Error(`roast is ${[...ROAST].length} chars, over ${MAX_CHARS}`);
}

// The gate wants exactly one line of text: no leading/trailing
// whitespace and no line break inside the roast itself.
if (ROAST !== ROAST.trim() || ROAST.includes("\n")) {
  throw new Error("roast must be exactly one clean line");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ROAST, "utf8");
process.stdout.write(ROAST + "\n");
