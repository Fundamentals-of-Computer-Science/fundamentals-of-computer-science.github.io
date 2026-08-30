import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';

const here = path.dirname(fileURLToPath(import.meta.url));
const conceptKitPath = path.join(here, 'lesson-kit', 'concept-lesson-kit.jsx');
const flowKitPath = path.join(here, 'lesson-kit', 'flow-lesson-kit.jsx');
const stagesPath = path.join(here, 'lesson-kit', 'flow-lesson-stages.jsx');
const shellPath = path.join(here, 'tb-cycle-components.jsx');
const chapterZeroPath = path.join(here, 'flow-ch0-1-program-tour.jsx');

function createElement(type, props, ...children) {
  return {
    type,
    props: {
      ...(props || {}),
      children: children.length <= 1 ? children[0] : children,
    },
  };
}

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
  React: { createElement, Fragment: Symbol('Fragment') },
  window: {},
};
const context = vm.createContext(sandbox);
const conceptSource = evaluateJsx(conceptKitPath, context);
const flowKitSource = evaluateJsx(flowKitPath, context);
const stagesSource = evaluateJsx(stagesPath, context);
const shellSource = evaluateJsx(shellPath, context);
evaluateJsx(chapterZeroPath, context);

const resolveView = sandbox.window.funcsResolveStateEvaluationView;
assert.equal(typeof resolveView, 'function', 'The shared kit must expose the State/Evaluation view contract.');
const viewControlMetadata = sandbox.window.FUNCS_EVALUATION_STEP_INTERACTION.viewControl;
assert.deepEqual(
  JSON.parse(JSON.stringify(viewControlMetadata)),
  {
    groupLabel: 'State or evaluation view',
    stateLabel: 'State',
    evaluationLabel: 'Evaluation',
  },
  'Exported interaction metadata must describe the one shared segmented control.',
);
assert.equal(sandbox.window.FUNCS_EVALUATION_STEP_INTERACTION.primaryAction, 'Next');
assert.equal(sandbox.window.FUNCS_EVALUATION_STEP_INTERACTION.hideOuterPrimaryWhileActive, true);
assert.equal(
  Object.hasOwn(sandbox.window.FUNCS_EVALUATION_STEP_INTERACTION, 'triggerLabel'),
  false,
  'The active contract must not retain the superseded show-evaluation trigger.',
);
assert.equal(
  Object.hasOwn(sandbox.window.FUNCS_EVALUATION_STEP_INTERACTION, 'returnLabel'),
  false,
  'The active contract must not retain the superseded return-to-memory control.',
);

const programState = {
  label: 'After line 3',
  memory: [{ name: 'name', value: '"Ada"' }],
  console: ['Ada'],
  evalDetail: { title: 'Evaluate name' },
};
const stateView = resolveView(programState, 'state');
const evaluationView = resolveView(stateView.programState, 'evaluation');
const returnedStateView = resolveView(evaluationView.programState, 'state');

assert.equal(stateView.view, 'state');
assert.equal(stateView.hidePrimaryAction, false);
assert.equal(evaluationView.view, 'evaluation');
assert.equal(evaluationView.hidePrimaryAction, true);
assert.strictEqual(
  returnedStateView.programState,
  programState,
  'Switching State → Evaluation → State must preserve the exact program-state object.',
);
assert.deepEqual(returnedStateView.programState.memory, programState.memory);
assert.deepEqual(returnedStateView.programState.console, programState.console);

const unavailableView = resolveView({ label: 'No evaluation here' }, 'evaluation');
assert.equal(unavailableView.view, 'state', 'A state without evalDetail must fall back to State.');
assert.equal(unavailableView.hidePrimaryAction, false);

const Control = sandbox.window.FuncsStateEvaluationControl;
assert.equal(typeof Control, 'function', 'The shared kit must expose one State/Evaluation control.');
const requestedViews = [];
const controlTree = Control({ view: 'state', onViewChange: view => requestedViews.push(view) });
assert.equal(controlTree.props.role, 'group');
assert.equal(controlTree.props['aria-label'], viewControlMetadata.groupLabel);
const controlButtons = Array.isArray(controlTree.props.children)
  ? controlTree.props.children
  : [controlTree.props.children];
assert.equal(controlButtons.length, 2, 'The segmented control must contain exactly State and Evaluation.');
assert.deepEqual(
  Array.from(controlButtons, button => button.props.children),
  [viewControlMetadata.stateLabel, viewControlMetadata.evaluationLabel],
);
assert.deepEqual(Array.from(controlButtons, button => button.props['aria-pressed']), [true, false]);
controlButtons.forEach(button => button.props.onClick());
assert.deepEqual(requestedViews, ['state', 'evaluation']);

const controlSourceStart = conceptSource.indexOf('function FuncsStateEvaluationControl');
const controlSourceEnd = conceptSource.indexOf('\nfunction FuncsFullExamplePage', controlSourceStart);
const controlSource = conceptSource.slice(controlSourceStart, controlSourceEnd);
assert.ok(controlSourceStart >= 0 && controlSourceEnd > controlSourceStart);
assert.match(
  controlSource,
  /FUNCS_EVALUATION_STEP_INTERACTION\.viewControl/,
  'The shared control must consume the exported view-control metadata.',
);
assert.doesNotMatch(
  controlSource,
  /['"`]State or evaluation view['"`]|['"`]State['"`]|['"`]Evaluation['"`]/,
  'The shared control must not duplicate its labels outside the exported metadata.',
);

function createHookHarness(react) {
  const hooks = [];
  let cursor = 0;
  let pendingEffects = [];

  function dependenciesChanged(previous, next) {
    if (!previous || !next || previous.length !== next.length) return true;
    return next.some((value, index) => !Object.is(value, previous[index]));
  }

  react.useState = (initialValue) => {
    const index = cursor++;
    if (!hooks[index]) {
      hooks[index] = {
        kind: 'state',
        value: typeof initialValue === 'function' ? initialValue() : initialValue,
      };
    }
    const setValue = (nextValue) => {
      hooks[index].value = typeof nextValue === 'function'
        ? nextValue(hooks[index].value)
        : nextValue;
    };
    return [hooks[index].value, setValue];
  };

  react.useEffect = (effect, dependencies) => {
    const index = cursor++;
    const previous = hooks[index];
    if (!previous || dependenciesChanged(previous.dependencies, dependencies)) {
      pendingEffects.push(effect);
    }
    hooks[index] = { kind: 'effect', dependencies: dependencies ? [...dependencies] : null };
  };

  react.useMemo = (factory) => {
    cursor++;
    return factory();
  };

  react.useCallback = (callback) => {
    cursor++;
    return callback;
  };

  return {
    render(component, props) {
      cursor = 0;
      pendingEffects = [];
      const tree = component(props);
      const effects = pendingEffects;
      pendingEffects = [];
      effects.forEach(effect => effect());
      return tree;
    },
  };
}

function findElements(tree, predicate, matches = []) {
  if (Array.isArray(tree)) {
    tree.forEach(child => findElements(child, predicate, matches));
    return matches;
  }
  if (!tree || typeof tree !== 'object' || !Object.hasOwn(tree, 'type')) return matches;
  if (predicate(tree)) matches.push(tree);
  findElements(tree.props?.children, predicate, matches);
  return matches;
}

const hookHarness = createHookHarness(sandbox.React);
const registeredControls = [];
const sequence = {
  currentStep: 4,
  registerControls: controls => registeredControls.push(controls),
};
const fullExampleComponent = sandbox.window.FuncsFullExamplePage;
const memoryPanelComponent = sandbox.window.FuncsMemoryStatePanel;
const evaluationDetailComponent = sandbox.window.FuncsStackedEvaluationDetail;
const expectedProgramState = sandbox.window.CH0_PROGRAM_TOUR_LESSON.fullExample.states[3];

let consumerTree = hookHarness.render(fullExampleComponent, {
  lesson: sandbox.window.CH0_PROGRAM_TOUR_LESSON,
  sequence,
});
let consumerControl = findElements(consumerTree, element => element.type === Control)[0];
let consumerStatePanel = findElements(consumerTree, element => element.type === memoryPanelComponent)[0];
const initiallyRenderedProgramState = consumerStatePanel.props.state;
assert.equal(consumerControl.props.view, 'state');
assert.deepEqual(consumerStatePanel.props.state, expectedProgramState);
assert.equal(registeredControls.at(-1).hidePrimaryAction, false);

consumerControl.props.onViewChange('evaluation');
consumerTree = hookHarness.render(fullExampleComponent, {
  lesson: sandbox.window.CH0_PROGRAM_TOUR_LESSON,
  sequence,
});
consumerControl = findElements(consumerTree, element => element.type === Control)[0];
const consumerEvaluation = findElements(consumerTree, element => element.type === evaluationDetailComponent)[0];
assert.equal(sequence.currentStep, 4, 'Switching views must not advance the outer execution step.');
assert.equal(consumerControl.props.view, 'evaluation');
assert.strictEqual(consumerEvaluation.props.detail, expectedProgramState.evalDetail);
assert.equal(registeredControls.at(-1).hidePrimaryAction, true);

consumerControl.props.onViewChange('state');
consumerTree = hookHarness.render(fullExampleComponent, {
  lesson: sandbox.window.CH0_PROGRAM_TOUR_LESSON,
  sequence,
});
consumerStatePanel = findElements(consumerTree, element => element.type === memoryPanelComponent)[0];
assert.equal(sequence.currentStep, 4, 'Returning to State must keep the same outer execution step.');
assert.deepEqual(
  consumerStatePanel.props.state,
  initiallyRenderedProgramState,
  'The actual Full Example consumer must restore the same program state.',
);
assert.strictEqual(consumerStatePanel.props.state.memory, initiallyRenderedProgramState.memory);
assert.strictEqual(consumerStatePanel.props.state.console, initiallyRenderedProgramState.console);
assert.equal(registeredControls.at(-1).hidePrimaryAction, false);

assert.equal(
  (conceptSource.match(/<FuncsStateEvaluationControl\b/g) || []).length,
  1,
  'The concept Full Example must use the shared control exactly once.',
);
assert.equal(
  (stagesSource.match(/<FuncsStateEvaluationControl\b/g) || []).length,
  1,
  'The canonical Flow goal stage must use the shared control exactly once.',
);
assert.match(conceptSource, /hidePrimaryAction:\s*stateEvaluationView\.hidePrimaryAction/);
assert.match(stagesSource, /hidePrimaryAction:\s*stateEvaluationView\.hidePrimaryAction/);
assert.match(flowKitSource, /hidePrimaryAction:\s*controls\.hidePrimaryAction/);
assert.match(
  shellSource,
  /const hidePrimaryAction = pageControls\.hidePrimaryAction === true/,
  'The public sequence must consume the active page view contract.',
);
assert.match(
  shellSource,
  /\{!hidePrimaryAction && nextAction\.detail && \(/,
  'Hidden execution actions must not leak next-action detail into the footer.',
);
assert.match(
  shellSource,
  /\{!hidePrimaryAction && \(\s*<button[\s\S]*?onClick=\{runNext\}/,
  'Evaluation view must omit the competing outer primary action.',
);
assert.match(
  shellSource,
  /@media \(max-width: 680px\) \{[\s\S]*?\.tb-page-sequence-controls-secondary-only \{\s*grid-template-columns: minmax\(0, 1fr\);/,
  'A lone mobile Back action must use the full action row.',
);
assert.match(
  shellSource,
  /disabled=\{!canBack\}[\s\S]*?onClick=\{runPrev\}/,
  'Back must remain an independent secondary action.',
);

const evaluationDetailStart = conceptSource.indexOf('function FuncsStackedEvaluationDetail');
const evaluationDetailEnd = conceptSource.indexOf('\nfunction funcsNormalizeLessonSections', evaluationDetailStart);
const evaluationDetailSource = conceptSource.slice(evaluationDetailStart, evaluationDetailEnd);
assert.ok(evaluationDetailStart >= 0 && evaluationDetailEnd > evaluationDetailStart);
assert.doesNotMatch(
  evaluationDetailSource,
  /onClose|>\s*Memory\s*</,
  'Evaluation detail must not add a duplicate return-to-State control.',
);

const chapterZeroStates = sandbox.window.CH0_PROGRAM_TOUR_LESSON.fullExample.states;
const chapterZeroDetails = chapterZeroStates.filter(state => state.evalDetail).map(state => state.evalDetail);
assert.deepEqual(
  Array.from(chapterZeroDetails, detail => detail.sourceLine),
  [
    'Console.WriteLine(name);',
    'Console.WriteLine(name.Length);',
    'Console.WriteLine(5 + 3);',
  ],
  'Released Chapter 0 must exercise the shared view on its three existing output expressions only.',
);
for (const detail of chapterZeroDetails) {
  const validation = sandbox.window.funcsValidateStackedEvaluationDetail(detail);
  assert.equal(validation.valid, true, `${detail.sourceLine}: ${validation.missing.join(', ')}`);
  assert.equal(validation.stepCount, 3, `${detail.sourceLine} must keep one atomic upward step and one substitution step.`);
}

console.log('State/Evaluation view contract passed.');
