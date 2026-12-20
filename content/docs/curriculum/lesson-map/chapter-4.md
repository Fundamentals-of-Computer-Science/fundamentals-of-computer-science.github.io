---
title: Classes and linked lists candidate lesson groupings
draft: true
---

# Classes and linked lists candidate lesson groupings

[Back to the map](README.md) · [Pacing and preservation review](review.md) · [Source ledger](source-coverage.md)

These are candidate boundaries, not a prescribed number of lessons. Problem seeds are proposed adaptations or combinations; exact original prompts remain in the linked source ranges. Each eventual blueprint must state domains, result behavior, mutation/preservation, supplied tools and construction requirements before its independent exercises are finalized.

<a id="4-objects"></a>
## Create reference objects with an initial state

**Planning ID:** 4-objects · **Strand:** Data and memory · **Load signal:** New representation

**Problem class:** Create an initialized object and distinguish changing that object from changing a reference to it.

**Entry requirements:** [3-storage](chapter-3.md#3-storage), [2-records](chapter-2.md#2-records)

**Teach here:** class versus struct; new and constructor; this in initialization; reference identity; public/private class boundary.

**Revisit:** records, field access, array references and aliases.

**Methods and language tools:** Rectangle, Point, BankAccount, Vault, Student classes; constructors; member accessibility.

**Supplied tools and limits:** No inheritance or full object-oriented design unit added. Instance behavior is examined after object/reference storage.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Create a Rectangle with a constructor and inspect its fields. |
| Written reference | Compare Point class aliasing with the earlier Point struct copy. |
| Written reference | Check which Vault members outside code may access. |
| Independent exercise | Define a Student class and initialize its fields through a constructor. |
| Independent exercise | Trace mutation and rebinding through two references to one object. |

**Quiz focus:** Explain how many objects a constructor and a later reference assignment create.

**Independent evidence:** Define a class/constructor and explain object identity, initialization and access boundaries.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Constructor syntax can accompany identity; full encapsulated behavior belongs later. Keep public/private checks without claiming methods are already independently constructed.

**Original material retained beyond the five seeds:** Class/struct comparison, Rectangle/Point constructor examples, BankAccount/Vault access, copy/alias predictions and class-boundary review.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch4/ch4-1.md:1](../../../ch4/ch4-1.md)–5 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch4/ch4-1.md:6](../../../ch4/ch4-1.md)–18 | Data and Memory | Lead retention destination; teaching/reference |
| [ch4/ch4-1.md:19](../../../ch4/ch4-1.md)–49 | Classes | Lead retention destination; teaching/reference |
| [ch4/ch4-1.md:50](../../../ch4/ch4-1.md)–114 | Creating Objects with new | Lead retention destination; teaching/reference |
| [ch4/ch4-1.md:115](../../../ch4/ch4-1.md)–224 | Constructors | Lead retention destination; teaching/reference |
| [ch4/ch4-1.md:225](../../../ch4/ch4-1.md)–306 | Copying: Reference Semantics | Lead retention destination; teaching/reference |
| [ch4/ch4-1.md:307](../../../ch4/ch4-1.md)–395 | The Class Boundary | Lead retention destination; teaching/reference |
| [ch4/ch4-1.md:396](../../../ch4/ch4-1.md)–413 | What a Class Contains | Lead retention destination; teaching/reference |
| [ch4/ch4-1.md:845](../../../ch4/ch4-1.md)–848 | Review | Lead retention destination; retained practice bank |
| [ch4/ch4-1.md:849](../../../ch4/ch4-1.md)–864 | Part 1: Definitions | Lead retention destination; retained practice bank |
| [ch4/ch4-1.md:865](../../../ch4/ch4-1.md)–889 | Part 2: Translations | Lead retention destination; retained practice bank |
| [ch4/ch4-1.md:890](../../../ch4/ch4-1.md)–901 | Part 3: Writing Code | Lead retention destination; retained practice bank |
| [ch4/ch4-1.md:939](../../../ch4/ch4-1.md)–962 | Part 7: The Class Boundary | Lead retention destination; retained practice bank |
| [ch4/index.md:1](../../../ch4/index.md)–6 | Opening context / continuation | Lead retention destination; chapter orientation/reference |
| [ch4/index.md:7](../../../ch4/index.md)–12 | Chapter 4: Classes and Linked Lists | Lead retention destination; chapter orientation/reference |
| [ch4/index.md:13](../../../ch4/index.md)–21 | Chapter Sections | Lead retention destination; chapter orientation/reference |

<a id="4-chains"></a>
## Connect objects into a sequence

**Planning ID:** 4-chains · **Strand:** Data and memory · **Load signal:** New mechanism

**Problem class:** Build a sequence by wiring references and explain exactly which objects and links exist.

**Entry requirements:** [4-objects](chapter-4.md#4-objects)

**Teach here:** self-referential nodes; nullable next references; null termination; chains versus cycles; node identity and aliases.

**Revisit:** constructors, fields and references.

**Methods and language tools:** LinkedListNode, Song, Task, Waypoint; Value/Next; nullable reference notation.

**Supplied tools and limits:** Traversal is previewed as a use, not required for initial chain construction. No cycle-detection algorithm is added.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Connect three songs or integer nodes in order. |
| Written reference | Describe a Task node and its initially null successor. |
| Written reference | Draw aliases to a middle node and predict a field change. |
| Independent exercise | Define and connect two Waypoints. |
| Independent exercise | Diagnose an accidental cycle and repair a link in the memory diagram. |

**Quiz focus:** Distinguish a null-terminated chain from a cycle and count objects separately from reference variables.

**Independent evidence:** Construct a chain and diagram aliases, null and cycles, distinguishing variables from objects.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Memory diagrams and object counts are central. Array/list suitability should remain a reasoning problem, not an unearned performance theorem.

**Original material retained beyond the five seeds:** All node types, two/three-node construction, cycle example, alias/Next replacement traces, arrays-versus-lists comparison and student-ID structure choice.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch4/ch4-1.md:414](../../../ch4/ch4-1.md)–481 | Linked Lists | Lead retention destination; teaching/reference |
| [ch4/ch4-1.md:482](../../../ch4/ch4-1.md)–587 | Building a Node | Lead retention destination; teaching/reference |
| [ch4/ch4-1.md:588](../../../ch4/ch4-1.md)–749 | Building a Chain | Lead retention destination; teaching/reference |
| [ch4/ch4-1.md:750](../../../ch4/ch4-1.md)–831 | Copying Linked List Nodes | Lead retention destination; teaching/reference |
| [ch4/ch4-1.md:832](../../../ch4/ch4-1.md)–844 | Arrays vs Linked Lists | Lead retention destination; teaching/reference |
| [ch4/ch4-1.md:845](../../../ch4/ch4-1.md)–848 | Review | Additional use or integration; retained practice bank |
| [ch4/ch4-1.md:849](../../../ch4/ch4-1.md)–864 | Part 1: Definitions | Additional use or integration; retained practice bank |
| [ch4/ch4-1.md:865](../../../ch4/ch4-1.md)–889 | Part 2: Translations | Additional use or integration; retained practice bank |
| [ch4/ch4-1.md:890](../../../ch4/ch4-1.md)–901 | Part 3: Writing Code | Additional use or integration; retained practice bank |
| [ch4/ch4-1.md:902](../../../ch4/ch4-1.md)–916 | Part 4: Memory Diagrams | Lead retention destination; retained practice bank |
| [ch4/ch4-1.md:917](../../../ch4/ch4-1.md)–934 | Part 5: Predict the State | Lead retention destination; retained practice bank |
| [ch4/ch4-1.md:935](../../../ch4/ch4-1.md)–938 | Part 6: Struct vs Class | Lead retention destination; retained practice bank |
| [ch4/ch4-1.md:963](../../../ch4/ch4-1.md)–982 | Part 8: Arrays vs Linked Lists | Lead retention destination; retained practice bank |

<a id="4-behavior"></a>
## Let an object expose operations on its state

**Planning ID:** 4-behavior · **Strand:** Basic computation · **Load signal:** Watch closely

**Problem class:** Read or change object state through a method/property and track which receiver is affected.

**Entry requirements:** [4-objects](chapter-4.md#4-objects), [1-methods](chapter-1.md#1-methods), [2-records](chapter-2.md#2-records)

**Teach here:** instance receiver and this; value-returning versus mutating methods; interaction between two receivers; private state and read-only properties.

**Revisit:** ordinary methods, constructors, conditions and aliasing.

**Methods and language tools:** Area/Perimeter/IsSquare/Diagonal/ScaleUp; Counter; BankAccount Deposit/Withdraw/Transfer/Balance; Circle; Scoreboard; HasNext; string operations.

**Supplied tools and limits:** Math.Sqrt/PI and string operations are supporting calls with explained signatures. They do not imply a new mathematics/string-algorithms lesson.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Give a Counter methods and a read-only Count property. |
| Written reference | Move Rectangle calculations into instance methods. |
| Written reference | Trace a transfer between two BankAccounts and identify this and other. |
| Independent exercise | Construct a Circle with area, radius access and scaling. |
| Independent exercise | Write/trace a Scoreboard transfer and check outside access restrictions. |

**Quiz focus:** Identify this and other during a transfer, then decide whether an outside write to a read-only property is allowed.

**Independent evidence:** Write an instance operation, identify its receiver, and demonstrate the allowed public reads and mutations.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Receiver reasoning, interactions and controlled access are substantial. Split behavior from encapsulation if needed; retain string/property-versus-method recognition as supporting practice.

**Original material retained beyond the five seeds:** All Rectangle, Counter, BankAccount, Circle and Scoreboard work; this traces; properties; string dot operations; HasNext; accessibility review.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch4/ch4-2.md:1](../../../ch4/ch4-2.md)–5 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch4/ch4-2.md:6](../../../ch4/ch4-2.md)–36 | Basic Computation | Lead retention destination; teaching/reference |
| [ch4/ch4-2.md:37](../../../ch4/ch4-2.md)–123 | From Standalone Functions to Methods | Lead retention destination; teaching/reference |
| [ch4/ch4-2.md:124](../../../ch4/ch4-2.md)–216 | Methods That Return Values | Lead retention destination; teaching/reference |
| [ch4/ch4-2.md:217](../../../ch4/ch4-2.md)–416 | Void Methods | Lead retention destination; teaching/reference |
| [ch4/ch4-2.md:417](../../../ch4/ch4-2.md)–552 | Tracing `this` with Two Objects | Lead retention destination; teaching/reference |
| [ch4/ch4-2.md:553](../../../ch4/ch4-2.md)–600 | The Dot Operator | Lead retention destination; teaching/reference |
| [ch4/ch4-2.md:601](../../../ch4/ch4-2.md)–742 | Properties | Lead retention destination; teaching/reference |
| [ch4/ch4-2.md:743](../../../ch4/ch4-2.md)–783 | Methods on LinkedListNode | Lead retention destination; teaching/reference |
| [ch4/ch4-2.md:784](../../../ch4/ch4-2.md)–787 | Review | Lead retention destination; retained practice bank |
| [ch4/ch4-2.md:788](../../../ch4/ch4-2.md)–797 | Part 1: Definitions | Lead retention destination; retained practice bank |
| [ch4/ch4-2.md:798](../../../ch4/ch4-2.md)–815 | Part 2: Translations | Lead retention destination; retained practice bank |
| [ch4/ch4-2.md:816](../../../ch4/ch4-2.md)–825 | Part 3: Writing Code | Lead retention destination; retained practice bank |
| [ch4/ch4-2.md:826](../../../ch4/ch4-2.md)–882 | Part 4: Tracing `this` | Lead retention destination; retained practice bank |
| [ch4/ch4-2.md:883](../../../ch4/ch4-2.md)–896 | Part 5: Compile or Error | Lead retention destination; retained practice bank |
| [ch4/ch4-2.md:897](../../../ch4/ch4-2.md)–916 | Part 6: Concept Connections | Lead retention destination; retained practice bank |

**Resolve before authored examples or assessment:**

- **account-type:** Earlier BankAccount.Balance is int, while later examples assume double, including inferred Map result assignment. Choose one shared definition or an explicit conversion/change before the generic-inference examples. Preserve the examples and inference skill.

<a id="4-traversal"></a>
## Read a chain through a list interface

**Planning ID:** 4-traversal · **Strand:** Problem solving · **Load signal:** Coherent with transfer

**Problem class:** Follow links to compute a result without exposing or damaging the chain.

**Entry requirements:** [4-chains](chapter-4.md#4-chains), [4-behavior](chapter-4.md#4-behavior), [3-search](chapter-3.md#3-search)

**Teach here:** current-reference traversal; empty-chain stopping; wrapper with private head; natural empty results versus invalid extrema; early-return search.

**Revisit:** array accumulation/search, class methods and null.

**Methods and language tools:** LinkedList wrapper; Display, Count, Sum, Max, Min, Contains, CountAbove; InvalidOperationException.

**Supplied tools and limits:** A minimal wrapper with constructor and Prepend is supplied for creating test lists here. Students implement Prepend in the next grouping; its use does not count as construction.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Display and total a chain through a wrapper with private head. |
| Written reference | Count nodes satisfying a threshold. |
| Written reference | Find a minimum with an explicit empty-list exception. |
| Independent exercise | Construct Contains and count visited nodes for present and absent targets. |
| Independent exercise | Repair a traversal that skips the head, misses the tail or dereferences null. |

**Quiz focus:** Explain why checking current.Next can miss a node or fail on an empty list.

**Independent evidence:** Write a chain traversal and wrapper operation, preserving head and satisfying the declared empty-input contract.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Accumulation/search are familiar; changing progression from an index to Next and explaining the wrapper are new. Preserve standalone traversal before wrapper methods.

**Original material retained beyond the five seeds:** Standalone sum/count/max/min/threshold problems, wrapper, Display/Count/Sum, throw/Max/Min, Contains visits, encapsulation and traversal bug repairs.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch4/ch4-3.md:1](../../../ch4/ch4-3.md)–5 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch4/ch4-3.md:6](../../../ch4/ch4-3.md)–16 | Problem Solving with Linked Lists | Lead retention destination; teaching/reference |
| [ch4/ch4-3.md:17](../../../ch4/ch4-3.md)–137 | The Traversal Pattern | Lead retention destination; teaching/reference |
| [ch4/ch4-3.md:138](../../../ch4/ch4-3.md)–299 | Standalone Traversal Problems | Lead retention destination; teaching/reference |
| [ch4/ch4-3.md:300](../../../ch4/ch4-3.md)–334 | The LinkedList Wrapper Class | Lead retention destination; teaching/reference |
| [ch4/ch4-3.md:335](../../../ch4/ch4-3.md)–429 | Prepend | Additional use or integration; construction; supplied for earlier wrapper use |
| [ch4/ch4-3.md:430](../../../ch4/ch4-3.md)–507 | Display and Count | Lead retention destination; teaching/reference |
| [ch4/ch4-3.md:508](../../../ch4/ch4-3.md)–581 | Throwing for Invalid State | Lead retention destination; teaching/reference |
| [ch4/ch4-3.md:582](../../../ch4/ch4-3.md)–641 | Contains | Lead retention destination; teaching/reference |
| [ch4/ch4-3.md:793](../../../ch4/ch4-3.md)–812 | Why Encapsulation Matters | Lead retention destination; representation rationale |
| [ch4/ch4-3.md:984](../../../ch4/ch4-3.md)–1040 | Building a Complete Program | Additional use or integration; retained integration/reference |
| [ch4/ch4-3.md:1041](../../../ch4/ch4-3.md)–1233 | The Full LinkedList Class | Additional use or integration; retained integration/reference |
| [ch4/ch4-3.md:1234](../../../ch4/ch4-3.md)–1237 | Review | Lead retention destination; retained practice bank |
| [ch4/ch4-3.md:1238](../../../ch4/ch4-3.md)–1251 | Part 1: Definitions | Lead retention destination; retained practice bank |
| [ch4/ch4-3.md:1252](../../../ch4/ch4-3.md)–1273 | Part 2: Translations | Lead retention destination; retained practice bank |
| [ch4/ch4-3.md:1274](../../../ch4/ch4-3.md)–1287 | Part 3: Writing Methods | Lead retention destination; retained practice bank |
| [ch4/ch4-3.md:1323](../../../ch4/ch4-3.md)–1374 | Part 6: Bug Identification | Lead retention destination; retained diagnostic bank |
| [ch4/ch4-3.md:1375](../../../ch4/ch4-3.md)–1394 | Part 7: Encapsulation | Lead retention destination; retained diagnostic bank |

**Resolve before authored examples or assessment:**

- **empty-max:** The earlier public Max throws on an empty list; the later recursive exercise returns int.MinValue at null without separating helper and public contracts. Retain both algorithmic ideas but resolve the public contract explicitly; correct the prompt before using it as independent assessment.

<a id="4-rewiring"></a>
## Change a chain without losing its remaining contents

**Planning ID:** 4-rewiring · **Strand:** Problem solving · **Load signal:** Watch closely

**Problem class:** Insert or remove a node while preserving the intended order and all unaffected links.

**Entry requirements:** [4-traversal](chapter-4.md#4-traversal)

**Teach here:** head replacement; predecessor location; preserve successor before rewiring; empty/singleton/end cases; valid-index contracts.

**Revisit:** references, loops, wrapper boundary and constructors.

**Methods and language tools:** Prepend, Append, RemoveFirst, InsertAt, RemoveAt, RemoveLast; before/after diagrams.

**Supplied tools and limits:** Existing node and wrapper definitions available. Public read operations may be used to check results. New mutation bodies are student constructions.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Prepend by connecting the new node before changing head. |
| Written reference | Append with a separate empty-list case. |
| Written reference | Insert at a position after locating the predecessor. |
| Independent exercise | Remove at a position and verify head/interior/tail cases. |
| Independent exercise | Construct RemoveLast with empty and singleton behavior. |

**Quiz focus:** Draw the successor reference that must be preserved before insertion or removal.

**Independent evidence:** Implement a mutation, draw its reference changes and check the accepted index and empty-list contracts.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** End operations and indexed predecessor operations may need distinct lessons. This is a likely split, not a reason to relegate indexed changes to unprepared exercises.

**Original material retained beyond the five seeds:** All list mutations, mixed-operation predictions, prepend/append visit comparison, full class/program, memory diagrams, empty-append bug and RemoveLast extension.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch4/ch4-3.md:335](../../../ch4/ch4-3.md)–429 | Prepend | Lead retention destination; construction; supplied for earlier wrapper use |
| [ch4/ch4-3.md:642](../../../ch4/ch4-3.md)–736 | Append | Lead retention destination; teaching/reference |
| [ch4/ch4-3.md:737](../../../ch4/ch4-3.md)–792 | RemoveFirst | Lead retention destination; teaching/reference |
| [ch4/ch4-3.md:793](../../../ch4/ch4-3.md)–812 | Why Encapsulation Matters | Additional use or integration; representation rationale |
| [ch4/ch4-3.md:813](../../../ch4/ch4-3.md)–898 | InsertAt | Lead retention destination; teaching/reference; correction: index-domain |
| [ch4/ch4-3.md:899](../../../ch4/ch4-3.md)–983 | RemoveAt | Lead retention destination; teaching/reference; correction: index-domain |
| [ch4/ch4-3.md:984](../../../ch4/ch4-3.md)–1040 | Building a Complete Program | Lead retention destination; retained integration/reference |
| [ch4/ch4-3.md:1041](../../../ch4/ch4-3.md)–1233 | The Full LinkedList Class | Lead retention destination; retained integration/reference |
| [ch4/ch4-3.md:1234](../../../ch4/ch4-3.md)–1237 | Review | Additional use or integration; retained practice bank |
| [ch4/ch4-3.md:1238](../../../ch4/ch4-3.md)–1251 | Part 1: Definitions | Additional use or integration; retained practice bank |
| [ch4/ch4-3.md:1252](../../../ch4/ch4-3.md)–1273 | Part 2: Translations | Additional use or integration; retained practice bank |
| [ch4/ch4-3.md:1274](../../../ch4/ch4-3.md)–1287 | Part 3: Writing Methods | Additional use or integration; retained practice bank |
| [ch4/ch4-3.md:1288](../../../ch4/ch4-3.md)–1308 | Part 4: Predict the State | Lead retention destination; retained practice bank |
| [ch4/ch4-3.md:1309](../../../ch4/ch4-3.md)–1322 | Part 5: Memory Diagrams | Lead retention destination; retained practice bank |
| [ch4/ch4-3.md:1323](../../../ch4/ch4-3.md)–1374 | Part 6: Bug Identification | Additional use or integration; retained diagnostic bank |
| [ch4/ch4-3.md:1375](../../../ch4/ch4-3.md)–1394 | Part 7: Encapsulation | Additional use or integration; retained diagnostic bank |

**Resolve before authored examples or assessment:**

- **index-domain:** Indexed mutation examples do not establish a complete negative-index contract. Write the accepted range and invalid-input behavior before implementing adapted examples or checking student solutions.

<a id="4-recursive-lists"></a>
## Compute from the smaller rest of a chain

**Planning ID:** 4-recursive-lists · **Strand:** Higher-order methods · **Load signal:** Watch closely

**Problem class:** Answer a list question by its empty case and the answer for node.Next.

**Entry requirements:** [4-traversal](chapter-4.md#4-traversal), [2-recursion](chapter-2.md#2-recursion), [2-classification](chapter-2.md#2-classification)

**Teach here:** recursive data decomposition; public entry/private helper; overload resolution; expression-bodied methods; null-pattern base cases.

**Revisit:** numeric recursion, chain traversal, switch expressions and short-circuiting.

**Methods and language tools:** Recursive Count, Sum, Contains, ForEach, Max; overloaded helpers; node switch.

**Supplied tools and limits:** Class representation provided. Retain the public empty-Max exception unless a deliberate changed contract is approved; a helper base case is not automatically a public contract.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Define Count from empty and nonempty chains. |
| Written reference | Construct recursive Sum and trace pending addition. |
| Written reference | Translate recursive Contains with short-circuit behavior. |
| Independent exercise | Write recursive ForEach and identify the base case and smaller input. |
| Independent exercise | Write recursive Max with a deliberate public empty-input contract and verify it. |

**Quiz focus:** Identify the empty case, smaller rest and public/helper method selected by each call.

**Independent evidence:** Write an overloaded recursive operation, justify decreasing chain length and check the public contract.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** The recursion principle is review; representation-shaped recursion and private helper interfaces are new. Could be a substantial act rather than a separate lesson if transfer is strong.

**Original material retained beyond the five seeds:** Recursive Count forms, Sum and Contains tasks, overloading, expression bodies, switch cases, recursive ForEach and disputed Max exercises.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch4/ch4-4.md:1](../../../ch4/ch4-4.md)–5 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch4/ch4-4.md:6](../../../ch4/ch4-4.md)–14 | Higher-Order Methods | Lead retention destination; teaching/reference |
| [ch4/ch4-4.md:15](../../../ch4/ch4-4.md)–153 | Recursive List Processing | Lead retention destination; teaching/reference |
| [ch4/ch4-4.md:757](../../../ch4/ch4-4.md)–760 | Review | Lead retention destination; retained practice bank |
| [ch4/ch4-4.md:761](../../../ch4/ch4-4.md)–777 | Part 1: Definitions | Lead retention destination; retained practice bank |
| [ch4/ch4-4.md:778](../../../ch4/ch4-4.md)–805 | Part 2: Translations | Lead retention destination; retained practice bank; correction: empty-max |
| [ch4/ch4-4.md:806](../../../ch4/ch4-4.md)–825 | Part 3: Writing Code | Lead retention destination; retained practice bank; correction: empty-max |
| [ch4/ch4-4.md:867](../../../ch4/ch4-4.md)–896 | Part 6: Concept Connections | Additional use or integration; retained synthesis bank |

**Resolve before authored examples or assessment:**

- **empty-max:** The earlier public Max throws on an empty list; the later recursive exercise returns int.MinValue at null without separating helper and public contracts. Retain both algorithmic ideas but resolve the public contract explicitly; correct the prompt before using it as independent assessment.

<a id="4-list-behaviors"></a>
## Reuse traversal behavior on a linked collection

**Planning ID:** 4-list-behaviors · **Strand:** Higher-order methods · **Load signal:** Watch closely

**Problem class:** Adapt an established behavior tool to linked storage and compose results through the list interface.

**Entry requirements:** [4-recursive-lists](chapter-4.md#4-recursive-lists), [4-rewiring](chapter-4.md#4-rewiring), [3-behavior-construction](chapter-3.md#3-behavior-construction)

**Teach here:** list-returning behavior tools; preserve chain order in results; recursive accumulator Fold; tail-recursive shape versus runtime stack behavior.

**Revisit:** Func/Action, Map/Filter/Fold/ForEach contracts, recursion and methods.

**Methods and language tools:** List ForEach/Filter/Map/Fold; recursive and iterative Fold; chained calls.

**Supplied tools and limits:** Existing array tools are reference material; list implementations are constructed/traced explicitly. Generic arbitrary result types wait until the type-parameter groupings.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Revisit Filter on a chain, preserving source order with new result nodes. |
| Written reference | Adapt Map and explain why Prepend would reverse its result. |
| Written reference | Trace recursive Fold and compare the iterative form. |
| Independent exercise | Compose Filter/Map/Fold to compute a selected total. |
| Independent exercise | Construct iterative Fold or a list behavior tool and check seed, order and source preservation. |

**Quiz focus:** Predict output order when a result is built with Prepend and explain the Fold accumulator step.

**Independent evidence:** Construct the requested list tool independently and explain ordering and accumulator behavior; client calls alone do not satisfy this.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Do not reteach all four behavior roles. Recursive Fold, order-preserving construction and fluent calls are the new distinctions; repeated Append cost deserves a reference note, not an unclaimed efficiency result.

**Original material retained beyond the five seeds:** All ForEach/Filter/Map/Fold examples, product/count/subtraction traces, tail recursion, iterative Fold exercise, fluent compositions, wrong-order/seed/result bugs, int-only Contains-via-Fold question and open wrapper question.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch4/ch4-4.md:154](../../../ch4/ch4-4.md)–275 | ForEach | Lead retention destination; teaching/reference |
| [ch4/ch4-4.md:276](../../../ch4/ch4-4.md)–361 | Filter | Lead retention destination; teaching/reference |
| [ch4/ch4-4.md:362](../../../ch4/ch4-4.md)–461 | Map | Lead retention destination; teaching/reference |
| [ch4/ch4-4.md:462](../../../ch4/ch4-4.md)–664 | Fold | Lead retention destination; teaching/reference; correction: tail-stack |
| [ch4/ch4-4.md:665](../../../ch4/ch4-4.md)–756 | Composing Higher-Order Methods | Lead retention destination; teaching/reference |
| [ch4/ch4-4.md:757](../../../ch4/ch4-4.md)–760 | Review | Additional use or integration; retained practice bank |
| [ch4/ch4-4.md:761](../../../ch4/ch4-4.md)–777 | Part 1: Definitions | Additional use or integration; retained practice bank |
| [ch4/ch4-4.md:778](../../../ch4/ch4-4.md)–805 | Part 2: Translations | Additional use or integration; retained practice bank; correction: empty-max |
| [ch4/ch4-4.md:806](../../../ch4/ch4-4.md)–825 | Part 3: Writing Code | Additional use or integration; retained practice bank; correction: empty-max |
| [ch4/ch4-4.md:826](../../../ch4/ch4-4.md)–831 | Part 4: Tracing | Lead retention destination; retained practice bank |
| [ch4/ch4-4.md:832](../../../ch4/ch4-4.md)–866 | Part 5: Bug Identification | Lead retention destination; retained practice bank |
| [ch4/ch4-4.md:867](../../../ch4/ch4-4.md)–896 | Part 6: Concept Connections | Lead retention destination; retained synthesis bank |

**Resolve before authored examples or assessment:**

- **tail-stack:** Tail-recursive shape is conflated with a runtime stack-space claim. Teach the absence of pending combination and the iterative rewrite; do not promise runtime stack elimination.

<a id="4-generic-storage"></a>
## Use one collection structure for different element types

**Planning ID:** 4-generic-storage · **Strand:** Generics · **Load signal:** New abstraction

**Problem class:** Generalize repeated storage/traversal code while identifying operations that cannot assume numeric values.

**Entry requirements:** [4-list-behaviors](chapter-4.md#4-list-behaviors)

**Teach here:** class type parameters; concrete type arguments; type-independent versus type-dependent operations; equality and reference identity.

**Revisit:** classes, linked lists, behavior contracts and known types.

**Methods and language tools:** Wrapper<T>, Pair<T>, LinkedListNode<T>, LinkedList<T>; Prepend/Append/Count/Contains/ForEach/Filter; Equals.

**Supplied tools and limits:** Explain the non-null element assumption or select a null-safe equality contract before authoring Contains. Do not require writing equality overrides before they are taught.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Replace duplicated integer and record list classes with one type-parameterized list. |
| Written reference | Define a Wrapper or Pair that stores values of a chosen type. |
| Written reference | Compare Contains for a stored object versus a new object with matching fields. |
| Independent exercise | Generalize Filter so its result keeps the element type. |
| Independent exercise | Create and process typed lists of records while explaining why Count needs no arithmetic on elements. |

**Quiz focus:** Explain why Count does not inspect T and why Contains needs an equality policy.

**Independent evidence:** Define a generic container or operation and explain what it can assume about T and equality.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Keep equality as an explicit design check. Do not silently reduce generics to optional material to make the chapter shorter.

**Original material retained beyond the five seeds:** Type parameters, Wrapper/Pair, generic node/list, typed account/rectangle/string lists, Equals design, generic ForEach/Filter and concept questions.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch4/ch4-5.md:1](../../../ch4/ch4-5.md)–5 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch4/ch4-5.md:6](../../../ch4/ch4-5.md)–48 | Generics | Lead retention destination; teaching/reference |
| [ch4/ch4-5.md:49](../../../ch4/ch4-5.md)–125 | Type Parameters | Lead retention destination; teaching/reference |
| [ch4/ch4-5.md:126](../../../ch4/ch4-5.md)–227 | A Generic LinkedList | Lead retention destination; teaching/reference |
| [ch4/ch4-5.md:228](../../../ch4/ch4-5.md)–303 | Contains and Equality | Lead retention destination; teaching/reference; correction: generic-null |
| [ch4/ch4-5.md:304](../../../ch4/ch4-5.md)–411 | ForEach and Filter | Lead retention destination; teaching/reference |
| [ch4/ch4-5.md:763](../../../ch4/ch4-5.md)–766 | Review | Lead retention destination; retained practice bank; correction: account-type |
| [ch4/ch4-5.md:767](../../../ch4/ch4-5.md)–776 | Part 1: Definitions | Lead retention destination; retained practice bank; correction: account-type |
| [ch4/ch4-5.md:777](../../../ch4/ch4-5.md)–794 | Part 2: Translations | Lead retention destination; retained practice bank; correction: account-type |
| [ch4/ch4-5.md:795](../../../ch4/ch4-5.md)–810 | Part 3: Writing Code | Lead retention destination; retained practice bank; correction: account-type |
| [ch4/ch4-5.md:827](../../../ch4/ch4-5.md)–850 | Part 6: Concept Connections | Additional use or integration; retained synthesis bank; correction: account-type |

**Resolve before authored examples or assessment:**

- **generic-null:** Calling Equals on a stored generic value requires a deliberate policy for null elements. Declare a non-null element domain or teach a null-safe comparison choice; do not claim the shown body handles every possible T value without qualification.

<a id="4-generic-results"></a>
## Separate the type stored from the result produced

**Planning ID:** 4-generic-results · **Strand:** Generics · **Load signal:** Watch closely

**Problem class:** Transform or reduce typed records into a different kind of result.

**Entry requirements:** [4-generic-storage](chapter-4.md#4-generic-storage)

**Teach here:** method type parameters; element versus result/accumulator type; generic behavior shapes; method type inference.

**Revisit:** Map/Fold, records, generic lists and composition.

**Methods and language tools:** Map<U>(Func<T,U>), Fold<U>(U,Func<U,T,U>); explicit and inferred U; ToString.

**Supplied tools and limits:** One consistent BankAccount class definition is required; current int/double drift is a correction item. Standard library collections/LINQ remain connections, not prerequisites.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Map rectangles to integer areas. |
| Written reference | Map rectangles to square-check booleans or dimension strings. |
| Written reference | Fold rectangles into a total area and identify T and U. |
| Independent exercise | Map integers to strings using ToString. |
| Independent exercise | Fold account or shape records into a textual summary and explain the inferred accumulator type. |

**Quiz focus:** Identify T and U from a Map or Fold call and explain whether inference matches the assigned result type.

**Independent evidence:** Write and call a generic method, identify element/result types and justify inference from arguments and callback results.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Map result types and Fold accumulator types may fit two acts; split if reading the nested signatures becomes the main burden. Retain inference tasks rather than relying only on explicit type arguments.

**Original material retained beyond the five seeds:** Every Map/Fold<U> example, rectangle/account transformations and totals, inference exercises, generic recursive Fold traces, composed reports, and closing standard-library/LINQ connections.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch4/ch4-5.md:412](../../../ch4/ch4-5.md)–499 | Map with Two Type Parameters | Lead retention destination; teaching/reference; correction: account-type |
| [ch4/ch4-5.md:500](../../../ch4/ch4-5.md)–606 | Fold with Two Type Parameters | Lead retention destination; teaching/reference; correction: account-type |
| [ch4/ch4-5.md:607](../../../ch4/ch4-5.md)–683 | Type Inference | Lead retention destination; teaching/reference; correction: account-type |
| [ch4/ch4-5.md:684](../../../ch4/ch4-5.md)–762 | Putting It Together | Lead retention destination; teaching/reference; correction: account-type |
| [ch4/ch4-5.md:763](../../../ch4/ch4-5.md)–766 | Review | Additional use or integration; retained practice bank; correction: account-type |
| [ch4/ch4-5.md:767](../../../ch4/ch4-5.md)–776 | Part 1: Definitions | Additional use or integration; retained practice bank; correction: account-type |
| [ch4/ch4-5.md:777](../../../ch4/ch4-5.md)–794 | Part 2: Translations | Additional use or integration; retained practice bank; correction: account-type |
| [ch4/ch4-5.md:795](../../../ch4/ch4-5.md)–810 | Part 3: Writing Code | Additional use or integration; retained practice bank; correction: account-type |
| [ch4/ch4-5.md:811](../../../ch4/ch4-5.md)–816 | Part 4: Tracing | Lead retention destination; retained practice bank; correction: account-type |
| [ch4/ch4-5.md:817](../../../ch4/ch4-5.md)–826 | Part 5: Type Inference | Lead retention destination; retained practice bank; correction: account-type |
| [ch4/ch4-5.md:827](../../../ch4/ch4-5.md)–850 | Part 6: Concept Connections | Lead retention destination; retained synthesis bank; correction: account-type |

**Resolve before authored examples or assessment:**

- **account-type:** Earlier BankAccount.Balance is int, while later examples assume double, including inferred Map result assignment. Choose one shared definition or an explicit conversion/change before the generic-inference examples. Preserve the examples and inference skill.

