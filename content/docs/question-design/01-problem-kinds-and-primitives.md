# FunCS problem-kinds for interface design

> For implementation and new content follow [From a problem to a lesson](AUTHORING.md). This local edition includes updates to the reference snapshot.

Dec 14, 2026 · @Mark Holcomb

## Summary

The book needs 51 problem-kinds, but they reduce to 14 interface primitives. Design the primitives well and each problem-kind becomes a configuration of one or more primitives, so students meet the same controls everywhere.

- **Problem-kind** = what the student is given, what they produce, and how it is checked. The problem-kinds come from the [question taxonomy](https://claude.ai/artifact/TdrJaZ7Sf8JVuvUqaaMQtX) (Recognize through Create, plus Style) and the practice site's spec-given method problems.
- **Interface primitive** = the response control: a choice list, a state table, clickable code lines, a subgoal tree, and so on.
- **Content axes** such as plan leaf, data shape and tool restriction tag a problem. They change what is shown, not how the student answers, so they need filters and labels rather than new interfaces.

The [integrated framework](https://claude.ai/artifact/WNgfHGUhbY8dSSvcAefskG) already treats task formats as an axis separate from the six problem facets. This list is that task-format axis, made concrete.

Status follows the taxonomy doc: **agreed** means settled in discussion; **proposed** means drafted and still on the [to-do list](https://claude.ai/artifact/TdrJaZ7Sf8JVuvUqaaMQtX#d3aad804-3c67).

## The problem-kinds

Each row is one problem-kind. The Primitives column uses the codes from the next section (P1 to P14).

| # | Level | Problem-kind | Student is given → produces | Checked by | Primitives | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Remember | Recognize | Term and candidate answers → pick or match (incl. "which of these compiles?") | Selection | P1 | Agreed |
| 2 | Remember | Recall | Term only → keyword, value or name | Exact match after normalizing, or flashcard self-grade | P2, P3 | Agreed |
| 3 | Translate | Code to book language | One line of code → its canonical reading | Token bank or typed match to the canonical form | P4, P2 | Agreed |
| 4 | Translate | Book language to code | Canonical reading → the line of code | Token bank | P4 | Agreed · Flagged for review |
| 5 | Model | Evaluation step | Expression → next subexpression, then each reduction result | Click, then typed values | P5, P2 | Agreed |
| 6 | Model | Memory diagram | Diagram and one line → boxes that change, same object, where an arrow points | Set equality | P7 | Proposed |
| 7 | Trace | Prediction checkpoint | Walkthrough paused before a step → a variable's value | Typed value | P2 | Agreed |
| 8 | Trace | Before/after table, one line per chunk | Small program → the state after each line, a column per variable | Cell by cell, typed states | P6 | Agreed |
| 9 | Trace | Before/after table, larger chunks | State before a chunk (statements, a loop, a method call, out parameters) → state after | Cell by cell | P6 | Agreed · same table as 8 |
| 10 | Trace | Count executions | Code and input → how many times a line runs | Typed integer | P2 | Agreed |
| 11 | Trace | Predict the output | Code and input → the printed output | Exact output including spacing unless specified | P2 | Agreed |
| 12 | Trace | Pick the output | Code and input → one of four outputs | Selection; each wrong option names a misconception | P1 | Agreed |
| 13 | Summarize | Pick the purpose | Code → its goal | Selection; distractors are a narration, a vague label and an edge-case near miss | P1 | Agreed |
| 14 | Summarize | Pick the method name | Method body → best name | Selection | P1 | Agreed |
| 15 | Summarize | Label chunks | Code → labels from a bank placed on chunks | Matches the model labelling | P8 | Agreed |
| 16 | Summarize | Select a subgoal's lines | Code and a subgoal → its lines | Set equality | P5 | Agreed |
| 17 | Summarize | Build the subgoal hierarchy | Goal and subgoals → ordered, nested tree; labels fade from bank to free text | Tree match, or reveal model and self-check | P9, P3 | Agreed |
| 18 | Summarize | Group and label | Code, goal and its before/after → subgoal groups, labels, each one's before/after | Self-check against the model | P8, P6, P3 | Agreed |
| 19 | Apply | Faded solution | Complete solution with some parts masked → the hidden parts (code, types, values, subgoals, states) | Per part, by that part's primitive | P13 + the part's primitive | Agreed |
| 20 | Apply | Parsons / code completion | Shuffled lines or a token bank → working code | Order or tokens against accepted answers and precomputed runs | P9, P4 | Agreed |
| 21 | Apply / Create | Spec-given method | Description, scaffolded or hidden signature, examples → a method written in the student's own editor | Self-check on examples, then held-back cases, then a difficulty rating | P14 | Agreed (live on the practice site) · Flagged for review |
| 22 | Apply | Restriction or tool variant | Same spec plus a restriction (recursion, foreach, in place, Map/Filter/Fold) → a method under it | As in 21 | P14 | Agreed · Flagged for review |
| 23 | Analyze | Reverse trace | Code and end state → a start state that produces it | Any start in the precomputed table that yields the end | P10, P6 | Agreed |
| 24 | Analyze | Property plus evidence | Code and a property ("can this be static?") → yes/no, then the lines that prove it | Answer, then set equality | P1, P5 | Agreed |
| 25 | Analyze | Resolve the name | A use of a name → the declaration it refers to | Click | P5 | Agreed |
| 26 | Analyze | Scope at a line | Code and line N → every variable in scope | Set equality | P1 (checklist) | Agreed |
| 27 | Analyze | Problem shape | Problem statement → its shape (filter then count, and so on) | Selection | P1 | Agreed |
| 28 | Analyze | Plan lines and plan composition | Code → the lines of a named plan, or each line coloured by plan | Set equality per plan | P5 | Agreed |
| 29 | Analyze | Beacon | Code → the one line that gives the plan away | Click | P5 | Agreed |
| 30 | Analyze | Roles of variables | Code → a role per variable from a fixed list | Per variable | P1 (per variable) | Agreed |
| 31 | Analyze | Data dependency | Code, a variable, a line → every line that affects it | Set equality | P5 | Agreed |
| 32 | Analyze | Reachability | Code → dead lines, or an input that reaches line N | Set equality, or precomputed runs | P5, P10 | Agreed |
| 33 | Analyze | Side effects and aliasing | A call → every object that changed; whether two names are the same object | Set equality | P7, P1 | Agreed |
| 34 | Analyze | Change impact | Code and one edit → which outputs change | Precomputed | P1 | Agreed |
| 35 | Analyze | Loop invariant | Loop → the statement true at the top of every iteration | Selection | P1 | Agreed |
| 36 | Analyze | Growth | Code → extra runs of a line when the input doubles | Typed integer or ratio | P2 | Agreed |
| 37 | Evaluate | Which version is correct? | Four versions, each wrong one failing one input class → the correct one | Selection | P11 | Agreed |
| 38 | Evaluate | Counterexample | Code and spec → an input that breaks it | Precomputed runs of reference and buggy code | P10 | Agreed |
| 39 | Evaluate | Equivalence | Two versions → same or not, and a distinguishing input | Yes/no, then precomputed lookup | P11, P10 | Agreed |
| 40 | Evaluate | Test adequacy | Buggy variants and a test menu → tests that catch all, or the bug that slips past | Precomputed kill matrix | P12 | Agreed |
| 41 | Evaluate | Diagnose on the ladder | Failing code and its subgoal tree → which rung broke, then where | Category, then line set | P1, P13, P5 | Agreed |
| 42 | Evaluate | Rule check | A named rule set and code → every line that breaks it, or the version that breaks it | Set equality or selection | P5, P11 | Agreed |
| 43 | Create | Plan cards | New problem → plan cards chosen and ordered | Order in an accepted set | P9 | Agreed |
| 44 | Create | Decompose | New problem → subproblems dragged into a goal tree | Tree in an accepted set, or model revealed | P9, P3 | Agreed · Flagged for review |
| 45 | Create | Design tests | Spec and code → tests that cover every branch or catch every variant | Precomputed coverage | P12 | Agreed |
| 46 | Create | Design choice plus evidence | Spec → a choice (static or instance, which collection), then the spec lines that justify it | Choice plus evidence set | P1, P5 | Agreed |
| 47 | Style | Preference | Same program in two styles → which the student prefers | Not graded | P11 | Agreed |
| 48 | Style | Style tournament | A run of A/B choices → programs in the chosen style, then trace and subgoal items on them | Problem-kinds 8, 9, 17 on generated code | P11, then others | Agreed · Flagged for review |
| 49 | Style | Restyle | Goal and subgoals → a solution under rule set A, then under B | Open form | P14 | Agreed · Flagged for review |
| 50 | Style | Constraint challenge | A familiar problem and a constraint (no if/else, operator overloading) → a solution | Outputs, plus self-check on the constraint | P14 | Agreed · Flagged for review |
| 51 | Analyze | Program outline | A whole program → its outline: the methods, and which calls which | Tree match against the model outline, or selection from four outlines | P9, P1 | Proposed |

**Flagged for review** marks the open-ended problem-kinds: 4, 21, 22, 44, 48, 49 and 50. As of Dec 15, every other problem-kind is drawn in [FunCS interface primitives](https://claude.ai/artifact/78BbnYR9FDLiDWosS2E2r4), applied to one shared problem, and so are problem-kind 4 (on P4), problem-kind 48 (a mockup-only board) and problem-kind 51 (a proposed board). Still held off: 21, 22, 44, 49 and 50.

## Block Model coverage (first pass, Dec 15)

Each reading problem-kind placed on Schulte's Block Model (2008): four sizes of code against three views. A problem-kind that spans two cells sits in its main one. This is a first-pass tagging for review, not agreed.

| Size | Text (what it says) | Running (what it does) | Purpose (what it is for) |
| --- | --- | --- | --- |
| Token or line | 1, 2, 3, 4 | 5, 6, 8 | 29, 30 |
| Block | 20, 26, 42 | 7, 9, 10, 18, 23, 35, 36 | 14, 15, 16 |
| Connections between blocks | 24, 25 | 31, 32, 33 | 17, 28, 41 |
| Whole program | 51; 47 (style only) | 11, 12, 34, 38, 39, 40 | 13, 27, 37 |

Outside the grid: the writing problem-kinds 19, 21, 22, 43, 44, 45, 46, 49 and 50, since the Block Model is about reading code. Problem-kind 48 reuses 8, 9 and 17 on generated code.

**Gap: whole program, text.** No problem-kind asks a student to read the shape of a whole program: which methods it has, which calls which, where each part lives. Problem-kind 47 only asks for a style preference. Problem-kind 51, program outline, now fills it (proposed Dec 15).

**Thin: connections, text.** Only resolve the name (25) and property plus evidence (24). A possible addition: click every call site of a given method, or every line that uses a given field.

**Thin: token or line, purpose.** Covered by beacons (29) and roles of variables (30), both still to be built.

## Interface primitives

Two primitives carry almost half the list: choice (14 problem-kinds) and clicking lines or tokens in code (11 problem-kinds). Those two, plus the state table, are where design effort pays off most.

| Code | Primitive | What the student does | Problem-kinds that use it | Count | Design notes |
| --- | --- | --- | --- | --- | --- |
| P1 | Choice | Pick one, select all that apply (zero or more), match, true/false, assign from a fixed list, or judge options one at a time (commit or skip, no going back, first commit ends the sequence, feedback follows the placement policy) | 1, 12, 13, 14, 24, 26, 27, 30, 33, 34, 35, 41, 46, 51 | 14 | Each wrong option carries a misconception tag so feedback can name the error |
| P5 | Code selection | Click lines or tokens in a code view; optionally colour them by group | 5, 16, 24, 25, 28, 29, 31, 32, 41, 42, 46 | 11 | One code view with line numbers, multi-select and colour sets; checked by set equality |
| P2 | Typed answer | Type a value, keyword, name or output | 2, 3, 5, 7, 10, 11, 36 | 7 | Select exact, numeric or normalized comparison per response |
| P11 | Side-by-side versions | Compare two to four programs; choose one or judge them | 37, 39, 42, 47, 48 | 5 | Same layout for graded comparison and ungraded preference, labelled clearly |
| P6 | State table | Fill cells for variables across steps, or one row before and after a chunk | 8, 9, 18, 23 | 4 | Explicit states including unassigned and null that cycle on click; cells can be pre-filled to fade |
| P9 | Order and nest | Drag items into order and indent them into a tree | 17, 20, 43, 44, 51 | 5 | One tree builder serves Parsons, subgoal hierarchies, goal trees and plan cards |
| P10 | Input picker | Choose or type an input from a small finite domain | 23, 32, 38, 39 | 4 | Looks results up in precomputed runs, so students can experiment freely |
| P3 | Reveal and self-check | Answer first, then reveal the model and mark yourself | 2, 17, 18, 44 | 4 | Reveal only after the student commits an answer |
| P14 | Off-site task card | Read a spec, solve in their own editor, self-check, rate difficulty | 21, 22, 49, 50 | 4 | Already built in the practice site: examples, held-back cases after "Got it", Got it / Hard / Not yet |
| P4 | Token bank | Build a sentence or line of code from given tokens | 3, 4, 20 | 3 | Same control for book language and for code, so translation feels symmetrical |
| P7 | Memory diagram | Click boxes that change, link names to objects, move an arrow | 6, 33 | 2 | Should match the diagrams in the book's model chapters exactly |
| P8 | Chunk labeler | Split code into chunks and attach a label to each | 15, 18 | 2 | Labels fade from a bank, to partial labels, to free text |
| P12 | Test menu | Select tests from a list, then see which bugs each one catches | 40, 45 | 2 | Shows the kill or coverage matrix after submit |
| P13 | Solution anatomy | See a solution as layers: goal, before/after, subgoals, each subgoal's before/after, code | 19, 41 | 2 | The frame around every Apply item; any layer can be masked, and each mask opens the right primitive |

P13 is worth more than its count suggests. Every faded example, every guided walkthrough and the debugging ladder are built on it, so it is the book's signature layout for the goal → subgoals → behaviour → code ladder.

## Rules every interface must keep

These come from decisions already made in the taxonomy doc and the practice site. Each one constrains the interfaces, not only the content.

1. **Recall over recognition when the item claims recall.** If the answer is visible on screen, the item tests recognition. Use hidden reveals or production from memory. Token banks are constrained construction.
2. **Commit before feedback in Practice and Check.** Explore can give immediate feedback. Feedback, model answers, lesson links and plan names appear only after the student submits.
3. **Evidence turns guesses into work.** Wherever a yes/no or a choice can be guessed, add a second step where the student clicks the lines that prove it (problem-kinds 24, 41, 46).
4. **Hold back test cases.** After a student says their solution works, show cases they have not seen yet, such as empty, single, ties and negatives, before they rate it.
5. **Wrong options name misconceptions.** Every distractor is tagged (off-by-one, integer division, aliasing), so feedback names the error and results can be counted per misconception.
6. **Constrained input over free text.** Use clicks, token banks, dropdowns and drag targets wherever the exact form matters. Free text is for subgoal wording only, checked by self-grading.
7. **The site runs no student code.** Anything that depends on running code looks it up in runs precomputed at build time over a small input domain.
8. **One vocabulary.** Plan names, top-level goals and the translation language are closed and consistent across the book. Subgoal wording is open and fades from a bank to free text.
9. **One layout for the ladder.** Goal, subgoals, each subgoal's before/after, then code, always in the same order and place (P13), so reading up and writing down use the same picture.
10. **One problem, several solutions, many masks.** Author the behavior once and derive each exercise from a specific solution. Interfaces should read masks as data, not be built per exercise.
11. **Seeded retries.** A missed item can come back as a fresh variant, not the same question.
12. **Self-checking is trusted.** Practice is ungraded, so reveal-and-mark is acceptable wherever automatic checking would force a worse question.

## Tags, not interfaces

These axes describe what a problem is about. They drive filters, labels and sequencing, but each item selects the applicable fields, so none of them needs its own interface.

| Axis | Values | Source |
| --- | --- | --- |
| Level | Recognize through Create, plus Style | [Question taxonomy](https://claude.ai/artifact/TdrJaZ7Sf8JVuvUqaaMQtX) |
| Direction | Reading (code up to goal) or writing (goal down to code) | Question taxonomy, the ladder |
| Object | A construct, a plan, or a problem shape | Question taxonomy, design patterns |
| Plan leaf | The 80 leaves of the solution-shape tree, plus composites | [Solution-shape tree](https://claude.ai/artifact/72VmUvMjo5iAdCM2sXThPu) |
| Task kind | Function, decision, search, counting, optimization, enumeration, update, interaction | [Integrated framework](https://claude.ai/artifact/WNgfHGUhbY8dSSvcAefskG), facet 1 |
| Data shape | Atomic, collection, record, recursive, and so on | Integrated framework, facet 2 |
| Tools and roles | Tools a solution may use, and the roles they fill | Solution-shape tree, Tools and roles tab |
| Restriction | Use recursion, use a loop, in place, Map/Filter/Fold | Solution-shape tree, Restriction variants tab |
| Masked parts | Which layers of the solution are hidden, and the skill each blank trains | Question taxonomy, Apply |
| Misconception | The error each wrong option represents | Question taxonomy, design patterns |

Studio records the applicable metadata on each question and part. That schema and the primitive list are two halves of the same design: the schema says what an item is, the primitive says how the student answers it.

## Where to start, and what is still open

Start with the three primitives that are agreed, used most, and unique to this book: the **code selection view (P5)**, the **state table (P6)** and the **solution anatomy frame (P13)**. Together they cover tracing, most of Analyze, and every Apply item. Choice and typed answers are standard controls and need little design beyond the misconception feedback.

Open decisions that change this list:

- [x] Does translation run both ways? If yes, problem-kind 4 stays and the token bank must work for code as well as for book language.

  Decided Dec 15: yes, both ways. Problem-kind 4 stays.
- [x] Keep two trace formats, or one before/after format with a growing chunk size? One format would merge problem-kinds 8 and 9 into one state-table mode.

  Decided Dec 15: one before/after format with a growing chunk size. Problem-kinds 8 and 9 are now one state-table mode.
- [x] Which research items stay in Analyze (problem-kinds 29 to 36)? Dropping some removes rows here but no primitives.

  Decided Dec 15: keep all of them.
- [x] Review Evaluate and Create (problem-kinds 37 to 46). P12, the test menu, exists only for them.

  Decided Dec 15: agreed. Every code-interpretation item shows the code in its prompt.
- [x] Should the style tournament ship early? It needs generated program variants before any interface work matters.

  Decided Dec 15: no. Mockups go in the docs now; the variant generator and the site build wait until the lessons' style components.
