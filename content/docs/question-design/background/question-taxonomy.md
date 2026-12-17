# FunCS interactive question taxonomy

> For implementation and new content follow [From a problem to a lesson](../AUTHORING.md). This local edition includes updates to the reference snapshot.

Dec 14, 2026 · @Mark Holcomb

Open work and items to review: To-do

## Purpose and constraints

This taxonomy defines the question types for the interactive parts of the FunCS text: a guided walkthrough of an example, then short practice items. Each question type is tied to a skill level, so a lesson can build each skill on purpose.

- **Website only.** The site runs no student code and judges no free-form answers.
- **Closed-form correctness.** Every item has a deterministic answer the page can check, or one the student checks against a revealed answer.
- **Honest users.** This is ungraded practice, so self-checking is acceptable.
- **Open-form tier stays separate.** Writing full programs remains the existing model: students run code on their own computer and compare against the expected outputs we publish.

## Core model: question, answer, edge

Every item links a **question** (for example, a term) to an **answer** (its definition) through an **edge**: the internal connection the student has built between them.

- **Recognition** gives the student both ends. They only check whether the edge holds. Multiple choice, matching and true/false are recognition.
- **Recall** gives the student only the question. They must find the edge and produce the answer themselves. This is the harder test, and the stronger evidence of learning.

When an item claims to test recall, check that the answer is not visible to the student. If it is, the item tests recognition.

## Agreed levels

The Remember level is split in two. Recognize comes before Recall. This follows the revised Bloom's taxonomy (Anderson and Krathwohl), which lists recognizing and recalling under Remember. Recognize, Recall and the six base levels from Remember to Create come from their model. The tiers we add come from our own work, tested with students over six semesters: Translate, Model, Trace and Summarize under Understand, and Style and taste. Others also use some of these skills, such as code tracing (Lister et al.) and explaining code in plain English, but we find each is a distinct tier worth separating out.

| Level | Student shows they can… | Closed-form item types | How it is checked |
| --- | --- | --- | --- |
| Recognize | Verify an edge when both ends are shown | Multiple choice; match term to definition; true/false; "which of these compiles?" | Page checks the selection |
| Recall | Build the edge and produce the answer from the question alone | Short typed answer (keyword, value, name); hidden answer revealed on click, then self-graded like a flashcard | Exact match after normalization, or student self-grades |

## Levels under review

### Understand: translate (agreed)

Translation is an early, required reading skill. It comes after Recall: the student knows the tokens, and now expresses exactly what a line of code does in the book's precise language.

- **One-to-one, not compression.** Translation doesn't shorten or interpret. Every student's output for a given line should be nearly identical.
- **Not summarization.** Summarizing condenses ideas freely into the student's own words. Translation is a specific, near-deterministic operation.
- **Closed form follows from the fixed vocabulary.** Because a canonical reading exists, it can be checked by token bank or by typed answer matched against the canonical form.

Open questions:

- Resolved: yes, translation runs both ways, code into language for reading and language into code for writing.
- Resolved: yes, translation comes before tracing for each new construct, with the model step in between.

### Understand: model (agreed)

Between translation and tracing, students learn explicit models of what code computes. Tracing then means using these models to prove the result to themselves or an instructor.

Order for each new construct, replacing the usual "show examples and let students infer" approach:

1. **Syntax:** the tokens and characters.
2. **Translation:** syntax into precise English that matches the semantics, practiced until it is fast.
3. **Models:** tools for computing the semantics by hand.
   - **Evaluation model**, taught like math (expressions reduce step by step).
   - **Memory model**, diagram-based (like flow charts), covering value types and reference types.
4. **Tracing:** apply the models to code.

Closed-form items. The evaluation items are agreed; the memory items are still proposed, with more variants to come:

- **Evaluation:** pick which subexpression evaluates next; type the result of each reduction step.
- **Memory:** after a line runs, select which boxes change; match variables that refer to the same object; pick where an arrow points.

### Understand: trace (agreed)

Proposal: the student simulates execution in their head. In the core model, the question is code plus its input, the answer is the output or program state, and the edge is the student's model of how C# executes.

**Agreed: one trace format, a before/after state table whose chunk size grows.** A column per variable. The student sees the state before a chunk of code and fills in the state after it. Checked cell by cell.

1. **One line per chunk, early.** Each row is the state after a single line, so the table reads like a line-by-line trace. Used on small programs and walkthroughs.
2. **Larger chunks, later.** Show the state before line X as one row, then a segment of code (several statements, a loop, a method call). The student fills in the state after the segment. Used to ask about specific behaviors.

**Use explicit variable states.** Track declarations not yet reached separately. On paper, students mark a variable with a dash or tilde when it leaves scope. On the site, clicking a cell cycles through the states, and each is checked:

1. **A value:** the student types it.
2. **Unassigned:** a local without a value. A null reference is a distinct, assigned value.
3. **Out of scope:** shown crossed out.

Why the chunk format matters: it teaches relative state changes instead of always tracking global state.

- **Loops:** a line-numbered table breaks down for loops and needs a separate per-iteration format, which confuses students. Before/after a whole loop avoids that.
- **Method calls:** a call is a chunk with a before and after. The row shows directly whether the method changed the caller's variables or not.
- **Required case: `out` parameters, such as `int.TryParse`.** The method changes state conditionally through its arguments. Students who already read methods as before/after chunks can see this as a stateful call, rather than meeting it cold.

**Agreed: what tracing is for.** Tracing is the skill of compiling code in your head, consistently. Test it often, at small and then growing scales. Students often can't discuss code, and loose wording hides misunderstandings that turn into buggy mental models. The book therefore uses precise, consistent language for what code does. Early on, students translate code into that language explicitly; with practice, the translation becomes automatic.

**Agreed: the trace triple.** Every trace-like question has a start state, a behavior (the code), and an end state. Give two and ask for the third:

| Given | Asked for | Level | Closed-form check |
| --- | --- | --- | --- |
| Start state + behavior | End state | Understand: trace | Cell-by-cell match |
| End state + behavior | Start state (reverse trace) | Analyze | Look up the student's start state in the precomputed table; any start that produces the end counts |
| Start state + end state | Behavior | Apply or Create (usually the open-form coding task) | Higher-level versions: pick the code, plan or line change from options, checked against precomputed runs |

A common pattern: ask a forward trace question, then follow up with "now suppose the output was \_\_\_; what must the start state have been?" or "what behavior would produce this result instead?"

**Earlier proposal, also agreed:**

Trace has a grain, from smallest to largest:

1. One expression (precedence, integer division, `%`)
2. One statement (an assignment, a condition)
3. One loop iteration
4. A whole run of the program

Agreed item types, most supported first:

| Item | Recall or recognition | How it is checked |
| --- | --- | --- |
| Prediction checkpoints in the walkthrough ("what is `total` now?" before the next step is shown) | Recall | Typed value, exact match |
| Trace table: fill each variable's value per iteration, some cells pre-filled (faded) | Recall | Each cell exact match |
| Count: how many times does the body, or line N, run? | Recall | Typed integer |
| Predict the final output | Recall | Typed output, whitespace normalized |
| Pick the output from 4 options, each wrong option tied to a misconception | Recognition | Selection |

Open questions:

- Resolved: reverse tracing belongs under Analyze (see the trace triple above).
- Resolved: memory diagrams are taught in the model step, and tracing uses them.

### Understand: summarize (agreed: goals and subgoals)

Summarizing means labeling code with its goals and subgoals, as in the subgoal-labeling research. Translation answers "what does this syntax compute?" Subgoals answer "what is this code for?"

- **Same line, two readings.** `int x = 72 + 3;` translates to "create an integer variable named `x`, and set its value to the result of computing `72 + 3`." Its subgoal is "store the value."
- **Granularity varies.** A subgoal can be broad or specific. Subgoals combine to achieve a goal, and a subgoal can have its own subgoals.
- **Hierarchy example.** Goal: store a user's name and age in a `Student` object.
  1. Prompt the user for input.
  2. Retrieve input from the user.
     1. Retrieve their age.
     2. Retrieve their name.
  3. Store the values in a `Student` object (`new Student(...)`, which has its own translation).

Agreed closed-form items:

- **Pick the purpose.** Wrong options are a line-by-line narration, a too-vague label ("it loops over the array"), and a near miss that is wrong on an edge case (such as an empty array).
- **Pick the best method name.**
- Also agreed: drag subgoal labels from a bank onto chunks of code; select the lines that make up a given subgoal; put subgoals in order or nest them into a hierarchy.

**Agreed: closed vs open labels, staged.** The book's guided material uses one consistent vocabulary for goals and subgoals. In practice, students' wording doesn't need to be verbatim.

- **Closed** for plan names and top-level goals, which are the concepts meant to stick. Checkable, and the shared vocabulary repeats across lessons.
- **Open** for subgoal wording. The student writes freely, then reveals model labels and self-checks. Writing your own labels is the stronger exercise, but novices need model labels to compare against.
- **Fade over time:** pick from the library, then fill in partial labels, then write freely.

**Agreed: the ladder runs both ways.** Reading goes up from code to goal. Writing goes down: goal, then subgoals, then each subgoal's before/after behavior, then the code. The book should build this skill across courses and labs, and it doubles as a debugging script. When code fails, ask which rung broke:

1. **Decomposition:** the subgoals don't achieve the goal above them.
2. **Behavior:** the expected before/after for a subgoal is wrong.
3. **Translation:** the code doesn't do what the subgoal says.

### Apply (agreed)

Apply builds the ability to solve a problem independently. Instructors build the complete solution, every component of it, then selectively hide parts for the student to supply.

**A complete solution has these parts:** the goal (the problem), the goal's before/after states (input and output), the subgoals, each subgoal's before/after states, the code for each subgoal, and details inside the code such as types and values.

**"Blank" means any part, not only code.** Hiding types trains type inference, but other blanks may matter more, such as hiding values so students infer types from the subgoals. Choose each blank for the skill it trains.

Fading sequence for a new problem area:

| Stage | Given | Student supplies |
| --- | --- | --- |
| Guided example | Everything | Nothing |
| 1 | Goal, input/output, subgoals, some code | The chosen code blanks |
| 2 | Goal, subgoals, each subgoal's before/after | The code for each subgoal |
| 3 | Goal, input/output, half the subgoals | The other subgoals, and all code |
| 4 | Goal | Its before/after, all subgoals, all code |
| Final (open form) | The problem | Goal, subgoals, code: all of it |

Side practice, before students build subgoals themselves: give the code, the goal and its before/after. The student groups the code into subgoals, labels them, and gives each one's before/after state.

### Analyze (agreed)

Analyze means building a conceptual map of code: recognizing shapes and the concepts behind them. Line-by-line behavior can still matter here. Three kinds of shape:

| Kind of shape | Examples |
| --- | --- |
| Problem shape (from the problem statement) | "Count the passing grades" is a filter, then a count |
| Solution or plan shape (from code) | Accumulator loop, search loop, a map followed by a fold |
| Behavior or concept shape | Variable shadowing, entering and leaving scope; what `static` contributes to a design |

**Concept shapes are often implicit.** Shadowing doesn't depend on any one line. It is a behavior of the whole system that the syntax doesn't show. Translation and tracing work line by line, so recognizing these behaviors takes analysis.

Example questions from discussion:

- Reverse trace: given the code and an end state, what must the start state have been?
- Is this variable shadowing?
- Can this method be made `static`? Does it use any of the object's state? If it can't, what would have to change?

Agreed closed-form items:

- **Property plus evidence.** Ask whether a property holds ("can this be `static`?"), then have the student click the lines that prove it (the uses of instance state). Checked by set equality. The evidence step makes a yes/no question closer to recall.
- **Resolve the name.** Click the declaration that a given use of `x` refers to. Deterministic, and well suited to shadowing.
- **Scope at a line.** Check every variable that is in scope at line N.
- **Pick the shape** of a problem statement; **click the lines** that make up a plan.

Further analyze items from computing-education research, not yet reviewed:

| Idea (source) | What the student recognizes | Closed-form item |
| --- | --- | --- |
| Roles of variables (Sajaniemi) | Each variable's job: stepper, gatherer, most-wanted holder, follower, flag, fixed value | Assign each variable a role from a fixed list |
| Data dependency (program slicing) | Which earlier lines affect a value | Click every line that affects `y` at line N |
| Plan composition (Soloway; Spohrer) | Two plans merged in one loop, such as sum and count for an average | Color each line by the plan it belongs to; a line can belong to both |
| Beacons (Brooks) | The one line that signals the plan, such as a swap signaling a sort | Click the line that tells you what this code does |
| Reachability and path conditions | Lines that can never run; what input reaches a branch | Click the dead lines; pick an input that reaches line N (checked against precomputed runs) |
| Side effects and aliasing | Whether a method changes its caller's data | After this call, check every object that changed; are `a` and `b` the same object? |
| Change impact | What one edit affects | If line 3 changes to \_\_\_, which outputs change? (precomputed) |
| Loop invariants | What stays true every iteration | Pick the statement true at the top of every iteration |

Also unreviewed: **growth**, an early start on complexity. "If the array doubles, how many more times does this line run?" Typed integer or ratio, precomputed.

Agreed Dec 15: the Block Model (Schulte) is our coverage check. It crosses levels of code (single tokens, blocks, relations between blocks, whole program) with three views: the text, its execution, and its purpose. Analyze mostly covers the relations level. Every problem-kind is tagged on the grid in the Block Model coverage section of the problem-kinds doc. The check found one gap, reading a whole program's outline, now filled by the proposed problem-kind 51: given a program, build or pick its outline of methods and which calls which.

### Evaluate (agreed)

Evaluate means judging code against a standard: a spec (the goal's before/after), a set of tests, or a quality criterion from the book. Analyze describes how code is built; Evaluate decides whether it is right or good.

| Item | What the student judges | How it is checked |
| --- | --- | --- |
| Which version is correct? Four versions, each wrong one failing on one input class (empty, single item, negatives, duplicates) | Correctness for all inputs | Selection |
| Find a counterexample: give an input where this code breaks the spec | Correctness | Look up the input in the precomputed runs of reference and buggy code |
| Are these equivalent? If not, give an input that tells them apart | Equivalence | Yes/no, then precomputed lookup |
| Pick tests from a menu that catch every buggy variant | Test adequacy | Precomputed: each buggy variant against each test |
| Which bug slips past this test set? | Test adequacy | Selection |
| Diagnose on the ladder: given failing code and its subgoal tree, is the fault in the decomposition, a subgoal's behavior, or the translation into code? Then click where | Debugging | Category, then line set |
| Which version does unnecessary work, or breaks a book rule? | Quality against a named criterion | Selection |

The ladder-diagnosis item ties Evaluate to the debugging script agreed under Summarize.

### Create (agreed)

Create means combining plans to solve a problem the student hasn't seen, and making design choices. Most of it lives in the open-form tier. A few pieces can be closed form.

| Item | Form | How it is checked |
| --- | --- | --- |
| Choose and order plan cards for a new problem | Closed | Order matches an accepted set |
| Decompose: drag subproblems into a goal tree | Closed | Tree matches an accepted set; model tree revealed for self-check |
| Design tests from a menu that cover every branch or catch every buggy variant | Closed | Precomputed coverage and variant results |
| Make a design choice (instance or `static`, which collection), then click the evidence in the spec | Closed | Choice plus evidence set |
| Solve a new problem in full | Open | Student runs it against published outputs |
| Re-solve a known problem under a constraint or style rule set (see Style and taste) | Open | Outputs, plus self-check against the constraint |

### Style and taste (agreed)

Programming style is a place for students' self-expression. Most teaching is "this is how it works"; style problems let students develop taste. This is aimed at engagement and interest.

- **Introduce real practices**, such as naming conventions (camelCase vs PascalCase for methods and variables) and word choice (variables are nouns, methods are verbs).
- **Preference questions.** Show the same program in two styles and ask which the student prefers. These are not graded for correctness; the point is forming a preference.
- **Restyle exercises.** Given a goal and subgoals, write a solution under one set of style rules, then again under another.
- **Constraint challenges** on problems students have solved many times. Examples: no `if`/`else`, only `switch` expressions; use operator overloading instead of an `Add` method. These give abstraction and metaprogramming a purpose, since standard problems leave little room for creativity.
- **Possible placement:** extensions to modules or tools.
- **Tradeoff:** a much wider answer space makes manual grading harder. Judged worth it for student interest.

Agreed: the preference itself is ungraded, but rule-following can be closed form. Given a named rule set, click every line that breaks it. The constraint challenges can keep closed-form correctness by checking outputs as usual.

**Agreed: the style tournament.**

1. The student goes through a run of A-or-B style choices, competition style, picking which they prefer.
2. The site shows a few programs written with every choice they made.
3. The student works with that code: interpret it, trace it, build its goals and subgoals.

The point: styles can clash, and something that looks nicer in a couple of lines can make other code unreadable. Students see for themselves that the style they preferred isn't always the more readable one, and their ability to understand code under different styles gets tested. Known cost: many variations of the same code have to exist.

Agreed, to keep that cost down:

- **Make each style choice an independent axis** (naming convention, `if`/`else` vs `switch` expression, `for` vs `foreach`, explicit types vs `var`, early return vs single exit). Write each program once with its alternatives marked at each choice point, or apply the axes as code rewriters at build time. Then every combination is generated, not written by hand: 6 two-way axes give 64 variants from one program.
- **Compile and run every variant at build time** to confirm they all produce the same output.
- **Recheck each key.** Equivalent outputs can share behavior tests. Recompute traces, variable bindings, source selections and subgoals per implementation.
- **Experiment data.** Accuracy per style combination shows which styles students actually read best.
- **Reference:** Cristina Lopes, *Exercises in Programming Style*, which solves one problem many times under different constraints.

**Agreed: mock up first, build later.** The tournament gets mockups in the docs now. The variant generator and the site version wait until the lessons' style components.

### Still to review

Every level now has a draft, and most of it is agreed. Still to review: the memory-model items (more variants and a clearer mockup), the program-outline problem-kind (51), the style tournament mockups, the authoring proposals and the design patterns.

## Authoring principles

**Agreed: isolate one thing, vary its surroundings.** For every tool or problem shape being taught (an operator, a method, a plan), author a diverse set of problems. The thing being taught stays constant; the problems around it change. Seeing it behave the same way in different environments lets students build a general, consistent model of it.

- Write enough problems per tool or shape to cover a full guided example, training, and every fading stage.
- Make them different enough that students can't succeed by memorizing one context.

Proposed, not yet reviewed:

- **The reverse move: vary the target, hold the context.** Keep one program and swap only the thing being taught (`/` for `%`, `<` for `<=`). This shows exactly what that one thing contributes. Variation theory (Marton) calls these generalization and contrast.
- **One problem, multiple implementations.** Author a complete solution for each strategy. Each exercise is that solution plus a mask saying which parts are hidden, and each blank is tagged with the skill it trains. The fading sequence and the reading exercises (give code, ask for subgoals) all come from the same solution.

## Proposed design patterns (not yet reviewed)

- **Tag each item on three axes:** the object (a construct, a plan, or a problem shape), the direction (reading or writing), and the level.
- **Precompute over a finite input space.** Limit inputs to a small domain, run the real C# at build time, and store every trace and output. The page looks results up, so students can experiment without the site running code.
- **Tag each distractor with a misconception**, such as off-by-one or integer division. Feedback can then name the error, and results can be counted per misconception.
- **Prefer constrained input to free text.** Use token banks, dropdowns and clickable lines where the exact form matters.
- **Generate seeded variants** so a student who misses an item gets a fresh version.
- **Order within a lesson:** worked example with subgoal labels, then a faded example, a completion problem, a Parsons problem, and finally the open-form task.
