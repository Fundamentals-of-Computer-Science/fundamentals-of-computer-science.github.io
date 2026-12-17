# Authoring a lesson

A lesson is one object. The kit draws every screen from it. Nothing below requires a component.

`flowValidateLesson(lesson)` reports what is still missing; the preview canvas runs it on both
example lessons and shows the result.

---

## 1 · The four question shapes

Every assessment in the flow — pre-quiz details, main-lesson checks, rigorous-quiz cards — is one
of these objects, handed to the same `FlowQuestion` component. `type` is the human-readable tag
shown in the corner; `kind` selects the renderer (it is inferred if omitted, but write it).

```js
// choice — multiple choice. Set mono: true for "pick the line".
{ type: 'pick the line', kind: 'choice', mono: true,
  q: 'Which line stops the recursive calls?',
  choices: ['static int SumTo(int n) {', 'if (n == 0) return 0;'],
  correct: 1,                        // index
  why: 'It returns a value with no further call — the base case.' }

// chips — tap one value. Used for "fill the value" and "predict output".
{ type: 'predict output', kind: 'chips',
  q: 'What does the program print?',
  chips: ['6', '3', '0', '(no output)'],
  correct: '6',                      // the value, not an index
  why: '3 + 2 + 1 + 0 collapses to 6.' }

// order — place options into ordered slots.
{ type: 'order the calls', kind: 'order',
  q: 'Order the calls in the order they are made.',
  bank: ['ProductTo(2)', 'ProductTo(1)', 'ProductTo(3)'],   // shown shuffled, as written
  correct: ['ProductTo(3)', 'ProductTo(2)', 'ProductTo(1)'],
  placeholder: 'tap a call below',
  why: '...' }

// row — fill one row of a trace table, one column at a time.
{ type: 'fill the trace row', kind: 'row',
  q: 'Fill the row for the second call.',
  rowLabel: 'ProductTo(2)',
  columns: ['call', 'n', 'returns'],   // first column is the rowLabel
  cells: [
    { col: 'n', chips: ['3', '2', '1'], correct: '2' },
    { col: 'returns', chips: ['2 * ProductTo(1)', '1'], correct: '2 * ProductTo(1)' },
  ],
  why: '...' }
```

Two notes on `order`:

- `bank` may be **longer** than `correct`. Ch1.4 uses this: five candidate lines, four slots, and
  the guarded line that never runs is the distractor. Placement stops once the slots are full.
- If the question also supplies `items` (an id → `{n, label, why}` map), each option renders as a
  labelled subgoal tag instead of a code chip, and a misplaced slot shows that item's `why`
  inline. The pre-quiz builds this automatically from `flow.preQuiz.categories`.

---

## 2 · Stage by stage

### `flow.goal` — Goal Introduction

Uses the lesson's existing `fullExample.code` and `fullExample.states[]`. This stage is the
shipped walkthrough; the flow block only sets the framing.

```js
goal: {
  intent: '...',                 // yellow strip; canvas/review only, drop in production
  badge: 'Full walkthrough',     // defaults to fullExample.header.modeLabel
  instructions: '...',           // defaults to fullExample.header.instructions
  activeGoal: 'define',          // goal id highlighted once running
  activeSubgoal: 'signature',    // subgoal id highlighted once running
  activeKey: 'rec-line-1',       // code line id highlighted once running
  runStateIndex: 1,              // which fullExample.states entry to show once running
  startLabel: 'Continue — start running',
  startStatus: 'goal · nothing has run',
  runLabel: 'Run next line',
  runStatus: 'after line 1 · 1/12',
  note: '...',                   // optional aside in the state pane before anything runs
}
```

### `flow.preQuiz` — order the categories, then answer each

```js
preQuiz: {
  intent: '...',
  kicker: 'Pre-Quiz · Recursive Numeric Methods',
  part1Prompt: 'Put the four categories in the order they run...',
  part2Prompt: 'The order is set. Open each category and answer its one question.',
  orderSuccess: '...',           // shown when part 1 is fully correct
  orderRetry: '...',             // shown otherwise
  categories: [                  // written in the CORRECT order
    { id: 'call', n: 'B.a', label: 'Kick off the recursion',
      why: 'Nothing recursive happens until the first call runs.' },
    // ...
  ],
  shuffled: ['base', 'report', 'call', 'recursive'],   // presentation order of the bank
  details: { call: { /* a question object */ }, /* one per category id */ },
}
```

`n` and `label` are the same shape the code panes use for subgoal tags, so a category can reuse a
subgoal's id/number and read as the same thing in both places.

### `flow.mainLesson` — the gated page

Prose comes from the existing `mainLesson.acts[]` (`n`, `title`, `body[]`, `code[]`,
`translations[]`). One check per act, in order:

```js
mainLesson: {
  intent: '...',
  completeNote: 'Every check was answered, so the whole page is readable end to end.',
  checks: [ /* one question object per act */ ],
}
```

An act may instead carry its own `check:` — that wins over `checks[i]`. Acts run in order and
everything below the first unanswered check is blurred and inert.

### `flow.rigorousQuiz` — one question at a time

The left pane shows `rigorousQuiz.transferCode` (a `{lines: [...]}` object; tokens are borrowed
from `fullExample`). Each card is a question object plus a required unique `id`.

```js
rigorousQuiz: {
  intent: '...',
  codeLabel: 'Transfer program',
  success: '...',                // shown at full marks
  cards: [ { id: 'order', /* ...question... */ }, /* five is the current shape */ ],
}
```

The current ladder is deliberate: **order → pick the line → fill a row → predict the value →
explain why.** Keep the coverage; vary the types to fit the lesson.

### `flow.exercises` — stated problems

```js
exercises: {
  intent: '...',
  intro: '...',                  // falls back to exercises.intro on the fixture
  problems: [{
    n: 1, title: 'Name the cases', tag: 'warm-up',
    statement: 'A recursive method is given below. Identify...',
    given: ['static int SumTo(int n) {', '    if (n == 0) return 0;', '}'],  // optional
    example: { inLabel: 'call', in: 'SumTo(4)', out: '10' },                 // optional
    constraints: ['Quote the base-case line exactly.', /* ... */],
  }],
}
```

Nothing here is graded or solved inline — that is the point of the stage.

---

## 3 · What the base fixture must already provide

The flow stages sit on top of the existing lesson fixture. From it they need:

| Field | Used by |
| --- | --- |
| `title`, `kicker`, `learningTarget`, `chapterNav`, `chapterExamples`, `availableSyntax` | page chrome (`FlowLessonSequence`) |
| `fullExample.code` (+ `goals`, `subgoals`, `lines`, `tokens`, optional `layout: 'frame'` + `frame[]`) | stage 1, and as the reference pane elsewhere |
| `fullExample.states[]` (`label`, `desc`, `memory[]`, `console[]`) | stage 1 |
| `mainLesson.title`, `.intro`, `.acts[]` | stage 3 |
| `rigorousQuiz.title`, `.prompt`, `.transferCode` | stage 4 |
| `exercises.title`, `.intro` | stage 5 |

`content/beta/Funcs/tb-ch1-branching.jsx` is the cleanest end-to-end example: a whole new lesson,
base fixture and `flow` block, in one file with no components.

---

## 4 · Writing order that works

1. Write the program and its `code.lines`, giving every line an `id` and a `subgoal`.
2. Name the goals (A, B) and subgoals (A.a, A.b, …). These become the code-pane labels, the
   pre-quiz categories, and the vocabulary the questions use.
3. Write `fullExample.states[]` — one per interesting moment, with memory and console.
4. Write the three acts. Each act = one idea, two or three sentences, one code snippet.
5. Write one check per act. The check tests the act you just wrote, nothing later.
6. Write the transfer program — same shape, different values, *and where possible the opposite
   outcome* (Ch1.4 branches on false, because that is the case learners get wrong).
7. Write the five quiz cards against the transfer program, one per moment of its trace.
8. Write five exercises: warm-up, two core, a repair, a stretch.
9. Run `flowValidateLesson` and fix what it names.
