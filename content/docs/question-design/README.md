# FunCS question design: reference package

> For implementation and new content follow [From a problem to a lesson](AUTHORING.md). This local edition includes updates to the reference snapshot.

Snapshot taken 15 Dec 2026, refreshed the same evening to match the updated mockup canvas and the decisions agreed that day. This package bundles the question-design docs and interface mockups so they can be used as the reference when building question interfaces into the FunCS site and when authoring items for the book. The live docs keep changing; the links in the table below always point to the current version. The local implementation guide governs Studio. Review upstream changes before adopting them.

The [Studio guide](../../../mockups/questions/README.md) covers the working builder. The [optional Bases view](studio-index/FunCS%20coverage.base) indexes the starter draft.

## What is in here

| # | File | What it is for | Status | Live source |
| --- | --- | --- | --- | --- |
| 1 | [01-problem-kinds-and-primitives.md](01-problem-kinds-and-primitives.md) | **Start here.** The 51 problem-kinds, the 14 interface primitives (P1 to P14) they reduce to, the 12 rules every interface must keep, and the tags that are not interfaces. | Mostly agreed: each row marked Agreed, Proposed or Flagged for review | [doc](https://claude.ai/artifact/TeW3ruVJHZNAgWN4riXXuG) |
| 2 | [02-interface-mockups/index.html](02-interface-mockups/index.html) | Visual reference for P1 to P13, three variations each, all on the CountPassing problem, plus three boards added Dec 15: the rest of the agreed problem-kinds (5, 42 and eight that reuse a control), the style tournament (48, mockup only) and the program outline (51, proposed). PNGs in `png/`, static HTML boards in `html/`. | Every panel agreed except the two memory-diagram panels (problem-kind 6), the tournament (mockup only) and the outline (proposed) | [design canvas](https://claude.ai/artifact/78BbnYR9FDLiDWosS2E2r4) |
| 3 | [03-question-formats-research.md](03-question-formats-research.md) | Formats borrowed from confidence testing, programming education, language learning, math and medicine, each marked new / partly covered / covered against P1 to P13. | Draft, not yet reviewed | [doc](https://claude.ai/artifact/QMwr8aV58dRkBVe98fLXyy) |
| 4 | [04-formats-by-level-matrix/index.html](04-formats-by-level-matrix/index.html) | Interactive matrix: the first 50 problem-kinds (problem-kind 51 was added later and is not placed yet) plus 29 researched formats and 9 modifiers against taxonomy levels (with Metacognition and Fluency). Includes **lesson placement**: which formats belong at each lesson stage, with four sample run sheets. Open in a browser. | First-draft placements, not yet reviewed | [page](https://claude.ai/artifact/Vy7Jcw3VhYr9Z9SXDDpbiZ) |
| 5 | [background/question-taxonomy.md](background/question-taxonomy.md) and [question-taxonomy-todo.md](background/question-taxonomy-todo.md) | The Bloom-based level taxonomy, the question/answer/edge model, authoring principles and design patterns. The to-do tab lists what is still under review. | Levels agreed, Evaluate and Create included; the to-do tab tracks what is still open | [doc](https://claude.ai/artifact/TdrJaZ7Sf8JVuvUqaaMQtX) |
| 6 | [background/problem-classification-framework.md](background/problem-classification-framework.md) | The six problem facets (task kind, data shape, dependency structure, strategy, effects, program structure) used to tag and sequence problems. Two embedded widgets did not export. | Background | [doc](https://claude.ai/artifact/WNgfHGUhbY8dSSvcAefskG) |
| 7 | [background/solution-shape-tree/](background/solution-shape-tree/) | The tree of solution shapes for spec-given method problems (17 branches), the question-writing guidelines, tools and roles, restriction variants, and the problem sets per branch. | Background; branch files are the rewritten versions | [doc](https://claude.ai/artifact/72VmUvMjo5iAdCM2sXThPu) |

The solution-shape tree doc also holds the original (pre-rewrite) problem tabs. They are superseded by the rewritten tabs and are left out of this package.

## How the pieces fit

Every question has three descriptive axes plus an independent placement and assessment policy. Keeping them apart is what keeps the interface work small.

1. **Problem-kind** (file 1): what the student is given, what they produce, and how it is checked. 51 problem-kinds.
2. **Interface primitive** (files 1 and 2): the response control. 14 primitives. Each problem-kind is a configuration of one or more primitives.
3. **Tags** (files 1, 5, 6, 7): level, direction, plan leaf, task kind, data shape, tools and roles, restriction, masked parts, misconception. Tags drive filters, labels and sequencing. None of them needs its own interface.

The **lesson stage** (file 4) is a fourth, separate choice: where in a lesson an item appears.

Lesson structure: guided example → pre-quiz → lesson text in concept chunks, each closed by a mini check that gates the next reveal → full quiz → exercises (open-ended). The matrix adds a suggested "between lessons" review stage for spaced, timed and interleaved review.

## For the site build

**Build order.** Start with the three primitives that are agreed, heavily used and specific to this book:

1. **P5 code selection view**: one code view with line numbers, multi-select and colour sets, checked by set equality. Used by 11 problem-kinds.
2. **P6 state table**: explicit value, unassigned, null, not-yet-declared and out-of-scope states that cycle on click, with pre-fill for fading. Covers tracing.
3. **P13 solution anatomy frame**: goal, before/after, subgoals, each subgoal's before/after, then code, always in the same order. Any layer can be masked, and each mask opens the right primitive. Every Apply item and the debugging ladder sit on it.

Next comes **P1 choice** with misconception-tagged distractors. It is used by 14 problem-kinds and includes the select-all and one-at-a-time confidence variants. After that, P2 typed answer, P3 reveal and self-check, and P9 order and nest. P14, the off-site task card, already exists on the practice site.

**Hard constraints** (from the rules in file 1):

- The site runs no student code. Anything that needs a run looks it up in runs precomputed at build time over a small input domain (P10, P12, problem-kinds 23, 38, 39, 40).
- For Practice, commit before feedback. For Check, submit the section before feedback. Explore permits immediate experimentation.
- Prefer constrained input (clicks, token banks, dropdowns, drag targets) over free text. Free text is for subgoal wording only, and it is self-graded.
- Interfaces read masks and item data. They are not built per exercise.
- A missed item can come back as a seeded fresh variant.
- Practice is ungraded, so reveal-and-mark is acceptable wherever auto-checking would force a worse question.

**Mockup fidelity.** The mockups fix layout, controls and feedback wording style. They are not pixel specs. P7 memory diagrams must match the diagrams in the book's model chapters exactly.

## For book authoring

1. **Author a contract once and each solution in full.** Write the goal, its before/after, the subgoals, each subgoal's before/after, and the code. An exercise is that solution plus a mask (rule 10).
2. **Use one vocabulary.** Plan names, top-level goals and the code-reading language are closed and consistent. Subgoal wording is open and fades from a bank to free text.
3. **Tag every distractor with the misconception it represents** (off-by-one, integer division, aliasing, and so on), so feedback can name the error and results can be counted per misconception.
4. **Add an evidence step** wherever a yes/no or a choice could be guessed: the student then clicks the lines that prove the answer.
5. **Write held-back cases** (empty, single, ties, negatives) for every spec-given problem, so they can be shown after the student says "Got it".
6. **Follow the question-writing guidelines and rewrite checklist** in `background/solution-shape-tree/01-question-writing-guidelines.md` for wording, cover stories, specs and examples.
7. **Place items by lesson stage** using the matrix (file 4) and its run sheets. Mini checks test the rung the chunk just taught.
8. **Tag each item** with level, plan leaf, task kind, data shape, restriction and masked parts. These fields belong in the item schema that is still on the taxonomy to-do list.

## Open decisions

Settled on Dec 15, and reflected in files 1 and 2: translation runs both ways (problem-kind 4 stays on the token bank); one before/after state table whose chunk grows from a line to a loop or a method call (problem-kinds 8 and 9 are one P6 mode); all Analyze research items (problem-kinds 29 to 36) stay; Evaluate and Create (problem-kinds 37 to 46) are agreed; every prompt that asks about code shows that code, usually the whole method; the Block Model is the coverage check; the style tournament is mocked up now and built later.

These are still unresolved and may change parts of this package.

- **The memory picture.** The two memory-diagram panels for problem-kind 6 wait on a rework: more variants (pick the diagram after the code runs, the diagram after line x, the code that matches a diagram, how many arrays exist) and one picture for global memory, scopes, and value versus reference types.
- **Problem-kind 51, program outline,** is drawn but still proposed.
- **Commit or skip** ends on the first commitment. Skips are recorded separately.
- **Open-ended problem-kinds are flagged for review**: 21, 22, 44, 49 and 50 (P14 and decompose). They are held out of the mockups. Problem-kinds 4 and 48 are now drawn.
- **The style tournament (problem-kind 48)** waits on the lessons' style components and the variant generator. The first set of style axes is not listed yet.
- **Mark has not reviewed the formats research (file 3) or the matrix placements (file 4).** Treat them as proposals.
- **The Studio schema** is documented in the implementation guide. Course-wide migration remains separate.
