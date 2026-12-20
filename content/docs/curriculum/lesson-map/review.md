---
title: Pacing redundancy and preservation review
draft: true
---

# Pacing redundancy and preservation review

[Back to the map](README.md) · [Source ledger](source-coverage.md)

The central planning question is what useful problem family can support one clear construction, a diagnostic quiz, one or two written references, and independent work with meaningful variation. There is no lesson-count target. The datatype/strand sequence supplies continuity; it does not require equal lessons per chapter or one lesson per old section.

## Where to reshape the candidates

| Review action | Candidates | Reason |
| --- | --- | --- |
| Keep distinct unless evidence supports merging | 3-selection-sort / 3-insertion-sort | Selection and shifting have different invariants. Neither becomes independent exercise-only work before its own construction has been explained. |
| Likely split or separate acts | 4-rewiring | Head/tail operations and predecessor-based indexed operations have different boundary reasoning; keep every original mutation in the ledger. |
| Likely split or separate acts | 3-nested-records | Shared storage inside copied records and composition over nested records are both substantial. A single example may not establish both. |
| Separate evidence even if one lesson | 3-behavior-calls / 3-behavior-construction | Using an API and constructing it require different independent tasks. Combining their explanations must not combine their mastery claims. |
| Possible consolidation | 1-methods / 1-operations | Operation construction can be methods practice if header/call/return reasoning is secure and both strategies retain evidence. |
| Possible consolidation | 2-representation / 2-whole-units / 2-fractional-results | A useful quantity problem may connect representation and arithmetic naturally. Do not lose numeric limits, precision or evaluation-order checks. |
| Possible consolidation | 2-composition | Use existing numeric problems to teach helper composition; avoid a lesson that only repeats method-header syntax. |
| Possible consolidation | 3-traversal / 3-summaries | Sum/count/product are largely transfer; extrema initialization and nonempty contracts still need direct instruction. |
| Watch for hidden prerequisite | 1-rules / 1-decisions / 1-interaction | Input calls can be supplied before full method explanation, but independent calls/conditions/loop updates must use explicitly introduced forms. |
| Watch for excessive new notation | 4-recursive-lists / 4-generic-results | Overloads, expression bodies, switch patterns and type arguments should not arrive as an unexplained block of syntax. |

Load signals are qualitative design judgments, not measured workload. Do not total the number of new terms or assume a fixed duration. At blueprint review, check whether students can learn the central procedure from the proposed example, whether the references introduce a second unprepared procedure, and whether the independent task actually requires the target reasoning.

## Deliberate returns across datatypes

| Thread | Proposed sequence | What changes on the return |
| --- | --- | --- |
| Stored state | 1-state → 2-representation → 3-storage → 4-objects | Independent values become constrained numeric values, then shared array objects, then student-defined reference objects. Each return changes the copy/storage model being examined. |
| Accumulation | 2-accumulation → 3-traversal → 3-behavior-calls → 4-list-behaviors → 4-generic-results | Range counter becomes array index, configurable combiner, node progression, and finally an accumulator type distinct from the element type. |
| Search | 2-search → 3-search → 4-traversal → 4-generic-storage | First-match stopping transfers; missing-index results, Next/null and equality are the new decisions. |
| Structured data | 1-records → 2-records → 3-record-arrays → 3-nested-records → 4-objects | Related booleans, numeric computations, records in arrays, array fields and class identity deepen the model without moving structs out of the early chapters. |
| Recursion | 2-recursion → 4-recursive-lists → 4-list-behaviors → 4-generic-results | Smaller integer becomes smaller chain; helper interfaces, accumulator passing and type parameters extend the procedure. |

## Guard against repeated teaching and missing construction

- Keep the same procedure label when only the setting changes. Use those changes in practice rather than automatically adding another lesson.
- When storage or a contract changes, name that change: scalar copying versus aliasing, index progress versus Next progress, mutation versus new storage, first match versus best value, element type versus result type.
- A supplied helper may appear before students construct it. Record its contract and role. Such a call does not satisfy the later independent construction objective.
- Use familiar examples selectively. The same Door can support state, rules, methods and fields; each appearance must identify a new question and the explanation it can now omit.
- Preserve the source’s distinct selection-sort and insertion-sort procedures, recursive versus iterative work, copy/reference problems, higher-order implementations and uses, and generic type reasoning. Similar syntax alone is not grounds to consolidate them.

## Source corrections that preserve the learning objective

Retain the problem or concept while correcting the faulty premise or missing contract. These flags identify required blueprint work; they are not permission to delete the material.

| Flag and source | Finding | Proposed treatment |
| --- | --- | --- |
| **source-signatures** — [ch1/ch1-1.md:10](../../../ch1/ch1-1.md) | Backward references to typed signatures are not supported by the current Chapter 0 text; similar references recur in 1.4. | Introduce typed signatures where used, or explicitly add the prerequisite to orientation. Preserve the transformation examples and notation. |
| **function-notation** — [ch2/ch2-5.md:305](../../../ch2/ch2-5.md) | Func/Action/lambda use precedes the intended later introduction of behavior values. | Adapt Chapter 2 record functions to ordinary methods. Preserve their behavior and all original record problems; teach behavior notation in the array methods strand. |
| **empty-max** — [ch4/ch4-4.md:778](../../../ch4/ch4-4.md) | The earlier public Max throws on an empty list; the later recursive exercise returns int.MinValue at null without separating helper and public contracts. | Retain both algorithmic ideas but resolve the public contract explicitly; correct the prompt before using it as independent assessment. |
| **account-type** — [ch4/ch4-5.md:465](../../../ch4/ch4-5.md) | Earlier BankAccount.Balance is int, while later examples assume double, including inferred Map result assignment. | Choose one shared definition or an explicit conversion/change before the generic-inference examples. Preserve the examples and inference skill. |
| **index-domain** — [ch4/ch4-3.md:813](../../../ch4/ch4-3.md) | Indexed mutation examples do not establish a complete negative-index contract. | Write the accepted range and invalid-input behavior before implementing adapted examples or checking student solutions. |
| **sort-bug** — [ch3/ch3-3.md:1452](../../../ch3/ch3-3.md) | Starting selection search at outer adds a self-comparison; the shown loop is not made incorrect by that alone. | Retain as a distinguish-redundancy-from-error question or replace the alleged bug with a real one after answer verification. |
| **tail-stack** — [ch4/ch4-4.md:515](../../../ch4/ch4-4.md) | Tail-recursive shape is conflated with a runtime stack-space claim. | Teach the absence of pending combination and the iterative rewrite; do not promise runtime stack elimination. |
| **arithmetic-context** — [ch2/ch2-2.md:42](../../../ch2/ch2-2.md) | Wrapping examples need their arithmetic context and compile-time/runtime distinction made explicit. | Keep numeric limits and overflow experiments, but verify the exact source snippets and expected outcomes before migration. |
| **numeric-domains** — [ch2/ch2-4.md:218](../../../ch2/ch2-4.md) | Zero, negatives, nonempty inputs and overflow assumptions are not uniformly stated beside reusable operations. | State each operation domain and empty/zero behavior in its blueprint; do not erase boundary questions to simplify an example. |
| **generic-null** — [ch4/ch4-5.md:228](../../../ch4/ch4-5.md) | Calling Equals on a stored generic value requires a deliberate policy for null elements. | Declare a non-null element domain or teach a null-safe comparison choice; do not claim the shown body handles every possible T value without qualification. |

## What preservation does and does not establish

The planning ledger retains all source ranges and makes each destination explicit. The protected-file baseline includes the current book, prior inventory, existing beta files and historical planning documents. Validation compares those exact bytes and verifies all destinations and prerequisites.

The old 403-heading count is corrected to 406, with three newly indexed review headings in Chapter 2. No source was removed. This demonstrates why heading counts alone are insufficient: a source range can contain multiple important problems, including ones with no heading of their own.

Definitions, translation patterns, truth tables, reduction steps, state/iteration tables, memory diagrams, comparison questions, diagnostic bugs and full programs remain part of the source bank. They are not all interchangeable with code-writing exercises. Preserve the form when it supplies distinct evidence.

Labs, quizzes, projects, the older archived FunCS tree and the separate draft current tree are not comprehensively remapped here. Existing artifacts remain intact; this package covers the current book linked from the home page. A later assessment alignment pass should connect the adjacent material without presenting supplied tools as student constructions.

## Next review

Review one datatype in order. For each candidate, ask whether its five seeds require the same central procedure, whether its new demands fit one worked construction, and whether the independent task is genuinely prepared. Merge/split candidates and update their source destinations together; do not choose a target total first.

Review the original examples alongside their proposed destination before making any omission or deferral. For each accepted grouping, the next artifact is a blueprint with explicit subgoals, decisions, misconceptions, exact problem contracts, assessment evidence and the item-level source dispositions. No student prose or fixture implementation is started by this package.

## Current limits

No student timings, authored quizzes, validated answer keys, completed blueprints, implementation fixtures or release changes are claimed. Prompt-by-prompt mapping and correctness checks remain blueprint work. Retention of source ranges preserves access and responsibility; it does not prove every learning objective has adequate assessment.
