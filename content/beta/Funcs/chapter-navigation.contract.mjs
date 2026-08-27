import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const funcsDir = path.dirname(fileURLToPath(import.meta.url));
const read = (filename) => fs.readFileSync(path.join(funcsDir, filename), 'utf8');

const routeTableSource = read('tb-ch1-sequence.jsx');
const shellSource = read('tb-cycle-components.jsx');
const chapterZeroSource = read('flow-ch0-1-program-tour.jsx');
const chapterZeroHtml = read('Ch0 1 Programs Input Output Tour.html');

const tableMatch = routeTableSource.match(/const FUNCS_CHAPTERS = \[([\s\S]*?)\n\];/);
assert.ok(tableMatch, 'The shared Beta chapter table exists.');
const chapterTable = tableMatch[1];

assert.match(
  chapterTable,
  /id: 'ch0'[\s\S]*?href: '\/beta\/Funcs\/Ch0-1-Programs-Input-Output-Tour\.html'[\s\S]*?releaseStatus: 'released'/,
  'Chapter 0 is the released Beta entry point.',
);

for (const number of [1, 2, 3, 4]) {
  assert.match(
    chapterTable,
    new RegExp(`id: 'ch${number}'[\\s\\S]*?releaseStatus: 'coming-soon'`),
    `Chapter ${number} is explicitly coming soon.`,
  );
}

assert.equal(
  (chapterTable.match(/releaseStatus: 'released'/g) || []).length,
  1,
  'Only Chapter 0 is released.',
);

assert.match(shellSource, /aria-label="Chapter navigation"/, 'The chapter strip uses the Chapter navigation label.');
assert.match(shellSource, /const released = funcsBetaIsReleased\(chapter\)/, 'Every chapter tab resolves authored release state.');
assert.match(shellSource, /if \(current \|\| !chapter\.href \|\| !released\)/, 'Unreleased chapters render as non-link tabs.');
assert.match(shellSource, /aria-disabled=\{!released \? 'true' : undefined\}/, 'Unreleased chapter tabs expose disabled semantics.');
assert.match(shellSource, /const currentChapterReleased = !currentChapter \|\| funcsBetaIsReleased\(currentChapter\)/, 'Direct lesson routes resolve their current chapter release state.');
assert.match(shellSource, /filter: currentChapterReleased \? 'none' : 'grayscale\(0\.75\) blur\(3px\)'/, 'Unreleased lesson content is visually gated.');
assert.match(shellSource, /\{\.\.\.\(!currentChapterReleased \? \{ inert: '', 'aria-hidden': 'true' \} : \{\}\)\}/, 'Unreleased lesson content is non-interactive and hidden from assistive technology.');
assert.match(shellSource, /Back to beta home/, 'The direct-route gate returns students to the curated Beta home.');

assert.match(chapterZeroSource, /const CH0_PROGRAM_CHAPTERS[\s\S]*?current: chapter\.id === 'ch0'/, 'Chapter 0 marks itself current in shared navigation.');
assert.match(chapterZeroHtml, /tb-ch1-sequence\.jsx\?v=task-72-6-1/, 'Chapter 0 loads the shared authored release table.');
assert.match(chapterZeroHtml, /flow-ch0-1-program-tour\.jsx/, 'Chapter 0 loads the released onboarding lesson.');

console.log('Curated Beta chapter navigation contract passed.');
