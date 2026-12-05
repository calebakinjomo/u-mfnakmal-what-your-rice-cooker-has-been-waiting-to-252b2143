// What Your Rice Cooker Has Been Waiting to Say
//
// A rice cooker that has spent years on the counter does not improvise:
// it replays one long memory, assembled from the pieces it has kept —
// how the evenings opened, what its person did night after night, the
// small detail that gave it away, and the thought it saved for last.
// The chooser below is deterministic: a fixed seed picks one memory, so
// every run writes the same line.

import { mkdirSync, writeFileSync } from "node:fs";

// One fixed seed, chosen at build time. No Date, no Math.random, no
// environment: the same seed always picks the same memory.
const SEED = 20261206;

// A tiny linear congruential generator, seeded once, stepped once.
function pickIndex(seed: number, count: number): number {
  const state = (1103515245 * seed + 12345) % 2147483648;
  return state % count;
}

// Openings: how the evenings began, in the cooker's own voice.
const OPENINGS: string[] = [
  "For nine years, ",
  "Night after night, ",
  "",
];

// Observations: what its person did, night after night.
const OBSERVATIONS: string[] = [
  "you have measured my water with one knuckle",
  "you have tapped my lid to check if I am done",
  "you have left me on keep-warm till morning",
];

// Details: the small, specific tell the counter really would notice.
const DETAILS: string[] = [
  "the way your grandmother taught you",
  "as if I would lie to you",
  "while you forgot I was even on",
];

// Twists: the thought saved for the last few words.
const TWISTS: string[] = [
  "Her knuckle was longer.",
  "I have never lied. The rice has.",
  "I am still warm. I am also still here.",
];

function buildLine(): string {
  // All four fragment lists share one index, so they must stay the same
  // length; a mismatch would silently pick undefined from a shorter one.
  if (
    OPENINGS.length !== OBSERVATIONS.length ||
    OBSERVATIONS.length !== DETAILS.length ||
    DETAILS.length !== TWISTS.length
  ) {
    throw new Error("fragment lists must all have the same length");
  }
  const i = pickIndex(SEED, OBSERVATIONS.length);
  const raw =
    OPENINGS[i] + OBSERVATIONS[i] + ", " + DETAILS[i] + ". " + TWISTS[i];
  // An empty opening leaves a lowercase start; the cooker still speaks
  // in a proper sentence.
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

const line = buildLine();

// The gate: 1 to 140 characters, a single line, not only whitespace.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry is ${line.length} characters, outside 1-140`);
}
if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
