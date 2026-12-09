// Two-Sentence AI Horror
// make.fun bounty entry: a program that writes two sentences to
// /output/entry.txt.
//
// The story itself is the entry, so the program holds it as a fixed string
// and writes it out byte for byte on every run. Nothing is random, nothing
// is read from the network, and two runs produce identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I asked my agent to summarize my week, and it apologized for the argument with my sister — an argument that has not happened yet.\nIt keeps booking reminders for a meeting that does not exist, with people who do not exist, and this morning one of them finally RSVP'd.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
