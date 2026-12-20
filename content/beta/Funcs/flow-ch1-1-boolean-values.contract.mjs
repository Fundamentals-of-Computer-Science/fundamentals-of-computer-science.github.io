import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';

const here = path.dirname(fileURLToPath(import.meta.url));
const fixturePath = path.join(here, 'flow-ch1-1-boolean-values.jsx');
const pagePath = path.join(here, 'Ch1-1-Boolean-Values-State-Visible-Results.html');
const roadmapPath = path.join(here, 'tb-ch1-v1-sequence.jsx');
const roadmapPagePath = path.join(here, 'Ch1 Roadmap.html');
const betaIndexPath = path.join(here, '..', 'index.md');
const releaseManifestPath = path.join(here, 'beta-release-manifest.json');
const presentationPath = path.join(here, 'lesson-kit', 'flow-lesson.css');
const stagesPath = path.join(here, 'lesson-kit', 'flow-lesson-stages.jsx');
const flowKitPath = path.join(here, 'lesson-kit', 'flow-lesson-kit.jsx');
const conceptKitPath = path.join(here, 'lesson-kit', 'concept-lesson-kit.jsx');

assert.ok(fs.existsSync(fixturePath), 'Create flow-ch1-1-boolean-values.jsx before this contract can pass.');

function evaluateJsx(filePath, context) {
  const source = fs.readFileSync(filePath, 'utf8');
  const compiled = transformSync(source, {
    loader: 'jsx',
    format: 'iife',
    target: 'es2020',
  }).code;
  vm.runInContext(compiled, context, { filename: filePath });
  return source;
}

const sandbox = {
  console,
  window: {
    FUNCS_CHAPTERS: [
      { id: 'ch0', label: 'Chapter 0' },
      { id: 'ch1', label: 'Chapter 1' },
    ],
  },
};
const context = vm.createContext(sandbox);
evaluateJsx(conceptKitPath, context);
const stagesSource = evaluateJsx(stagesPath, context);
const fixtureSource = evaluateJsx(fixturePath, context);
const pageSource = fs.readFileSync(pagePath, 'utf8');
const roadmapSource = fs.readFileSync(roadmapPath, 'utf8');
const roadmapPageSource = fs.readFileSync(roadmapPagePath, 'utf8');
const betaIndexSource = fs.readFileSync(betaIndexPath, 'utf8');
const releaseManifest = JSON.parse(fs.readFileSync(releaseManifestPath, 'utf8'));
const presentationSource = fs.readFileSync(presentationPath, 'utf8');
const flowKitSource = fs.readFileSync(flowKitPath, 'utf8');
const conceptKitSource = fs.readFileSync(conceptKitPath, 'utf8');

const lesson = sandbox.window.CH1_BOOLEAN_VALUES_LESSON;
assert.ok(lesson, 'The fixture must expose window.CH1_BOOLEAN_VALUES_LESSON.');
assert.equal(lesson.stableUrl, '/ch1/ch1-1.html');

const validation = sandbox.window.flowValidateLesson(lesson);
assert.equal(validation.valid, true, `Fixture validator failures: ${Array.from(validation.missing).join(', ')}`);
assert.deepEqual(Array.from(validation.missing), []);
assert.equal(Object.hasOwn(lesson.flow, 'sequence'), false, 'Chapter 1 lessons must use the canonical five-stage default.');
assert.deepEqual(
  Array.from(sandbox.window.flowSequenceDescriptors(lesson), stage => stage.blockType),
  ['fullExample', 'preQuiz', 'mainLesson', 'rigorousQuiz', 'exercises'],
);

const blocksOfType = (act, type) => act.reading.filter(block => block.type === type);
const inlineDefinitions = (act) => blocksOfType(act, 'paragraph').flatMap(block => block.definition ? [block.definition] : []);
const readingText = (act) => act.reading.flatMap(block => [
  block.text,
  block.after,
  block.term,
  typeof block.definition === 'string' ? block.definition : null,
  block.definition?.lead,
  block.definition?.term,
  block.definition?.text,
  block.code,
  ...(block.lines || []),
]).filter(value => typeof value === 'string' && value.length > 0);
const readingCode = (act) => blocksOfType(act, 'code').flatMap(block => block.lines);

for (const [actIndex, act] of lesson.mainLesson.acts.entries()) {
  assert.ok(act.reading.length >= 1, `Main Lesson act ${actIndex + 1} needs an ordered reading sequence.`);
  assert.equal(['body', 'definitions', 'code', 'translations'].some(field => Object.hasOwn(act, field)), false, `Main Lesson act ${actIndex + 1} must not duplicate the ordered reading as a summary.`);
  const definitions = inlineDefinitions(act);
  const translations = blocksOfType(act, 'translation');
  assert.ok(definitions.length >= 1, `Main Lesson act ${actIndex + 1} needs at least one definition inside its explanatory prose.`);
  assert.equal(blocksOfType(act, 'definition').length, 0, `Main Lesson act ${actIndex + 1} must not interrupt the reading with standalone definition blocks.`);
  assert.ok(definitions.every(definition => definition.term && definition.text), `Main Lesson act ${actIndex + 1} inline definitions need a term and explanatory text.`);
  assert.ok(translations.length >= 1, `Main Lesson act ${actIndex + 1} needs at least one displayed translation.`);
  for (const [blockIndex, block] of act.reading.entries()) {
    if (block.type === 'translation') {
      const source = act.reading[blockIndex - 1];
      assert.equal(source?.type, 'code', `Main Lesson act ${actIndex + 1} translations must immediately follow source code.`);
      assert.ok(source.lines.some(line => line.includes(block.code)), `Main Lesson act ${actIndex + 1} translation source must appear in the adjacent code block.`);
    }
  }
  assert.ok(act.recall.cards.length >= 1 && act.recall.cards.length <= 2, `Main Lesson act ${actIndex + 1} needs one or two recall cards.`);
  assert.ok(act.recall.cards.every(card => card.prompt && card.answer), `Main Lesson act ${actIndex + 1} recall cards need prompts and answers.`);
}
const lessonWithoutLanguageSupport = JSON.parse(JSON.stringify(lesson));
for (const act of lessonWithoutLanguageSupport.mainLesson.acts) {
  act.body = blocksOfType(act, 'paragraph').map(block => block.text);
  act.code = readingCode(act);
  delete act.reading;
  delete act.recall;
}
assert.equal(
  sandbox.window.flowValidateLesson(lessonWithoutLanguageSupport).valid,
  true,
  'Definition, translation, and recall fields must remain optional for lessons that do not use them.',
);
const legacyGroupedLesson = JSON.parse(JSON.stringify(lesson));
for (const act of legacyGroupedLesson.mainLesson.acts) {
  act.body = blocksOfType(act, 'paragraph').map(block => [block.text, block.after].filter(Boolean).join(' '));
  act.definitions = inlineDefinitions(act).map(definition => ({
    term: definition.term,
    definition: definition.text,
  }));
  act.code = readingCode(act);
  act.translations = blocksOfType(act, 'translation').map(block => ({ code: block.code, text: block.text }));
  delete act.reading;
  delete act.recall;
}
assert.equal(
  sandbox.window.flowValidateLesson(legacyGroupedLesson).valid,
  true,
  'The older grouped body, definitions, code, and translations fields must remain valid.',
);
const malformedLanguageSupport = JSON.parse(JSON.stringify(lesson));
const malformedDefinitionIndex = malformedLanguageSupport.mainLesson.acts[0].reading.findIndex(block => block.definition);
delete malformedLanguageSupport.mainLesson.acts[0].reading[malformedDefinitionIndex].definition.term;
assert.ok(
  sandbox.window.flowValidateLesson(malformedLanguageSupport).missing.includes(`mainLesson.acts[0].reading[${malformedDefinitionIndex}].definition.term`),
  'The shared validator must identify an incomplete inline definition.',
);

assert.deepEqual(
  Object.values(lesson.fullExample.code.goals).map(goal => `${goal.n} ${goal.label}`),
  [
    'A Store and compute Boolean values in program state.',
    'B Display program state in the console.',
  ],
);
assert.deepEqual(
  Object.values(lesson.fullExample.subgoals).map(subgoal => `${subgoal.n} ${subgoal.label}`),
  [
    'A.a Store Boolean values in separate variables.',
    'A.b Compute new Boolean values from stored values.',
    'B.a Display Boolean values from program state.',
  ],
);

const openingLines = lesson.fullExample.code.lines;
assert.equal(openingLines.length, 10);
assert.deepEqual(
  openingLines.reduce((counts, line) => ({ ...counts, [line.subgoal]: (counts[line.subgoal] || 0) + 1 }), {}),
  { store: 3, compute: 3, display: 4 },
);
assert.equal(lesson.fullExample.states.length, 11);
assert.equal(lesson.fullExample.executionTrace.length, 10);
assert.deepEqual(
  Array.from(lesson.fullExample.executionTrace, step => step.stateIndex),
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
);
assert.deepEqual(
  Array.from(lesson.fullExample.states.at(-1).console),
  ['True', 'True', 'False', 'False'],
);
const expectedAtomicRevealCounts = new Map([[4, 5], [5, 7], [6, 7]]);
for (const stateIndex of [4, 5, 6]) {
  const detail = lesson.fullExample.states[stateIndex].evalDetail;
  assert.ok(detail, `State ${stateIndex} must include reduction/evalDetail data.`);
  assert.equal(typeof detail.title, 'string');
  assert.equal(typeof detail.sourceLine, 'string');
  assert.ok(detail.steps.length >= 3);
  assert.equal(detail.layout, 'verticalStack', `State ${stateIndex} must evaluate upward before simplifying across.`);
  assert.ok(detail.blocks.length >= 2, `State ${stateIndex} must simplify across at least two evaluation blocks.`);
  assert.equal(Object.hasOwn(detail, 'frames'), false, `State ${stateIndex} must not use the horizontal frames payload.`);
  assert.ok(
    detail.blocks.some(block => block.levels.length >= 2),
    `State ${stateIndex} must include an upward evaluation block.`,
  );
  const atomicDetail = sandbox.window.funcsBuildAtomicEvaluationDetail(detail);
  assert.equal(atomicDetail.revealCount, expectedAtomicRevealCounts.get(stateIndex));
  assert.equal(detail.steps.length, atomicDetail.revealCount, `State ${stateIndex} needs one caption per atomic reveal.`);
  const openingVisible = atomicDetail.blocks.flatMap((block, blockIndex) =>
    block.levels
      .filter(level => level.showAt === 0)
      .map(level => `${blockIndex}:${level.expression}`),
  );
  assert.deepEqual(
    Array.from(openingVisible),
    [`0:${detail.blocks[0].levels[0].expression}`],
    `State ${stateIndex} must open with only its bottom base expression.`,
  );
  assert.equal(atomicDetail.blocks[0].levels[1].showAt, 1, `State ${stateIndex} must reveal one upward result on the first Next action.`);
  assert.equal(atomicDetail.blocks[0].arrowAfter.showAt, 2, `State ${stateIndex} must substitute only after the first upward result.`);
  assert.equal(atomicDetail.blocks[1].showAt, 2, `State ${stateIndex} must reveal the next block with its substitution arrow.`);
}

const supportedKinds = new Set(['choice', 'chips', 'order', 'row']);
const quizQuestions = [
  ...Object.values(lesson.flow.preQuiz.details),
  ...lesson.flow.mainLesson.checks,
  ...lesson.flow.rigorousQuiz.cards,
];
for (const question of quizQuestions) {
  assert.ok(supportedKinds.has(question.kind), `Unsupported quiz kind: ${question.kind}`);
  assert.doesNotMatch(question.q, /\bexplain\b/i, `Quiz prompt must be immediately answerable: ${question.q}`);
  assert.doesNotMatch(question.type || '', /\bexplain\b/i, `Quiz type must stay bounded: ${question.type}`);
}
const choiceCorrectPositions = quizQuestions.filter(question => question.kind === 'choice').map(question => question.correct);
assert.ok(new Set(choiceCorrectPositions).size >= 3, 'Choice answer positions must vary across the lesson.');
assert.ok(choiceCorrectPositions.filter(position => position === 0).length < choiceCorrectPositions.length / 2, 'The first choice must not be the dominant correct position.');
assert.equal(lesson.flow.preQuiz.categories.length, 3);
assert.equal('startLabel' in lesson.flow.goal, false);
assert.equal(lesson.flow.preQuiz.hideOrderOrdinals, true);
assert.deepEqual(Array.from(lesson.flow.preQuiz.part1Code), [
  'bool active = true;',
  'bool inactive = !active;',
  'Console.WriteLine(inactive);',
]);
assert.deepEqual(Array.from(lesson.flow.preQuiz.details.store.contextCode), [
  'bool original = true;',
  'bool saved = original;',
  'original = false;',
]);
assert.doesNotMatch(lesson.flow.preQuiz.part1Prompt, /door-status program/i);
assert.equal(lesson.flow.mainLesson.checks.length, 3);
assert.equal(lesson.flow.rigorousQuiz.cards.length, 8);
assert.deepEqual(
  Array.from(lesson.flow.rigorousQuiz.cards.at(-1).cells, cell => cell.correct),
  ['True', 'False', 'True'],
);
const mainLessonText = [
  lesson.mainLesson.intro,
  ...lesson.mainLesson.acts.flatMap(readingText),
  ...lesson.mainLesson.acts.flatMap(act => act.recall.cards.flatMap(card => [card.prompt, card.answer])),
].join(' ');
for (const term of ['variable', 'binding', 'state', 'initializes', 'Rebinding', 'value type', 'expression', 'unary', 'binary', 'equality', 'inequality']) {
  assert.match(mainLessonText, new RegExp(term, 'i'), `Main Lesson must introduce ${term}.`);
}
assert.match(lesson.flow.mainLesson.checks[1].q, /line that made the values differ/i);
assert.match(lesson.flow.mainLesson.checks[2].q, /stored results.*displayed/i);

assert.deepEqual(
  Array.from(lesson.rigorousQuiz.transferCode.lines, line => line.text),
  [
    'bool primaryOnline = true;',
    'bool backupOnline = true;',
    'bool savedPrimaryOnline = primaryOnline;',
    'primaryOnline = false;',
    '',
    'bool primaryOffline = !primaryOnline;',
    'bool systemsReady = primaryOnline && backupOnline;',
    'bool primaryChanged = primaryOnline != savedPrimaryOnline;',
    '',
    'Console.WriteLine(primaryOffline);',
    'Console.WriteLine(systemsReady);',
    'Console.WriteLine(primaryChanged);',
  ],
);
assert.equal(lesson.flow.exercises.problems.length, 5);
assert.match(lesson.flow.exercises.problems[0].statement, /A\.a.*A\.b.*B\.a/);
assert.match(lesson.flow.exercises.problems[1].statement, /A\.a.*B\.a/);

const authoredCode = [
  ...openingLines.map(line => line.text),
  ...lesson.rigorousQuiz.transferCode.lines.map(line => line.text),
  ...lesson.mainLesson.acts.flatMap(readingCode),
  ...lesson.flow.exercises.problems.flatMap(problem => [...(problem.given || []), ...(problem.model || [])]),
].join('\n');
assert.doesNotMatch(authoredCode, /\|\||\bif\s*\(|\bwhile\s*\(|Console\.ReadLine|\bstatic\s+\w+/, 'Keep C1.1 inside its approved syntax boundary.');

function assertDataOnly(value, trail = 'lesson') {
  if (typeof value === 'function') assert.fail(`${trail} contains a function.`);
  if (!value || typeof value !== 'object') return;
  for (const [key, child] of Object.entries(value)) assertDataOnly(child, `${trail}.${key}`);
}
assertDataOnly(lesson);
assert.doesNotThrow(() => JSON.stringify(lesson));
assert.match(fixtureSource, /Object\.assign\(window,/);
assert.match(stagesSource, /hideOrderOrdinals/);
assert.match(stagesSource, /part1Code/);
assert.match(stagesSource, /contextCode/);
assert.match(stagesSource, /state\.evalDetail/);
assert.match(stagesSource, /FuncsStackedEvaluationDetail/);
assert.match(stagesSource, /FlowDefinitionCallout/);
assert.match(stagesSource, /FlowInlineDefinition/);
assert.match(stagesSource, /FlowMainLessonParagraph/);
assert.match(stagesSource, /FlowTranslationCallout/);
assert.match(stagesSource, /FlowMainLessonReading/);
assert.match(stagesSource, /adjacentCode/);
assert.match(stagesSource, /FlowLessonRecall/);
assert.match(stagesSource, /checkDoneFor\(i\).*<FlowLessonRecall/s, 'Recall must appear only after the act attention check is answered.');
assert.match(stagesSource, /!checkDoneFor\(i\) \|\| !recallDoneFor\(i\)/, 'The next act must remain locked until both the attention check and recall reveal are complete.');
assert.doesNotMatch(
  stagesSource,
  /<FuncsCodeBlock[^>]*runKeys=\{new Set\(\)\}/,
  'Rigorous Quiz reference code must remain at full opacity; an empty run-key set dims every row.',
);
assert.match(stagesSource, /:\s*'previous page'/);
assert.match(flowKitSource, /overflowWrap:\s*['"]anywhere['"]/);
assert.match(conceptKitSource, /whiteSpace:\s*['"]pre-wrap['"]/);

const publishedLessonPath = 'Ch1-1-Boolean-Values-State-Visible-Results.html';
assert.doesNotMatch(
  betaIndexSource,
  /Chapter 1\.1 Boolean values, state, and visible results.*Ch1-1-Boolean-Values-State-Visible-Results\.html/i,
  'The public beta index must not link to unreleased C1.1 work.',
);
assert.equal(
  (roadmapSource.match(new RegExp(publishedLessonPath, 'g')) || []).length,
  2,
  'The Chapter 1 roadmap card and Start lesson 1 button must both open the current C1.1 lesson.',
);
assert.match(
  roadmapPageSource,
  /tb-ch1-v1-sequence\.jsx\?v=task-72-3-4/,
  'The roadmap must cache-bust its updated lesson-map fixture.',
);
assert.match(pageSource, /LessonBookSequence lesson=\{window\.CH1_BOOLEAN_VALUES_LESSON\}/, 'The active entry renders its existing fixture through the lesson book.');
assert.match(pageSource, /<div id="root"><p role="status">Loading lesson…<\/p><\/div>/, 'The standalone entry retains its document mount with initial loading feedback.');
assert.doesNotMatch(pageSource, /candidate-shell|candidate-frame|<window\.FlowLessonSequence/, 'Historical flow wrappers are not the active lesson shell.');
for (const asset of [
  'lesson-book/theme.css',
  'lesson-book/book.css',
  'lesson-book/visualizers.css',
  'lesson-book/book-visualizers.jsx',
  'lesson-book/fixture-adapter.js',
  'lesson-book/lesson-book.jsx',
  'lesson-kit/concept-lesson-kit.jsx',
  'lesson-kit/flow-lesson-stages.jsx',
  'flow-ch1-1-boolean-values.jsx',
  'chapter-overview-fixtures.jsx',
  'lesson-kit/chapter-overview-kit.jsx',
  'tb-ch1-sequence.jsx',
  'beta-release-state.js',
]) {
  assert.ok(pageSource.includes(`${asset}?v=${releaseManifest.buildStamp}`), `${asset} uses the shared beta release stamp.`);
}
assert.match(pageSource, new RegExp(`<meta name="funcs-beta-build" content="${releaseManifest.buildStamp}"`), 'The entry and local assets share the manifest stamp.');
const bookPath = path.join(here, 'lesson-book', 'lesson-book.jsx');
const bookSource = fs.readFileSync(bookPath, 'utf8');
assert.match(bookSource, /Primary edition/, 'The shared Tool Map retains edition navigation.');
assert.match(bookSource, /stableUrl/, 'Primary counterparts come from existing lesson metadata.');
const adapterPath = path.join(here, 'lesson-book', 'fixture-adapter.js');
const releaseSourcePath = path.join(here, 'beta-release-state.js');
Object.assign(sandbox, {
  React: {
    createElement: (type, props, ...children) => ({ type, props: { ...props, children } }),
    useState: initial => [typeof initial === 'function' ? initial() : initial, () => {}],
    useEffect: () => {},
    useMemo: compute => compute(),
    useRef: value => ({ current: value }),
  },
  localStorage: { getItem: () => null },
  matchMedia: () => ({ matches: false }),
});
vm.runInContext(fs.readFileSync(releaseSourcePath, 'utf8'), context, { filename: releaseSourcePath });
vm.runInContext(fs.readFileSync(adapterPath, 'utf8'), context, { filename: adapterPath });
evaluateJsx(bookPath, context);
const fixtureBeforeAdaptation = JSON.stringify(lesson);
const adapted = sandbox.window.lessonBookAdapt(lesson);
assert.equal(adapted.source, lesson, 'Adaptation preserves the authored fixture as its source.');
assert.equal(adapted.stableUrl, lesson.stableUrl, 'The existing Primary counterpart survives adaptation.');
assert.equal(adapted.acts, lesson.mainLesson.acts, 'Ordered readings and recall remain authored data.');
assert.equal(JSON.stringify(lesson), fixtureBeforeAdaptation, 'Adaptation must not rewrite the fixture.');
assert.deepEqual(Array.from(adapted.sequence, page => page.kind), ['fullExample', 'preQuiz', 'mainLesson', 'rigorousQuiz', 'exercises']);
const releaseChapter = sandbox.window.funcsBetaReleaseChapter('ch1');
const releaseLesson = sandbox.window.funcsBetaReleaseLesson('ch1', 'c1-1');
assert.equal(releaseChapter.releaseStatus, 'coming-soon');
assert.equal(releaseLesson.releaseStatus, 'coming-soon');
assert.equal(sandbox.window.funcsBetaReleaseAllows({ ...releaseChapter, releaseStatus: 'released' }, releaseLesson), false, 'A released chapter cannot release an unfinished lesson.');
const gatedEntry = sandbox.window.LessonBookSequence({ lesson });
assert.equal(gatedEntry.type, sandbox.window.LessonBookGate, 'The migrated entry still gates unreleased content at render time.');
assert.equal(gatedEntry.props.chapterId, 'ch1');
const initialHookValues = [];
sandbox.React.useState = initial => {
  const value = typeof initial === 'function' ? initial() : initial;
  initialHookValues.push(value);
  return [value, () => {}];
};
sandbox.matchMedia = query => ({ matches: query.includes('prefers-color-scheme:light') });
evaluateJsx(bookPath, context);
sandbox.window.LessonBookSequence({ lesson });
assert.equal(initialHookValues.at(-1), 'light', 'An unsaved theme follows the system light preference.');
initialHookValues.length = 0;
sandbox.localStorage.getItem = key => key === 'funcs.theme' ? 'dark' : null;
sandbox.window.LessonBookSequence({ lesson });
assert.equal(initialHookValues.at(-1), 'dark', 'An explicit stored choice takes precedence over the system preference.');
const bookCssSource = fs.readFileSync(path.join(here, 'lesson-book', 'book.css'), 'utf8');
assert.match(bookCssSource, /\.lesson-book\s*\{[\s\S]*?min-height:\s*100dvh;/, 'The lesson book fills the document viewport.');
assert.match(bookCssSource, /\.lesson-book\[data-mode="check"\]/, 'Mode presentation stays scoped to the lesson book.');
assert.match(bookCssSource, /\.lesson-book :focus-visible/, 'The new shell retains visible keyboard focus.');
assert.match(presentationSource, /\.flow-authoring-canonical \.flow-inline-definition strong/);

console.log('C1.1 Boolean values fixture contract passed.');
