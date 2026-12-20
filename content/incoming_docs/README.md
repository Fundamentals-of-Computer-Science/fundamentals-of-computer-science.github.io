# Handoff: Lesson Flow Kit (revised lesson flow, as an authoring interface)

## Overview

The revised lesson flow (Lesson Flow Revisions v2) was five hand-built prototype screens.
This bundle turns those screens into **five data-driven renderers plus a data contract**, so a
new lesson is *written* (one object) rather than *coded* (five files).

Two lessons already run through the kit, unchanged in appearance:

| Lesson | File | Status |
| --- | --- | --- |
| Ch2.4 Recursive Numeric Methods | `content/beta/Funcs/flow-ch2-4-authoring.jsx` | port of the v2 screens — pixel-identical |
| Ch1.4 Branching And Scope | `content/beta/Funcs/tb-ch1-branching.jsx` | new lesson, authored as data only |

Open **`Lesson Flow Revisions v3 — Authoring Kit.html`** from the root of this folder to see all
ten screens plus a live field reference. (No build step — it loads React + Babel from unpkg.)

## About the files in this bundle

Unlike a normal design handoff, these are **not throwaway mockups**. `flow-lesson-kit.jsx` and
`flow-lesson-stages.jsx` are written against the existing beta rendering kit
(`lesson-kit/concept-lesson-kit.jsx`) and use its components directly — `FuncsCodeBlock`,
`FuncsCodeGoalHeader`, `FuncsMemoryStatePanel`, `FuncsConsole`, `FuncsSubgoalTag`. They are
intended to be **merged into the repo as-is** and then refined, not re-derived.

The files are browser-global JSX (`Object.assign(window, {...})` at the bottom, no imports),
matching the current convention in `content/beta/Funcs/`. If the target app has moved to ES
modules or a bundler, converting the exports is the first task — the component bodies do not
need to change.

Everything except the preview HTML mirrors its real repo path, so the tree can be copied over
directly.

## Fidelity

**High-fidelity.** Colors, type, spacing, and interaction states are final and match the shipped
beta pages. Where a value looks arbitrary (`12.5px`, `#dbe4ef`, `1.5px` borders) it was carried
over deliberately from `concept-lesson-kit.jsx` so the new stages sit next to the existing pages
without a visible seam. Prefer keeping the values; if the design system later formalises tokens,
`FLOW_FONT` / `FLOW_MONO` / `FLOW_LABEL` at the top of `flow-lesson-kit.jsx` are the hooks.

## What the kit contains

### `content/beta/Funcs/lesson-kit/flow-lesson-kit.jsx` — primitives + question engine

- `FlowShell`, `FlowFooter`, `FlowStageFrame` — page chrome. `FlowStageFrame` is the important
  one: with `chrome="standalone"` (the default) a stage draws its own intent strip and footer, as
  in the design canvas; with `chrome="sequence"` it renders bare and hands its footer state to the
  host via `sequence.registerControls(...)`, exactly like the existing `Funcs*Page` components.
- `FlowTapChip`, `FlowChoiceBtn`, `FlowExplain`, `FlowTypeTag`, `FlowPaneLabel` — controls.
- **`FlowQuestion`** — renders *every* assessment in the flow. Four kinds: `choice`, `chips`,
  `order`, `row`. See `AUTHORING.md`.
- `flowQuestionDone / Right / Score / Slots / Summary / Kind` — pure helpers so a stage never
  needs to know which kind it is showing.
- `FLOW_QUESTION_KINDS` — machine-readable description of the four kinds; the preview's field
  reference is generated from it, so it must stay in sync when a kind is added.

### `content/beta/Funcs/lesson-kit/flow-lesson-stages.jsx` — the five stages

| Stage | Component | Reads |
| --- | --- | --- |
| 1 Goal Introduction | `FlowGoalStage` | `fullExample.code`, `fullExample.states[]`, `flow.goal` |
| 2 Pre-Quiz | `FlowPreQuizStage` | `flow.preQuiz.categories[]`, `.shuffled[]`, `.details{}` |
| 3 Main Lesson | `FlowMainLessonStage` | `mainLesson.acts[]`, `flow.mainLesson.checks[]` |
| 4 Rigorous Quiz | `FlowRigorousQuizStage` | `rigorousQuiz.transferCode`, `flow.rigorousQuiz.cards[]` |
| 5 Exercises | `FlowExercisesStage` | `flow.exercises.problems[]` |

Also exported: `FLOW_LESSON_STAGES` (ordered stage list), `FLOW_LESSON_RENDERERS` (a
`blockType → component` map with the same keys `ConceptLessonSequence` already accepts),
`flowValidateLesson(lesson)` (returns `{valid, missing[]}`), and `FlowLessonSequence({lesson})`
(the whole lesson inside the existing `TBPageSequence` chrome).

## How it plugs into what exists

The `flow` block is **additive**. Each lesson fixture keeps every field it has today, so the
current `ConceptLessonSequence` pages still render untouched. Two ways to use the new stages:

```jsx
// A — whole lesson, revised flow, inside the existing page chrome
<FlowLessonSequence lesson={CH1_BRANCHING_LESSON} />

// B — mix: keep the shipped pages, swap only the stages you want
<ConceptLessonSequence lesson={lesson} renderers={{ preQuiz: FLOW_LESSON_RENDERERS.preQuiz }} />
```

## Design tokens actually used

Type: `'Source Sans 3', sans-serif` (UI), `'JetBrains Mono', monospace` (code, labels, status).

| Role | Value |
| --- | --- |
| Ink / heading | `#0f172a`, `#1e293b` |
| Body / secondary | `#334155`, `#475569`, `#64748b` |
| Muted / placeholder | `#94a3b8`, `#c1c8d4` |
| Hairline | `#e2e8f0`, `#e2e6ee`, `#edf1f7`, `#dbe4ef` |
| Primary (reading) | `#2563eb` on `#eff6ff` / `#dbeafe`, border `#bfdbfe` |
| Executing | `#059669` / `#047857` on `#d1fae5` |
| Correct | `#166534` on `#f0fdf4`, border `#bbf7d0` / `#4ade80` |
| Wrong / revise | `#9a3412` / `#991b1b` on `#fff7ed` / `#fef2f2`, border `#fed7aa` / `#f87171` |
| Intent strip / prompt | `#92400e` on `#fffbeb`, border `#fde68a` |
| Selected chip | `#fffbeb`, border `#f59e0b`, ring `rgba(245,158,11,.16)` |

Radii `4 / 6 / 7 / 8 / 9px` (999 for pills). Borders `1px` inert, `1.5px` when a control is
selected or graded. Gaps `6 / 8 / 9 / 13 / 16px`.

## Behaviour worth preserving (these are decisions, not accidents)

- **Chips are never crossed out or dimmed after use.** Reusable answers remove
  process-of-elimination shortcuts. Comment is in the source; don't "fix" it.
- **Goal Introduction reads before it runs.** While nothing has executed the footer is in reading
  tone and says *Continue*; it becomes *Run next line* only once execution starts.
- **The Main Lesson gate blurs rather than hides.** `filter: blur(3.5px)`, `opacity .5`,
  `pointer-events: none`, `aria-hidden` — the learner can see how much lesson remains but cannot
  skip it. A wrong answer never blocks; it only adds an explanation.
- **The Rigorous Quiz shows one question at a time**, collapsing answered ones to a one-line
  summary and leaving future ones as dashed stubs.
- **Labels stay outside the code.** No subgoal text inside a code line, no extra token colors.

## Files

```
Lesson Flow Revisions v3 — Authoring Kit.html   preview canvas (open this first)
design-canvas.jsx                               canvas host, prototype-only
AUTHORING.md                                    the lesson data contract, field by field
TASKS.md                                        ordered work for the library update
lesson-template.jsx                             empty lesson skeleton to copy
content/beta/Funcs/
  lesson-kit/flow-lesson-kit.jsx                NEW — primitives + FlowQuestion
  lesson-kit/flow-lesson-stages.jsx             NEW — the five stages
  lesson-kit/concept-lesson-kit.jsx             existing kit, unchanged (dependency)
  flow-ch2-4-authoring.jsx                      NEW — Ch2.4 flow data
  tb-ch1-branching.jsx                          NEW — Ch1.4, whole lesson as data
  tb-core.jsx, tb-quiz.jsx, tb-cycle-components.jsx   existing, unchanged (dependencies)
  tb-ch1-sequence.jsx, tb-ch2-sequence.jsx            existing, unchanged (fixtures)
```
