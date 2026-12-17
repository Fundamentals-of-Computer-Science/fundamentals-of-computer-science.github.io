# Library update — ordered tasks

Goal: land the flow kit in the repo so lessons can be written as data, then refine. Tasks are
ordered so the app keeps working after every one of them.

## 1 · Land the kit unchanged

Copy into the repo, preserving paths:

- `content/beta/Funcs/lesson-kit/flow-lesson-kit.jsx`
- `content/beta/Funcs/lesson-kit/flow-lesson-stages.jsx`
- `content/beta/Funcs/flow-ch2-4-authoring.jsx`
- `content/beta/Funcs/tb-ch1-branching.jsx`

Load order matters (globals, no imports): `tb-core` → `tb-quiz` → `tb-cycle-components` →
`concept-lesson-kit` → `flow-lesson-kit` → `flow-lesson-stages` → lesson fixtures → flow data.

**Acceptance:** `Lesson Flow Revisions v3 — Authoring Kit.html` renders all ten screens with no
console errors, and `flowValidateLesson` reports valid for both lessons.

## 2 · Match the module convention

If the app has moved past browser globals, convert the two kit files (and the two lesson files) to
the repo's export style. Component bodies do not change; only the `Object.assign(window, {...})`
tail and the `const { ... } = window` heads inside each component.

While doing this, replace the `window` lookups inside the stage components with real imports —
they exist only because the prototype had no module system.

**Acceptance:** no `window.` reads remain in `flow-lesson-*.jsx`; the preview still renders.

## 3 · Wire the stages into the shipped page host

`FlowLessonSequence` already composes `TBPageSequence`. Verify `chrome="sequence"` end to end:
each stage must register `canBack / canNext / nextLabel / status / onBack / onNext` and the host
footer must drive it, with no double footer.

Then decide per lesson: whole revised flow (`FlowLessonSequence`) or per-stage swap
(`ConceptLessonSequence` + `renderers={FLOW_LESSON_RENDERERS}`). Keep both paths — the mixed mode
is how a chapter migrates one stage at a time.

**Acceptance:** Ch1.4 runs as a real page with working back/next and no duplicated chrome.

## 4 · Retire the prototype-only files

Once stage 3 passes, `flowrev-shared.jsx` and `flowrev2-*.jsx` in the design project are dead —
their content now lives in `flow-lesson-kit.jsx` and the two lesson data files. Nothing in the
repo should import them.

## 5 · Author-time validation, made loud

`flowValidateLesson` currently returns `{valid, missing[]}`. Extend it to catch the mistakes that
will actually happen:

- a `choice` whose `correct` index is out of range; a `chips`/`row` whose `correct` is not in its
  own `chips[]`
- an `order` whose `correct` contains an id absent from `bank`
- `flow.preQuiz.shuffled` not being a permutation of the category ids
- a `details` key with no matching category (and vice versa)
- a duplicate `card.id` inside `flow.rigorousQuiz.cards`
- `flow.goal.activeKey` / `activeSubgoal` / `activeGoal` not resolving against `fullExample.code`
- `runStateIndex` out of range

Surface failures in dev as a visible banner, not a console warning.

## 6 · Persist learner answers

Every stage holds its answers in local `React.useState`, so a refresh loses them. Decide where
lesson progress lives (URL, localStorage, or the app's existing progress store) and lift the four
stateful stages onto it. Keys already exist: category id, act index, `card.id`.

## 7 · Then refine

Deliberate gaps, in rough priority order:

1. **A free-response / short-answer kind.** `FUNCS_QUIZ_BLOCK_TYPES.freeResponse` is already
   marked `planned` in `concept-lesson-kit.jsx`; the exercises stage is currently the only place
   open-ended work happens.
2. **A code-writing kind.** `FuncsFillInCodeQuizBlock` (structured blanks) exists in the old kit
   and is not yet reachable from a `FlowQuestion`. Wrapping it as `kind: 'fillInCode'` is the
   cheapest way to add it.
3. **Retry semantics.** Today a check reveals the answer on first response. Some lessons will want
   one retry before the explanation appears — that is a per-question flag, not a new kind.
4. **Stepper stages inside the flow.** `FuncsLoopStepperDetail` and
   `FuncsStackedEvaluationDetail` are wired into the old full-example page but not into
   `FlowGoalStage`, which currently shows the first two states only. Connecting the existing
   stepper is what makes stage 1 a full walkthrough rather than a goal card.
5. **Responsive rules.** The stages assume the artboard widths in the preview
   (1020 / 760 / 720 / 900). `concept-lesson-kit.jsx` has the breakpoint patterns to copy.
6. **Accessibility pass.** The gated main lesson sets `aria-hidden` and `pointer-events: none`,
   which is right; the chip/slot controls need focus rings and announcements.

## 8 · Author a lesson to test the interface

The real acceptance test is writing one. Copy `lesson-template.jsx`, fill it in, and note every
place the contract fought you — that list is the next round of kit work.

## Non-goals

- Do not restyle. The values are matched to the shipped beta pages on purpose.
- Do not merge the four question kinds into a generic schema. Four concrete shapes is what makes
  the data writable by hand.
- Do not move `flow` fields into the base fixture. Keeping the block additive is what lets the
  current `ConceptLessonSequence` pages keep working during migration.
