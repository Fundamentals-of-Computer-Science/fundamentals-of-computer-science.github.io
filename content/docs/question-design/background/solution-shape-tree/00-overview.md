# Spec-Given Method Problems: A Tree of Solution Shapes

> For implementation and new content follow [From a problem to a lesson](../../AUTHORING.md). This local edition includes updates to the reference snapshot.

Nov 25, 2026 · @Mark Holcomb

## Overview

The leaves of this tree are atomic plans, and each real problem is a combination of leaves. This covers problems that give the student a behavior description, a signature, and examples, then ask for a method.

The running example shows why one tree level isn't enough:

```
sumPrimes({2,5,6,7}) -> 14
sumPrimes({}) -> 0
```

`sumPrimes` uses three plans: a filter (keep the primes, 4.1), a fold (sum what's left, 2.1), and a helper predicate that is a quantifier loop over a numeric range ("no divisor between 2 and x−1", 1.3b). Tag every problem with the leaves it uses. That shows which leaves have only ever appeared inside compositions and never alone, which is usually where students fail.

The tree is organized by signature first. In this problem type the signature is fixed by the contract and may be supplied or derived, so the input and output types tell the student which branch they're on.

## Contents

The problem tabs hold 288 problems: three for each of the tree's 80 leaves (240 in all), plus six composites per tab (48 in all). Each tab ends with its composites.

| Tab | Branches | Leaves | Leaf problems | Composites |
| --- | --- | --- | --- | --- |
| Branch 1 problems | 1 scalar → scalar | 11 | 33 | 6 (K1–K6) |
| Branch 2 problems | 2 collection → scalar | 7 | 21 | 6 (C1–C6) |
| Branches 3–5 problems | 3 maps, 4 selection, 5 rearranging | 14 | 42 | 6 (N1–N6) |
| Branches 6, 7, 10, 11 problems | 6 several arrays, 7 tallies, 10 records, 11 in place | 13 | 39 | 6 (Q1–Q6) |
| Branches 8, 9, 12, 16 problems | 8 grids, 9 strings, 12 generation, 16 simulation | 10 | 30 | 6 (R1–R6) |
| Branches 13–14 problems | 13 console I/O, 14 object state | 11 | 33 | 6 (P1–P6) |
| Branch 15 problems | 15 linked lists | 7 | 21 | 6 (L1–L6) |
| Branch 17 problems | 17 abstraction and higher-order methods | 7 | 21 | 6 (M1–M6) |

All problems use the description, signature and examples spec form, except branches 13–14, which use transcripts and state specs, and a few direct-instruction problems such as `Gcd`. A few problems use tools the book doesn't teach yet: `int.TryParse` and `out`, `s[i]`, `int[,]`, `int[][]` and `Random`. double.Parse belongs on that list too. Each one is marked as a prerequisite where it appears, and the book needs to teach it before those problems. The expected outputs were worked out by hand and haven't been run yet.

## The tree

Seventeen branches, grouped by what goes in and what comes out. Example method names are in parentheses.

### 1. Scalar → scalar (no collection)

- 1.0 Boolean expression design: build a predicate from conditions, including the logic operators themselves (`Xor`, `Nand`, `Implies`), checked against a truth table
- 1.1 Formula: direct computation (`CelsiusToF`, `Hypotenuse`)
- 1.2 Case analysis: piecewise or classification output
  - 1.2a One variable over ranges (`LetterGrade`, `ShippingCost`, `IsLeapYear`). In first-match chains, order conditions from most to least specific (FizzBuzz)
  - 1.2b Decision table over several variables, as a tuple switch (`CanEnter(hasKey, doorLocked)`)
- 1.3 Counted range loop: iterate a known numeric range
  - 1.3a Accumulate over range (`Factorial`, `SumTo(n)`)
  - 1.3b Quantifier over range, with early exit (`IsPrime`, `IsPerfectSquare`)
  - 1.3c Count over range (`CountDivisors`)
- 1.4 Radix decomposition: peel units with % and /
  - 1.4a Digits (`DigitSum`, `ReverseNumber`, `IsPalindromeNumber`)
  - 1.4b Mixed units (`ToMinutes`, `FromMinutes`, `AddTime`, making change)
- 1.5 Condition-driven loop: unknown number of iterations (`CollatzSteps`, `Gcd`, `YearsUntilDoubled`)
- 1.6 Recursive numeric definitions, translated from a piecewise definition (`Factorial`, `Power`, recursive `CountDigits`)

### 2. Collection → scalar (reductions)

- 2.1 Accumulate: sum, product, count (`Sum`, `CountNegatives`)
- 2.2 Select-best: min/max value, index of best, best by key (`Max`, `IndexOfMax`, `LongestWord`)
- 2.3 Quantify: any/all/none, early exit (`ContainsNegative`, `AllEven`)
- 2.4 Search: first or last match, its index, or a sentinel when missing (`IndexOf`, `FirstOver(limit)`)
- 2.5 Neighbor comparison: looks at a\[i\] and a\[i+1\] (`IsSorted`, `CountIncreases`)
- 2.6 Run tracking: state carried across elements (`LongestStreak`, `MaxConsecutiveOnes`)
- 2.7 Average and derived: two accumulators combined at the end (`Average`, `Range`); empty input gets interesting here

### 3. Collection → collection, same length (maps)

- 3.1 Elementwise transform (`Doubled`, `Absolutes`)
- 3.2 Position-aware (`MultiplyByIndex`, `EveryOtherNegated`)
- 3.3 Neighbor-aware (`Differences`, `Smooth`)
- 3.4 Running/prefix, a scan (`RunningTotal`, `RunningMax`)

### 4. Collection → subcollection (selection)

- 4.1 Filter by value predicate (`Evens`, `Primes`)
- 4.2 Filter by position (`EveryOther`, `Slice(start, end)`)
- 4.3 Prefix/suffix by condition (`TakeWhilePositive`, `DropLeadingZeros`)
- 4.4 Dedupe (`Distinct`, `RemoveAdjacentDuplicates`)

* 4.5 Count, then allocate and fill: the two-pass plan for an output whose size isn't known in advance (`Evens` returning an exact-size `int[]`). Students won't invent it unprompted. Once linked lists arrive, returning one is a second way to solve the same problem.

### 5. Collection → rearranged or restructured

- 5.1 Reverse/rotate (`Reversed`, `RotateLeft(k)`)
- 5.2 Partition (`EvensThenOdds`, `SplitAt(pivot)`)
- 5.3 Sort: selection or insertion sort written by hand (`SortDescending`)
- 5.4 Chunk/flatten (`Chunks(size)`, `Flatten(int[][])`)
- 5.5 Insert or remove at a position, by shifting or by reallocating and copying (`InsertAt(arr, i, v)`, `RemoveAt(arr, i)`, `AddToFront`)

### 6. Multiple collections in

- 6.1 Lockstep, a zip (`DotProduct`, `PairwiseMax`, `ArraysEqual`)
- 6.2 Merge (`MergeSorted`)
- 6.3 Set operations (`Intersection`, `ContainsAll`)
- 6.4 Cross product / all pairs (`CountPairsSummingTo(k)`, `HasDuplicate` done naively)

With arrays only, 6.3 becomes nested loops, or sort-then-merge, which is a good problem in itself.

### 7. Collection → lookup structure

- 7.1 Frequency (`CharCounts`, `MostCommon`)
- 7.2 Group by key (`GroupByLength`)
- 7.3 Index/invert (`PositionsOf`, `InvertDictionary`)

With arrays only, this branch becomes tally arrays: frequencies in an array indexed by the value (`counts[c - 'a']`), and grouping by parallel arrays.

### 8. Two-dimensional

- 8.1 Row/column reductions (`RowSums`, `ColumnMax`)
- 8.2 Diagonals and regions (`TraceOf`, `IsSymmetric`)
- 8.3 Grid neighbors (`CountNeighbors`, one Game of Life step)

### 9. Strings

Mostly branches 2–5 again over chars, plus:

- 9.1 Character classification (`CountVowels`, `IsValidIdentifier`)
- 9.2 Tokenizing/parsing (`WordCount`, `ParseCsvLine`, `SumOfDigitsIn(string)`)
- 9.3 Building output (`Repeat`, `Capitalize`, `Caesar`)

### 10. Compound data (records/classes)

- 10.1 Field access and derived values (`Area(Rectangle)`)
- 10.2 Itemization: switch over kinds (`Cost(Shape)` for several shape types)
- 10.3 Collections of records: branches 2–4 over a field (`OldestStudent`, `PassingStudents`). Pair with a parallel-arrays version of the same problem to motivate the record
- 10.4 Nested data: an inner plan per record composed with an outer plan (each `Student` has a `Grades` array; find the student with the best average, or the best worst grade)

### 11. Effects instead of return values (void, in-place)

- 11.1 Swap/fill/shift (`SwapEnds`, `ShiftRight`)
- 11.2 In-place versions of branch 3 and 5 plans (`ReverseInPlace`, `DoubleInPlace`)

This gets its own branch because the spec describes a change to state, so the examples have to show the array before and after.

Branches 3, 5 and 11 share a spec dimension: whether the original must stay unchanged. The same plan comes in two versions, returning a new array (`Negated`) or changing the caller's (`DoubleAll`), and the spec has to say which one it wants.

### 12. Generation: scalar → collection

- 12.1 Range/sequence (`Range(a, b)`, `FirstNFibonacci`)
- 12.2 Generate-and-filter (`FirstNPrimes`, `PerfectNumbersUpTo(n)`)

### 13. Console I/O

The spec is a sample transcript, not input → output pairs.

- 13.1 Read and parse one value (`ReadAge`, with `int.Parse`)
- 13.2 Validation loop: re-prompt until valid (`ReadIntInRange(lo, hi)`, with `int.TryParse`)
- 13.3 Sentinel or until-done input loop with accumulation (Rainfall, `ReadScoresUntilBlank`)
- 13.4 Menu or command loop: read a choice, dispatch, repeat until quit
- 13.5 Formatted and pattern output: void methods that print (triangles, a multiplication table, aligned receipts), mostly nested loops where the output is the whole spec

### 14. Object state

The spec gives the state before, the call, and the state after.

- 14.1 Mutator with a guard (`Withdraw` refuses an overdraft, `AddStudent` refuses a full roster)
- 14.2 Constructor that sets up an invariant (`Fraction` stores itself reduced, with a nonzero denominator)
- 14.3 State machine transitions (`TrafficLight.Next()`, a door that must be unlocked before it opens)
- 14.4 Signaling failure: throw on a bad argument, or return a bool with an `out` parameter, in the style of `TryParse`
- 14.5 Two instances interact through `this` and `other` (`Transfer`, `Scoreboard.TransferTo`)
- 14.6 Encapsulation refactoring: turn a public field into a private field with a read-only property, and fix the outside code that breaks

For branches 13 and 14, separate the decision from the effect. A pure `IsValidAge(string)` gets tested with `Debug.Assert`, and a thin loop around it does the prompting. Splitting a problem this way is a skill that deserves problems of its own.

### 15. Linked structures

- 15.1 Traverse and fold over nodes (`Count`, `Sum`, `Contains`): branch 2 again, with a node walker in place of an index
- 15.2 Insert at head, tail, or position
- 15.3 Remove by value or position, including the head and the only node
- 15.4 Restructure in place (reverse, split, merge)
- 15.5 An ADT built on top (stack, queue; LinkedListQueue, CircularQueue)
- 15.6 Build a new list that keeps order (a `Map` built with `Prepend` comes out reversed; fix it with `Append` or a tail reference)
- 15.7 Recursive traversal through a public method and a private helper overload that takes a node (recursive `Sum`, `Contains`, `Max`)

### 16. Simulation

- 16.1 Turn-based loop until an end condition (BattleSystem)
- 16.2 Seeded randomness, so the runs can be tested

### 17. Abstraction and higher-order methods

These leaves are about generalizing a plan once it's known, so each one reuses plans from branches 2–4 and 15.

- 17.1 Supply a behavior: pass a lambda or named method to an existing `Map`, `Filter`, `Fold`, or `ForEach` (keep passing scores; add 10 to each)
- 17.2 Chain calls: `Filter` then `Fold`, nested (`Fold(Filter(...))`) and as a left-to-right method chain
- 17.3 Generalize a loop: write the higher-order method itself from two concrete loops that differ in one place (`Sum` and `Product` become `Fold`)
- 17.4 Swappable comparison: one `Best` that finds the top item under any "better" rule (highest grade, alphabetical first)
- 17.5 Fold to a different type: the accumulator type differs from the element type (total area of rectangles; a string summary)
- 17.6 Parameterize over a type: turn an int-only class into a generic one (`LinkedList<T>`, `Pair<T>`)
- 17.7 Value versus reference equality: override `Equals` so `Contains` finds an equal object, not only the same one

## The composition layer

Problems like `sumPrimes` are built from leaves in four recurring ways, and composition depth works as a difficulty dial.

| Mode | What it looks like | sumPrimes form |
| --- | --- | --- |
| Pipeline | One plan's output feeds the next; students can write two loops | Filter to a list of primes, then sum it (4.1 → 2.1) |
| Fused | The same pipeline in one loop, with an `if` inside the accumulate | One loop that adds `a[i]` when it is prime. Most CS1 students write this; ask for both forms |
| Nested helper | The per-element test is itself a leaf from another branch | `IsPrime` (1.3b) pulled out into its own method. Recognizing this is the decomposition skill |
| Merged | Several plans share one traversal | Not in sumPrimes. Rainfall is the standard case: sentinel loop, filter, sum, count, and average in one pass |

Every leaf should get at least one problem where it stands alone before it appears inside compositions.

Three modifiers apply to any leaf or composition:

- Guard: a condition that protects a later test through short-circuit evaluation (`i < a.Length && a[i] > 0`, `node != null && node.Value == x`)
- Solve it two ways: by composition and by branching (the boolean operators), or as a loop and as a recursion. A related task is turning a tail-recursive method into a loop
- Via abstraction: solve the same problem again with branch 17's higher-order methods

## Edge cases as part of the spec

Each problem needs a deliberate set of edge cases that its examples pin down, because in this problem type the spec is the input. The standard set:

- Empty input, and the policy for it: throw, return a sentinel such as −1, or return the identity (Max on an empty linked list throws `InvalidOperationException`)
- A single element
- Every element matches
- No element matches
- Ties (for select-best and search)
- Negatives and zero
- Numeric type limits: int overflow, integer division truncation, casting for averages, and `==` on doubles
- The initial value of an accumulator: the identity (0 or 1), the first element, or `int.MinValue`

The running example shows why this matters. As written, the prime definition ("for all values between 1 and x") is vacuously true for 1, 0, and negative numbers, so `sumPrimes({1, -3})` would come out to −2 under that spec. That's a good problem to give on purpose later as a "find the gap in this spec" exercise. For the base problem, add "x > 1" to the definition and include an example containing 1.

## Gaps found in FunCS

The book teaches 17 tools and problem kinds that the tree has no leaf for. The biggest missing piece is abstraction: the book builds and uses Map, Filter, Fold, and ForEach, but the tree only classifies the plans they implement, not the work of generalizing a loop or supplying a behavior. Chapters 1–4 were reviewed ([1.2](https://fundamentals-of-computer-science.github.io/ch1/ch1-2.html), [1.3](https://fundamentals-of-computer-science.github.io/ch1/ch1-3.html), [1.4](https://fundamentals-of-computer-science.github.io/ch1/ch1-4.html), [1.5](https://fundamentals-of-computer-science.github.io/ch1/ch1-5.html), [2.2](https://fundamentals-of-computer-science.github.io/ch2/ch2-2.html), [2.3](https://fundamentals-of-computer-science.github.io/ch2/ch2-3.html), [2.4](https://fundamentals-of-computer-science.github.io/ch2/ch2-4.html), [2.5](https://fundamentals-of-computer-science.github.io/ch2/ch2-5.html), [3.2](https://fundamentals-of-computer-science.github.io/ch3/ch3-2.html), [3.3](https://fundamentals-of-computer-science.github.io/ch3/ch3-3.html), [3.4](https://fundamentals-of-computer-science.github.io/ch3/ch3-4.html), [3.5](https://fundamentals-of-computer-science.github.io/ch3/ch3-5.html), [4.1](https://fundamentals-of-computer-science.github.io/ch4/ch4-1.html), [4.2](https://fundamentals-of-computer-science.github.io/ch4/ch4-2.html), [4.3](https://fundamentals-of-computer-science.github.io/ch4/ch4-3.html), [4.4](https://fundamentals-of-computer-science.github.io/ch4/ch4-4.html), [4.5](https://fundamentals-of-computer-science.github.io/ch4/ch4-5.html)).

### Missing from the tree

Everything in this table, and the edge cases below it, has now been merged into the tree, the composition layer, and the edge-case list above.

| In the book | Where | Proposed place in the tree |
| --- | --- | --- |
| Implementing boolean operators (XOR, NOR, NAND, implication) two ways, by composition and by branching, checked against truth tables | 1.4 | New leaf 1.0, boolean expression design. "Solve it both ways" also belongs in the composition layer as a general modifier |
| Short-circuit evaluation used as a guard | 1.2 | Composition layer: a guard condition that protects a later test |
| FizzBuzz-style ordering of conditions from most to least specific | 2.3 | Note under 1.2: ordering matters in first-match chains |
| Tuple switch on two variables (`hasKey`, `doorLocked`) | 2.3 | Split 1.2: one variable over ranges, versus a decision table over several variables |
| Unit conversion with / and % (`ToMinutes`, `FromMinutes`, `AddTime`) | 2.5 | Widen 1.4 to radix decomposition: digits, time, money |
| Recursion over integers (`Factorial`, `Power`, recursive `CountDigits`), from piecewise definitions | 2.4 | New leaf 1.6, recursive numeric definitions. A piecewise math definition is also a spec form of its own |
| The same problem written as a loop and as recursion; turning tail recursion into a loop | 2.4, 4.4 | Composition layer modifier, like "both ways" above |
| Growing an array by allocating a bigger one and copying, at the end and at the front | 4.1 | New leaf 5.5, insert or remove in an array by shifting or reallocating |
| A struct whose field is an array; an inner fold per record, then an outer select-best ("best average") | 3.5 | New leaf 10.4, nested data: an inner plan per record composed with an outer plan |
| Parallel arrays versus an array of structs | 3.5 | Note under 10.3. A good "choose the representation" problem |
| Two-object methods (`Transfer` with `this` and `other`) | 4.2 | New leaf 14.5, methods where two instances interact |
| Converting a public field to a private field with a read-only property | 4.2 | New leaf 14.6, encapsulation refactoring |
| Building a new linked list in order; why a `Map` built with `Prepend` comes out reversed | 4.4 | New leaf 15.6, building a new list that keeps order |
| Recursion over nodes through a public method and a private helper overload | 4.4 | New leaf 15.7, recursive traversal with a wrapper |
| Implementing Map, Filter, Fold, and ForEach; supplying lambdas; chaining calls; a `Best` with a swappable comparison; a fold whose accumulator type differs from the element type | 3.4, 3.5, 4.4 | New branch 17, abstraction: 17.1 supply a behavior, 17.2 chain calls, 17.3 generalize a loop into a higher-order method, 17.4 swappable comparison, 17.5 fold to a different type |
| Generic classes, type inference, overriding `Equals` | 4.5 | 17.6 parameterize over a type; 17.7 value versus reference equality |
| Returning a new array versus changing the caller's (`Negated` versus `DoubleAll`) | 3.4 | A spec dimension across branches 3, 5, and 11: whether the original must stay unchanged |

The book also has edge cases the tree's edge-case list leaves out: int overflow, integer division truncation, casting for averages, double equality, and an empty-collection policy (throw, return a sentinel, or return the identity). Max on an empty linked list throws `InvalidOperationException`, for example.

### Outside the tree

Three things the book teaches are task forms or analysis, not solution shapes. They belong in the practice-types layer:

- Translating code to English and English to code, tracing with state and iteration tables, drawing memory diagrams, predicting output, and fixing planted bugs
- Cost reasoning: counting comparisons in the sorts, counting node visits for Prepend versus Append
- Choosing a structure for a workload (array or linked list for 10,000 front-heavy inserts)

### In the tree but not in the book

The book has no problems for these leaves yet: 2.6 run tracking, 3.3–3.4 neighbor maps and scans, 4.3–4.4 take-while and dedupe, 5.2 partition, 5.4 chunking, branch 6 (zip, merge, set operations), branch 7 tally arrays, branch 8 two-dimensional arrays, branch 9 character-level string work, 12 generation, 13.4 menu loops, 13.5 pattern output, and 16 simulation.

## Open questions

Settled: the course uses arrays only (no `List<T>` or `Dictionary<K,V>`), and students build linked lists. Branches 4, 6.3 and 7 above reflect that.

- [x] Write example problems for every leaf, each tagged with its leaves and its edge-case set

  Done: three per leaf, plus six composites per tab. See Contents.
- [ ] Run the expected outputs in a `Debug.Assert` suite
- [ ] Build the practice-type layer: trace, Parsons, debug and narrative-spec versions of each problem
