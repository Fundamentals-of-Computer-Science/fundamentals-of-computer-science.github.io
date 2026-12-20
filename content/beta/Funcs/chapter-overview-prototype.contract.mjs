import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const funcsDir = path.dirname(fileURLToPath(import.meta.url));
const fixturePath = path.join(funcsDir, 'chapter-overview-fixtures.jsx');
const kitPath = path.join(funcsDir, 'lesson-kit', 'chapter-overview-kit.jsx');
const cssPath = path.join(funcsDir, 'lesson-kit', 'chapter-overview.css');
const htmlPath = path.join(funcsDir, 'Ch1 Chapter Overview Prototype.html');
const statePath = path.join(funcsDir, 'beta-release-state.js');

const fixtureSource = fs.readFileSync(fixturePath, 'utf8');
const kitSource = fs.readFileSync(kitPath, 'utf8');
const cssSource = fs.readFileSync(cssPath, 'utf8');
const htmlSource = fs.readFileSync(htmlPath, 'utf8');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(statePath, 'utf8'), context, { filename: statePath });
vm.runInNewContext(fixtureSource, context, { filename: fixturePath });
const chapter = context.window.CH1_BETA_CHAPTER_OVERVIEW;

assert.equal(chapter.lessons.length, 6, 'Chapter 1 uses the approved six-lesson Core Path.');
assert.deepEqual(
  Array.from(chapter.lessons, (lesson) => lesson.id).join(','),
  'c1-1,c1-2,c1-3,c1-4,c1-5,c1-6',
  'Lessons stay in canonical order.',
);
assert.ok(chapter.lessons.every((lesson) => /^\/beta\/Funcs\/[A-Za-z0-9-]+\.html$/.test(lesson.betaRoute)), 'Every lesson names a normalized beta route.');
assert.ok(chapter.lessons.every((lesson) => !Object.hasOwn(lesson, 'available') && !Object.hasOwn(lesson, 'published')), 'Availability is not fixture-authored.');
assert.equal(chapter.releaseStatus, 'coming-soon', 'The prototype chapter is explicitly unreleased.');
assert.ok(chapter.lessons.every((lesson) => lesson.releaseStatus === 'coming-soon'), 'Prototype lesson entries are explicitly coming soon.');

const bannedStudentFields = ['source', 'sourceAnchors', 'disposition', 'reviewTags', 'fixtureName', 'provenance'];
for (const lesson of chapter.lessons) {
  for (const field of bannedStudentFields) {
    assert.ok(!Object.hasOwn(lesson, field), `Student lesson data does not expose ${field}.`);
  }
}

const existingRoutes = chapter.lessons.filter((lesson) => {
  const filename = lesson.betaRoute.split('/').at(-1);
  return fs.existsSync(path.join(funcsDir, filename));
});
assert.ok(existingRoutes.length > 0, 'Author-review lesson routes may exist while the chapter is unreleased.');
assert.ok(existingRoutes.every((lesson) => lesson.releaseStatus === 'coming-soon'), 'Existing source routes do not imply release.');

assert.match(kitSource, /function funcsLessonReleaseAvailability\(lessons\)/, 'The browser derives availability from authored release state.');
assert.doesNotMatch(kitSource, /method:\s*'HEAD'|fetch\(/, 'The prototype does not publish work by probing routes.');
assert.match(kitSource, /URLSearchParams/, 'The chosen variant is shareable in the URL.');
assert.match(kitSource, /FuncsVariantPath/, 'Guided-path variant exists.');
assert.match(kitSource, /FuncsVariantIndex/, 'Working-index variant exists.');
assert.match(kitSource, /FuncsVariantMap/, 'Concept-map variant exists.');
assert.match(kitSource, /FuncsChapterOverviewDirectoryContent/, 'The compact lesson-directory content uses the shared model.');
assert.match(kitSource, /<TBLessonDirectoryModal/, 'The prototype uses the shared modal interaction.');
assert.match(kitSource, /ArrowLeft/, 'Keyboard variant switching is present.');

assert.match(htmlSource, /Prototype: Chapter 1 Overview/, 'The page is clearly identified as a prototype.');
assert.match(htmlSource, /chapter-overview-fixtures\.jsx/, 'The page loads the shared chapter model.');
assert.match(htmlSource, /beta-release-state\.js/, 'The page loads authored release state before the shared chapter model.');
assert.match(htmlSource, /tb-cycle-components\.jsx/, 'The page loads the shared lesson-directory modal.');
assert.match(htmlSource, /chapter-overview-kit\.jsx/, 'The page loads the prototype components.');
assert.match(cssSource, /\[data-variant="path"\]/, 'Guided-path styles are present.');
assert.match(cssSource, /\[data-variant="index"\]/, 'Working-index styles are present.');
assert.match(cssSource, /\[data-variant="map"\]/, 'Concept-map styles are present.');

console.log('Chapter overview prototype contract passed.');
