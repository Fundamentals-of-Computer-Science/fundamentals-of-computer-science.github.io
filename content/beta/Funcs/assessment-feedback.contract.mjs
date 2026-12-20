import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';

const funcsDir = path.dirname(fileURLToPath(import.meta.url));
const flowKitPath = path.join(funcsDir, 'lesson-kit', 'flow-lesson-kit.jsx');
const stagesPath = path.join(funcsDir, 'lesson-kit', 'flow-lesson-stages.jsx');
const shellPath = path.join(funcsDir, 'tb-cycle-components.jsx');
const chapterZeroPath = path.join(funcsDir, 'flow-ch0-1-program-tour.jsx');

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

const sandbox = { console, window: {} };
const context = vm.createContext(sandbox);
const flowKitSource = evaluateJsx(flowKitPath, context);
const stagesSource = evaluateJsx(stagesPath, context);
const shellSource = evaluateJsx(shellPath, context);
evaluateJsx(chapterZeroPath, context);

assert.deepEqual(
  JSON.parse(JSON.stringify(sandbox.window.flowFeedbackPresentation(true, 'Check 2'))),
  {
    state: 'correct',
    heading: 'Correct.',
    announcement: 'Check 2. Correct.',
  },
  'Correct feedback has a visible and announced non-color label.',
);
assert.deepEqual(
  JSON.parse(JSON.stringify(sandbox.window.flowFeedbackPresentation(false, 'Question 3'))),
  {
    state: 'incorrect',
    heading: 'Not yet.',
    announcement: 'Question 3. Not yet.',
  },
  'Incorrect feedback has a visible and announced non-color label.',
);

assert.deepEqual(
  JSON.parse(JSON.stringify(sandbox.window.flowAssessmentItemSemantics({ current: true, completed: true }))),
  {
    'aria-current': 'step',
    'data-assessment-state': 'current completed',
  },
  'An assessment item exposes combined current and completed state.',
);
assert.deepEqual(
  JSON.parse(JSON.stringify(sandbox.window.flowAssessmentItemSemantics({ available: false }))),
  {
    'aria-disabled': 'true',
    'data-assessment-state': 'unavailable',
  },
  'An unavailable assessment item exposes disabled semantics.',
);

const orderQuestion = {
  correct: ['prompt', 'store'],
  items: {
    prompt: { label: 'Display a prompt' },
    store: { label: 'Store the response' },
  },
};
assert.equal(
  sandbox.window.flowOrderRemovalLabel(orderQuestion, 'store', 1),
  'Remove Store the response from position 2',
  'Ordering removal names both the item and its position.',
);
assert.equal(
  sandbox.window.flowOrderRemovalLabel({ correct: ['first', 'second'] }, 'second', 1),
  'Remove second from position 2',
  'A plain ordering item receives the same descriptive removal label.',
);

assert.match(flowKitSource, /role="status"/, 'The shared feedback component exposes status semantics.');
assert.match(flowKitSource, /aria-live="polite"/, 'The shared feedback component politely announces results.');
assert.match(flowKitSource, /aria-atomic="true"/, 'Feedback announcements are atomic.');
assert.match(
  flowKitSource,
  /aria-label=\{flowOrderRemovalLabel\(question, id, slot\)\}/,
  'The rendered ordering removal control uses the tested descriptive label.',
);
assert.match(
  flowKitSource,
  /ariaLabel=\{used \? flowOrderRemovalLabel\(question, id, picked\.indexOf\(id\)\) : undefined\}/,
  'A selected plain bank chip names its alternate removal action and position.',
);
assert.match(
  flowKitSource,
  /aria-pressed=\{selected == null \? undefined : Boolean\(selected\)\}/,
  'Only selectable chips expose toggle-button state.',
);

const feedbackUses = stagesSource.match(/<FlowAssessmentFeedback/g) || [];
assert.ok(feedbackUses.length >= 5, 'Pre-Quiz, Main Lesson checks, and Post-Reading Quiz reuse shared feedback.');
assert.match(
  stagesSource,
  /FlowPreQuizStage[\s\S]*?<FlowAssessmentFeedback/,
  'Pre-Quiz uses the shared feedback model.',
);
assert.match(
  stagesSource,
  /FlowLessonCheck[\s\S]*?<FlowAssessmentFeedback/,
  'Main Lesson checks use the shared feedback model.',
);
assert.match(
  stagesSource,
  /FlowRigorousQuizStage[\s\S]*?<FlowAssessmentFeedback/,
  'Post-Reading Quiz uses the shared feedback model.',
);
assert.match(
  stagesSource,
  /flowAssessmentItemSemantics\(\{ current: isFocus, completed: ans != null \}\)/,
  'Pre-Quiz category navigation exposes current and completed state.',
);
assert.match(
  stagesSource,
  /flowAssessmentItemSemantics\(\{ available: false \}\)/,
  'Sequential quiz items expose unavailable state.',
);
assert.match(shellSource, /const completed = i < highestUnlocked/, 'The lesson-stage directory derives completed Steps.');
assert.match(shellSource, /Completed Step/, 'Completed lesson Steps are named without relying on color.');

const completion = sandbox.window.CH0_PROGRAM_TOUR_LESSON.flow.exercises.completion;
assert.deepEqual(
  JSON.parse(JSON.stringify(completion)),
  { label: 'Beta home', href: '/beta/' },
  'The released terminal Exercises state has an authored destination.',
);
const missingCompletionLabel = JSON.parse(JSON.stringify(sandbox.window.CH0_PROGRAM_TOUR_LESSON));
delete missingCompletionLabel.flow.exercises.completion.label;
assert.ok(
  sandbox.window.flowValidateLesson(missingCompletionLabel).missing.includes('flow.exercises.completion.label'),
  'A completion destination cannot render without its learner-facing label.',
);
assert.match(stagesSource, /role="status"[\s\S]*Lesson complete\./, 'Exercises visibly and semantically confirm completion.');
assert.match(
  stagesSource,
  /window\.location\.assign\(completion\.href\)/,
  'The terminal continuation uses the authored completion destination.',
);

console.log('Unified assessment feedback and lesson completion contract passed.');
