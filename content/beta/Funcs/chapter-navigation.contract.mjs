import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const funcsDir = path.dirname(fileURLToPath(import.meta.url));
const read = (filename) => fs.readFileSync(path.join(funcsDir, filename), 'utf8');

const routeTableSource = read('tb-ch1-sequence.jsx');
const shellSource = read('tb-cycle-components.jsx');
const chapterZeroSource = read('flow-ch0-1-program-tour.jsx');
const chapterZeroHtml = read('Ch0 1 Programs Input Output Tour.html');
const manifest = JSON.parse(read('beta-release-manifest.json'));
const releaseContext = { window: {} };
vm.runInNewContext(read('beta-release-state.js'), releaseContext);
const chapterTable = releaseContext.window.funcsBetaReleaseChapters();

assert.equal(chapterTable.find((chapter) => chapter.id === 'ch0')?.href, '/beta/Funcs/Ch0-1-Programs-Input-Output-Tour.html');
assert.equal(chapterTable.find((chapter) => chapter.id === 'ch0')?.releaseStatus, 'released', 'Chapter 0 is the released Beta entry point.');

for (const number of [1, 2, 3, 4]) {
  assert.equal(chapterTable.find((chapter) => chapter.id === `ch${number}`)?.releaseStatus, 'coming-soon', `Chapter ${number} is explicitly coming soon.`);
}

assert.equal(
  chapterTable.filter((chapter) => chapter.releaseStatus === 'released').length,
  1,
  'Only Chapter 0 is released.',
);
assert.match(routeTableSource, /window\.funcsBetaReleaseChapters\(\)/, 'Chapter navigation reads the generated release registry.');
assert.doesNotMatch(routeTableSource, /const FUNCS_CHAPTERS = \[/, 'Chapter navigation has no duplicate release table.');

assert.match(shellSource, /aria-label="Chapter navigation"/, 'The chapter strip uses the Chapter navigation label.');
assert.match(shellSource, /const released = funcsBetaIsReleased\(chapter\)/, 'Every chapter tab resolves authored release state.');
assert.match(shellSource, /if \(current \|\| !chapter\.href \|\| !released\)/, 'Unreleased chapters render as non-link tabs.');
assert.match(shellSource, /aria-disabled=\{!released \? 'true' : undefined\}/, 'Unreleased chapter tabs expose disabled semantics.');
assert.match(shellSource, /const currentChapterReleased = !currentChapter \|\| funcsBetaIsReleased\(currentChapter\)/, 'Direct lesson routes resolve their current chapter release state.');
assert.match(shellSource, /funcsBetaReleaseAllows\(currentChapter, lessonRelease\)/, 'Direct lesson routes require both chapter and lesson release.');
assert.match(shellSource, /filter: currentContentReleased \? 'none' : 'grayscale\(0\.75\) blur\(3px\)'/, 'Unreleased lesson content is visually gated.');
assert.match(shellSource, /\{\.\.\.\(!currentContentReleased \|\| directoryOpen \? \{ inert: '', 'aria-hidden': 'true' \} : \{\}\)\}/, 'Unreleased content and modal-directory backgrounds are non-interactive and hidden from assistive technology.');
assert.match(shellSource, /Back to beta home/, 'The direct-route gate returns students to the curated Beta home.');

assert.match(chapterZeroSource, /const CH0_PROGRAM_CHAPTERS[\s\S]*?current: chapter\.id === 'ch0'/, 'Chapter 0 marks itself current in shared navigation.');
assert.match(chapterZeroHtml, new RegExp(`beta-release-state\\.js\\?v=${manifest.buildStamp}`), 'Chapter 0 loads the generated release state.');
assert.match(chapterZeroHtml, new RegExp(`tb-ch1-sequence\\.jsx\\?v=${manifest.buildStamp}`), 'Chapter 0 loads the shared release consumer at the same build stamp.');
assert.match(chapterZeroHtml, /flow-ch0-1-program-tour\.jsx/, 'Chapter 0 loads the released onboarding lesson.');

console.log('Curated Beta chapter navigation contract passed.');
