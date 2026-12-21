// Santa's Late Delivery Excuse — make.fun bounty
// u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9
// Writes exactly one excuse (140 characters or fewer) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "I circled your roof for three hours. You were still awake, and I don't deliver to witnesses.";
const CAP = 140;

function entry(): string {
  if (EXCUSE.length > CAP) {
    throw new Error(`excuse is ${EXCUSE.length} characters, cap is ${CAP}`);
  }
  return EXCUSE;
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry());
console.log(entry());
