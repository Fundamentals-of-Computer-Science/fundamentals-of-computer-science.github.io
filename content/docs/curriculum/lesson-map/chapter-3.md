---
title: Arrays candidate lesson groupings
draft: true
---

# Arrays candidate lesson groupings

[Back to the map](README.md) · [Pacing and preservation review](review.md) · [Source ledger](source-coverage.md)

These are candidate boundaries, not a prescribed number of lessons. Problem seeds are proposed adaptations or combinations; exact original prompts remain in the linked source ranges. Each eventual blueprint must state domains, result behavior, mutation/preservation, supplied tools and construction requirements before its independent exercises are finalized.

<a id="3-storage"></a>
## Distinguish shared array storage from separate data

**Planning ID:** 3-storage · **Strand:** Data and memory · **Load signal:** New mechanism

**Problem class:** Create a collection, access its positions and explain which variables observe a change.

**Entry requirements:** [1-state](chapter-1.md#1-state), [1-records](chapter-1.md#1-records), [2-representation](chapter-2.md#2-representation)

**Teach here:** array allocation and element type; zero-based indices; fixed length/defaults; references and aliases; mutation versus rebinding; equal contents versus identity.

**Revisit:** stored values, expressions and copies.

**Methods and language tools:** T[], new T[n], array[index], Length; memory diagrams.

**Supplied tools and limits:** Start with small manually initialized arrays. Loops are previewed only; an arbitrary-length copy is revisited after traversal.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Create two names for the same scores array and predict a change through one name. |
| Written reference | Create separate arrays with equal contents and compare their diagrams. |
| Written reference | Rebind one alias to a new array and inspect the original. |
| Independent exercise | Write a small array setup and determine every valid index and initial value. |
| Independent exercise | Trace a mix of element changes and reference assignments, explaining which values are shared. |

**Quiz focus:** Draw an alias and a separate array with equal contents, then predict a mutation and a rebind.

**Independent evidence:** Allocate/access a small array and draw accurate storage for aliases, separate objects and rebinding.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Do not open with a full copying algorithm before teaching traversal. Identity and reference rebinding need independent diagrams, not just output predictions.

**Original material retained beyond the five seeds:** Shift model, token explanations, defaults/Length, valid bounds, reference/value comparison, all state tables and diagrams.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch3/ch3-1.md:1](../../../ch3/ch3-1.md)–5 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch3/ch3-1.md:6](../../../ch3/ch3-1.md)–23 | Data and Memory | Lead retention destination; teaching/reference |
| [ch3/ch3-1.md:24](../../../ch3/ch3-1.md)–39 | Arrays | Lead retention destination; teaching/reference |
| [ch3/ch3-1.md:40](../../../ch3/ch3-1.md)–71 | What Happens in That Line | Lead retention destination; teaching/reference |
| [ch3/ch3-1.md:72](../../../ch3/ch3-1.md)–97 | Reference Types vs Value Types | Lead retention destination; teaching/reference |
| [ch3/ch3-1.md:98](../../../ch3/ch3-1.md)–125 | Accessing Elements: The Shift Model | Lead retention destination; teaching/reference |
| [ch3/ch3-1.md:126](../../../ch3/ch3-1.md)–168 | Two Operations, One Notation | Lead retention destination; teaching/reference |
| [ch3/ch3-1.md:169](../../../ch3/ch3-1.md)–181 | Why Indices Start at 0 | Lead retention destination; teaching/reference |
| [ch3/ch3-1.md:182](../../../ch3/ch3-1.md)–194 | Fixed Size | Lead retention destination; teaching/reference |
| [ch3/ch3-1.md:195](../../../ch3/ch3-1.md)–214 | Default Values | Lead retention destination; teaching/reference |
| [ch3/ch3-1.md:215](../../../ch3/ch3-1.md)–225 | The .Length Property | Lead retention destination; teaching/reference |
| [ch3/ch3-1.md:226](../../../ch3/ch3-1.md)–242 | A First Glimpse: Loops and Arrays | Additional use or integration; preview then teaching |
| [ch3/ch3-1.md:243](../../../ch3/ch3-1.md)–285 | Valid Index Range | Lead retention destination; teaching/reference |
| [ch3/ch3-1.md:286](../../../ch3/ch3-1.md)–309 | The Mechanism: Token-by-Token | Lead retention destination; teaching/reference |
| [ch3/ch3-1.md:310](../../../ch3/ch3-1.md)–405 | How References Change Assignment | Lead retention destination; teaching/reference |
| [ch3/ch3-1.md:406](../../../ch3/ch3-1.md)–464 | Comparing the Two Models | Lead retention destination; teaching/reference |
| [ch3/ch3-1.md:465](../../../ch3/ch3-1.md)–517 | Rebinding References | Lead retention destination; teaching/reference |
| [ch3/ch3-1.md:518](../../../ch3/ch3-1.md)–521 | Review | Lead retention destination; retained practice bank |
| [ch3/ch3-1.md:522](../../../ch3/ch3-1.md)–534 | Part 1: Definitions | Lead retention destination; retained practice bank |
| [ch3/ch3-1.md:535](../../../ch3/ch3-1.md)–548 | Part 2: Translations | Lead retention destination; retained practice bank |
| [ch3/ch3-1.md:549](../../../ch3/ch3-1.md)–557 | Part 3: Mechanism Breakdown | Lead retention destination; retained practice bank |
| [ch3/ch3-1.md:558](../../../ch3/ch3-1.md)–571 | Part 4: Writing Code | Lead retention destination; retained practice bank |
| [ch3/ch3-1.md:572](../../../ch3/ch3-1.md)–597 | Part 5: State Tables | Lead retention destination; retained practice bank |
| [ch3/ch3-1.md:598](../../../ch3/ch3-1.md)–625 | Part 6: Diagrams | Lead retention destination; retained practice bank |
| [ch3/index.md:1](../../../ch3/index.md)–6 | Opening context / continuation | Lead retention destination; chapter orientation/reference |
| [ch3/index.md:7](../../../ch3/index.md)–16 | Chapter 3: Arrays | Lead retention destination; chapter orientation/reference |
| [ch3/index.md:17](../../../ch3/index.md)–25 | Chapter Sections | Lead retention destination; chapter orientation/reference |

<a id="3-traversal"></a>
## Visit and update every intended position

**Planning ID:** 3-traversal · **Strand:** Basic computation · **Load signal:** Coherent with transfer

**Problem class:** Move through an array safely and perform a known operation at each selected position.

**Entry requirements:** [3-storage](chapter-3.md#3-storage), [2-accumulation](chapter-2.md#2-accumulation)

**Teach here:** index-based forward/backward traversal; boundary and access relationship; in-place updates; fill formulas; swap preservation.

**Revisit:** loops, accumulation, references and numeric input.

**Methods and language tools:** while, Length, index arithmetic, temporary swap value; iteration tables.

**Supplied tools and limits:** Use while first to match source order; for is an equivalent form introduced in array methods. Parsing assumptions remain explicit.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Fill scores and display each element while tracking the index. |
| Written reference | Traverse backward from the final valid position. |
| Written reference | Swap two elements without losing either value. |
| Independent exercise | Replace even-indexed positions and sum the remaining values. |
| Independent exercise | Repair a skipped first element or invalid final access and verify with an iteration table. |

**Quiz focus:** Identify the first invalid access in an off-by-one loop and distinguish an index from its value.

**Independent evidence:** Write bounded traversal and updates, distinguish index predicates from value predicates, and diagnose an off-by-one error.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Count/sum remain transfer from numbers, not new algorithm lectures. Input filling and computed filling are reference variations; swap is a short reusable tool.

**Original material retained beyond the five seeds:** Forward/backward traversal, shift-language translation, alias-visible writes, computed/input fill, swaps, conditional counts/sums, all bounds bugs and final eight-element program.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch3/ch3-1.md:226](../../../ch3/ch3-1.md)–242 | A First Glimpse: Loops and Arrays | Lead retention destination; preview then teaching |
| [ch3/ch3-2.md:1](../../../ch3/ch3-2.md)–5 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch3/ch3-2.md:6](../../../ch3/ch3-2.md)–11 | Basic Computation | Lead retention destination; teaching/reference |
| [ch3/ch3-2.md:12](../../../ch3/ch3-2.md)–49 | Traversal | Lead retention destination; teaching/reference |
| [ch3/ch3-2.md:50](../../../ch3/ch3-2.md)–68 | Iteration Tables | Lead retention destination; teaching/reference |
| [ch3/ch3-2.md:69](../../../ch3/ch3-2.md)–86 | The Loop Variable as an Index | Lead retention destination; teaching/reference |
| [ch3/ch3-2.md:87](../../../ch3/ch3-2.md)–141 | Shorter Translations | Lead retention destination; teaching/reference |
| [ch3/ch3-2.md:142](../../../ch3/ch3-2.md)–235 | Backward Traversal | Lead retention destination; teaching/reference |
| [ch3/ch3-2.md:236](../../../ch3/ch3-2.md)–262 | Writing During Traversal | Lead retention destination; teaching/reference |
| [ch3/ch3-2.md:263](../../../ch3/ch3-2.md)–288 | Write-Traversal and References | Lead retention destination; teaching/reference |
| [ch3/ch3-2.md:289](../../../ch3/ch3-2.md)–307 | Filling an Array with Computed Values | Lead retention destination; teaching/reference |
| [ch3/ch3-2.md:308](../../../ch3/ch3-2.md)–364 | Reading Values from the User | Lead retention destination; teaching/reference |
| [ch3/ch3-2.md:365](../../../ch3/ch3-2.md)–423 | Swapping Two Elements | Lead retention destination; teaching/reference |
| [ch3/ch3-2.md:424](../../../ch3/ch3-2.md)–467 | Counting with a Condition | Lead retention destination; transfer/reference |
| [ch3/ch3-2.md:468](../../../ch3/ch3-2.md)–566 | Summing All Elements | Lead retention destination; transfer/reference |
| [ch3/ch3-2.md:567](../../../ch3/ch3-2.md)–604 | Off-by-One Errors | Lead retention destination; teaching/reference |
| [ch3/ch3-2.md:605](../../../ch3/ch3-2.md)–689 | Out-of-Bounds Errors in Context | Lead retention destination; teaching/reference |
| [ch3/ch3-2.md:690](../../../ch3/ch3-2.md)–772 | Putting It Together | Lead retention destination; teaching/reference |
| [ch3/ch3-2.md:773](../../../ch3/ch3-2.md)–776 | Review | Lead retention destination; retained practice bank |
| [ch3/ch3-2.md:777](../../../ch3/ch3-2.md)–784 | Part 1: Definitions | Lead retention destination; retained practice bank |
| [ch3/ch3-2.md:785](../../../ch3/ch3-2.md)–794 | Part 2: Translations | Lead retention destination; retained practice bank |
| [ch3/ch3-2.md:795](../../../ch3/ch3-2.md)–822 | Part 3: Iteration Tables | Lead retention destination; retained practice bank |
| [ch3/ch3-2.md:823](../../../ch3/ch3-2.md)–834 | Part 4: Writing Code | Lead retention destination; retained practice bank |
| [ch3/ch3-2.md:835](../../../ch3/ch3-2.md)–878 | Part 5: Bug Identification | Lead retention destination; retained practice bank |
| [ch3/ch3-2.md:879](../../../ch3/ch3-2.md)–894 | Part 6: Complete Program | Lead retention destination; retained practice bank |

<a id="3-summaries"></a>
## Compute a summary that depends on every value

**Planning ID:** 3-summaries · **Strand:** Problem solving · **Load signal:** Possible consolidation

**Problem class:** Scan a collection to compute a quantity or best value requiring consideration of all elements.

**Entry requirements:** [3-traversal](chapter-3.md#3-traversal)

**Teach here:** array summaries; candidate initialization from actual data; extrema versus arithmetic accumulator seeds; fractional average.

**Revisit:** accumulation and conditional contribution.

**Methods and language tools:** Product, count, sum, average, minimum/maximum, range; while loops.

**Supplied tools and limits:** State nonempty requirements for extrema and average; no sentinel is silently substituted for an absent answer.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Find the highest score, including an all-negative example. |
| Written reference | Compute a fractional average. |
| Written reference | Contrast a product seed with the first-element seed of a minimum. |
| Independent exercise | Compute max minus min for a nonempty collection. |
| Independent exercise | Compute a conditional count or sum of squares with correct empty-input behavior. |

**Quiz focus:** Reject a zero seed for a maximum on all-negative data and state the empty-input contract.

**Independent evidence:** Choose a valid seed and domain, write a full scan, and handle the stated empty/nonempty contract.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Most accumulation is review; extrema initialization is the new decision. Could be part of traversal if independent evidence remains clear.

**Original material retained beyond the five seeds:** Product zero-seed failure; negative max trace; average/min/product/negative-count/grade-count practice and range.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch3/ch3-2.md:424](../../../ch3/ch3-2.md)–467 | Counting with a Condition | Additional use or integration; transfer/reference |
| [ch3/ch3-2.md:468](../../../ch3/ch3-2.md)–566 | Summing All Elements | Additional use or integration; transfer/reference |
| [ch3/ch3-3.md:1](../../../ch3/ch3-3.md)–5 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch3/ch3-3.md:6](../../../ch3/ch3-3.md)–13 | Problem Solving with Arrays | Lead retention destination; teaching/reference |
| [ch3/ch3-3.md:14](../../../ch3/ch3-3.md)–77 | The Accumulation Pattern | Lead retention destination; teaching/reference |
| [ch3/ch3-3.md:78](../../../ch3/ch3-3.md)–150 | Finding Maximum and Minimum | Lead retention destination; teaching/reference |
| [ch3/ch3-3.md:151](../../../ch3/ch3-3.md)–297 | Practice Round 1: Accumulation Patterns | Lead retention destination; teaching/reference |
| [ch3/ch3-3.md:1081](../../../ch3/ch3-3.md)–1287 | Practice Round 3: Problem Solving | Additional use or integration; retained integration bank |
| [ch3/ch3-3.md:1288](../../../ch3/ch3-3.md)–1291 | Review | Lead retention destination; retained practice bank |
| [ch3/ch3-3.md:1292](../../../ch3/ch3-3.md)–1299 | Part 1: Definitions | Lead retention destination; retained practice bank |
| [ch3/ch3-3.md:1300](../../../ch3/ch3-3.md)–1376 | Part 2: Translations (Code → English) | Additional use or integration; retained practice bank |
| [ch3/ch3-3.md:1481](../../../ch3/ch3-3.md)–1496 | Part 7: Complete Program | Additional use or integration; retained integration bank |

**Resolve before authored examples or assessment:**

- **numeric-domains:** Zero, negatives, nonempty inputs and overflow assumptions are not uniformly stated beside reusable operations. State each operation domain and empty/zero behavior in its blueprint; do not erase boundary questions to simplify an example.

<a id="3-search"></a>
## Find a matching position or settle an any or all question

**Planning ID:** 3-search · **Strand:** Problem solving · **Load signal:** Watch closely

**Problem class:** Find a position, stop on decisive evidence, or compare positions while retaining the relevant index.

**Entry requirements:** [3-summaries](chapter-3.md#3-summaries), [2-search](chapter-2.md#2-search)

**Teach here:** found-index sentinel; index versus value of best candidate; early termination; any/all initial state; adjacent comparisons.

**Revisit:** numeric search, bounds, conditions and extrema.

**Methods and language tools:** Linear search, IndexOf/Contains, any/all, index-of-min/max, IsSorted.

**Supplied tools and limits:** State missing results and tie behavior. Array bounds protect any adjacent-element access.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Find the first occurrence of a target and report -1 if absent. |
| Written reference | Stop when any negative value is found. |
| Written reference | Check whether all values satisfy a condition. |
| Independent exercise | Find the index of a minimum with an explicit first-tie rule. |
| Independent exercise | Determine whether values are sorted by checking adjacent pairs safely. |

**Quiz focus:** Explain why first-match search can stop while index-of-maximum usually must continue.

**Independent evidence:** Write a search/check, justify early exit or full traversal, and distinguish a returned position from the stored value.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Index-of-best and first-match search use different stopping rules; split if the contrast cannot be assessed clearly. Do not imply best-value search can stop at its first candidate.

**Original material retained beyond the five seeds:** Linear search, any/all, index of extrema, target/absence traces, sortedness problem, and search/check practice rounds.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch3/ch3-3.md:298](../../../ch3/ch3-3.md)–396 | Linear Search | Lead retention destination; teaching/reference |
| [ch3/ch3-3.md:397](../../../ch3/ch3-3.md)–479 | Any and All Checks | Lead retention destination; teaching/reference |
| [ch3/ch3-3.md:480](../../../ch3/ch3-3.md)–552 | Index of Maximum | Lead retention destination; teaching/reference |
| [ch3/ch3-3.md:553](../../../ch3/ch3-3.md)–673 | Practice Round 2: Search and Check Problems | Lead retention destination; teaching/reference |
| [ch3/ch3-3.md:1081](../../../ch3/ch3-3.md)–1287 | Practice Round 3: Problem Solving | Additional use or integration; retained integration bank |
| [ch3/ch3-3.md:1288](../../../ch3/ch3-3.md)–1291 | Review | Additional use or integration; retained practice bank |
| [ch3/ch3-3.md:1300](../../../ch3/ch3-3.md)–1376 | Part 2: Translations (Code → English) | Lead retention destination; retained practice bank |
| [ch3/ch3-3.md:1377](../../../ch3/ch3-3.md)–1392 | Part 3: Writing Code (English → Code) | Lead retention destination; retained practice bank |
| [ch3/ch3-3.md:1393](../../../ch3/ch3-3.md)–1419 | Part 4: Iteration Tables | Lead retention destination; retained practice bank |

<a id="3-results"></a>
## Build a result array while preserving its source

**Planning ID:** 3-results · **Strand:** Problem solving · **Load signal:** Watch closely

**Problem class:** Determine result storage, place the required values and verify source preservation.

**Entry requirements:** [3-traversal](chapter-3.md#3-traversal), [3-summaries](chapter-3.md#3-summaries), [1-rules](chapter-1.md#1-rules)

**Teach here:** result-size determination; source/destination indices; new storage; stable selection; reverse index mapping.

**Revisit:** counting, predicates, allocation and traversal.

**Methods and language tools:** Two-pass Filter; reverse into a new array; average-then-filter composition.

**Supplied tools and limits:** Methods are not required to express the first algorithm; wrappers use familiar syntax when needed. No array-copy library shortcut replaces the construction.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Keep passing scores in a newly allocated array. |
| Written reference | Select values above a computed average. |
| Written reference | Reverse into independent storage using an explicit position mapping. |
| Independent exercise | Select even values while retaining duplicates and source order. |
| Independent exercise | Keep values outside an interval and verify no-match, all-match and source-preservation cases. |

**Quiz focus:** Predict when the destination index changes and how many result positions are needed.

**Independent evidence:** Independently count/allocate/fill, maintain the destination index, and show the source stayed unchanged.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Filtering and reversal share new-result contracts but have different placement procedures. A reverse lesson may be warranted; otherwise retain its full mapping reference and independent check.

**Original material retained beyond the five seeds:** Two-pass filtering, even-value exercise, reverse mapping, above-average composition, B-or-higher selection, fill-index/reverse bugs and final filter/sum program.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch3/ch3-3.md:674](../../../ch3/ch3-3.md)–825 | Filtering: Building a New Array | Lead retention destination; teaching/reference |
| [ch3/ch3-3.md:826](../../../ch3/ch3-3.md)–883 | Reversing into a New Array | Lead retention destination; teaching/reference |
| [ch3/ch3-3.md:1044](../../../ch3/ch3-3.md)–1080 | Common Bugs Revisited | Lead retention destination; retained diagnostic bank |
| [ch3/ch3-3.md:1081](../../../ch3/ch3-3.md)–1287 | Practice Round 3: Problem Solving | Lead retention destination; retained integration bank |
| [ch3/ch3-3.md:1288](../../../ch3/ch3-3.md)–1291 | Review | Additional use or integration; retained practice bank |
| [ch3/ch3-3.md:1300](../../../ch3/ch3-3.md)–1376 | Part 2: Translations (Code → English) | Additional use or integration; retained practice bank |
| [ch3/ch3-3.md:1377](../../../ch3/ch3-3.md)–1392 | Part 3: Writing Code (English → Code) | Additional use or integration; retained practice bank |
| [ch3/ch3-3.md:1420](../../../ch3/ch3-3.md)–1476 | Part 5: Bug Identification | Lead retention destination; retained diagnostic bank; correction: sort-bug |
| [ch3/ch3-3.md:1481](../../../ch3/ch3-3.md)–1496 | Part 7: Complete Program | Lead retention destination; retained integration bank |

<a id="3-selection-sort"></a>
## Put the next smallest value into place

**Planning ID:** 3-selection-sort · **Strand:** Problem solving · **Load signal:** New invariant

**Problem class:** Extend an ordered region by selecting the next value from the remaining region.

**Entry requirements:** [3-search](chapter-3.md#3-search), [3-traversal](chapter-3.md#3-traversal)

**Teach here:** sorted prefix and remaining suffix; nested traversal; candidate index; swap at a pass boundary.

**Revisit:** minimum-index search and swapping.

**Methods and language tools:** Selection sort; pass-by-pass state tables.

**Supplied tools and limits:** Use a stated numeric ordering. Comparative cost is qualitative; no formal asymptotic-analysis unit added.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Sort an unsorted integer array in ascending order with selection sort. |
| Written reference | Trace the selected index and swap after each pass. |
| Written reference | Reverse the ordering by changing the candidate comparison. |
| Independent exercise | Sort an independent copy using a separately constructed copy procedure. |
| Independent exercise | Check duplicates, sorted input and a purported bug that only adds a redundant comparison. |

**Quiz focus:** Identify what a completed pass guarantees and distinguish a redundant comparison from a wrong answer.

**Independent evidence:** Implement selection sort and explain what each completed pass guarantees.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Keep this separate from insertion sort until their different invariants are visible. The source bug exercise needs correction, not rote migration.

**Original material retained beyond the five seeds:** Selection sort example, all pass/state-table exercises, sorting in practice round 3, selection-sort packaging and the flagged redundant-comparison bug exercise.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch3/ch3-3.md:884](../../../ch3/ch3-3.md)–978 | Selection Sort | Lead retention destination; teaching/reference |
| [ch3/ch3-3.md:1044](../../../ch3/ch3-3.md)–1080 | Common Bugs Revisited | Additional use or integration; retained diagnostic bank |
| [ch3/ch3-3.md:1081](../../../ch3/ch3-3.md)–1287 | Practice Round 3: Problem Solving | Additional use or integration; retained integration bank |
| [ch3/ch3-3.md:1288](../../../ch3/ch3-3.md)–1291 | Review | Additional use or integration; retained practice bank |
| [ch3/ch3-3.md:1420](../../../ch3/ch3-3.md)–1476 | Part 5: Bug Identification | Additional use or integration; retained diagnostic bank; correction: sort-bug |
| [ch3/ch3-3.md:1477](../../../ch3/ch3-3.md)–1480 | Part 6: State Tables | Lead retention destination; retained practice bank |

**Resolve before authored examples or assessment:**

- **sort-bug:** Starting selection search at outer adds a self-comparison; the shown loop is not made incorrect by that alone. Retain as a distinguish-redundancy-from-error question or replace the alleged bug with a real one after answer verification.

<a id="3-insertion-sort"></a>
## Insert the next value into an ordered region

**Planning ID:** 3-insertion-sort · **Strand:** Problem solving · **Load signal:** New invariant

**Problem class:** Extend an ordered region by placing the next incoming value among values already ordered.

**Entry requirements:** [3-selection-sort](chapter-3.md#3-selection-sort)

**Teach here:** ordered prefix; save the pending value; shift without loss; insertion position and termination.

**Revisit:** array bounds, nested loops and sorted regions.

**Methods and language tools:** Insertion sort; pass and shift traces.

**Supplied tools and limits:** Selection sort is known for comparison; its code is not an implementation template for insertion.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Sort values by inserting each new value into the ordered prefix. |
| Written reference | Trace a value that must move to the beginning. |
| Written reference | Trace equal values and an already ordered input. |
| Independent exercise | Write insertion sort for descending order. |
| Independent exercise | Repair a shift that loses the saved value or accesses a negative index. |

**Quiz focus:** Show why the incoming value must be saved before shifting and identify the stopping position.

**Independent evidence:** Construct shifting and final placement, and explain the maintained prefix and boundary checks.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Could be a later comparison act in a sorting lesson, but only if students receive its own worked construction before independent implementation.

**Original material retained beyond the five seeds:** Original insertion-sort exposition and required insertion-sort practice remain distinct from selection sort. Additional trace/repair seeds are proposed variations.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch3/ch3-3.md:979](../../../ch3/ch3-3.md)–1043 | Insertion Sort | Lead retention destination; teaching/reference |
| [ch3/ch3-3.md:1044](../../../ch3/ch3-3.md)–1080 | Common Bugs Revisited | Additional use or integration; retained diagnostic bank |
| [ch3/ch3-3.md:1081](../../../ch3/ch3-3.md)–1287 | Practice Round 3: Problem Solving | Additional use or integration; retained integration bank |
| [ch3/ch3-3.md:1288](../../../ch3/ch3-3.md)–1291 | Review | Additional use or integration; retained practice bank |

<a id="3-method-contracts"></a>
## Make collection effects explicit in a method

**Planning ID:** 3-method-contracts · **Strand:** Methods · **Load signal:** Possible consolidation

**Problem class:** Choose a signature and body matching the intended result and effect on the caller collection.

**Entry requirements:** [3-results](chapter-3.md#3-results), [3-selection-sort](chapter-3.md#3-selection-sort), [1-methods](chapter-1.md#1-methods)

**Teach here:** array parameter/reference copy; read versus mutate versus return-new contracts; for loop translation; result/argument preservation.

**Revisit:** method calls and established array algorithms.

**Methods and language tools:** for; Sum/Product/Max/Min/IndexOf/Contains/IsSorted/Average/AddToAll/Range; Negated, ZeroOut, SelectionSort.

**Supplied tools and limits:** Algorithms already learned; do not count wrapping a supplied body as independent construction. Ordinary named methods precede behavior values.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Compare Sum, DoubleAll and Negated on an array also reached through an alias. |
| Written reference | Translate a known while traversal into for. |
| Written reference | Compose Min and Max into Range. |
| Independent exercise | Write AddToAll with an intentional mutation contract. |
| Independent exercise | Write IndexOf or Average from behavior alone and verify both result and source preservation. |

**Quiz focus:** Predict caller and alias contents after read-only, mutating and new-result method calls.

**Independent evidence:** Write and call a method and demonstrate its effect or preservation through an alias.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** For syntax and method wrapping may be short bridges; caller-visible mutation is the substantive new check. If merged, keep explicit source/result tests.

**Original material retained beyond the five seeds:** Every ordinary array method and review signature; while-to-for practice; parameter semantics; read/mutate/new-result examples; method composition.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch3/ch3-4.md:1](../../../ch3/ch3-4.md)–11 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch3/ch3-4.md:12](../../../ch3/ch3-4.md)–129 | The `for` Loop | Lead retention destination; teaching/reference |
| [ch3/ch3-4.md:130](../../../ch3/ch3-4.md)–170 | Methods That Read Arrays | Lead retention destination; teaching/reference |
| [ch3/ch3-4.md:171](../../../ch3/ch3-4.md)–216 | Methods That Modify Arrays | Lead retention destination; teaching/reference |
| [ch3/ch3-4.md:217](../../../ch3/ch3-4.md)–260 | Reference Semantics in Method Calls | Lead retention destination; teaching/reference |
| [ch3/ch3-4.md:261](../../../ch3/ch3-4.md)–328 | Practice Round 1: Code to English | Lead retention destination; teaching/reference |
| [ch3/ch3-4.md:329](../../../ch3/ch3-4.md)–363 | Methods That Return New Arrays | Lead retention destination; teaching/reference |
| [ch3/ch3-4.md:364](../../../ch3/ch3-4.md)–369 | Packaging Familiar Patterns as Methods | Lead retention destination; teaching/reference |
| [ch3/ch3-4.md:370](../../../ch3/ch3-4.md)–392 | Max | Lead retention destination; teaching/reference |
| [ch3/ch3-4.md:393](../../../ch3/ch3-4.md)–423 | SelectionSort | Lead retention destination; teaching/reference |
| [ch3/ch3-4.md:424](../../../ch3/ch3-4.md)–561 | Practice Round 2: English to Code | Lead retention destination; teaching/reference |
| [ch3/ch3-4.md:562](../../../ch3/ch3-4.md)–597 | Composing Methods | Lead retention destination; teaching/reference |
| [ch3/ch3-4.md:1163](../../../ch3/ch3-4.md)–1166 | Review | Additional use or integration; retained practice bank |
| [ch3/ch3-4.md:1167](../../../ch3/ch3-4.md)–1178 | Part 1: Definitions | Additional use or integration; retained practice bank |
| [ch3/ch3-4.md:1179](../../../ch3/ch3-4.md)–1190 | Part 2: Reading Method Signatures | Additional use or integration; retained practice bank |
| [ch3/ch3-4.md:1191](../../../ch3/ch3-4.md)–1201 | Part 3: Descriptions and Translations | Additional use or integration; retained practice bank |
| [ch3/ch3-4.md:1202](../../../ch3/ch3-4.md)–1211 | Part 4: Write Code | Additional use or integration; retained practice bank |
| [ch3/ch3-4.md:1212](../../../ch3/ch3-4.md)–1226 | Part 5: Trace | Additional use or integration; retained practice bank |
| [ch3/ch3-4.md:1227](../../../ch3/ch3-4.md)–1272 | Part 6: Bug Identification | Additional use or integration; retained practice bank |

<a id="3-behavior-calls"></a>
## Supply the changing behavior to an available traversal

**Planning ID:** 3-behavior-calls · **Strand:** Methods · **Load signal:** Watch closely

**Problem class:** Choose an available traversal and supply behavior that matches its input/output role.

**Entry requirements:** [3-method-contracts](chapter-3.md#3-method-contracts)

**Teach here:** behavior as an argument; Func/Action shapes; predicates/transforms/actions/combiners; lambda versus named behavior; composition of returned arrays.

**Revisit:** ordinary calls, filtering/mapping/accumulation procedures and contracts.

**Methods and language tools:** ForEach, Fold, Map, Filter clients; Func/Action; named methods and lambdas.

**Supplied tools and limits:** The four traversal tools are supplied with contracts. Calling them is assessed separately from implementing their bodies in the next candidate.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Use Map to produce adjusted scores while preserving the original. |
| Written reference | Use Filter with a threshold predicate. |
| Written reference | Use Fold with a correct seed and combiner to compute a product. |
| Independent exercise | Compose Filter and Fold for a selected total. |
| Independent exercise | Supply an Action to display selected information and explain why it has no result to bind. |

**Quiz focus:** Match a predicate, action, transform and combiner to signatures and explain one rejected match.

**Independent evidence:** Write a matching behavior and client call, trace the result, and avoid confusing effects with produced values.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Four behavior roles may need two connected lessons or acts. Keep signature reading, short-circuit effects and returned-array use visible rather than introducing them only in errors.

**Original material retained beyond the five seeds:** Higher-order definition, Func/Action signatures, named/lambda calls, Fold/Map/Filter traces and compositions, wrong-seed/type/order and ignored-result bugs.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch1/ch1-4.md:494](../../../ch1/ch1-4.md)–498 | Later Function Values | Lead retention destination; later-tool signpost; keep preview in 1-methods |
| [ch3/ch3-4.md:598](../../../ch3/ch3-4.md)–668 | Spotting the Repetition | Additional use or integration; motivation/reference |
| [ch3/ch3-4.md:669](../../../ch3/ch3-4.md)–702 | ForEach: Abstracting Effects | Additional use or integration; implementation and client reference |
| [ch3/ch3-4.md:703](../../../ch3/ch3-4.md)–745 | Fold: The Definition | Additional use or integration; implementation and client reference |
| [ch3/ch3-4.md:746](../../../ch3/ch3-4.md)–774 | Tracing Fold | Lead retention destination; trace/reference |
| [ch3/ch3-4.md:775](../../../ch3/ch3-4.md)–848 | Reading Behavior Parameter Types | Lead retention destination; teaching/reference |
| [ch3/ch3-4.md:849](../../../ch3/ch3-4.md)–882 | Map: Abstracting Element Transformation | Additional use or integration; implementation and client reference |
| [ch3/ch3-4.md:883](../../../ch3/ch3-4.md)–895 | Tracing Map | Lead retention destination; trace/reference |
| [ch3/ch3-4.md:896](../../../ch3/ch3-4.md)–943 | Filter: Abstracting Selection | Additional use or integration; implementation and client reference |
| [ch3/ch3-4.md:944](../../../ch3/ch3-4.md)–972 | Tracing Filter | Lead retention destination; trace/reference |
| [ch3/ch3-4.md:973](../../../ch3/ch3-4.md)–992 | Composing Higher-Order Methods | Lead retention destination; teaching/practice |
| [ch3/ch3-4.md:993](../../../ch3/ch3-4.md)–994 | Practice Round 3: Higher-Order Methods | Lead retention destination; teaching/practice |
| [ch3/ch3-4.md:995](../../../ch3/ch3-4.md)–1052 | Trace and Predict | Lead retention destination; teaching/practice |
| [ch3/ch3-4.md:1053](../../../ch3/ch3-4.md)–1119 | Write Code | Lead retention destination; teaching/practice |
| [ch3/ch3-4.md:1120](../../../ch3/ch3-4.md)–1121 | Common Bugs | Lead retention destination; retained diagnostic bank |
| [ch3/ch3-4.md:1122](../../../ch3/ch3-4.md)–1131 | Wrong Initial Value in Fold | Lead retention destination; retained diagnostic bank |
| [ch3/ch3-4.md:1132](../../../ch3/ch3-4.md)–1141 | Confusing Parameter Order in the Combine Function | Lead retention destination; retained diagnostic bank |
| [ch3/ch3-4.md:1142](../../../ch3/ch3-4.md)–1155 | Forgetting That Map Returns a New Array | Lead retention destination; retained diagnostic bank |
| [ch3/ch3-4.md:1156](../../../ch3/ch3-4.md)–1162 | Passing Behavior with the Wrong Type | Lead retention destination; retained diagnostic bank |
| [ch3/ch3-4.md:1163](../../../ch3/ch3-4.md)–1166 | Review | Lead retention destination; retained practice bank |
| [ch3/ch3-4.md:1167](../../../ch3/ch3-4.md)–1178 | Part 1: Definitions | Lead retention destination; retained practice bank |
| [ch3/ch3-4.md:1179](../../../ch3/ch3-4.md)–1190 | Part 2: Reading Method Signatures | Lead retention destination; retained practice bank |
| [ch3/ch3-4.md:1191](../../../ch3/ch3-4.md)–1201 | Part 3: Descriptions and Translations | Lead retention destination; retained practice bank |
| [ch3/ch3-4.md:1202](../../../ch3/ch3-4.md)–1211 | Part 4: Write Code | Lead retention destination; retained practice bank |
| [ch3/ch3-4.md:1212](../../../ch3/ch3-4.md)–1226 | Part 5: Trace | Lead retention destination; retained practice bank |
| [ch3/ch3-4.md:1227](../../../ch3/ch3-4.md)–1272 | Part 6: Bug Identification | Lead retention destination; retained practice bank |

**Resolve before authored examples or assessment:**

- **function-notation:** Func/Action/lambda use precedes the intended later introduction of behavior values. Adapt Chapter 2 record functions to ordinary methods. Preserve their behavior and all original record problems; teach behavior notation in the array methods strand.

<a id="3-behavior-construction"></a>
## Turn a repeated traversal into a reusable tool

**Planning ID:** 3-behavior-construction · **Strand:** Methods · **Load signal:** Watch closely

**Problem class:** Replace one fixed action, transform, test or combination in a correct traversal with a parameter.

**Entry requirements:** [3-behavior-calls](chapter-3.md#3-behavior-calls)

**Teach here:** separate traversal mechanics from supplied behavior; invoke callbacks; preserve allocation/order/accumulator contracts.

**Revisit:** hand-built collection algorithms and behavior roles.

**Methods and language tools:** Construct ForEach, Fold, Map, Filter from previously understood loops.

**Supplied tools and limits:** A behavior contract and the familiar concrete algorithms. Do not supply the method body for the independent construction being assessed.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Generalize a concrete transformation loop into Map. |
| Written reference | Generalize printing traversal into ForEach. |
| Written reference | Generalize a running total into Fold and explain the combine argument order. |
| Independent exercise | Construct Filter from the earlier two-pass algorithm using a supplied predicate. |
| Independent exercise | Construct CountWhere(int[] values, Func<int,bool> predicate) from its behavior contract and check empty/no-match/all-match inputs. |

**Quiz focus:** Identify the fixed traversal and the one operation replaced by a callback parameter.

**Independent evidence:** Write the traversal/tool body independently and demonstrate callback use and observable correctness.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** This is implementation evidence, not a repeated set of client scenarios. May share a lesson with behavior calls if both independent checks remain feasible; otherwise keep separate.

**Original material retained beyond the five seeds:** All four source tool implementations; two-pass predicate reuse; Fold state trace and parameter order; source preservation. Construction assessment is strengthened without discarding source client tasks.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch3/ch3-4.md:598](../../../ch3/ch3-4.md)–668 | Spotting the Repetition | Lead retention destination; motivation/reference |
| [ch3/ch3-4.md:669](../../../ch3/ch3-4.md)–702 | ForEach: Abstracting Effects | Lead retention destination; implementation and client reference |
| [ch3/ch3-4.md:703](../../../ch3/ch3-4.md)–745 | Fold: The Definition | Lead retention destination; implementation and client reference |
| [ch3/ch3-4.md:746](../../../ch3/ch3-4.md)–774 | Tracing Fold | Additional use or integration; trace/reference |
| [ch3/ch3-4.md:849](../../../ch3/ch3-4.md)–882 | Map: Abstracting Element Transformation | Lead retention destination; implementation and client reference |
| [ch3/ch3-4.md:896](../../../ch3/ch3-4.md)–943 | Filter: Abstracting Selection | Lead retention destination; implementation and client reference |
| [ch3/ch3-4.md:1120](../../../ch3/ch3-4.md)–1121 | Common Bugs | Additional use or integration; retained diagnostic bank |
| [ch3/ch3-4.md:1122](../../../ch3/ch3-4.md)–1131 | Wrong Initial Value in Fold | Additional use or integration; retained diagnostic bank |
| [ch3/ch3-4.md:1132](../../../ch3/ch3-4.md)–1141 | Confusing Parameter Order in the Combine Function | Additional use or integration; retained diagnostic bank |
| [ch3/ch3-4.md:1142](../../../ch3/ch3-4.md)–1155 | Forgetting That Map Returns a New Array | Additional use or integration; retained diagnostic bank |
| [ch3/ch3-4.md:1156](../../../ch3/ch3-4.md)–1162 | Passing Behavior with the Wrong Type | Additional use or integration; retained diagnostic bank |
| [ch3/ch3-4.md:1163](../../../ch3/ch3-4.md)–1166 | Review | Additional use or integration; retained practice bank |
| [ch3/ch3-4.md:1167](../../../ch3/ch3-4.md)–1178 | Part 1: Definitions | Additional use or integration; retained practice bank |
| [ch3/ch3-4.md:1179](../../../ch3/ch3-4.md)–1190 | Part 2: Reading Method Signatures | Additional use or integration; retained practice bank |
| [ch3/ch3-4.md:1191](../../../ch3/ch3-4.md)–1201 | Part 3: Descriptions and Translations | Additional use or integration; retained practice bank |
| [ch3/ch3-4.md:1202](../../../ch3/ch3-4.md)–1211 | Part 4: Write Code | Additional use or integration; retained practice bank |
| [ch3/ch3-4.md:1212](../../../ch3/ch3-4.md)–1226 | Part 5: Trace | Additional use or integration; retained practice bank |
| [ch3/ch3-4.md:1227](../../../ch3/ch3-4.md)–1272 | Part 6: Bug Identification | Additional use or integration; retained practice bank |

<a id="3-record-arrays"></a>
## Keep each item together while processing a collection

**Planning ID:** 3-record-arrays · **Strand:** Complex data · **Load signal:** Watch closely

**Problem class:** Process whole records so related fields remain associated and select records by a criterion.

**Entry requirements:** [3-behavior-construction](chapter-3.md#3-behavior-construction), [2-records](chapter-2.md#2-records)

**Teach here:** parallel-array failure; arrays of structs; two-level access; struct copies from elements; behavior parameterized over records; criterion-based Best.

**Revisit:** structs, array references, methods and behavior roles.

**Methods and language tools:** Student/Book/Product/Door arrays; FilterDoors/Students, FoldStudents, ForEachBook/Student/Door, Best; string.Compare.

**Supplied tools and limits:** Typed adapters may be supplied when the task is using a tool. ForEachBook construction is explicitly student work. Generic type parameter syntax is not required yet.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Keep names and scores together while finding the highest-scoring student. |
| Written reference | Find the book with most pages using a comparison operation. |
| Written reference | Filter affordable products while retaining all their fields. |
| Independent exercise | Construct ForEachBook, define PrintTitle and call them together. |
| Independent exercise | Write a new predicate or better function and use a supplied typed Filter or Best. |

**Quiz focus:** Predict whether changing a copied struct changes its array element, and explain what Best receives.

**Independent evidence:** Define/fill a record array, explain copied elements, and independently construct the requested record operation or behavior.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Record layout and criterion abstraction are separable new demands. A split is justified if using records obscures the already-learned behavior mechanism.

**Original material retained beyond the five seeds:** Parallel-array motivation, Book/Student/Product arrays, copy prediction, Door filtering/display, typed higher-order signatures, Best by grade/name/pages/price.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch3/ch3-5.md:1](../../../ch3/ch3-5.md)–8 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch3/ch3-5.md:9](../../../ch3/ch3-5.md)–54 | The Parallel Array Problem | Lead retention destination; teaching/reference |
| [ch3/ch3-5.md:55](../../../ch3/ch3-5.md)–87 | Arrays of Structs | Lead retention destination; teaching/reference |
| [ch3/ch3-5.md:88](../../../ch3/ch3-5.md)–120 | Two-Level Access | Lead retention destination; teaching/reference |
| [ch3/ch3-5.md:121](../../../ch3/ch3-5.md)–143 | Value Type Behavior | Lead retention destination; teaching/reference |
| [ch3/ch3-5.md:144](../../../ch3/ch3-5.md)–231 | Practice: Arrays of Structs | Lead retention destination; teaching/reference |
| [ch3/ch3-5.md:415](../../../ch3/ch3-5.md)–506 | Higher-Order Functions with Structured Data | Lead retention destination; teaching/reference |
| [ch3/ch3-5.md:507](../../../ch3/ch3-5.md)–621 | Separating Traversal from Action | Lead retention destination; teaching/reference |
| [ch3/ch3-5.md:622](../../../ch3/ch3-5.md)–666 | Finding the Best by Criterion | Lead retention destination; teaching/reference |
| [ch3/ch3-5.md:667](../../../ch3/ch3-5.md)–748 | Practice: Higher-Order Functions with Structs | Lead retention destination; teaching/reference |
| [ch3/ch3-5.md:861](../../../ch3/ch3-5.md)–864 | Review | Lead retention destination; retained practice bank |
| [ch3/ch3-5.md:865](../../../ch3/ch3-5.md)–872 | Part 1: Concepts | Lead retention destination; retained practice bank |
| [ch3/ch3-5.md:873](../../../ch3/ch3-5.md)–883 | Part 2: Translations | Lead retention destination; retained practice bank |
| [ch3/ch3-5.md:884](../../../ch3/ch3-5.md)–891 | Part 3: Memory Diagrams | Lead retention destination; retained practice bank |
| [ch3/ch3-5.md:892](../../../ch3/ch3-5.md)–900 | Part 4: Write Code | Lead retention destination; retained practice bank |

<a id="3-nested-records"></a>
## Compute across collections stored inside records

**Planning ID:** 3-nested-records · **Strand:** Complex data · **Load signal:** New combination

**Problem class:** Compute a property of one record and use that result across records while reasoning about shared storage.

**Entry requirements:** [3-record-arrays](chapter-3.md#3-record-arrays)

**Teach here:** array fields inside structs; shallow copying of reference fields; nested access; inner computations used by outer comparisons.

**Revisit:** records, aliases, extrema, averages and Best.

**Methods and language tools:** Student.Grades, Team.Scores, Player.Scores; AverageGrade, minimum grade, better-by-result functions.

**Supplied tools and limits:** Best may be supplied for the comparison task; inner scalar computations and comparisons are written by students. Every nested array has a stated domain.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Compare students by their average grade. |
| Written reference | Compute a team total or average from its score field. |
| Written reference | Trace independent names but shared score storage after copying a record. |
| Independent exercise | Find the student whose lowest grade is highest. |
| Independent exercise | Create an independent nested-array copy and show which changes do and do not affect the original. |

**Quiz focus:** Name the independent fields and the shared array after copying a record.

**Independent evidence:** Write an inner computation and outer criterion and draw the correct independent/shared state after copying.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** The copy model and nested computation may require separate lessons. Retain both; choosing one guiding example must not make the other an unprepared exercise.

**Original material retained beyond the five seeds:** Team and Player copying exercises, diagrams, nested average comparison, best-worst-grade composition and all nested-data review.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch3/ch3-5.md:232](../../../ch3/ch3-5.md)–278 | Structs Containing Arrays | Lead retention destination; teaching/reference |
| [ch3/ch3-5.md:279](../../../ch3/ch3-5.md)–332 | The Copying Question | Lead retention destination; teaching/reference |
| [ch3/ch3-5.md:333](../../../ch3/ch3-5.md)–414 | Practice: Structs Containing Arrays | Lead retention destination; teaching/reference |
| [ch3/ch3-5.md:749](../../../ch3/ch3-5.md)–860 | Composing Across Nested Data | Lead retention destination; teaching/reference |
| [ch3/ch3-5.md:861](../../../ch3/ch3-5.md)–864 | Review | Additional use or integration; retained practice bank |
| [ch3/ch3-5.md:865](../../../ch3/ch3-5.md)–872 | Part 1: Concepts | Additional use or integration; retained practice bank |
| [ch3/ch3-5.md:873](../../../ch3/ch3-5.md)–883 | Part 2: Translations | Additional use or integration; retained practice bank |
| [ch3/ch3-5.md:884](../../../ch3/ch3-5.md)–891 | Part 3: Memory Diagrams | Additional use or integration; retained practice bank |
| [ch3/ch3-5.md:901](../../../ch3/ch3-5.md)–925 | Part 5: Predict and Trace | Lead retention destination; retained practice bank |
| [ch3/ch3-5.md:926](../../../ch3/ch3-5.md)–949 | Part 6: Composition | Lead retention destination; retained practice bank |

