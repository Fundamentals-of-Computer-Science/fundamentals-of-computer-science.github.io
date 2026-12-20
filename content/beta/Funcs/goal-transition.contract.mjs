import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';

const funcsDir = path.dirname(fileURLToPath(import.meta.url));
const stagesPath = path.join(funcsDir, 'lesson-kit', 'flow-lesson-stages.jsx');
const stagesSource = fs.readFileSync(stagesPath, 'utf8');
const compiled = transformSync(stagesSource, {
  loader: 'jsx',
  format: 'iife',
  target: 'es2020',
}).code;
const sandbox = { console, window: {} };
const context = vm.createContext(sandbox);
vm.runInContext(compiled, context, { filename: stagesPath });

const multiGoalExample = {
  goals: {
    prepare: { id: 'prepare', n: 'A', label: 'Prepare state.', gloss: 'Create the values the program needs.' },
    report: { id: 'report', n: 'B', label: 'Report results.', gloss: 'Display the prepared values.' },
  },
  subgoals: {
    create: { id: 'create', goal: 'prepare' },
    display: { id: 'display', goal: 'report' },
  },
  code: {
    lines: [
      { id: 'line-1', subgoal: 'create' },
      { id: 'line-2', subgoal: 'create' },
      { id: 'line-3', subgoal: 'display' },
      { id: 'line-4', subgoal: 'display' },
    ],
  },
  states: [
    { label: 'Before execution', desc: 'Nothing has run.', memory: [], console: [] },
    { label: 'After line 1', desc: 'First value exists.', memory: [{ name: 'first', value: '1' }], console: [] },
    { label: 'After line 2', desc: 'Both values exist.', memory: [{ name: 'first', value: '1' }, { name: 'second', value: '2' }], console: [] },
    { label: 'After line 3', desc: 'First value displayed.', memory: [{ name: 'first', value: '1' }, { name: 'second', value: '2' }], console: ['1'] },
    { label: 'After line 4', desc: 'Both values displayed.', memory: [{ name: 'first', value: '1' }, { name: 'second', value: '2' }], console: ['1', '2'] },
  ],
  executionTrace: [
    { id: 'execute-1', rowKey: 'line-1', subgoal: 'create', goal: 'prepare', stateIndex: 1 },
    { id: 'execute-2', rowKey: 'line-2', subgoal: 'create', goal: 'prepare', stateIndex: 2 },
    { id: 'execute-3', rowKey: 'line-3', subgoal: 'display', goal: 'report', stateIndex: 3 },
    { id: 'execute-4', rowKey: 'line-4', subgoal: 'display', goal: 'report', stateIndex: 4 },
  ],
};

const { flowGoalSteps, flowGoalEventPresentation, flowValidateLesson } = sandbox.window;
const multiSteps = flowGoalSteps(multiGoalExample);
assert.deepEqual(
  Array.from(multiSteps, step => step.eventType),
  ['orientation', 'goal-transition', 'execution', 'execution', 'goal-transition', 'execution', 'execution'],
  'Goal focus is interleaved at the execution boundary instead of front-loaded before all rows.',
);
assert.deepEqual(
  Array.from(multiSteps, step => step.goal || null),
  [null, 'prepare', 'prepare', 'prepare', 'report', 'report', 'report'],
  'Each transition sits immediately before the executable rows owned by that goal.',
);
assert.deepEqual(
  JSON.parse(JSON.stringify(multiSteps[4].rowState.memory)),
  multiGoalExample.states[2].memory,
  'Moving focus to Goal B preserves the program state produced by Goal A.',
);
assert.deepEqual(
  JSON.parse(JSON.stringify(multiSteps[4].rowState.console)),
  [],
  'A goal-only transition does not execute or erase console output.',
);

const atStart = flowGoalEventPresentation(multiGoalExample, multiSteps, 0, { startStatus: 'example not yet run' });
assert.equal(atStart.nextLabel, 'Continue to Goal A');
assert.equal(atStart.status, 'example not yet run');
assert.equal(atStart.backLabel, null);
assert.equal(atStart.tone, 'read', 'A goal transition must not use execution styling.');

const atGoalA = flowGoalEventPresentation(multiGoalExample, multiSteps, 1);
assert.equal(atGoalA.nextLabel, 'Run line', 'Leaving a goal transition runs the next executable row.');
assert.equal(atGoalA.backLabel, 'Back: before execution');
assert.equal(atGoalA.status, 'Goal transition 1 of 2 · 0 of 4 rows run');
assert.equal(atGoalA.tone, 'run', 'Run line receives the execution treatment before the row runs.');

const afterGoalARows = flowGoalEventPresentation(multiGoalExample, multiSteps, 3);
assert.equal(afterGoalARows.nextLabel, 'Continue to Goal B', 'Crossing goals uses a transition action.');
assert.equal(afterGoalARows.backLabel, 'Back: After line 1');
assert.equal(afterGoalARows.status, 'After line 2 · 2 of 4 rows run');
assert.equal(afterGoalARows.tone, 'read', 'A goal boundary must not retain the execution treatment.');

const atGoalB = flowGoalEventPresentation(multiGoalExample, multiSteps, 4);
assert.equal(atGoalB.nextLabel, 'Run line');
assert.equal(atGoalB.backLabel, 'Back: After line 2');
assert.equal(atGoalB.status, 'Goal transition 2 of 2 · 2 of 4 rows run');
assert.equal(atGoalB.tone, 'run');

const afterFirstGoalBRow = flowGoalEventPresentation(multiGoalExample, multiSteps, 5);
assert.equal(afterFirstGoalBRow.backLabel, 'Back: Goal B', 'Back returns through the visible Goal B transition.');
assert.equal(afterFirstGoalBRow.status, 'After line 3 · 3 of 4 rows run');

for (let index = 0; index < multiSteps.length - 1; index += 1) {
  const presentation = flowGoalEventPresentation(multiGoalExample, multiSteps, index);
  if (presentation.nextLabel === 'Run line') {
    assert.equal(multiSteps[index + 1].eventType, 'execution', `Run line at event ${index} must advance an executable row.`);
  }
}

const singleGoalExample = JSON.parse(JSON.stringify(multiGoalExample));
singleGoalExample.goals = { prepare: singleGoalExample.goals.prepare };
singleGoalExample.executionTrace = singleGoalExample.executionTrace.slice(0, 2);
singleGoalExample.states = singleGoalExample.states.slice(0, 3);
const singleSteps = flowGoalSteps(singleGoalExample);
assert.deepEqual(
  Array.from(singleSteps, step => step.eventType),
  ['orientation', 'goal-transition', 'execution', 'execution'],
  'A single-goal example keeps one explicit focus event before executable rows.',
);
assert.equal(flowGoalEventPresentation(singleGoalExample, singleSteps, 0).nextLabel, 'Continue to Goal A');
assert.equal(flowGoalEventPresentation(singleGoalExample, singleSteps, 1).nextLabel, 'Run line');

const malformedTraceLesson = {
  fullExample: JSON.parse(JSON.stringify(multiGoalExample)),
  flow: { goal: {}, preQuiz: { categories: [{}], details: {} }, mainLesson: { checks: [] } },
  mainLesson: { acts: [] },
};
malformedTraceLesson.fullExample.executionTrace[1].rowKey = 'missing-row';
delete malformedTraceLesson.fullExample.executionTrace[2].goal;
malformedTraceLesson.fullExample.executionTrace[2].subgoal = 'missing-subgoal';
const malformedValidation = flowValidateLesson(malformedTraceLesson);
assert.ok(
  malformedValidation.missing.includes('fullExample.executionTrace[1].rowKey'),
  'A trace event cannot receive Run line unless its rowKey resolves to an authored source row.',
);
assert.ok(
  malformedValidation.missing.includes('fullExample.executionTrace[2].goal'),
  'A trace event must resolve through an authored goal or subgoal before goal transitions can be derived.',
);

const malformedFallbackLesson = JSON.parse(JSON.stringify(malformedTraceLesson));
delete malformedFallbackLesson.fullExample.executionTrace;
delete malformedFallbackLesson.fullExample.code.lines[1].id;
const malformedFallbackValidation = flowValidateLesson(malformedFallbackLesson);
assert.ok(
  malformedFallbackValidation.missing.includes('fullExample.executionEvents[1].rowKey'),
  'A state/source fallback event cannot receive Run line unless its source row has a resolvable id.',
);

const unauthoredGoalLesson = JSON.parse(JSON.stringify(malformedTraceLesson));
delete unauthoredGoalLesson.fullExample.goals;
const unauthoredGoalValidation = flowValidateLesson(unauthoredGoalLesson);
assert.ok(
  unauthoredGoalValidation.missing.includes('fullExample.executionTrace[0].goal'),
  'Goal metadata cannot synthesize a transition when no authored goals map owns it.',
);

const goalLessLesson = JSON.parse(JSON.stringify(malformedTraceLesson));
delete goalLessLesson.fullExample.goals;
delete goalLessLesson.fullExample.subgoals;
goalLessLesson.fullExample.code.lines.forEach(line => delete line.subgoal);
goalLessLesson.fullExample.executionTrace.forEach((step) => {
  delete step.goal;
  delete step.subgoal;
});
const goalLessValidation = flowValidateLesson(goalLessLesson);
assert.equal(
  goalLessValidation.missing.some(item => /fullExample\.executionTrace\[\d+\]\.goal/.test(item)),
  false,
  'A genuinely goal-less example remains valid when it makes no ownership claim.',
);

const configurableActionFields = /\b(?:startLabel|runLabel)\s*:/;
[
  'flow-ch0-1-program-tour.jsx',
  'flow-ch1-1-boolean-values.jsx',
  'flow-ch1-2-simple-decisions.jsx',
  'flow-ch1-3-truth-tables-compound-evaluation.jsx',
  'flow-ch2-4-authoring.jsx',
  'tb-ch1-branching.jsx',
  path.join('lesson-kit', 'flow-lesson-template.jsx'),
].forEach((relativePath) => {
  const source = fs.readFileSync(path.join(funcsDir, relativePath), 'utf8');
  assert.doesNotMatch(
    source,
    configurableActionFields,
    `${relativePath} must rely on event-truthful shared action labels.`,
  );
});

assert.match(
  stagesSource,
  /flowGoalEventPresentation\(full, steps, stepIndex/,
  'FlowGoalStage renders controls from the tested event presentation model.',
);
assert.match(
  stagesSource,
  /setStepIndex\(index => Math\.max\(0, index - 1\)\)/,
  'Back traverses the event sequence one visible event at a time.',
);

console.log('Truthful goal-transition and execution-action contract passed.');
