---
title: Objective-driven lesson authoring framework
draft: true
---

# Objective-driven lesson authoring framework

Snapshot exported 16 Dec 2026 from the live doc: https://claude.ai/artifact/1NvLFhshK9U4he4xzjHjkf . The course database section keeps this repo’s Studio workflow notes, with the catalog as the source of truth. Elsewhere, when the two disagree, the live doc wins. Companion docs: [Teaching programming as math and language](math-and-language.md) and [Weaving the v1 course plan into connected lessons](weaving.md).

[Construct list](construct-list.md) · [Keep a result, full lesson spec](keep-a-result.md) · [Woven objectives](../course-graph/sequence.md#woven-objectives)

## Overview

A lesson is defined by its learning objectives, and everything else is derived from them. Each objective names one object (a construct, a plan, a problem shape, a definition or a translation) at one taxonomy level. That pins down which problem-kinds can prove it, where in the lesson those problem-kinds may sit, and which earlier objectives it needs. The prerequisites of every objective, collected across lessons, form the course's dependency graph.

An objective is not always “the student can solve problem X”. Many are about knowing and using a definition or a translation. For example, a student recalls what a value type is and shows how one is copied from one variable to another, or reads a for header aloud in the book’s words. These count as fully as plan objectives, and they are how the course’s math and language strands get tested. For them, examples show how the defined thing behaves, and questions check that students remember the definition, understand it and can apply it. The framework fixes how each objective is evidenced, not what a lesson must look like. A lesson can be mostly definitions, mostly one plan, or a mix of both.

The framework has three layers, and they map onto the 10 authoring steps:

| Layer | What it decides | Authoring steps |
| --- | --- | --- |
| Big picture: the course graph | Which lessons exist, what each one teaches, and which lessons must come first | 1 to 2 |
| Lesson plan: the objective map | The objectives, the problem-kinds that build and assess each one, and how many touches each gets at each stage | 3 to 4 |
| Little picture: the run sheet | The example, the chunks, the order of items, the quiz and the exercises | 5 to 10 |

Each step produces a written artifact and ends with a gate: a short list of checks that must pass before the next step starts. Most checks are mechanical, so a script can run them over a lesson spec once the item schema exists.

This builds on the reference package: the taxonomy levels, the 51 problem-kinds, the lesson stages and the placement draft in the formats matrix. Problem-kinds still flagged or proposed (4, 6, 21, 22, 44, 48 to 51) can be planned in but are marked as such.

## Defining learning objectives

An objective is one sentence with nine fields filled in. The sentence is for people; the fields are what the checks read.

**Sentence form:** Given *\[what the student sees\]*, the student can *\[observable act\]* for *\[object\]*, at *\[scale\]*, without *\[the support that has been faded\]*.

Example: Given a method containing a sum, product or count loop, the student can fill in the state after the whole loop, including for an empty array, without a line-by-line table.

| Field | Values | Where the values come from |
| --- | --- | --- |
| ID | Tied to the object, not the lesson: the object’s name plus the level, such as `accumulate.trace` or `identity-value.define`, with `.2` added if one object has two objectives at a level. Every lesson that touches an object shares its namespace, so the graph can show all of a topic’s objectives together and the site can later surface related lessons. | New |
| Object | A construct (+=, for), a plan leaf (2.1 Accumulate) or a problem shape (filter then count). For the language and math strands, also a feature’s syntax, a translation, a term, a definition, a code guarantee or a register pair | Taxonomy design patterns; solution-shape tree leaves; the lesson ledger |
| Strand | Plan, language, math or style | Math and language strands, below |
| Level | Recognize, Recall, Translate, Model, Trace, Summarize, Apply, Analyze, Evaluate, Create, Style | Question taxonomy |
| Direction | Reading (code up to goal) or writing (goal down to code) | Taxonomy, the ladder |
| Scale | Token or line, block, connections between blocks, whole program | Block Model grid in the problem-kinds doc |
| Evidence | The problem-kinds that prove the objective, two or more where possible | Section below |
| Misconceptions | The named errors this objective must rule out, such as the accumulator reset inside the loop | Distractor tags |
| Prerequisites | Objective IDs that must be met first, here or in an earlier lesson | Section on dependencies |
| Mastery bar | An authoring target, not something the site tracks: about three committed items for this objective across the quiz and exercises, in different contexts, so a student who completes the lesson has reached the level. Pre-quiz predictions and mini checks don’t count | Decided 16 Dec 2026 |

### Rules for a well-formed objective

1. **One object, one level.** "Understand and write sum loops" is two objectives: a Trace one and an Apply one.
2. **The act must be checkable by a question format we have.** A “problem-kind” in this doc is one of the 51 numbered question formats in the reference package, such as 11 Predict the output or 20 Parsons. Each one is a fixed pattern: what the student is shown, what they answer, and how the site checks that answer. If none of the 51 can collect evidence of the act, either rewrite the objective so one can, or mark it as checked off the site (P14: open work that students check against supplied runs).
3. **Recall objectives must hide the answer.** If every problem-kind used as evidence shows both ends, the objective is really Recognize.
4. **The ladder is complete for each object.** A new construct needs objectives at Recognize, Recall, Translate, Model and Trace before anything higher, either in this lesson or as prerequisites. A new plan needs Trace of its constructs as prerequisites, then Summarize, Analyze and Apply here.
5. **Writing objectives sit on top of reading ones.** Every writing objective for an object has a reading objective for the same object below it.
6. **Objective count does not set lesson length.** One example can carry several objectives, such as a memory model, initialization and scope in a few lines. Count matters for the quiz and exercises instead, since every assessed objective needs about three committed items there. A lower rung on the same object as a higher objective in the lesson can be built but not assessed on its own: it stays in the mini checks, and the higher objective’s items carry it.

### Lessons built on a cluster of ideas

A lesson may be built around two or three ideas that are hard to understand apart, such as copying a record and sharing an array, or keeping the best value and keeping its position. Each objective still names one object. The cluster changes three things:

1. **The lesson's object is a list of two or three objects.** Each one gets its own objectives on its own ladder.
2. **At least one joint objective names the contrast.** It asks which idea applies, or what changes when one is swapped for the other. An example is "given an assignment, say whether a later change shows through the other name." It is usually Analyze or Evaluate, and it requires the separate objectives below it.
3. **The ideas are interleaved, not taught in a row.** The guided example shows both. Mini checks may test one idea, but quiz items mix them, and at least one exercise needs the student to choose between them.

This is the contrast move from variation theory: an idea is easier to see next to the one it is mistaken for. Use a cluster only when the ideas share a common mistake or a common decision. Ideas that merely sit near each other in the book stay as separate lessons.

### Style as a strand

The course plan now carries unscored style choices across 14 acts, starting with CALL. Style can instead run as a strand through the existing lessons. Any lesson with a real choice between equivalent forms gets one Style objective and a short style note as its last chunk. Examples are `for` against `while`, early return against a single exit, or naming a method. Its items are a preference question (problem-kind 47) and a rule check (problem-kind 42), and its exercise asks for a restyle. The later style tournament draws on these choices.

### Math and language strands

The course teaches programming as a language and as mathematics, so two more strands run through lessons. The full design is in [Teaching programming as math and language](math-and-language.md). The framework adds three things:

- **A lesson ledger.** Before objectives are written, each lesson lists the features it introduces (syntax), their translations (semantics: what the code does as written, in the book’s words), terms, definitions, code guarantees and register pairs. A code guarantee is a statement that a piece of code makes true for every valid input, such as a loop invariant (“after k passes, total holds the sum of the first k values”) or a method’s contract. It is about the code, not about the student; what the student can do with it is an objective. Each ledger entry is an object that objectives can name. Guarantees are optional: they appear only where one is central, which is usual in plan lessons. A construct lesson may carry only the language strand.
- **Objective forms for each strand, on the existing levels.** Language: Name the parts and Judge well-formed (Recognize), Recall the form (Recall), Gloss, Compose and Move registers (Translate), Paraphrase (Style). Math: Define (Recall), Sort examples (Recognize), Evaluate by rewriting (Trace), State the guarantee (Summarize), Justify a step (Analyze), Break the guarantee (Evaluate), Prove by program (Create).
- **Coverage minimums for ledger entries.** Every introduced feature has Name the parts, Gloss and Compose evidence. Every definition has Define and Sort examples evidence. Every guarantee the lesson carries has at least two of State, Break and Justify.

**Translation, subgoal label and goal are three different things.** A translation says what the code does as written, step by step, in the book’s words, close to how it compiles and runs: `total += scores[i];` is “Evaluate total plus the element at index i of scores, and bind the result to total.” A subgoal label says what a line or chunk is for: “Add each score to total.” A goal says what the whole method computes: “the sum of the scores.” A translation never names a purpose. Anything that does is a subgoal label or a goal, and objectives on it sit at Summarize or Analyze, not Translate.

Math is said in C# words, not math symbols: “the sum of the values” rather than Σ, and “for each value” rather than ∀. Every such phrase comes with an example of its behavior beside it. A program counts as the proof of the guarantee it meets. Exercises ask students to write the program and its invariant and then check them with the runs the page supplies. Quizzes ask students to pick the invariant, with items built so the answer has to be recalled, not just recognized.

### Objective spines by lesson type

The lesson type fixes which levels must be covered, but not one objective per level. A level counts as covered if an objective in this lesson or in a direct prerequisite reaches it for the same object. A lesson can hold two Trace objectives and no Evaluate one when the Evaluate rung lives in the next lesson. This matches the run sheets in the formats matrix.

| Lesson type | Required levels, in order | Typical top objective |
| --- | --- | --- |
| New construct (`while`, `+=`) | Recognize, Recall, Translate, Model, Trace, then one Summarize | Trace a block that uses it |
| New model idea (references, scope) | Model, Trace, Analyze | Analyze side effects or aliasing |
| New plan (accumulate, search, filter) | Summarize, Analyze, Trace, Evaluate, Apply | Apply: write the plan for a new spec |
| Composition (filter then sum, average) | Analyze problem shape, Apply, Create | Create: choose and combine plans |
| Testing and debugging | Evaluate, Create | Design tests; diagnose on the ladder |
| Style | Style, Evaluate (rule check) | Restyle or constraint challenge |
| Definition or term (type and value, identity value) | Recall (Define), Recognize (Sort examples), then Apply in a later item | Sort examples and non-examples, then use the definition to predict behavior |
| Code guarantee (an invariant, a contract) | Summarize (State), Analyze (Justify), Evaluate (Break), Create (Prove by program) | Write a program that meets the guarantee and name its invariant |

## Choosing the problem-kinds that build and assess each objective

An objective's level and scale select its candidate problem-kinds; its misconceptions and direction narrow the choice. Every objective needs two roles filled: problem-kinds that **build** it (shown or answered with support, during the lesson) and problem-kinds that **assess** it (committed before feedback, in the quiz or exercises). The same problem-kind can play both roles at different stages, with different scaffolding.

| Level | Build with (supported, in the lesson) | Assess with (unsupported, quiz or exercises) |
| --- | --- | --- |
| Recognize | 1 Recognize, "which of these compiles?" | 1 with misconception-tagged distractors |
| Recall | 2 Recall as a flashcard (P3 reveal and self-check) | 2 Recall, typed |
| Translate | 3 Code to book language with a token bank | 3 typed; 4 Book language to code (flagged) |
| Model | 5 Evaluation step; 6 Memory diagram (proposed) | 5 typed results; 6 |
| Trace | 7 Prediction checkpoint; 8 One line per chunk, cells pre-filled | 9 Larger chunks; 10 Count; 11 Predict the output; 12 Pick the output |
| Summarize | 13 Pick the purpose; 15 Label chunks from a bank | 16 Select a subgoal's lines; 17 Hierarchy; 18 Group and label |
| Analyze | 28 Plan lines; 29 Beacon; 30 Roles | 23 Reverse trace; 24 Property plus evidence; 27 Problem shape; 31 to 36 |
| Evaluate | Erroneous worked example (researched format) | 37 Which version is correct; 38 Counterexample; 39 to 42 |
| Apply | 19 Faded solution, stage 1 | 19 stages 2 to 4; 20 Parsons; 21 Spec-given; 22 Restriction variant |
| Create | 43 Plan cards with the model revealed | 43; 44 Decompose (flagged); 45 Design tests; 46 Design choice |
| Style | 47 Preference | 42 Rule check; 49 and 50 (flagged) |

The strand objectives use the formats proposed in the math and language doc. Seven of them reuse a beta shape. Four need new interaction shapes: token labels, bracketing a phrase, linking a guarantee to a line, and the linked reveal on translation flashcards.

| Level | Strand formats |
| --- | --- |
| Recognize | Token labels; Legal or not; Example sort |
| Recall | Translation flashcard for a definition (self-graded) |
| Translate | Translation cloze; Register match; Translation flashcard, code to translation and translation to code |
| Trace | Rewrite step; Bracket the phrase |
| Summarize | State the guarantee (pick or complete it) |
| Analyze | Guarantee to line |
| Evaluate | Counterexample pick |
| Create | Prove by program |

Two answer options apply to every pick or label format. “None of these apply” is the real answer in some items. Error types are offered once taught: one general “error” class from the first lesson with user input, then specific classes, each added in the lesson where it first matters.

### Selection rules

1. **Match the scale.** Use the Block Model grid: an objective at the block scale is assessed by a block-scale problem-kind, not a whole-program trace.
2. **At least two problem-kinds per assessed objective, with one at Recall strength** where the level allows. Recognition alone never meets an objective that claims recall.
3. **Every listed misconception gets a trap.** Each one appears as a tagged distractor, a minimal pair or an erroneous worked example at least once before the quiz, and once in the quiz.
4. **Add an evidence step to any guessable item.** Yes/no and two-option items get a follow-up click on the lines that prove the answer (problem-kind 24 pattern).
5. **Isolate one thing, vary its surroundings.** The two assessing items for an objective use different cover stories and data, so a student cannot pass by remembering one context.
6. **Prefer agreed problem-kinds.** A proposed or flagged problem-kind may be used only if an agreed problem-kind also covers the objective.

## Where each objective is touched in the lesson

Every objective is touched at several stages, and the stage decides which of its prerequisites or rungs is tested. The default is: prerequisites in the pre-quiz, each rung built in the chunk that teaches it, every objective assessed in the quiz, and the top objectives practised in the exercises.

| Stage | Which objectives it touches | Size and form | Rules |
| --- | --- | --- | --- |
| Guided example | The lesson's objectives at Trace and Summarize only, shown rather than asked | One example, 3 to 6 prediction checkpoints, subgoal labels shown, one purpose question at the end | Uses only constructs that prerequisites cover, plus the new object. Nothing scored |
| Pre-quiz | Flexible per lesson. Mainly the lower rungs of this lesson’s own objectives: if the lesson aims at Recall and Evaluate, the pre-quiz checks basic differentiating work (Recognize). Prerequisite retrieval and a prediction on the main misconception where they help | 3 to 6 items, under 5 minutes, confidence on each | Predictions are answered before teaching and are never counted against mastery. Show the answer and say the lesson explains it |
| Mini checks | The rung the chunk just taught, for one objective | One item per chunk, under a minute, answer-until-correct | Gates the next chunk. Never tests a later chunk. Names one misconception in its feedback |
| Full quiz | Every assessed objective, plus one or two prerequisite objectives (interleaving) | 8 to 15 items, mixed order, recall first, confidence on every item | Usually two items per assessed objective, in different contexts, which with the exercises makes about three committed items each. At least one Analyze or Evaluate item. No item repeats a mini check word for word. Confident errors return as seeded variants |
| Exercises | Apply, Create and Style objectives; every writing objective | Fading stages 1 to 4, Parsons, then the open-form spec-given method and restriction variants | Follows the fading order. Every spec-given problem has held-back cases. Closed-form writing (plan cards, design tests, example generation) sits between faded stages |
| Between lessons | Objectives already met, on a schedule | Timed rounds, contrast drills, glance and rebuild | New material never appears here |

### The coverage matrix

The objective map for a lesson is a grid: one row per objective, one column per stage, each cell listing the problem-kinds used. Authors fill it at step 4 and the gate checks it. The minimum per row:

- **Built before it is assessed.** At least one touch in the guided example or a mini check before the first quiz item for that objective.
- **Assessed about three times.** About three committed items across the quiz and exercises, at least one of them in the quiz, from different problem-kinds or different contexts. Lower rungs marked as built only are exempt.
- **Prerequisites surfaced.** Every prerequisite objective appears in the pre-quiz or in the quiz's interleaved items, unless the lesson right before teaches it.
- **Writing reaches the exercises.** Every writing objective has at least one exercise at fading stage 3 or later.

## Ordering rules inside a lesson

The order is fixed at the stage level (guided example, pre-quiz, chunks with mini checks, quiz, exercises) and rule-bound inside each stage. The rules below decide where definitions and syntax go and which item may follow which.

### Chunks

1. **Chunks climb the ladder for each object:** syntax, translation, model, trace, then plan or pattern, names and scope, a second worked example, and a style note last. A plan lesson whose constructs are prerequisites starts at the plan chunk.
2. **One objective rung per chunk.** A chunk that teaches two rungs gets split, so each mini check has one target.
3. **A second worked example comes after the first concept chunks**, never first. It varies the surroundings of the same object, or shows an erroneous version.

### Definitions and syntax

1. **A term is defined in the chunk where it is first needed for an answer**, not in a glossary up front. The guided example may use a term informally, with its label shown.
2. **Pre-quiz predictions may use a new idea before its definition**, phrased in plain words. This is the pretesting effect, and it is the only allowed forward reference.
3. **Syntax is shown before any item asks the student to produce it.** Recognizing a form may come first; typing or assembling it may not.
4. **Every term in an item's stem or options is either defined earlier in this lesson or listed in a prerequisite lesson's vocabulary.** This is checked against a per-lesson term list.
5. Show it, name it, then state what the code guarantees about it. A definition comes after an example of its behavior, and a guarantee is tested only after the terms it uses are defined. Definitions and tested guarantees appear in the text as boxed Definition and Guarantee blocks.
6. Ideas that are defined in terms of each other, such as type and value, are taught in the same chunk and the same lesson.
7. Grammar is shown with grammar cards whenever a lesson introduces syntax (decided 16 Dec 2026): cards in an overlay that opens from any construct, shown as templates with colored slots and listing only the features taught so far.

### Items

1. **No item is above the highest rung taught so far**, except pre-quiz predictions.
2. **Recognition before recall for the same rung, inside the lesson; recall first in the quiz.** The lesson eases in; the quiz asks for the stronger evidence.
3. **The quiz order is mixed**, not the text order. Start with a problem-shape item so students must decide which idea applies.
4. **Exercises follow the fading table:** guided, stage 1 to stage 4, then open form. A stage is skipped only if a prerequisite lesson already ran it for the same plan leaf.
5. **One solution, many masks.** The guided example's full solution is authored once. Later items on the same problem are masks of it, so the answer key never drifts.

## The 10-step authoring pipeline

Each step adds a section to one lesson spec file, and each gate reads only what earlier steps wrote. A failed gate sends the author back to the step named in the check, not forward with a note.

| # | Step | Writes into the spec | Gate: passes when |
| --- | --- | --- | --- |
| 1 | Choose the topic | Lesson ID, title, lesson type, object (construct, plan leaf, problem shape, or a definition or other ledger entry), and the lesson ledger | The object is one entry in the solution-shape tree or the book's construct list. No existing lesson has the same object and type |
| 2 | Write the objectives | Objectives with every field filled, including strand | Every objective is well formed (rules above). The levels cover the spine for the lesson type. Every prerequisite ID exists in some lesson. Every ledger entry has its strand objectives |
| 3 | Map objectives to problem-kinds | Build and assess problem-kinds per objective | Each objective has a build problem-kind and two or more assess problem-kinds at its scale, with one at recall strength where its level allows. Every misconception has a trap |
| 4 | Choose the item set | The coverage matrix: objective by stage, problem-kinds in each cell | The four minimums per row hold. Stage sizes are in range. At most a quarter of items use proposed or flagged problem-kinds |
| 5 | Build the example | One full solution: goal, before/after, subgoals, each subgoal's before/after, code, held-back cases | All layers present. Uses only prerequisite constructs plus the new object. Runs and gives the stated outputs at build time |
| 6 | Add the interactive parts | Checkpoints and the closing question on the guided example | Only Trace and Summarize problem-kinds. 3 to 6 checkpoints. Each checkpoint's answer comes from the precomputed run |
| 7 | Order the lesson | Chunk list with its rung and new terms, a mini check per chunk, the pre-quiz | Chunk order follows the ladder. No forward references except predictions. Each mini check tests its own chunk's rung |
| 8 | Write the lesson text | Prose for each chunk | Every term an item uses is defined first. Vocabulary matches the book's closed list for plan names and goals. Definitions and tested guarantees are boxed. Math is written in C# words with an example beside it |
| 9 | Write the quiz | 8 to 15 items, each tagged with its objective, problem-kind, level and distractor misconceptions | Every assessed objective reaches about three committed items with the exercises, in different contexts. One Analyze or Evaluate item or more. One or two interleaved prerequisite items. No copy of a mini check |
| 10 | Write the exercises | The fading run, Parsons, spec-given problems, restriction variants, Create or Style items | Fading order holds. Every writing objective reaches stage 3 or later. Every spec-given problem has held-back cases |

Steps 1 to 4 can be reviewed before any content exists. That is the cheap place to catch a lesson that is too big, misses a rung, or depends on something not yet taught.

### The lesson spec

The fields each step fills in, shown as one lesson's view. The course database section below stores the same fields as linked records rather than one file:

```yaml
lesson: AGG
title: Which value survives the scan?
type: plan            # construct | model | plan | composition | testing | style | definition | guarantee
object: plan-leaf 2.1 # Accumulate: sum, product, count over an array
requires: [visit-array.trace, range-total.trace, call.trace, identity-value.define]   # objective IDs, not lesson IDs
ledger:
  features: [accumulator-pattern]
  translations: [bind-total, add-element-to-total, return-total]
  terms: [accumulator, seed, gatherer, stepper]
  uses: [identity-value]          # taught in Turn a range into one answer
  definitions: [seed]
  guarantees: [running-total, empty-result]
  register-pairs: [sum-of-values]
objectives:
  - id: accumulate.trace
    strand: plan
    level: trace
    direction: reading
    scale: block
    assessed: true      # false = built only, carried by a higher objective on the same object
    sentence: >
      Given a sum, product or count loop, including one with a condition,
      fill in the state after the whole loop, on an empty array and on one
      with no matching values.
    evidence: {build: [7, 9], assess: [9, 11, 12]}
    misconceptions: [reset-inside-loop, return-inside-loop, assign-not-add, no-match-no-result]
    requires: [accumulate.analyze, range-total.trace, call.trace]
coverage:   # objective -> stage -> item IDs; the bar is about 3 committed items in quiz + exercises
  accumulate.trace: {guided: [g1, g2, g3, g4], prequiz: [p5], mini: [c3, c5], quiz: [q2, q3, q11], exercises: []}
confidence: closed-choice   # every closed-choice item asks for it
```

### Checks a script can run

Once specs share this shape, most gates are mechanical:

1. Every objective field is filled and every ID it cites resolves.
2. The prerequisite graph has no cycles.
3. Each coverage row meets the four minimums.
4. Stage sizes fall in range: pre-quiz 3 to 6, one mini check per chunk, quiz 8 to 15.
5. No item's level is above the highest rung taught before it.
6. Every term in an item appears in this lesson's terms before the item, or in a prerequisite lesson's terms.
7. Every distractor carries a misconception tag, and every listed misconception has a trap.
8. Every recall item hides its answer.
9. Proposed or flagged problem-kinds are reported.

What stays a human review: whether the objectives are the right ones, whether two contexts really differ, and the quality of the prose and cover stories (the question-writing guidelines and rewrite checklist).

## Dependencies between lessons

The course graph is derived, not drawn by hand. Lesson B depends on lesson A when one of B's objectives lists one of A's objectives as a prerequisite. Because edges point at objectives rather than lessons, a lesson can be split or merged without rewriting the lessons that depend on it.

![Which value survives the scan? in the course graph: 3 prerequisite lessons, 3 of 5 dependent lessons shown](images/lesson-dependency-graph.png)

Lesson names come from the v1 course plan. Objective IDs outside this lesson follow the object-based scheme and stay illustrative until those lessons are written.

### Rules for the graph

1. **Cite the lowest rung needed.** accumulate.trace needs visit-array.trace (trace a traversal on empty and one-element arrays), not the whole lesson Visit every slot once.
2. **Hard or soft.** A hard prerequisite must be met before the lesson opens. A soft one is retrieved in the pre-quiz and recapped in one line in the text. The default is hard, and hard is the ideal: an edge is marked soft only when the lesson truly needs just a reminder, and the author records why.
3. **No cycles.** A cycle means two objectives belong in one lesson, or one of them should be split.
4. **Any topological order is a valid teaching order.** A teacher picks one, and may leave lessons out. The checker warns when a left-out lesson's objectives are needed by a lesson that stays.
5. **Interleaving follows the graph.** The quiz's prior-lesson items come from direct prerequisites. Between-lesson review can pull from anything already met.
6. **Conditional exercises.** An exercise that needs a lesson that may come later, such as the Fold version of Sum, is tagged with that objective and unlocks once it is met. It never blocks the lesson.

### Student paths

A student's progress is the set of objectives they have met. A lesson is open when all its hard prerequisites are in that set, so students can take open lessons in any order. A missed objective shows the student which earlier lesson to revisit, because the edge names it.

## Worked example: *Which value survives the scan?*

The lesson below runs the pipeline end to end on the v1 course plan’s array accumulation lesson (plan leaf 2.1, sum, product and count over an array). It passes every gate, with two flags. Exercises x6 and x8 use problem-kinds 21 and 22, which are still flagged for review. Three items use interaction shapes the beta does not render yet: token labels (c1), guarantee to line (c3) and the translation flashcard (q13). On the woven page *Keep a result*, these objectives sit beside those of *Keep a value or its position?* and *What is the denominator?*.

### Step 1: topic and ledger

*Which value survives the scan?* is a plan lesson. It depends on *Visit every slot once*, *Turn a range into one answer* and *Give a rule a name*, and *What is the denominator?* and *Make the update an argument* depend on it. Before any objective is written, the lesson declares its ledger:

- **Features:** the accumulator pattern, shown as a template with slots: `type result = seed; for (each element) { result = result op element; } return result;`. It introduces no new syntax; `for`, `+=`, `a[i]` and `if` are used from earlier lessons.
- **Translations:** `int total = 0;` is “Create an integer variable named total and bind 0 to it.” `total += scores[i];` is “Evaluate total plus the element at index i of scores, and bind the result to total.” `return total;` is “Evaluate total and return the result.” The subgoal labels for the same lines, “Start total at 0”, “Add each score to total” and “Return total”, say what each line is for. They are shown as comments and are not translations.
- **Terms:** accumulator, seed, gatherer, stepper. Uses identity value from *Turn a range into one answer*.
- **Definitions:** a seed is the starting state before the updates. These loops return it unchanged on empty input. Use 0 for a sum or count and 1 for a product.
- **Code guarantees:** running total, “after k passes, total holds the sum of the first k elements”; empty result, “on an empty array, the method returns its seed”.
- **Register pairs:** the goal “the sum of the scores” and the summing loop; the goal “how many scores are negative” and the counting loop; an English request and the method header. A register pair links a goal to the code that meets it, with the translation as one more register beside them.

### Step 2: objectives

| ID | Objective | Strand, level | Direction, scale | Requires | Misconceptions |
| --- | --- | --- | --- | --- | --- |
| accumulate.summarize | Given a method with a loop over an array, name what it computes (a sum, a product or a count) from what each pass contributes | Plan, Summarize | Reading, whole method | visit-array.trace, range-total.summarize | Any increment counts passes |
| accumulate.analyze | Given a reduction, click its seed, update and return across the loop boundary, and give each variable its role | Plan, Analyze | Reading, connections | accumulate.summarize | The loop index taken for the accumulator |
| accumulate.trace | Given a sum, product or count loop, including one with a condition, fill in the state after the whole loop, on an empty array and on one with no matching values | Plan, Trace | Reading, block | accumulate.analyze, range-total.trace, call.trace | Reset inside the loop; return inside the loop; `=` for `+=`; no matches means no result |
| sum-of-values.translate | Move between the goal “the sum of the scores”, the loop’s line-by-line translation and the summing loop, in both directions | Language, Translate | Both, block | accumulate.analyze | The translation taken for the goal, or a subgoal label taken for a translation |
| seed.define | State what a seed is, and sort proposed seeds into right and wrong for an operation | Math, Recall | Reading, line | identity-value.define | The first element is a seed for everything |
| running-total.state | Pick or complete the invariant a reduction keeps after k passes | Math, Summarize | Reading, block | accumulate.trace | The accumulator holds the latest element |
| seed.evaluate | Refute a proposed seed or early return with a smallest breaking input, or show that none of the given inputs breaks it | Math, Evaluate | Reading, whole method | seed.define, accumulate.trace | Testing only the given example |
| accumulate.apply | Given a spec, write a whole-array reduction with the correct empty result, from faded solutions to the open spec, and name its invariant | Plan, Apply | Writing, whole method | accumulate.analyze, seed.define, running-total.state, visit-array.apply, call.apply | All of the above |
| accumulate.style | Choose between `for` and `foreach` for a reduction and say which reads better | Style, Style | Writing, block | accumulate.apply | None; not counted toward mastery |

The plan spine (Summarize, Analyze, Trace, Evaluate, Apply) is covered, accumulate.apply sits on reading objectives for the same plan, and seed.define gives the lesson a Recall rung. seed.define is built but not assessed on its own: it is a lower rung of seed.evaluate on the same object, so its evidence is the mini check in c4 and the flashcard deck. That leaves seven assessed objectives, which at about three committed items each is 21 items across the quiz and exercises.

The ledger minimums hold. The accumulator pattern has Name the parts (c1), Gloss (the guided example, p2, q13) and Compose (x5) evidence. The seed definition has Define and Sort examples evidence (c4). The running total guarantee has State (q7, q12, x6) and Justify (c3). The empty result guarantee has Break (q6, q9, x7) and Justify (q11).

### Step 3: problem-kinds per objective

| ID | Build with | Assess with |
| --- | --- | --- |
| accumulate.summarize | 13 Pick the purpose, closing the guided example | 27 Problem shape; 14 Pick the method name |
| accumulate.analyze | Token labels on the plan’s lines (28 Plan lines); 30 Roles of variables | 29 Beacon; 16 Select a subgoal’s lines; 20 Parsons |
| accumulate.trace | 7 Prediction checkpoints; 9 Before/after chunk | 9 on new data; 11 Predict the output; 12 Pick the output |
| sum-of-values.translate | The guided example’s translations read aloud; translation cloze | Register match; translation flashcard; Compose from a translation (19, stage 4) |
| seed.define | Definition box; definition cloze; example sort | Assessed through seed.evaluate |
| running-total.state | Guarantee box; guarantee to line | State the guarantee, with the answer committed before the options appear (35 Loop invariant); Prove by program |
| seed.evaluate | Erroneous worked example | 38 Counterexample; 37 Which version is correct; 45 Design tests |
| accumulate.apply | 19 Faded solution, stage 1 | 19 stages 2 to 4; 20 Parsons; 21 Spec-given; 22 Restriction variant |
| accumulate.style | Style note | 47 Preference |

### Steps 5 and 6: the guided example

Goal: total all the scores. Before: `{80, 95, 70}`. After: `245`. Held-back cases: `{}` gives 0, `{100}` gives 100.

```csharp
static int SumScores(int[] scores)
{
    int total = 0;                          // Start the total at zero
    for (int i = 0; i < scores.Length; i++) // Visit each score
    {
        total += scores[i];                 // Add the score to the total
    }
    return total;                           // Return the total
}
```

Subgoal labels are shown as comments, and each line’s translation is read aloud beside it. Four prediction checkpoints ask for `total` after each pass and for the return value. The example closes with problem-kind 13: which of four statements says what `SumScores` is for. Nothing is named yet: the example shows the behavior, and the chunks name it.

### Step 7: the run sheet

Every closed-choice item below asks for confidence.

1. **Pre-quiz, 5 items.** p1: how many times this loop body runs over a three-element array (visit-array.trace, problem-kind 10). p2: `total += scores[i]` into its translation with a chip bank (sum-of-values.translate, lower rung). p3: which of two loops still has its result after it ends (accumulate.summarize, lower rung, Recognize). p4, a prediction: `Product({2, 3, 4})` with `product` starting at 0. p5, a prediction: `SumScores` with `int total = 0;` moved inside the loop.
2. **Chunk c1, the plan’s three parts.** Defines *accumulator* and shows the accumulator pattern’s template. Mini check: token labels, marking the seed, update and return lines.
3. **Chunk c2, roles.** Defines *gatherer* and *stepper*. Mini check: a role for `total` and `i` (problem-kind 30).
4. **Chunk c3, the whole loop as one chunk.** A boxed Guarantee states the running total. Mini check: guarantee to line, linking “after 0 passes, total is 0” to the seed line and “each pass adds the next element” to the update line.
5. **Chunk c4, the seed.** A boxed Definition states what a seed is. Mini check: a cloze on the definition, then an example sort of proposed seeds (0 for a count, 1 for a product, 0 for a product, `scores[0]` for a sum).
6. **Chunk c5, second worked example: `CountNegatives`.** A count is a sum of ones under an `if`. Mini check: pick the output for `{-2, 0, 3, -1}` (problem-kind 12).
7. **Chunk c6, erroneous worked example.** A classmate’s trace with `total` reset inside the loop and an early return. Mini check: click the line that breaks each guarantee.
8. **Chunk c7, style note.** `for` against `foreach` for a reduction. Mini check: a preference with a reason (problem-kind 47).

### Step 9: the quiz, 15 items

| Item | Objective | Problem-kind | Notes |
| --- | --- | --- | --- |
| q1 | accumulate.summarize | 27 Problem shape | Opens the quiz: “total pages in a reading list” |
| q2 | accumulate.trace | 11 Predict the output | `SumOfSquares({1, 2, 3})` |
| q3 | accumulate.trace | 9 Before/after chunk | `CountNegatives` on an empty array |
| q4 | accumulate.summarize | 14 Pick the method name | A product loop |
| q5 | accumulate.analyze | 29 Beacon | The update line |
| q6 | seed.evaluate | 38 Counterexample | An input that breaks the `scores[0]` seed; “none of these” is offered |
| q7 | running-total.state | 35 Loop invariant | The student types the end of “after k passes, total holds...” before the options appear |
| q8 | sum-of-values.translate | Register match | Translation, loop, goal, English request and header for one meaning |
| q9 | seed.evaluate | 37 Which version is correct | Wrong ones seed with `scores[0]`, return inside the loop or reset inside it |
| q10 | accumulate.analyze | 16 Select a subgoal’s lines | The subgoal label “Add each item to the total” in a new method |
| q11 | accumulate.trace | 12 Pick the output | `CountAbove` with no matching values, then click the line that makes the answer 0 (Justify the empty result) |
| q12 | running-total.state | 35 Loop invariant | A product loop; distractors come from the traps |
| q13 | sum-of-values.translate | Translation flashcard | Code to translation, self-graded, with the linked reveal |
| q14 | accumulate.summarize, visit-array.trace | 10 Count executions, then 13 | A backward counting loop over an empty array: how many passes, then what it computes (interleaved prerequisite) |
| q15 | range-total.trace | 9 Before/after chunk | A product over an empty range (interleaved prerequisite) |

An item with two parts names one objective per part, and each part counts once.

### Step 10: exercises

1. x1: `Product`, fading stage 1, seed and update masked (accumulate.apply, problem-kind 19).
2. x2: `SumOfSquares`, stage 2, subgoals with before/after given (accumulate.apply, problem-kind 19).
3. x3: `CountEvens` as a Parsons problem, with a distractor block that declares the count inside the loop (accumulate.apply and accumulate.analyze, problem-kind 20).
4. x4: `TotalLength(string[] words)`, stage 3, half the subgoals given (accumulate.apply, problem-kind 19).
5. x5: `TotalPrice(double[] prices)` written from its line-by-line translation alone, stage 4, checked against the supplied runs (sum-of-values.translate, problem-kind 19).
6. x6: `CountAbove(int[] a, int limit)`, spec-given with held-back cases for empty, all above and none above, plus the invariant as a comment (accumulate.apply and running-total.state, Prove by program, problem-kind 21, flagged).
7. x7: three inputs that would expose a wrong seed or an early return in a classmate’s `Product` (seed.evaluate, problem-kind 45).
8. x8: x6 again with `foreach`, then which reads better and why; a Fold version unlocks once *Make the update an argument* is met (accumulate.style, problem-kinds 22 and 47, flagged; conditional).

### Step 4, filled in: the coverage matrix

| Objective | Guided example | Pre-quiz | Mini checks | Quiz | Exercises |
| --- | --- | --- | --- | --- | --- |
| accumulate.summarize | Closing purpose question | p3 |  | q1, q4, q14 |  |
| accumulate.analyze | Subgoal labels shown |  | c1, c2 | q5, q10 | x3 |
| accumulate.trace | 4 checkpoints | p5 | c3, c5 | q2, q3, q11 |  |
| sum-of-values.translate | Read aloud | p2 |  | q8, q13 | x5 |
| seed.define |  | p4 | c4 |  |  |
| running-total.state |  |  | c3 | q7, q12 | x6 |
| seed.evaluate |  |  | c6 | q6, q9 | x7 |
| accumulate.apply |  |  |  |  | x1 to x6 |
| accumulate.style |  |  | c7 |  | x8 |
| Prerequisites |  | p1 |  | q14, q15 |  |

Every assessed row is built before it is assessed and reaches three committed items across the quiz and exercises, in different contexts. accumulate.apply is the one objective built and assessed inside the exercises, through the fading run. Pre-quiz items and mini checks build the rows but do not count toward the bar.

## The course database

The course catalog in `content/docs/catalog/` is the source of truth for planning records: lessons, objectives, items, ledger entries (features, terms, definitions, guarantees, register pairs), examples and paths, one Markdown note per record (decided 16 Dec 2026). The Quartz build leaves the folder out. Use the [question authoring guide](../../question-design/AUTHORING.md) for authored questions. The question bodies (the nested contract, runs, answer rules, masks and placements) stay in versioned Studio JSON, and each item record in the catalog points to its Studio question by the stable question ID. The legacy practice compiler keeps its compatibility format. SQLite and a running service are unnecessary for this workflow.

Obsidian Bases provides an optional index over the catalog and over the Markdown that Studio generates. Regenerate the Studio index after editing the JSON, and keep it apart from the hand-kept catalog notes. The tables below describe the proposed record types. The exported view derives stage and links from the placement. Student attempts stay on the device.

### Proposed course records

| Record | Folder | Key fields | Links to |
| --- | --- | --- | --- |
| Lesson | `lessons/` | `id`, `title`, `chapter`, `type`, `status`, `pipeline_step`, `fixture`, `route` | The grouping it came from |
| Objective | `objectives/` | `id`, `level`, `direction`, `scale`, `assessed`, `status`; the sentence in the body | `lesson`, `object` (a tool, plan, feature, term, definition or guarantee), `requires` (objectives), `misconceptions`; `strand` is a field |
| Item | `items/` | `id`, `stage`, `status`, `fixture_ref` | `lesson`, `objective`, `problem-kind`, `misconceptions` |
| Tool | `tools/` | `id`, `name`, `category` (syntax, library call, model) | None. Where it is introduced is computed |
| Plan | `plans/` | `id` (solution-shape leaf, such as 2.1), `name`, `branch` | Parent plan |
| Problem-kind | `problem-kinds/` | `number`, `name`, `level`, `status` (agreed, proposed, flagged), `stages` allowed | `primitives` |
| Primitive | `primitives/` | `code` (P1 to P14), `beta_shape` (choice, chips, order, row, or none yet) | None |
| Misconception | `misconceptions/` | `id`, `name` | `object` (tool or plan) |
| Feature | features/ | id, name, template (the construct with its slots), translation | Tool; the lesson that introduces it is computed |
| Term | terms/ | id, word, short meaning | Definition, if it has one |
| Definition | definitions/ | id, statement, examples, non-examples | Terms it uses; definitions it is bound to (such as type and value) |
| Guarantee | guarantees/ | id, statement, type (invariant, contract, equivalence), known counterexamples | Example it is about; terms it uses |
| Example | `examples/` | `id`, `mode` (worked, reference, exercise), concept, case, role (standard or contrast), `fixture_ref` | `lesson`, `plan`, `tools` |
| Path | `paths/` | `id`, `name`, `audience` (course, section, student) | `lessons`, as an ordered list |

The 51 problem-kinds, 14 primitives and 80 plan leaves are written once from the reference package and rarely change. Lessons start as a migration of the 39 groupings in `planning-data.json`, each with `status: planned`.

All 14 record types appear below. Follow each arrow from the note that stores the link to the note it names. The two views share Lesson, Objective, Tool and Plan. A register pair belongs in the ledger of examples.

**Order and evidence**

```mermaid
flowchart TD
  Path -->|ordered| Lesson
  Item --> Lesson
  Item --> Objective
  Objective --> Lesson
  Objective -->|requires| Objective
  Item --> K["Problem-kind"]
  K --> Primitive
  Item --> Misconception
  Objective --> Misconception
  Misconception --> Tool
  Misconception --> Plan
  Objective -->|object| Tool
  Objective -->|object| Plan
  Plan -->|parent| Plan
```

**Examples and the language and math ledger**

```mermaid
flowchart TD
  Objective --> Feature
  Objective --> Term
  Objective --> Definition
  Objective --> Guarantee
  Feature --> Tool
  Term --> Definition
  Definition --> Term
  Definition -->|bound to| Definition
  Guarantee --> Term
  Guarantee --> Example
  Example --> Lesson
  Example --> Plan
  Example --> Tool
```

The prerequisite graph follows objective `requires` links. The coverage grid counts the items linked to each objective, grouped by lesson and stage.

### Three records, filled in

```yaml
# objectives/accumulate.trace.md
---
id: accumulate.trace
record: objective
lesson: "[[Which value survives the scan?]]"
object: "[[2.1 Accumulate]]"
strand: plan
level: trace
direction: reading
scale: block
assessed: true
requires: ["[[accumulate.analyze]]", "[[range-total.trace]]", "[[call.trace]]"]
misconceptions: ["[[reset-inside-loop]]", "[[return-inside-loop]]", "[[assign-not-add]]", "[[no-match-no-result]]"]
status: agreed
---
Given a sum, product or count loop, including one with a condition, fill in
the state after the whole loop, on an empty array and on one with no
matching values.
```

```yaml
# items/AGG-q3.md
---
id: AGG-q3
record: item
lesson: "[[Which value survives the scan?]]"
stage: quiz          # guided | prequiz | check | recall | quiz | exercise
objective: ["[[accumulate.trace]]"]   # one per part; a two-part item lists two
problem-kind: "[[K09 Before-after chunk]]"
misconceptions: ["[[reset-inside-loop]]"]
confidence: true
fixture_ref: flow-ch2-5-accumulation.jsx#rigorousQuiz.cards.empty-count
status: drafted     # planned | drafted | checked
---
```

```yaml
# lessons/Which value survives the scan?.md
---
id: AGG
record: lesson
title: Which value survives the scan?
chapter: 2
grouping: 2-accumulation
type: plan
status: drafting     # planned | drafting | review | released
pipeline_step: 7
fixture: content/beta/Funcs/flow-ch2-5-accumulation.jsx
---
![[Lesson objectives.base]]
![[Lesson coverage.base]]
```

The fixture path and file name above are illustrative.

### Proposed course reports

A future course compiler could join planning notes to reviewed Studio records by ID. The following reports are design targets. The current Studio publisher validates the draft and emits the two index views described below.

| Output | How it is computed | Used for |
| --- | --- | --- |
| Lesson prerequisites | Each objective's `requires`, mapped to their lessons | The course graph and the Contents map |
| Teaching orders | Topological sort of the lesson graph; cycles reported | Checking a teacher's path; suggesting orders |
| Open lessons | Lessons whose hard prerequisites are all met, for a given set of met objectives | Student paths |
| Impact of a move | Every lesson and item that depends on a lesson | Reordering or cutting lessons safely |
| Coverage grid | Items grouped by objective and stage | The step 4 gate |
| Gate results | The checks in this doc, per lesson | `pipeline_step` can only advance past a passed gate |
| First introduction of each tool | The earliest lesson in a path whose objectives name the tool | Replaces the Tool Map's first-mention rule |
| Gaps | Objectives with no items, misconceptions with no trap, problem-kinds never used, items with no fixture target | Authoring to-do lists |

### Possible additional views in Bases

- **Lesson board:** every lesson by `status` and `pipeline_step`, filterable by chapter.
- **Lesson objectives** (embedded in a lesson note): objectives where `lesson == this`.
- **Lesson coverage** (embedded in a lesson note): items where `lesson == this`, grouped by objective, with stage and problem-kind columns.
- **Problem-kind usage:** items per problem-kind, with the problem-kind's status, so flagged problem-kinds stand out.
- **Tool page** (embedded in a tool note): objectives and examples whose `object` or `tools` include `this`.

Keep prerequisite and cycle checks in the compiler so they also run without Obsidian.

### Where it lives and how it runs

Planning records go in `content/docs/catalog/`. Once the pilot works, the catalog replaces `planning-data.json`, so the plan lives in one place (decided 16 Dec 2026).

The question Studio works from the catalog (added 16 Dec 2026; details in the [Studio README](../../../../mockups/questions/README.md#the-course-catalog)):

1. **IDs come from the catalog.** `course-sync.mjs` copies lesson, objective and problem-kind IDs into Studio, which offers them as pickers, with one objective per part on two-part items.
2. **Reviewed questions are written back.** `publish.mjs --catalog content/docs/catalog` writes one note per reviewed question into `items/`: question ID, revision, stage, lesson, objective, problem-kind and level. The question body stays in the Studio JSON.
3. **IDs are checked.** A question naming a lesson, objective or problem-kind the catalog lacks, or an objective from another lesson, is not reviewed and gets no item note. The publisher also lists assessed objectives with fewer than three quiz items (exercises count toward the bar too).
4. **One name per thing.** Studio's own problem sources are now `sources` (module `sources.mjs`), so "catalog" means only `content/docs/catalog/`. Older drafts still open.

For the Obsidian index, see [the starter index](../../question-design/studio-index/) and the [Studio commands](../../../../mockups/questions/README.md). The publisher writes **Questions by skill** and **Problems and solutions** into a new folder. Place one generated index in the vault. Re-export from the draft after an edit. The current workflow requires no commit hook, note templates or installed Obsidian client.

The first page pilot is [Keep a result](keep-a-result.md). It uses the earlier range total for retrieval and brings the three acts AGG, MEAN and BEST together.

## Fitting the beta lesson book

The beta already has most of the structure this framework needs. What it lacks is a record of which objective each item is evidence for. The integration is mostly additive data on top of the existing lesson-map plan and lesson files, plus a few checks in the validators that already exist. Based on a read of `content/beta/Funcs` and `content/docs/curriculum/lesson-map` on 15 Dec 2026.

### What is already in place

| Framework piece | Where it already lives | Fit |
| --- | --- | --- |
| Course graph (big picture) | `lesson-map/planning-data.json`: 39 groupings, each with `prerequisites`, `teach`, `revisit`, `supplied`, `independent_evidence`, `quiz` and five problem seeds; checked by `validate_plan.py` | Strong. Prerequisites link whole groupings rather than objectives |
| Array accumulation | The grouping Build a result across a numeric range (identity, bounds, conditional contribution, empty range), with returns in Visit and update every intended position, Compute a summary that depends on every value, Supply the changing behavior to an available traversal, and Reuse traversal behavior on a linked collection | Matches the worked example, Which value survives the scan?, and its prerequisite Turn a range into one answer |
| Five stages and their grading | Lesson file: `fullExample`, `preQuiz`, `mainLesson`, `rigorousQuiz`, `exercises`. The pre-quiz grades a locked guess, lesson checks grade at once, the quiz grades on submit, exercises are ungraded | Same stages and timing |
| Chunks with gating checks | `mainLesson.acts[]`, one idea per act, each closed by one check and one or two recall cards | Same idea. The beta fixes three acts |
| Definitions where first needed | `reading[]` puts each definition in the paragraph that first needs it, and each translation right after its code | Same rule |
| Guided example with subgoals | `fullExample`: goals, subgoals, translations, states, execution trace, evaluation detail | Richer than the framework asks for |
| Quiz on a new program | `rigorousQuiz.transferCode` plus about 8 cards (Ch1 lessons) | Fits the 8 to 15 range |
| Fading exercises | Five problems tagged from guided labels through reduced guidance and repair to independent transfer | Fits the fading order, with free-text tags |
| Mechanical checks | `flowValidateLesson` and the `*.contract.mjs` files | The right home for coverage checks |
| Lesson tools | The manifest's `tools` per lesson; the Tool Map treats a tool's first appearance as its introduction | A tool-level dependency signal already exists |

### What is missing

1. **Objectives as data.** A lesson has one `learningTarget` string. No item says which objective it proves.
2. **Problem-kinds on items.** An item's `type` is free text ("pick the changing line"), and `kind` is a response shape. Neither maps to the 51 problem-kinds or the taxonomy levels.
3. **Response shapes.** The beta renders four shapes: `choice`, `chips`, `order` and a one-row `row`. Code selection (P5), the full state table (P6), the token bank (P4) and the rest exist only in the question builder in `mockups/questions`.
4. **Misconception tags and confidence.** Wrong options carry a `why` but no misconception tag, and no stage asks for confidence.
5. **Objective-level prerequisites.** Groupings depend on groupings, which is coarser than this framework's objective edges.

**The beta’s five parts stay as they are** (decided 16 Dec 2026): guided example, pre-check, main lesson, quiz and exercises. Each part has its own job. The example gives a general picture of what the lesson covers. The pre-check gets the pretesting effect going. The main lesson is where the objectives are taught directly, rung by rung, in as many chunks as they need.

**Confidence ratings go on every closed-choice item** (decided 16 Dec 2026), in the pre-quiz, mini checks and quiz. They also prepare for a later practice tool, where these same items return outside the lessons on a spaced-repetition schedule, with confident errors coming back soonest.

### A clean way to join them

1. **Big picture in the course database.** Migrate the 39 groupings in `planning-data.json` into lesson records, and write their objectives as objective records. The database script takes over the graph checks from `validate_plan.py`: IDs resolve, no cycles, every prerequisite is taught earlier on each path.
2. **Content stays in the lesson file.** Give every pre-quiz detail, check, recall card, quiz card and exercise an `itemId` that names its item record. Wrong choice options carry a `misconception` ID. `learningTarget` stays as the student-facing summary. These are plain data fields, so they stay JSON-compatible; the adapter must keep them, and the renderer can ignore them.
3. **Gates in the validator.** A check beside `flowValidateLesson` confirms that every `itemId` resolves and that every item record with a `fixture_ref` has its item in the fixture. The database script runs the coverage and gate checks.
4. **New problem-kinds arrive as new shapes.** Each primitive moved from the question builder into the lesson book becomes a new `kind` value, so existing lessons keep working.

Three differences between the beta and this draft are settled by the two decisions above. The beta’s three fixed acts give way to as many chunks as the objectives need. The pre-quiz is flexible per lesson, so the beta’s subgoal ordering stays where it fits. Confidence ratings are added to every closed-choice item.

## Authoring references

Use the [construct list](construct-list.md) for tools and the [solution-shape tree](../../question-design/background/solution-shape-tree/00-overview.md) for plans. [Keep a result](keep-a-result.md) is the first full page spec. The single-act example above illustrates the process for AGG in isolation. The page spec takes precedence for placement, coverage and assessment.
