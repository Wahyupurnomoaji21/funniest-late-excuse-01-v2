// funniest-late-excuse-01-v2 — one-sentence entry writer.
// The joke lives in ENTRY; everything below only guards the gate
// (one sentence, 1–199 chars, contains "late", ends with ".")
// and drops it into $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Sorry I'm late — my GPS rerouted me through a medieval reenactment, and I couldn't leave until I'd lost a joust to a knight named Gary.";

const MIN_CHARS = 1;
const MAX_CHARS = 199;

function fail(reason: string): never {
  throw new Error(`entry rejected: ${reason}`);
}

function guardSentence(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    fail(`length ${text.length} outside ${MIN_CHARS}–${MAX_CHARS}`);
  }
  if (/\r|\n/.test(text)) fail("must be a single line");
  if (!/\blate\b/i.test(text)) fail('must contain the word "late"');
  if (!text.endsWith(".")) fail('must end with "."');
  const inner = text.slice(0, -1);
  if (/[.!?]/.test(inner)) fail("must be exactly one sentence");
  if (/\s{2,}/.test(text)) fail("no double spaces — keep it tight");
  // Freshness guard: the judge docks stock excuses (traffic, broken
  // alarm, oversleeping) unless twisted in a new way — refuse them.
  if (/\b(traffic jam|alarm (broke|didn't go off)|overslept|snooze)\b/i.test(text)) {
    fail("stock excuse — twist it or pick a fresher angle");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return resolve(fromEnv);
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output");
}

function main(): void {
  guardSentence(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length}-char entry to ${join(dir, "entry.txt")}`);
  console.log(`entry: ${ENTRY}`);
}

main();
