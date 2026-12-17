# To-do

> For implementation and new content follow [From a problem to a lesson](../AUTHORING.md). This local edition includes updates to the reference snapshot.

Open work on the question taxonomy and the question-design reference package, grouped by the section of the main tab it belongs to. Problem-kind numbers (1 to 51) and primitive codes (P1 to P14) refer to the problem-kinds doc. Each item's Open line links to what it asks you to review. Tick items off as they are settled; add new ones under the matching heading.

## Where the work lives

- **Book and beta site:** \~/classes/FunCS on your Mac.
- **Reference package:** content/docs/question-design/ in that folder, a snapshot from Dec 15, 2026, linked from the question builder's README. It is not committed yet.
- **Question builder:** mockups/questions/ in that folder builds all 14 interface primitives, P1 to P14. See the [Studio guide](../../../../mockups/questions/README.md) for implemented formats and their current status.
- **Live docs:** [FunCS problem-kinds for interface design](https://claude.ai/artifact/TeW3ruVJHZNAgWN4riXXuG) (51 problem-kinds, 14 primitives, 12 rules), [FunCS interface primitives](https://claude.ai/artifact/78BbnYR9FDLiDWosS2E2r4) (mockups), [Question formats from other fields for FunCS](https://claude.ai/artifact/QMwr8aV58dRkBVe98fLXyy) and [Question formats by learning level](https://claude.ai/artifact/Vy7Jcw3VhYr9Z9SXDDpbiZ). Review upstream changes against the [implementation guide](../AUTHORING.md) before adopting them.

## Review: proposed items in the main tab

### Understand: translate

- [x] Decide whether translation runs both ways (code into language, and language into code as the first writing skill)

  Problem-kinds 3 and 4, on P4 token bank and P2 typed answer. If yes, problem-kind 4 stays and the token bank has to build code as well as book language.
  - Answer: Yes, both ways provides much value!

### Understand: model

- [x] Review the closed-form items for the evaluation model (next subexpression, each reduction step)

  Problem-kind 5, on P5 code selection then P2 typed answer. Mocked up.

  Open: [Understand: model in the main tab](#m6q1081k3y4.7840) · [problem-kind 5 in the problem-kinds table](https://claude.ai/artifact/TeW3ruVJHZNAgWN4riXXuG) · [P5 and P2 mockups](https://claude.ai/artifact/78BbnYR9FDLiDWosS2E2r4)
  - answer: both proposed models look great!
- [ ] Review the closed-form items for the memory model (which boxes change, same object, where an arrow points)

  Problem-kind 6, on P7 memory diagram, which has to match the book's model-chapter diagrams exactly.

  Open: [Understand: model in the main tab](#m6q1081k3y4.7840) · [P7 memory diagram mockups](https://claude.ai/artifact/78BbnYR9FDLiDWosS2E2r4)
  - answer: I think as is we should include more options: first is given the code, which memory diagram exists after it runs? then we can do the what about after line x runs what is the memory diagram, and then separately, given a memory diagram, select the code that matches. then you can also say given the code, does a new array get created? (or how many arrays exist in memory at the end) this way we test each individual lacking piece of knowledge. we basically want their internal ability to understand memory and work with that through a code interface to build, so we need to give them variations of gaps surrounding that so they have the pieces. but I think just the diagram and question is confusing (in the current mockups)
- [ ] Add the memory-model variants from your answer and redo the P7 mockups

  Given code, pick the diagram after it runs; give the diagram after line x; given a diagram, select the code that matches; given code, does a new array get created, or how many arrays exist at the end. Each variant tests one missing piece. The current diagram-plus-question mockup reads as confusing.

### Understand: trace

- [x] Reconcile the earlier proposal table with the agreed full-trace and before/after formats

  Problem-kinds 7 to 12 are agreed. Problem-kinds 8 and 9 are now one P6 state table at two chunk sizes.

  Open: [Understand: trace in the main tab, with the earlier proposal table](#m6q1081k3y4.1984) · [problem-kinds 7 to 12](https://claude.ai/artifact/TeW3ruVJHZNAgWN4riXXuG)
  - answers: 7 agreed, as are the rest actually, all look good.
- [x] Decide whether to keep one format and grow the chunk size (one line, a block, a loop, a method call) instead of switching formats

  One format would merge problem-kinds 8 and 9 into a single P6 mode.

  Open: [Understand: trace in the main tab](#m6q1081k3y4.1984) · [P6 state table mockups](https://claude.ai/artifact/78BbnYR9FDLiDWosS2E2r4)
  - answer: I think this sounds good, one thing we should keep in mind, there’s probably an ideal primitive for three things: first some primitive to represent      global memory, then some technique to distinguish different memory scopes on top of that. then for reserving value types versus reference types that way we can illustrate in visuals the behavior intuitively, giving the student a way to sketch out behavior on their own as well. we can probably iterate on this part the most
- [ ] Design the memory picture: one primitive for global memory, a way to show separate scopes on top of it, and a way to show value types versus reference types

  The goal is a picture students can also sketch themselves to work out behaviour. Expect to iterate on this part the most.

### Understand: summarize

- [x] Review the label items: drag labels onto chunks, select a subgoal's lines, order and nest subgoals

  Problem-kinds 15, 16 and 17, on P8 chunk labeler, P5 code selection and P9 order and nest.

  Open: [Understand: summarize in the main tab](#m6q1081k3y4.8981) · [P8, P5 and P9 mockups](https://claude.ai/artifact/78BbnYR9FDLiDWosS2E2r4)
  - answer: I agree with all mockups, great work

### Analyze

- [x] Review property plus evidence, resolve the name, scope at a line, pick the shape, click the plan's lines

  Problem-kinds 24 to 28, on P1 choice and P5 code selection.

  Open: [Analyze in the main tab](#m6q1081k3y4.13889) · [problem-kinds 24 to 28](https://claude.ai/artifact/TeW3ruVJHZNAgWN4riXXuG) · [P1 and P5 mockups](https://claude.ai/artifact/78BbnYR9FDLiDWosS2E2r4)
  - answer: I like all of them, I think I prefer the P1 confidence variants&#32;
- [x] Pick which research items to keep: roles of variables, data dependency, plan composition, beacons, reachability, side effects and aliasing, change impact, loop invariants, growth

  Problem-kinds 29 to 36. Dropping any of them removes rows from the problem-kinds list but no primitives.

  Open: [the research items table under Analyze](#m6q1081k3y4.13889) · [problem-kinds 29 to 36](https://claude.ai/artifact/TeW3ruVJHZNAgWN4riXXuG)
  - answer: I like all of these, keep.
- [x] Decide whether to use the Block Model as a coverage check

  Open: [the Block Model paragraph at the end of Analyze](#m6q1081k3y4.13889)

  Dec 15: all 50 problem-kinds are tagged on the grid in [Block Model coverage in the problem-kinds doc](https://claude.ai/artifact/TeW3ruVJHZNAgWN4riXXuG). One gap (whole program, text) and two thin cells to review.

  Decided Dec 15: yes, used as the coverage check. It led to problem-kind 51.
- [ ] Review problem-kind 51, program outline: given a whole program, build or pick its outline of methods and which calls which

  Added Dec 15 to fill the Block Model's whole-program text gap. On P9 order and nest, or P1 choice between four outlines. Mockup drawn Dec 15 on the Problem-kind 51 board, still proposed: both variants on a small ScoreReport program.

### Evaluate

- [x] Review the whole section (currently all proposed)

  Problem-kinds 37 to 42, on P11 side-by-side, P10 input picker, P12 test menu, P13 solution anatomy and P5. P12 exists only for Evaluate and Create.

  Open: [Evaluate in the main tab](#m6q1081k3y4.17482) · [problem-kinds 37 to 42](https://claude.ai/artifact/TeW3ruVJHZNAgWN4riXXuG) · [P10, P11 and P12 mockups](https://claude.ai/artifact/78BbnYR9FDLiDWosS2E2r4)
  - answer: these are good. I do think there’s a contigency: all of our questions where the student must interpret code, teh code they are using as the base to determine their answer must be included in the prompt. as is some of these proposals make no sense because there isn’t code visible by the mockup. I like these though, just we need to make sure we don’t skip including part of the prompt

### Create

- [x] Review the whole section (currently all proposed)

  Problem-kinds 43 to 46, on P9 order and nest, P12 test menu, P1 and P5. Problem-kind 44, decompose, is open-ended and held out of the mockups.

  Open: [Create in the main tab](#m6q1081k3y4.18817) · [problem-kinds 43 to 46](https://claude.ai/artifact/TeW3ruVJHZNAgWN4riXXuG) · [P9 and P12 mockups](https://claude.ai/artifact/78BbnYR9FDLiDWosS2E2r4)
  - answer: agreed it        look sgood

### Style and taste

- [x] Review rule-following checks (click every line that breaks a named rule set)

  Problem-kind 42, on P5 code selection or P11 side-by-side.

  Open: [Style and taste in the main tab](#m6q1081k3y4.19750) · [P11 side-by-side mockups](https://claude.ai/artifact/78BbnYR9FDLiDWosS2E2r4)
  - agreed
- [x] Review the tournament back-end proposal: independent style axes, generated variants, build-time output check, shared answer key, experiment data

  Problem-kind 48. Decide whether it ships early; it needs generated program variants before any interface work matters.

  Open: [Style and taste in the main tab](#m6q1081k3y4.19750) · [problem-kind 48 in the problem-kinds table](https://claude.ai/artifact/TeW3ruVJHZNAgWN4riXXuG)
  - answer: sounds good
- [ ] List the first set of style axes

  Open: [Style and taste in the main tab](#m6q1081k3y4.19750)
- [x] Mock up the style tournament in the docs: the A-or-B choices, the generated programs, and the trace and subgoal items on them

  Problem-kind 48. Decided Dec 15: mockups now; the variant generator and the site build wait until the lessons' style components.

  Drawn Dec 15: the Problem-kind 48 board on the mockup canvas shows a round of A/B picks, the style profile, then a trace item on code in that style. Marked mockup only.

### Authoring principles

- [ ] Review the contrast move (vary the target, hold the context)

  Open: [Authoring principles in the main tab](#m6q1081k3y4.12724)
- [x] Generalize to multiple solutions per contract, with per-solution masks

  The problem-kinds doc already lists this as rule 10, and the package README treats it as a hard constraint for the site.

  Open: [Authoring principles in the main tab](#m6q1081k3y4.12724) · [rules in the problem-kinds doc](https://claude.ai/artifact/TeW3ruVJHZNAgWN4riXXuG)

### Proposed design patterns

- [ ] Review each pattern: three-axis tagging, precomputed input spaces, misconception-tagged distractors, constrained input, seeded variants, lesson order

  Misconception-tagged distractors, constrained input, precomputed runs and seeded variants are already rules 5, 6, 7 and 11 in the problem-kinds doc. Settle them here, or mark them proposed there.

  Open: [Proposed design patterns in the main tab](#m6q1081k3y4.3306) · [rules in the problem-kinds doc](https://claude.ai/artifact/TeW3ruVJHZNAgWN4riXXuG)

### Interfaces and formats

- [x] End on the first commitment, correct or wrong

  Studio ends on any commitment and delays correctness feedback according to the placement.

  Open: [P1 choice mockups, one-at-a-time variation](https://claude.ai/artifact/78BbnYR9FDLiDWosS2E2r4)
- [ ] Review the open-ended problem-kinds held out of the mockups: 21, 22, 44, 49 and 50 (4 and 48 are now drawn)

  Problem-kinds 21 and 22 are already live on the practice site, on P14.

  Open: [the flagged rows in the problem-kinds table](https://claude.ai/artifact/TeW3ruVJHZNAgWN4riXXuG)
- [ ] Review the question formats research doc

  Formats from confidence testing, programming education, language learning, math and medicine, each marked new, partly covered or covered against P1 to P13. Draft, not reviewed yet.

  Open: [Question formats from other fields for FunCS](https://claude.ai/artifact/QMwr8aV58dRkBVe98fLXyy)
- [ ] Review the formats-by-level matrix and its lesson placements

  All 50 problem-kinds plus the researched formats against the levels, with four sample run sheets. First-draft placements.

  Open: [Question formats by learning level](https://claude.ai/artifact/Vy7Jcw3VhYr9Z9SXDDpbiZ)
- [x] Show the code in the prompt of every item that asks the student to interpret code

  Some Evaluate mockups ask about code that isn't on screen. Check every mockup and item template for this.

  Done Dec 15 on the mockup canvas: the counterexample, version-comparison and test-menu panels now show the whole method in the prompt, and every new board does too. Item templates get the same check when the item schema is written.

## New work

- [x] Define the Studio item schema: what each question carries as data (target construct or plan, level, masked parts, misconception per wrong option, skill each blank trains)

  The package's authoring steps also expect plan leaf, task kind, data shape and restriction as fields.

  Open: [Core model in the main tab](#m6q1081k3y4.775) · [tags table in the problem-kinds doc](https://claude.ai/artifact/TeW3ruVJHZNAgWN4riXXuG)
- [ ] Decide how levels sequence inside branching lessons

  The matrix proposes one lesson shape: guided example, pre-quiz, text in chunks with a mini check after each, full quiz, then exercises.

  Open: [lesson placement in the matrix](https://claude.ai/artifact/Vy7Jcw3VhYr9Z9SXDDpbiZ)
- [ ] Pilot: author one plan (such as the accumulator) as a complete solution and generate its fading sequence, to test the taxonomy end to end

  Open: [Apply in the main tab](#m6q1081k3y4.11418) · [P13 solution anatomy mockups](https://claude.ai/artifact/78BbnYR9FDLiDWosS2E2r4)
- [ ] Accept or reject the 9 research-credit suggestions in the main tab

  The credits were checked against their sources on Dec 14, 2026. Spohrer, Soloway and Pope (1985) could not be opened, so that one rests on its title.

  Open: [the main tab](https://claude.ai/artifact/TdrJaZ7Sf8JVuvUqaaMQtX#21bb90bb-b53d), where the suggestions show as tracked changes, with the full list under Research sources at the end.

## Site build

Open: [the interface mockups](https://claude.ai/artifact/78BbnYR9FDLiDWosS2E2r4) · [the primitives table in the problem-kinds doc](https://claude.ai/artifact/TeW3ruVJHZNAgWN4riXXuG)

- [ ] Commit the reference package and the question builder's README link in \~/classes/FunCS
- [ ] Build P5 code selection view into the site (11 problem-kinds)
- [ ] Build P6 state table (tracing)
- [ ] Build P13 solution anatomy frame (every Apply item and the debugging ladder)
- [ ] Build P1 choice with misconception-tagged distractors (14 problem-kinds)
- [ ] Build P2 typed answer, P3 reveal and self-check, and P9 order and nest

  P14, the off-site task card, already exists on the practice site.
- [ ] Later, with the lessons' style components: build the style variant generator and the tournament (problem-kind 48)
