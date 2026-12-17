---
title: Proposed lesson structure and source preservation
draft: true
---

# Proposed lesson structure and source preservation

This is a proposed structure for discussion, organized by the current book’s datatypes and recurring programming strands. There is **no target number of lessons or sections**. A named grouping may become a lesson, an act within a lesson, or a practice/reference family after review.

Each grouping starts from useful work: a central problem class, concepts and methods it needs, one guiding example, two written-reference seeds and two independent-exercise seeds. A short quiz targets the new reasoning. The five seeds test whether a grouping is coherent; they do not replace or cap the original exercise bank.

The current source and existing beta remain intact. The older compressed map, historical ADR and approved gates are unchanged. This proposal does not inherit their three-lessons-per-chapter cap, relocate structs out of the early chapters, or silently make generics optional.

Planning snapshot: 1 November 2026. Task: TASK-70.1. Lesson IDs are stable proposal references, not routes, production fixtures or approved lesson numbers.

## Read the package

- [Pacing and preservation review](review.md): pressure points, merge/split possibilities, deliberate returns and source corrections.
- [Source coverage ledger](source-coverage.md): exact source ranges and the candidate responsible for retaining them.
- [Structured planning data](planning-data.json): concepts, methods, prerequisites, problem seeds and coverage mappings.
- [Original detailed book inventory](../current-book-outline.md): the preceding source decomposition.

## How to read a grouping

**Teach** identifies the new learning demand. **Revisit** identifies knowledge already established. **Supplied** says which code/tools can be used without claiming the student constructed them. **Independent evidence** identifies what the student must produce. Prerequisites name actual entry requirements; the display order retains the source’s datatype/strand progression without pretending every earlier lesson is a logical prerequisite.

Use the boundary question to reshape the proposal. A new setting alone normally supplies an exercise. A different storage mechanism, invariant, output/mutation contract or construction responsibility may justify another explanation. Do not use equal table size or a fixed chapter quota to settle that decision.

## Orientation

[Open detailed groupings](chapter-0.md)

| Candidate grouping | Strand | Main new demand | Boundary pressure |
| --- | --- | --- | --- |
| [0-orientation](chapter-0.md#0-orientation) — Read a small program and use the practice cycle | Orientation | data and computation; inputs and outputs; code-to-English translation | Orientation plus practice |

## Booleans

[Open detailed groupings](chapter-1.md)

| Candidate grouping | Strand | Main new demand | Boundary pressure |
| --- | --- | --- | --- |
| [1-state](chapter-1.md#1-state) — Keep track of current and saved status | Data and memory | type and value; variable and binding; sequential state | Foundational |
| [1-rules](chapter-1.md#1-rules) — Decide whether a rule is satisfied | Computation | expression; unary and binary boolean operators; truth tables | Watch closely |
| [1-decisions](chapter-1.md#1-decisions) — Choose the response that fits the situation | Control flow | if/else/else-if; ordered and nested alternatives; block scope | Watch closely |
| [1-interaction](chapter-1.md#1-interaction) — Keep asking until an interaction is finished | Control flow | string input; prompt-read-compare sequence; while condition/body/recheck | Watch closely |
| [1-methods](chapter-1.md#1-methods) — Give a reusable decision a name | Methods | method definition and header; parameters versus arguments; evaluate-bind-execute-return | Foundational extension |
| [1-operations](chapter-1.md#1-operations) — Build a decision from its cases | Methods | derive an operation from a truth table; composition versus branching; exhaustive verification | Possible consolidation |
| [1-records](chapter-1.md#1-records) — Keep related status fields together | Custom types | struct/type versus instance; fields and public access; field reads/writes | Watch closely |

## Integers and doubles

[Open detailed groupings](chapter-2.md)

| Candidate grouping | Strand | Main new demand | Boundary pressure |
| --- | --- | --- | --- |
| [2-representation](chapter-2.md#2-representation) — Choose a useful numeric representation | Data and memory | int range and 32-bit representation; double approximation and precision; type-compatible assignments | Possible consolidation |
| [2-whole-units](chapter-2.md#2-whole-units) — Compute whole units and what remains | Computation | numeric arithmetic; integer division and truncation; remainder | Coherent with a boundary check |
| [2-fractional-results](chapter-2.md#2-fractional-results) — Keep the fractional part of a calculation | Computation | double division; promotion; cast before computation | Watch closely |
| [2-classification](chapter-2.md#2-classification) — Classify a number and request an acceptable input | Control flow | ordered numeric ranges; switch expressions and patterns; value-producing mapping versus actions | Watch closely |
| [2-accumulation](chapter-2.md#2-accumulation) — Build a result across a numeric range | Control flow | counting bounds; accumulator identity; conditional contribution | Coherent with transfer |
| [2-search](chapter-2.md#2-search) — Stop when the first satisfactory value is found | Control flow | search state; found versus exhausted exit; preserve the answer at termination | Possible consolidation |
| [2-digits](chapter-2.md#2-digits) — Process an integer one digit at a time | Control flow | extract a digit; remove a digit; progress over a shrinking representation | Coherent with composition |
| [2-composition](chapter-2.md#2-composition) — Build a larger numeric result from named computations | Methods | multi-statement numeric methods; caller/local state trace; compose helper results | Possible consolidation |
| [2-recursion](chapter-2.md#2-recursion) — Compute from the answer for a smaller input | Methods | base case; recursive case; smaller-input progress | New mechanism |
| [2-records](chapter-2.md#2-records) — Represent and compute with a numeric record | Custom types | mixed-field records; arithmetic on fields; numeric factories and transformed values | Watch closely |

## Arrays

[Open detailed groupings](chapter-3.md)

| Candidate grouping | Strand | Main new demand | Boundary pressure |
| --- | --- | --- | --- |
| [3-storage](chapter-3.md#3-storage) — Distinguish shared array storage from separate data | Data and memory | array allocation and element type; zero-based indices; fixed length/defaults | New mechanism |
| [3-traversal](chapter-3.md#3-traversal) — Visit and update every intended position | Basic computation | index-based forward/backward traversal; boundary and access relationship; in-place updates | Coherent with transfer |
| [3-summaries](chapter-3.md#3-summaries) — Compute a summary that depends on every value | Problem solving | array summaries; candidate initialization from actual data; extrema versus arithmetic accumulator seeds | Possible consolidation |
| [3-search](chapter-3.md#3-search) — Find a matching position or settle an any or all question | Problem solving | found-index sentinel; index versus value of best candidate; early termination | Watch closely |
| [3-results](chapter-3.md#3-results) — Build a result array while preserving its source | Problem solving | result-size determination; source/destination indices; new storage | Watch closely |
| [3-selection-sort](chapter-3.md#3-selection-sort) — Put the next smallest value into place | Problem solving | sorted prefix and remaining suffix; nested traversal; candidate index | New invariant |
| [3-insertion-sort](chapter-3.md#3-insertion-sort) — Insert the next value into an ordered region | Problem solving | ordered prefix; save the pending value; shift without loss | New invariant |
| [3-method-contracts](chapter-3.md#3-method-contracts) — Make collection effects explicit in a method | Methods | array parameter/reference copy; read versus mutate versus return-new contracts; for loop translation | Possible consolidation |
| [3-behavior-calls](chapter-3.md#3-behavior-calls) — Supply the changing behavior to an available traversal | Methods | behavior as an argument; Func/Action shapes; predicates/transforms/actions/combiners | Watch closely |
| [3-behavior-construction](chapter-3.md#3-behavior-construction) — Turn a repeated traversal into a reusable tool | Methods | separate traversal mechanics from supplied behavior; invoke callbacks; preserve allocation/order/accumulator contracts | Watch closely |
| [3-record-arrays](chapter-3.md#3-record-arrays) — Keep each item together while processing a collection | Complex data | parallel-array failure; arrays of structs; two-level access | Watch closely |
| [3-nested-records](chapter-3.md#3-nested-records) — Compute across collections stored inside records | Complex data | array fields inside structs; shallow copying of reference fields; nested access | New combination |

## Classes and linked lists

[Open detailed groupings](chapter-4.md)

| Candidate grouping | Strand | Main new demand | Boundary pressure |
| --- | --- | --- | --- |
| [4-objects](chapter-4.md#4-objects) — Create reference objects with an initial state | Data and memory | class versus struct; new and constructor; this in initialization | New representation |
| [4-chains](chapter-4.md#4-chains) — Connect objects into a sequence | Data and memory | self-referential nodes; nullable next references; null termination | New mechanism |
| [4-behavior](chapter-4.md#4-behavior) — Let an object expose operations on its state | Basic computation | instance receiver and this; value-returning versus mutating methods; interaction between two receivers | Watch closely |
| [4-traversal](chapter-4.md#4-traversal) — Read a chain through a list interface | Problem solving | current-reference traversal; empty-chain stopping; wrapper with private head | Coherent with transfer |
| [4-rewiring](chapter-4.md#4-rewiring) — Change a chain without losing its remaining contents | Problem solving | head replacement; predecessor location; preserve successor before rewiring | Watch closely |
| [4-recursive-lists](chapter-4.md#4-recursive-lists) — Compute from the smaller rest of a chain | Higher-order methods | recursive data decomposition; public entry/private helper; overload resolution | Watch closely |
| [4-list-behaviors](chapter-4.md#4-list-behaviors) — Reuse traversal behavior on a linked collection | Higher-order methods | list-returning behavior tools; preserve chain order in results; recursive accumulator Fold | Watch closely |
| [4-generic-storage](chapter-4.md#4-generic-storage) — Use one collection structure for different element types | Generics | class type parameters; concrete type arguments; type-independent versus type-dependent operations | New abstraction |
| [4-generic-results](chapter-4.md#4-generic-results) — Separate the type stored from the result produced | Generics | method type parameters; element versus result/accumulator type; generic behavior shapes | Watch closely |

## Preservation rule

All original source ranges remain retained in this proposal, including named examples, definitions, translation tasks, diagrams, review questions and complete programs. Unselected source problems stay attached to a named grouping as a reference/practice bank. Any later move to enrichment, deferral or omission must identify the exact item and reason; it is not implied by a merge or a shorter worked example.

The corrected index contains **406 headings across 26 files**. The earlier 403-heading index missed three Chapter 2 review headings because of a nested Markdown code fence. Their text was always present in the original source; the new ledger names and maps them explicitly.

Every source line is assigned to a nonoverlapping range. This is a retention/destination check, **not proof of sufficient teaching or assessment**. Before prose is written, each selected lesson still needs its procedure/subgoal blueprint, exact task contracts, item-level exercise assignment and checked answers. See the [review](review.md) for the current limits.

## Working with these files

Edit `planning-data.json` to revise groupings or range destinations, then run `python3 docs/curriculum/lesson-map/render_plan.py` from the content directory. Run `python3 docs/curriculum/lesson-map/validate_plan.py` to check links, references, coverage and preservation. Generated Markdown is a readable projection of the planning data. Source line references belong to the recorded hashes and must be refreshed if the book changes.
