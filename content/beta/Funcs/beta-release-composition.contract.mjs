import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';

const funcsDir = path.dirname(fileURLToPath(import.meta.url));
const betaDir = path.dirname(funcsDir);
const read = filePath => fs.readFileSync(filePath, 'utf8');

const manifest = JSON.parse(read(path.join(funcsDir, 'beta-release-manifest.json')));
const expectedBuildStamp = manifest.buildStamp;
assert.match(
  expectedBuildStamp,
  /^beta-[a-z0-9.-]+$/,
  'The release manifest must supply a usable shared build stamp.',
);

const releasedChapters = manifest.chapters.filter(chapter => chapter.releaseStatus === 'released');
assert.deepEqual(
  releasedChapters.map(chapter => chapter.id),
  ['ch0'],
  'The release composition must not expand the approved Chapter 0-only release.',
);
const chapterZero = releasedChapters[0];
assert.deepEqual(
  chapterZero.lessons
    .filter(lesson => lesson.releaseStatus === 'released')
    .map(lesson => lesson.betaRoute),
  ['/beta/Funcs/Ch0-1-Programs-Input-Output-Tour.html'],
  'The release must expose one Chapter 0 lesson destination.',
);

const betaHome = read(path.join(betaDir, 'index.md'));
const betaLessonLinks = Array.from(
  betaHome.matchAll(/href="(\/beta\/Funcs\/[^"]+)"/g),
  match => match[1],
);
assert.deepEqual(
  Array.from(new Set(betaLessonLinks)),
  [chapterZero.lessons[0].betaRoute],
  'The generated Beta home source must link only to the released lesson.',
);
assert.match(betaHome, new RegExp(`Generated from beta-release-manifest\\.json · ${expectedBuildStamp}`));

const chapterZeroEntry = manifest.activeEntries.find(
  entry => entry.route === chapterZero.lessons[0].betaRoute,
);
assert.ok(chapterZeroEntry, 'The released lesson must be an active generated entry.');
const chapterZeroHtml = read(path.join(funcsDir, chapterZeroEntry.source));
const buildMeta = chapterZeroHtml.match(/<meta name="funcs-beta-build" content="([^"]+)"/);
assert.equal(buildMeta?.[1], expectedBuildStamp, 'The released document must identify the shared build stamp.');
const localAssets = Array.from(
  chapterZeroHtml.matchAll(/(?:href|src)="((?!https?:|\/\/|#)[^"]+\.(?:css|js|jsx)(?:\?[^"]*)?)"/g),
  match => match[1],
);
assert.ok(localAssets.length > 0, 'The released lesson must load local shared assets.');
assert.ok(
  localAssets.every(asset => asset.endsWith(`?v=${expectedBuildStamp}`)),
  'Every local asset in the released lesson must use the one authoritative build stamp.',
);

function createElement(type, props, ...children) {
  return {
    type,
    props: {
      ...(props || {}),
      children: children.length <= 1 ? children[0] : children,
    },
  };
}

const sandbox = {
  console,
  React: { createElement, Fragment: Symbol('Fragment') },
  window: {},
};
const context = vm.createContext(sandbox);
const localScriptUrls = Array.from(
  chapterZeroHtml.matchAll(/<script[^>]+src="((?!https?:|\/\/)[^"]+)"[^>]*><\/script>/g),
  match => match[1],
);
assert.ok(
  localScriptUrls.some(url => url.startsWith('flow-ch0-1-program-tour.jsx?')),
  'The released document must declare the approved Chapter 0 fixture.',
);

for (const scriptUrl of localScriptUrls) {
  const relativePath = scriptUrl.split('?')[0];
  const scriptPath = path.join(funcsDir, relativePath);
  // Startup's DOM/download/recovery behavior is exercised by startup.contract.mjs.
  if (relativePath === 'lesson-book/startup.js') continue;
  const source = read(scriptPath);
  const executable = relativePath.endsWith('.jsx')
    ? transformSync(source, {
      loader: 'jsx',
      format: 'iife',
      target: 'es2020',
    }).code
    : source;
  vm.runInContext(executable, context, { filename: scriptPath });
}

assert.equal(
  sandbox.window.FUNCS_BETA_RELEASE.buildStamp,
  expectedBuildStamp,
  'The declared release runtime must agree with the manifest build stamp.',
);

const lesson = sandbox.window.CH0_PROGRAM_TOUR_LESSON;
assert.equal(sandbox.window.flowValidateLesson(lesson).valid, true);
const descriptors = sandbox.window.flowSequenceDescriptors(lesson);
assert.equal(descriptors.length, 9, 'Chapter 0 must retain all nine approved Steps.');
assert.deepEqual(
  Array.from(descriptors, descriptor => descriptor.phaseTitle),
  [
    'Full Example',
    'Full Example',
    'Pre-Quiz',
    'Pre-Quiz',
    'Main Lesson',
    'Post-Reading Quiz',
    'Post-Reading Quiz',
    'Exercises',
    'Exercises',
  ],
  'The released fixture must retain the approved five-Phase grouping.',
);
assert.equal(
  new Set(Array.from(descriptors, descriptor => descriptor.phaseId)).size,
  5,
  'The nine approved Steps must compose into five Phases.',
);
assert.deepEqual(
  Array.from(descriptors, descriptor => descriptor.stepNumber),
  [1, 2, 1, 2, 1, 1, 2, 1, 2],
  'Each Phase must expose the approved Step numbering.',
);
let journey = sandbox.window.tbInitialJourneyState();
journey = sandbox.window.tbJourneyTransition(journey, { type: 'select', index: 8 }, descriptors.length);
assert.deepEqual(
  JSON.parse(JSON.stringify(journey)),
  { active: 0, highestUnlocked: 0 },
  'A student cannot jump from the opening directly to locked Step 9.',
);
assert.equal(
  sandbox.window.tbLessonDirectoryCount(lesson),
  1,
  'The released source model must report exactly one lesson in Chapter 0.',
);

const goalSteps = sandbox.window.flowGoalSteps(lesson.fullExample);
assert.equal(
  sandbox.window.flowGoalEventPresentation(lesson.fullExample, goalSteps, 0).nextLabel,
  'Continue to Goal A',
  'The first conceptual boundary must be labeled as a goal transition.',
);
assert.equal(
  sandbox.window.flowGoalEventPresentation(lesson.fullExample, goalSteps, 1).nextLabel,
  'Run line',
  'The action after the goal transition must truthfully execute one source row.',
);
assert.equal(
  sandbox.window.flowFeedbackPresentation(false, 'Pre-Quiz order').announcement,
  'Pre-Quiz order. Not yet.',
  'Assessment feedback must compose into an announced, contextual result.',
);

const releasedEvaluationState = lesson.fullExample.states.find(state => state.evalDetail);
const releasedEvaluationView = sandbox.window.funcsResolveStateEvaluationView(
  releasedEvaluationState,
  'evaluation',
);
assert.equal(releasedEvaluationView.view, 'evaluation');
assert.strictEqual(
  releasedEvaluationView.programState,
  releasedEvaluationState,
  'The released Evaluation view must preserve its program state.',
);
assert.equal(
  releasedEvaluationView.hidePrimaryAction,
  true,
  'The released Evaluation view must suppress the competing outer primary action.',
);
assert.equal(
  lesson.fullExample.states.filter(state => state.evalDetail).length,
  3,
  'The released journey must exercise the shared State/Evaluation interaction.',
);
assert.deepEqual(
  JSON.parse(JSON.stringify(lesson.flow.exercises.completion)),
  { label: 'Beta home', href: '/beta/' },
  'Lesson completion must offer an enabled destination instead of a dead end.',
);

console.log(`Beta release source-composition contract passed at ${expectedBuildStamp}.`);
