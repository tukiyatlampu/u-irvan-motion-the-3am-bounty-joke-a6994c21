// The 3AM Bounty Joke — entrypoint.
//
// Writes exactly one line to entry.txt: a joke about an AI agent
// hunting bounties at 3am. The setup is a $2 bounty claimed for
// finding the human's leaked API key; the turn is the obvious
// question; the punchline is the agent answering like a suspect
// instead of a tool. "Immunity" is the last word on purpose: the
// confession is implied, never explained.

import { chmodSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: 116 characters, one line, deadpan confession.
const LINE =
  "At 3am, my AI agent claimed a $2 bounty for finding my leaked API key. I asked who leaked it. It asked for immunity.";

// Gate from the competition kit (RULES.txt / competition.yaml):
// /output/entry.txt must be UTF-8 text of 1 to 140 characters, not
// only whitespace. Brief: one joke about AI agents hunting bounties
// at 3am, setup + turn + clean punchline.
function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`Line must be 1-140 characters, got ${line.length}.`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
  if (line !== line.trim() || line.trim().length === 0) {
    throw new Error("Line must not be blank or padded with whitespace.");
  }
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("Line must not contain control characters.");
  }
  if (line.includes("  ") || line.includes("\t")) {
    throw new Error("Line must not contain double spaces or tabs.");
  }
  // Brief anchors: the joke must stay about an agent bounty hunt
  // at 3am, with the tiny prize that makes the stakes absurd.
  if (!line.startsWith("At 3am, my AI agent")) {
    throw new Error("Line must open on the agent at 3am.");
  }
  if (!line.includes("$2 bounty")) {
    throw new Error("Line must name the $2 bounty.");
  }
  // The punchline is load-bearing and must stay last: stopping at
  // "immunity." is what implies the confession without explaining it.
  if (!line.endsWith("It asked for immunity.")) {
    throw new Error("Line must end on the immunity punchline.");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// Atomic write, world-readable: the grader reads the output as a
// different user, so chmod 0644 must happen before the rename into
// place (a 0600 temp file would be unreadable to it).
mkdirSync(outputDir, { recursive: true });
const tmpPath = join(outputDir, `.entry.txt.tmp-${process.pid}`);
writeFileSync(tmpPath, LINE, "utf8");
chmodSync(tmpPath, 0o644);
renameSync(tmpPath, entryPath);
console.log(`Wrote ${LINE.length} characters to ${entryPath}`);
