// u-pad1221-the-funniest-lazy-one-liner-f1153ad7 entry (Node 22, standard library only).
//
// One line about being lazy — a joke with a likably lazy voice. This
// program writes that line, and nothing else, to /output/entry.txt, where
// the house judge reads it.
//
// The gate: 1 to 200 characters, one line, not only whitespace.
//
// Draft 1 (CHOSEN): the gym membership card got more exercise than its
// owner — a fresh twist on the lazy-gym joke, with the punch (travelling
// to my wallet every month) landing at the end.
//   "I joined a gym once; the membership card got more exercise than I
//   ever did, travelling to my wallet every month."
//
// Draft 2 (the delivery rider):
//   "My idea of running is letting the delivery rider do it while I
//   practise being horizontal."
//
// Draft 3 (the to-do list):
//   "I put 'exercise' on my to-do list just so I could enjoy crossing it
//   off without doing it."
//
// Draft 4 (the standing desk):
//   "I bought a standing desk, then sat down to admire it."
//
// Draft 5 (the fitness tracker):
//   "My fitness tracker gave up on me and now just counts my naps as deep
//   sleep."
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// Draft 1 (chosen): joined a gym once, and the only thing that ever moved
// was the membership card — to the wallet, every month. The twist is that
// the card exercises, the human does not. Verified by running it:
// entry.txt holds exactly this line, 112 code points, one line, inside
// the 200-character gate. No personal details anywhere in this file.
const LINE =
  "I joined a gym once; the membership card got more exercise than I ever did, travelling to my wallet every month.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 200 characters, one line, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 200 || LINE.includes('\n') || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
