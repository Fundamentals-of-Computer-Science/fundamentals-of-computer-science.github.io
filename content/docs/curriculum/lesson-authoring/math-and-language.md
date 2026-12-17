---
title: Teaching programming as math and language
draft: true
---

# Teaching programming as math and language

Snapshot exported 16 Dec 2026 from the live doc: https://claude.ai/artifact/FBk68Eh16QpD3jAPWqnF4H . When the two disagree, the live doc wins. Companion to the [lesson authoring framework](README.md).

## The idea

Every lesson already teaches a plan (how to solve a type of problem). This doc proposes two more strands that run through every lesson, each with its own objectives, items and checks, the same way the style strand does.

**The language strand** treats code as a language a student learns to read, say and write.

- **Syntax** is form: what counts as a well-formed sentence, what the parts are called, and how they nest.
- **Semantics** is meaning: what a well-formed sentence does, said as the code’s translation in the book’s words.
- **Translation** says what code does as written, close to how it compiles and runs, in the book’s words: `total += x;` is “Evaluate total plus x, and bind the result to total.” It never names a purpose. A subgoal label (“Add each value to total”) and a goal (“the sum of the values”) say what code is for, and are not translations. Moving one meaning between registers (code, its translation, a goal in plain English, a diagram) is register work, recorded as register pairs. The math is said in C# words, not math symbols: “the sum of the values” instead of Σ, “for each value” instead of ∀. Every such phrase comes paired with an example, so students see the behavior next to the words.
- **Usage** is which of several correct forms a fluent writer picks. This is the style strand, which already exists.

**The math strand** treats a program as an argument about values.

- **Definitions** name a concept precisely, with examples and non-examples (an accumulator, an identity value, a precondition).
- **Code guarantees** are theorems about code, statements a piece of code makes true for every valid input: a function’s contract, a loop invariant, “these two forms are equivalent”, “this returns 0 on an empty list”.
- **Proofs** are programs. Writing a function that meets a contract shows that the contract can be met, and the structure of the program is the structure of the argument: a branch is case analysis, a loop with an invariant is induction, a recursive call is the inductive step.
- **Evaluation** is equational reasoning: running code by hand is rewriting it, step by step, the way you simplify an expression.

The two strands meet at the translation. The book’s precise phrasing for what code does is both a translation (language) and the statement of a code guarantee (math). That is why they belong in one framework instead of two courses.

On “proofs are programs”: for typed functional languages this is an exact correspondence (Curry and Howard). For the course’s language it is a teaching stance, not a formal result. The claim the course makes is narrower and safe: a program plus its invariant is an argument that the contract holds, and students can be asked to check each step of that argument.

## The lesson ledger

Each lesson or woven page declares a ledger of six lists before any items are written. Today a lesson names its objectives and its plan; the ledger names what it teaches as language and as math, so each entry can be tested.

| Ledger list | Strand | What an entry is | Example entry |
| --- | --- | --- | --- |
| Features | Language (syntax) | A construct the lesson introduces or extends, with its grammar | `for (int i = 0; i < n; i++) { ... }`: header with three clauses, then a body |
| Translations | Language (semantics) | The book’s literal sentence for what a feature does as written | “Create an integer variable called i and bind 0 to it. While i is less than n, execute the loop scope, then add 1 to i.” |
| Terms | Both | A word the student must use correctly | accumulator, identity value, loop invariant |
| Definitions | Math | A precise statement of a concept, with examples and non-examples | “An identity for an operation is a value that leaves every input unchanged: 0 for +, 1 for ×.” |
| Code guarantees | Math | A statement about code that is true or false for every input | “After k passes, total holds the sum of the first k values.” |
| Register pairs | Language | A pair of registers the lesson moves between | “the sum of the values” ↔ loop; English request ↔ method header |

Two rules keep the ledger small. A feature or term is listed only in the lesson that introduces it; later lessons list it under “uses” so the dependency graph can check that it was taught first. A guarantee is listed only if some item asks the student to check it, justify it or break it; a guarantee nobody tests is lesson prose, not ledger. Guarantees are optional. A lesson carries one only where a guarantee is central to what it teaches, which is usual for plan lessons. A construct lesson may carry only the language strand.

The proof column is deliberately missing. In this framing the proofs are the programs the lesson already has students build, so each Create or Apply objective names the guarantee its program establishes.

## Objectives for each strand

The strands need no new taxonomy levels. They need named objective forms at the levels that already exist, so an author can write “Gloss the for header” instead of a vague Translate objective. Each form below is tied to one ledger list.

| Objective form | Strand | Level | Ledger list | The student can... |
| --- | --- | --- | --- | --- |
| Name the parts | Syntax | Recognize | Features | label each part of a construct (header, condition, body, update) |
| Judge well-formed | Syntax | Recognize | Features | say whether a line is legal, and if not, whether the error is syntax, type or meaning |
| Recall the form | Syntax | Recall | Features | write the skeleton of a construct from memory |
| Gloss | Semantics | Translate | Translations | say a line’s translation in the book’s words |
| Compose | Syntax + semantics | Translate | Translations | write the code for a translation |
| Move registers | Translation | Translate | Register pairs | match code to its translation, a plain-English request or a diagram |
| Paraphrase | Usage | Style | Features | give an equivalent form and say which reads better (the style strand) |
| Define | Math | Recall | Definitions | state a definition, or complete one with a blank |
| Sort examples | Math | Recognize | Definitions | sort cases into examples and non-examples |
| Evaluate by rewriting | Math | Trace | (any) | rewrite an expression one step at a time to its value |
| State the guarantee | Math | Summarize | Guarantees | pick or complete the contract or invariant a piece of code meets |
| Break the guarantee | Math | Evaluate | Guarantees | find an input where a guarantee fails, or show none of the given inputs do |
| Justify a step | Math | Analyze | Guarantees | say which line establishes which part of a guarantee (the empty case, the inductive step) |
| Prove by program | Math | Create | Guarantees | write code that meets a stated guarantee, and name the invariant it keeps |

This also fills a gap the plan review found. The v1 course plan has no Recall objectives at all; the Recall rows here (Recall the form, Define) give every introduced feature and definition one.

A useful default for an author: every feature in the ledger gets Name the parts, Gloss and Compose; every definition gets Define and Sort examples; every guarantee gets at least two of State, Break and Justify. The coverage section below turns that into a check.

## Question formats the interface is missing

Most of the syntax and math forms have no natural home in the current interface. The beta renders four response shapes (choice, chips, order, row), and the agreed primitives are built around tracing state and writing plans, not around grammar, definitions or guarantees. Every format below can still be checked without running code, which the site requires.

| Format | Serves | How the student answers | How it is checked | Builds on |
| --- | --- | --- | --- | --- |
| Token labels | Name the parts | taps each token or span of a line and gives it a role from a short palette | each span has one correct role | chips, applied to code tokens |
| Bracket the phrase | Name the parts, Evaluate by rewriting | drags brackets around the subexpressions in the order they are evaluated | the bracket tree matches the parse | new; an order task drawn on code |
| Legal or not | Judge well-formed | marks each line legal or “error”; later, picks the specific error class once one is taught | one answer per line | row |
| Rewrite step | Evaluate by rewriting | picks the next rewrite of an expression from three or four candidates, repeated to the value | one correct next step each time | choice, chained |
| Translation cloze | Gloss, Compose | fills the blanks in a translation sentence, or in code, from chip banks | exact chip per blank | chips |
| Register match | Move registers | matches code, its translation, a plain-English request and a diagram for the same meaning | a fixed pairing | row |
| Example sort | Sort examples | sorts cases into “is one” and “is not one” for a definition | fixed bins | chips into two bins |
| Counterexample pick | Break the guarantee | picks the input that breaks a guarantee, or “none of these” | one correct input | choice |
| Guarantee to line | Justify a step | links each part of a guarantee to the line that establishes it | a fixed pairing | row |
| Translation flashcard | Gloss, Compose, Move registers, Define | works in either direction: sees code and produces the translation (Gloss), or sees a translation and produces the code (Compose), on their own, then reveals the answer and marks themselves right or wrong | self-graded and honest; right moves on, wrong brings up the linked reveal and puts the card back in the deck. The reveal shows both sides with the answer side dimmed. Hovering a part of either side lights the part it maps to on the other: a piece of syntax lights its words in the translation, and a phrase of the translation lights its code | new: a self-graded card with linked spans |

Four of these are new interaction shapes: token labels, bracket the phrase, guarantee to line drawn on the code itself, and the linked reveal on translation flashcards. All four can share one piece of data per item: pairs of spans that tie a part of the code to a part of the translation. Authors map the spans once, and token labels, guarantee to line and the flashcard reveal all use them. The rest reuse a shape the beta already renders with different content, so they are mostly authoring work, not interface work.

Two answer options apply across all the formats above. The first is “none of these apply” (or “zero” in a select-all), used as the real answer in some items, so that students can’t learn that whatever is shown is always broken. The second is error types, introduced in stages. The first time students take user input (in the lesson Turn an answer into a flag), they see a simple parse fail with no try/catch and learn one general class, “error”. Specific classes (syntax, type, runtime, logic) are added to the ledger later, each in the lesson where it first matters, and from then on any pick or label format can offer them as answers. That takes Legal or not from a format of its own to an option on every format.

## Worked into the Keep a result pilot

The weaving doc’s pilot page covers running totals, best-so-far and averages together. The math strand makes that page’s contrast sharper than the plan alone does: the three differ exactly in what they do with an empty list, and that difference is a definition.

**Ledger for the page**

- **Features:** a variable declared before a loop and updated inside it; `+=`; a comparison inside the loop body; integer versus floating-point division.
- **Translations:** `total += x;` is “Evaluate total plus x, and bind the result to total.” `if (x > best) best = x;` is “If x is greater than best, bind x to best.” Their subgoal labels, “Add the current value to total” and “Keep the larger value”, say what the lines are for and are not translations.
- **Terms:** accumulator, starting value, identity value, empty input, loop invariant.
- **Definitions:** identity value (0 for +, 1 for ×, `int.MinValue` for max on `int` values, though an empty input still has no winning element); mean (sum divided by count, defined only when count is at least 1).
- **Guarantees:** (1) after k passes, total is the sum of the first k values; (2) after k passes, best is at least every value seen so far, and equals one of them; (3) the sum of an empty list is 0, but its maximum and mean are undefined.
- **Register pairs:** the goal “the sum of the scores” ↔ the summing loop; the goal “the largest score” ↔ the best-so-far loop; the goal “the sum divided by the count” ↔ two accumulators and a division.

**Where each strand lands in the lesson**

| Stage | Language strand | Math strand |
| --- | --- | --- |
| Guided example | the summing loop read aloud line by line, each line with its translation | none yet; the example shows behaviour before anything is named |
| Pre-quiz | Gloss one line of a loop they have not been taught | Evaluate by rewriting a short sum |
| Chunk 1, running total | Name the parts of the accumulator pattern; translation cloze for `+=` | Define identity value; example sort (0, 1, “none”) |
| Chunk 2, best so far | Compose the comparison from its translation | State guarantee 2 as an invariant; guarantee to line |
| Chunk 3, mean | Legal or not on integer division lines | Break the guarantee “mean works on every list” (counterexample: empty list) |
| Full quiz | register match: translation, loop, English request | Justify which line handles the empty case in each of the three |
| Exercises | write each loop from a translation | Prove by program: a max that is correct on every non-empty list, with its precondition stated |

The order follows one rule: show it, then name it, then state what the code guarantees about it. Definitions arrive in the chunks after the example, never before, and guarantees are tested only after the terms they use are defined.

For a value-only maximum on nonempty integers, the first member and an integer lower bound can give equivalent answers. A winning position additionally requires a real slot and a tie policy. The [full pilot](keep-a-result.md) treats that distinction as correctness and compares two equivalent traversal forms for style. It follows the plan order of sum, mean and first maximum.

## Changes to the framework and the database

The strands fit the existing framework as one new field, four new record types and three coverage checks.

- **Objective record:** add a `strand` field (plan, language, math or style) and a `ledger` link to the feature, definition or guarantee the objective is about.
- **New record types:** Feature (with its grammar and translation), Term, Definition (with examples and non-examples) and Guarantee (with the code it is about and its known counterexamples). Each is a Markdown note named by its full name, like the other record types.
- **Dependencies:** a lesson that uses a feature, term or definition requires the lesson that introduces it. This adds edges the v1 plan cannot see today, because its prerequisites are only between objectives.
- **Coverage checks:** every introduced feature has Name the parts, Gloss and Compose evidence; every definition has Define and Sort examples evidence; every guarantee has at least two of State, Break and Justify. The script that already computes coverage can run these.
- **Lesson text:** each chunk’s definitions are written as a boxed Definition, and each tested guarantee as a boxed Guarantee, so the page itself looks like a math text where it is doing math.
- **Prove by program has two forms.** In exercises, students write the program and its invariant on their own, then run the inputs and expected outputs the page supplies to check their work. In quizzes, they pick the invariant or contract from options. The picking form must make students retrieve the idea, not recognize the question. Ways to do that: have them commit to an answer before the options appear, draw the distractors from the plan’s traps, make the options differ only in the deciding detail, and ask about the same invariant in more than one way across the deck.

## Open questions

- Should the grammar be shown as a grammar (a small BNF-like form per feature), or only through examples and token labels?
  - Decided (16 Dec 2026): grammar cards whenever a lesson introduces syntax, after comparing both in the mockups. A grammar usually fails because it arrives as one big page, so the cards work like this:
    - **Grammar cards in an overlay.** Clicking any construct in a code block opens a small card with its rule, its parts named the same way token labels name them, one filled-in example, and a link to the lesson that introduced it.
    - **Templates instead of BNF symbols.** Show a rule as the construct itself with colored slots, such as `for ( start ; condition ; update ) body`, where each slot is a hover target.
    - **A grammar that grows.** The overlay lists only the features taught so far, so a student’s grammar is never longer than their course.
