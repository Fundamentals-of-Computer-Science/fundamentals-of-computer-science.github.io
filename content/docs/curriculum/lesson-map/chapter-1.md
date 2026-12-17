---
title: Booleans candidate lesson groupings
draft: true
---

# Booleans candidate lesson groupings

[Back to the map](README.md) · [Pacing and preservation review](review.md) · [Source ledger](source-coverage.md)

These are candidate boundaries, not a prescribed number of lessons. Problem seeds are proposed adaptations or combinations; exact original prompts remain in the linked source ranges. Each eventual blueprint must state domains, result behavior, mutation/preservation, supplied tools and construction requirements before its independent exercises are finalized.

<a id="1-state"></a>
## Keep track of current and saved status

**Planning ID:** 1-state · **Strand:** Data and memory · **Load signal:** Foundational

**Problem class:** Store, inspect, preserve and change a small number of statuses.

**Entry requirements:** [0-orientation](chapter-0.md#0-orientation)

**Teach here:** type and value; variable and binding; sequential state; declaration versus rebinding; evaluate before assignment; independent value copies.

**Revisit:** translation and output.

**Methods and language tools:** bool, true/false, =, variable reads, Console.WriteLine; state tables.

**Supplied tools and limits:** Console call form supplied initially; strings and function definitions are not assessed.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Save a device status, change the current value, and predict both displays. |
| Written reference | Restore a saved status after two changes. |
| Written reference | Trace copies taken at different points in a sequence. |
| Independent exercise | Repair a backup made after the original has already changed. |
| Independent exercise | Write a short sequence maintaining separate saved and current flags, then trace it. |

**Quiz focus:** After a copy and a rebind, name both stored values and explain why only one changed.

**Independent evidence:** Write declarations and updates, and explain the independent stored values in an unseen state table.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Do not merge with compound logic if that hides evaluation versus assignment. Later numeric declarations should revisit only what changes.

**Original material retained beyond the five seeds:** Variable/binding/type/value definitions; token mechanism; reading/writing distinction; all state-table and translation practice.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch1/ch1-1.md:1](../../../ch1/ch1-1.md)–5 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch1/ch1-1.md:6](../../../ch1/ch1-1.md)–9 | Data and Memory | Lead retention destination; teaching/reference |
| [ch1/ch1-1.md:10](../../../ch1/ch1-1.md)–21 | Types and Values | Lead retention destination; teaching/reference; correction: source-signatures |
| [ch1/ch1-1.md:22](../../../ch1/ch1-1.md)–35 | Booleans | Lead retention destination; teaching/reference; correction: source-signatures |
| [ch1/ch1-1.md:36](../../../ch1/ch1-1.md)–80 | Variables and Binding | Lead retention destination; teaching/reference |
| [ch1/ch1-1.md:81](../../../ch1/ch1-1.md)–110 | What Happens When Code Runs | Lead retention destination; teaching/reference |
| [ch1/ch1-1.md:111](../../../ch1/ch1-1.md)–145 | The Mechanism: What `bool flag = true;` Actually Does | Lead retention destination; teaching/reference |
| [ch1/ch1-1.md:146](../../../ch1/ch1-1.md)–171 | Rebinding Variables | Lead retention destination; teaching/reference |
| [ch1/ch1-1.md:172](../../../ch1/ch1-1.md)–232 | Reading vs Writing | Lead retention destination; teaching/reference |
| [ch1/ch1-1.md:233](../../../ch1/ch1-1.md)–267 | Two Operations, One Symbol | Lead retention destination; teaching/reference |
| [ch1/ch1-1.md:268](../../../ch1/ch1-1.md)–297 | Value Types | Lead retention destination; teaching/reference |
| [ch1/ch1-1.md:298](../../../ch1/ch1-1.md)–349 | Observing Values | Lead retention destination; teaching/reference |
| [ch1/ch1-1.md:350](../../../ch1/ch1-1.md)–353 | Review | Lead retention destination; retained practice bank |
| [ch1/ch1-1.md:354](../../../ch1/ch1-1.md)–366 | Part 1: Definitions | Lead retention destination; retained practice bank |
| [ch1/ch1-1.md:367](../../../ch1/ch1-1.md)–377 | Part 2: Translations | Lead retention destination; retained practice bank |
| [ch1/ch1-1.md:378](../../../ch1/ch1-1.md)–387 | Part 3: Writing Code | Lead retention destination; retained practice bank |
| [ch1/ch1-1.md:388](../../../ch1/ch1-1.md)–423 | Part 4: State Tables | Lead retention destination; retained practice bank |
| [ch1/index.md:1](../../../ch1/index.md)–6 | Opening context / continuation | Lead retention destination; chapter orientation/reference |
| [ch1/index.md:7](../../../ch1/index.md)–14 | Chapter 1: Booleans | Lead retention destination; chapter orientation/reference |
| [ch1/index.md:15](../../../ch1/index.md)–23 | Chapter Sections | Lead retention destination; chapter orientation/reference |

<a id="1-rules"></a>
## Decide whether a rule is satisfied

**Planning ID:** 1-rules · **Strand:** Computation · **Load signal:** Watch closely

**Problem class:** Translate a concrete acceptance rule into an expression and verify its results and evaluation path.

**Entry requirements:** [1-state](chapter-1.md#1-state)

**Teach here:** expression; unary and binary boolean operators; truth tables; equality and inequality; grouping and precedence; short-circuit evaluation.

**Revisit:** read values before binding a result.

**Methods and language tools:** !, &&, ||, ==, !=; operator signatures; truth tables and reduction.

**Supplied tools and limits:** Input values supplied as booleans; no branches, methods or structs required.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Determine whether a closed, locked door is secure. |
| Written reference | Permit access using either permission or override, and explain inclusive OR. |
| Written reference | Group several checks and identify which operands a short circuit skips. |
| Independent exercise | Write an expression that rejects conflicting settings and check every input case. |
| Independent exercise | Repair a condition whose parentheses change the rule, then identify the operands evaluated. |

**Quiz focus:** Evaluate a compound condition and identify an operand that is skipped, with the reason.

**Independent evidence:** Construct a boolean expression, verify cases and distinguish the result from the operands actually evaluated.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Simple truth-table rules and compound evaluation may need separate lessons if the novice cannot explain each step. Keep short-circuiting visible even if split.

**Original material retained beyond the five seeds:** NOT/AND/OR/equality/inequality; all truth tables; compound evaluation; short-circuit examples and review.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch1/ch1-2.md:1](../../../ch1/ch1-2.md)–5 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch1/ch1-2.md:6](../../../ch1/ch1-2.md)–11 | Computation | Lead retention destination; teaching/reference |
| [ch1/ch1-2.md:12](../../../ch1/ch1-2.md)–41 | Computation Transforms State | Lead retention destination; teaching/reference |
| [ch1/ch1-2.md:42](../../../ch1/ch1-2.md)–57 | Expressions | Lead retention destination; teaching/reference |
| [ch1/ch1-2.md:58](../../../ch1/ch1-2.md)–141 | Logical NOT | Lead retention destination; teaching/reference |
| [ch1/ch1-2.md:142](../../../ch1/ch1-2.md)–226 | Logical AND | Lead retention destination; teaching/reference |
| [ch1/ch1-2.md:227](../../../ch1/ch1-2.md)–307 | Logical OR | Lead retention destination; teaching/reference |
| [ch1/ch1-2.md:308](../../../ch1/ch1-2.md)–381 | Equality Operators | Lead retention destination; teaching/reference |
| [ch1/ch1-2.md:382](../../../ch1/ch1-2.md)–494 | Compound Expressions | Lead retention destination; teaching/reference |
| [ch1/ch1-2.md:495](../../../ch1/ch1-2.md)–542 | Short-Circuit Evaluation | Lead retention destination; teaching/reference |
| [ch1/ch1-2.md:543](../../../ch1/ch1-2.md)–546 | Review | Lead retention destination; retained practice bank |
| [ch1/ch1-2.md:547](../../../ch1/ch1-2.md)–558 | Part 1: Definitions | Lead retention destination; retained practice bank |
| [ch1/ch1-2.md:559](../../../ch1/ch1-2.md)–589 | Part 2: Truth Tables | Lead retention destination; retained practice bank |
| [ch1/ch1-2.md:590](../../../ch1/ch1-2.md)–600 | Part 3: Translations | Lead retention destination; retained practice bank |
| [ch1/ch1-2.md:601](../../../ch1/ch1-2.md)–611 | Part 4: Evaluate Expressions | Lead retention destination; retained practice bank |
| [ch1/ch1-2.md:612](../../../ch1/ch1-2.md)–635 | Part 5: Short-Circuit | Lead retention destination; retained practice bank |

**Resolve before authored examples or assessment:**

- **source-signatures:** Backward references to typed signatures are not supported by the current Chapter 0 text; similar references recur in 1.4. Introduce typed signatures where used, or explicitly add the prerequisite to orientation. Preserve the transformation examples and notation.

<a id="1-decisions"></a>
## Choose the response that fits the situation

**Planning ID:** 1-decisions · **Strand:** Control flow · **Load signal:** Watch closely

**Problem class:** Choose an action and explain which other actions are skipped.

**Entry requirements:** [1-rules](chapter-1.md#1-rules)

**Teach here:** if/else/else-if; ordered and nested alternatives; block scope; nested checks versus compound conditions.

**Revisit:** boolean evaluation and state.

**Methods and language tools:** if, else, braces; state and source-row traces; WriteLine.

**Supplied tools and limits:** Conditions and message strings may be supplied. Reading input is formalized in the next grouping.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Display accepted or rejected for a condition. |
| Written reference | Choose a priority message when several conditions could be true. |
| Written reference | Use nested checks when different failures need different messages. |
| Independent exercise | Write separate independent actions and a mutually exclusive decision for two distinct requirements. |
| Independent exercise | Repair a scope error while preserving the required output. |

**Quiz focus:** Trace a case where several tests are true, then identify whether a variable remains in scope.

**Independent evidence:** Write a decision from a behavioral description and trace chosen branches and surviving bindings.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Separate simple branch choice from nested decisions only if one guiding example cannot establish a transferable procedure. Scope needs direct assessment whichever grouping owns it.

**Original material retained beyond the five seeds:** All branch forms; scope error repair; priority/access examples; branching trace; username/password program retained for integration with input.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch1/ch1-3.md:1](../../../ch1/ch1-3.md)–5 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:6](../../../ch1/ch1-3.md)–15 | How Do Booleans Control Program Behavior? | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:16](../../../ch1/ch1-3.md)–124 | Branching with if | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:125](../../../ch1/ch1-3.md)–272 | Scope | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:273](../../../ch1/ch1-3.md)–351 | How if Executes | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:352](../../../ch1/ch1-3.md)–416 | if-else | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:417](../../../ch1/ch1-3.md)–487 | How if-else Executes | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:488](../../../ch1/ch1-3.md)–561 | if-else if-else | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:562](../../../ch1/ch1-3.md)–645 | How if-else if-else Executes | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:646](../../../ch1/ch1-3.md)–753 | Nested Conditionals | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:754](../../../ch1/ch1-3.md)–804 | Nesting vs Compound Conditions | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:1222](../../../ch1/ch1-3.md)–1225 | Review | Lead retention destination; retained practice bank |
| [ch1/ch1-3.md:1226](../../../ch1/ch1-3.md)–1238 | Part 1: Definitions | Lead retention destination; retained practice bank |
| [ch1/ch1-3.md:1239](../../../ch1/ch1-3.md)–1254 | Part 2: Translations | Lead retention destination; retained practice bank |
| [ch1/ch1-3.md:1255](../../../ch1/ch1-3.md)–1268 | Part 3: Writing Code | Lead retention destination; retained practice bank |
| [ch1/ch1-3.md:1269](../../../ch1/ch1-3.md)–1303 | Part 4: Branching Trace | Lead retention destination; retained practice bank |
| [ch1/ch1-3.md:1343](../../../ch1/ch1-3.md)–1368 | Part 6: Complete Programs | Additional use or integration; retained integration bank |

<a id="1-interaction"></a>
## Keep asking until an interaction is finished

**Planning ID:** 1-interaction · **Strand:** Control flow · **Load signal:** Watch closely

**Problem class:** Repeat a text interaction until an accepted response or stopping command arrives.

**Entry requirements:** [1-decisions](chapter-1.md#1-decisions)

**Teach here:** string input; prompt-read-compare sequence; while condition/body/recheck; progress and termination; sentinel and validation loops.

**Revisit:** conditions, branches, scope, binding and output.

**Methods and language tools:** string, ReadLine, WriteLine, ==/!=, while.

**Supplied tools and limits:** ReadLine behavior explained as an available library call; null-input recovery is outside these prompts.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Ask a yes/no question until a recognized response is entered. |
| Written reference | Read a command repeatedly until exit. |
| Written reference | Require the username before checking the password and give the appropriate failure message. |
| Independent exercise | Write the play-again loop and final goodbye message. |
| Independent exercise | Add an allowed cancellation response to a retry interaction and show that both exits terminate. |

**Quiz focus:** Trace zero and several loop passes and identify the statement that permits termination.

**Independent evidence:** Write a terminating loop and trace zero, one and several body executions with chosen inputs.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Prompt/read/compare may be a short bridge from decisions; repetition is the main new procedure. Infinite-loop diagnosis must not disappear into extra exercises.

**Original material retained beyond the five seeds:** String definitions, ReadLine/WriteLine signatures, password example, nested login, loop-until-valid, exit/play-again, infinite-loop and loop-trace exercises.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch1/ch1-3.md:805](../../../ch1/ch1-3.md)–826 | Strings for User Input | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:827](../../../ch1/ch1-3.md)–840 | Displaying Messages | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:841](../../../ch1/ch1-3.md)–880 | Reading Input | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:881](../../../ch1/ch1-3.md)–939 | Branching on Input | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:940](../../../ch1/ch1-3.md)–1013 | Loops with while | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:1014](../../../ch1/ch1-3.md)–1106 | How while Executes | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:1107](../../../ch1/ch1-3.md)–1125 | Loop-Until-Valid | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:1126](../../../ch1/ch1-3.md)–1161 | What Makes a Loop Work? | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:1162](../../../ch1/ch1-3.md)–1221 | Loop Requirements | Lead retention destination; teaching/reference |
| [ch1/ch1-3.md:1222](../../../ch1/ch1-3.md)–1225 | Review | Additional use or integration; retained practice bank |
| [ch1/ch1-3.md:1226](../../../ch1/ch1-3.md)–1238 | Part 1: Definitions | Additional use or integration; retained practice bank |
| [ch1/ch1-3.md:1239](../../../ch1/ch1-3.md)–1254 | Part 2: Translations | Additional use or integration; retained practice bank |
| [ch1/ch1-3.md:1255](../../../ch1/ch1-3.md)–1268 | Part 3: Writing Code | Additional use or integration; retained practice bank |
| [ch1/ch1-3.md:1304](../../../ch1/ch1-3.md)–1342 | Part 5: Loop Trace | Lead retention destination; retained practice bank |
| [ch1/ch1-3.md:1343](../../../ch1/ch1-3.md)–1368 | Part 6: Complete Programs | Lead retention destination; retained integration bank |

<a id="1-methods"></a>
## Give a reusable decision a name

**Planning ID:** 1-methods · **Strand:** Methods · **Load signal:** Foundational extension

**Problem class:** Package a computation or action, call it on different inputs, and use its result correctly.

**Entry requirements:** [1-interaction](chapter-1.md#1-interaction)

**Teach here:** method definition and header; parameters versus arguments; evaluate-bind-execute-return; multiple or no parameters; void and value-returning calls.

**Revisit:** expressions, branches, scope and output.

**Methods and language tools:** Ordinary methods, return, void; Not, Identity, And, Or and display methods.

**Supplied tools and limits:** Use ordinary methods. Func, Action and lambdas remain later tools.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Define a permission-check method and call it with several boolean pairs. |
| Written reference | Define a method selecting one of its inputs. |
| Written reference | Define a no-result display action and contrast its call with a value-returning method. |
| Independent exercise | Write a constant-result method and show that its input is intentionally ignored. |
| Independent exercise | Compose two already-defined checks and trace argument and return values. |

**Quiz focus:** Distinguish argument, parameter, returned result and displayed output in one short call.

**Independent evidence:** Write a declaration and body, call it, and explain parameter bindings and the returned value or effect.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Could share a lesson with operation construction only if parameter binding and call execution receive their own check first.

**Original material retained beyond the five seeds:** All method/header translations; Not/Identity/Reject/First/Always/Second; no-argument and void methods; calls and result bindings.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch1/ch1-4.md:1](../../../ch1/ch1-4.md)–13 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch1/ch1-4.md:14](../../../ch1/ch1-4.md)–39 | Type Signatures in Code | Lead retention destination; teaching/reference |
| [ch1/ch1-4.md:40](../../../ch1/ch1-4.md)–111 | Defining a Method | Lead retention destination; teaching/reference |
| [ch1/ch1-4.md:112](../../../ch1/ch1-4.md)–197 | Calling Methods | Lead retention destination; teaching/reference |
| [ch1/ch1-4.md:198](../../../ch1/ch1-4.md)–274 | Methods with Multiple Parameters | Lead retention destination; teaching/reference |
| [ch1/ch1-4.md:275](../../../ch1/ch1-4.md)–355 | Methods That Return Nothing | Lead retention destination; teaching/reference |
| [ch1/ch1-4.md:684](../../../ch1/ch1-4.md)–687 | Review | Lead retention destination; retained practice bank |
| [ch1/ch1-4.md:688](../../../ch1/ch1-4.md)–698 | Part 1: Definitions | Lead retention destination; retained practice bank |
| [ch1/ch1-4.md:699](../../../ch1/ch1-4.md)–709 | Part 2: Method Headers | Lead retention destination; retained practice bank |
| [ch1/ch1-4.md:710](../../../ch1/ch1-4.md)–720 | Part 3: Translations | Lead retention destination; retained practice bank |
| [ch1/ch1-4.md:721](../../../ch1/ch1-4.md)–731 | Part 4: Writing Code | Lead retention destination; retained practice bank |

**Resolve before authored examples or assessment:**

- **source-signatures:** Backward references to typed signatures are not supported by the current Chapter 0 text; similar references recur in 1.4. Introduce typed signatures where used, or explicitly add the prerequisite to orientation. Preserve the transformation examples and notation.

<a id="1-operations"></a>
## Build a decision from its cases

**Planning ID:** 1-operations · **Strand:** Methods · **Load signal:** Possible consolidation

**Problem class:** Implement a precisely defined boolean rule and verify every case.

**Entry requirements:** [1-methods](chapter-1.md#1-methods)

**Teach here:** derive an operation from a truth table; composition versus branching; exhaustive verification.

**Revisit:** operators, calls and return.

**Methods and language tools:** Xor, Nor, Nand, Implies, Xnor, Inhibition; ordinary methods.

**Supplied tools and limits:** Truth tables and the already-taught operators; no built-in shortcut substitutes for the construction being practiced.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Build an exactly-one decision using composition, then relate it to its truth table. |
| Written reference | Express neither-input-true with branching and with composition. |
| Written reference | Build not-both and compare the two implementation strategies. |
| Independent exercise | Implement an implication rule with both strategies. |
| Independent exercise | Implement agreement or inhibition from the supplied cases and verify the result. |

**Quiz focus:** Find a truth-table row that disproves a proposed implementation and repair its rule.

**Independent evidence:** Independently implement unfamiliar boolean behavior from cases, with equivalent behavior accepted.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Keep only if translating cases into an implementation is new enough beyond 1-methods; otherwise make this its practice/reference family, retaining all named operations.

**Original material retained beyond the five seeds:** XOR/NOR worked strategies; NAND, implication, XNOR and inhibition problems and truth tables.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch1/ch1-4.md:356](../../../ch1/ch1-4.md)–359 | Building New Operations | Lead retention destination; teaching/reference |
| [ch1/ch1-4.md:360](../../../ch1/ch1-4.md)–411 | XOR Through Composition | Lead retention destination; teaching/reference |
| [ch1/ch1-4.md:412](../../../ch1/ch1-4.md)–461 | NOR Through Branching | Lead retention destination; teaching/reference |
| [ch1/ch1-4.md:462](../../../ch1/ch1-4.md)–493 | Comparing the Strategies | Lead retention destination; teaching/reference |
| [ch1/ch1-4.md:499](../../../ch1/ch1-4.md)–502 | Practice: Implement Boolean Operations | Lead retention destination; teaching/practice |
| [ch1/ch1-4.md:503](../../../ch1/ch1-4.md)–563 | XOR with Branching | Lead retention destination; teaching/practice |
| [ch1/ch1-4.md:564](../../../ch1/ch1-4.md)–595 | NOR with Composition | Lead retention destination; teaching/practice |
| [ch1/ch1-4.md:596](../../../ch1/ch1-4.md)–639 | NAND | Lead retention destination; teaching/practice |
| [ch1/ch1-4.md:640](../../../ch1/ch1-4.md)–683 | Implication | Lead retention destination; teaching/practice |
| [ch1/ch1-4.md:684](../../../ch1/ch1-4.md)–687 | Review | Additional use or integration; retained practice bank |
| [ch1/ch1-4.md:732](../../../ch1/ch1-4.md)–771 | Part 5: Implement Operations | Lead retention destination; retained practice bank |

<a id="1-records"></a>
## Keep related status fields together

**Planning ID:** 1-records · **Strand:** Custom types · **Load signal:** Watch closely

**Problem class:** Represent related facts, compute from them and preserve originals when returning changed values.

**Entry requirements:** [1-methods](chapter-1.md#1-methods), [1-interaction](chapter-1.md#1-interaction)

**Teach here:** struct/type versus instance; fields and public access; field reads/writes; initialization; copying fields; record parameters and results.

**Revisit:** booleans, methods, input and conditions.

**Methods and language tools:** Door, Switch, Light, Permission, Lock; IsSecure, CanEnter; Make/Print-style methods.

**Supplied tools and limits:** Retain ordinary method notation. Constructors and class identity are not assumed.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Represent a Door, initialize its fields, and report security through a method. |
| Written reference | Create and display a Permission record. |
| Written reference | Construct and return a door record from a named method. |
| Independent exercise | Write a Lock program using two yes/no responses. |
| Independent exercise | Trace and then implement independent changes to an original record and its copy. |

**Quiz focus:** Predict a field change after copying a struct and distinguish the type definition from an instance.

**Independent evidence:** Define a record and an operation on it, initialize fields, and demonstrate value-copy behavior.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Field access and record-valued method construction are separate demands. Split into acts or lessons if one hides the other; do not defer structs out of Chapter 1 silently.

**Original material retained beyond the five seeds:** Door/Switch/Light/Permission/Lock; factories/predicates/display; full door program; field state tables and complete lock problem.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch1/ch1-5.md:1](../../../ch1/ch1-5.md)–31 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch1/ch1-5.md:32](../../../ch1/ch1-5.md)–118 | Defining a Struct | Lead retention destination; teaching/reference |
| [ch1/ch1-5.md:119](../../../ch1/ch1-5.md)–143 | The public Keyword | Lead retention destination; teaching/reference |
| [ch1/ch1-5.md:144](../../../ch1/ch1-5.md)–204 | Creating Objects | Lead retention destination; teaching/reference |
| [ch1/ch1-5.md:205](../../../ch1/ch1-5.md)–281 | Binding to Fields | Lead retention destination; teaching/reference |
| [ch1/ch1-5.md:282](../../../ch1/ch1-5.md)–335 | Evaluating Fields | Lead retention destination; teaching/reference |
| [ch1/ch1-5.md:336](../../../ch1/ch1-5.md)–393 | Structs Are Value Types | Lead retention destination; teaching/reference |
| [ch1/ch1-5.md:394](../../../ch1/ch1-5.md)–481 | Methods That Take Objects | Lead retention destination; teaching/reference |
| [ch1/ch1-5.md:482](../../../ch1/ch1-5.md)–572 | Methods That Return Objects | Lead retention destination; teaching/reference |
| [ch1/ch1-5.md:573](../../../ch1/ch1-5.md)–653 | Methods That Display Objects | Lead retention destination; teaching/reference |
| [ch1/ch1-5.md:654](../../../ch1/ch1-5.md)–762 | Bringing It Together | Lead retention destination; teaching/reference |
| [ch1/ch1-5.md:763](../../../ch1/ch1-5.md)–766 | Review | Lead retention destination; retained practice bank |
| [ch1/ch1-5.md:767](../../../ch1/ch1-5.md)–777 | Part 1: Definitions | Lead retention destination; retained practice bank |
| [ch1/ch1-5.md:778](../../../ch1/ch1-5.md)–790 | Part 2: Translations | Lead retention destination; retained practice bank |
| [ch1/ch1-5.md:791](../../../ch1/ch1-5.md)–802 | Part 3: Writing Code | Lead retention destination; retained practice bank |
| [ch1/ch1-5.md:803](../../../ch1/ch1-5.md)–828 | Part 4: State Tables | Lead retention destination; retained practice bank |
| [ch1/ch1-5.md:829](../../../ch1/ch1-5.md)–840 | Part 5: Complete Programs | Lead retention destination; retained practice bank |
| [ch1/ch1-5.md:841](../../../ch1/ch1-5.md)–862 | Chapter 1 Complete | Lead retention destination; chapter synthesis/reference |

