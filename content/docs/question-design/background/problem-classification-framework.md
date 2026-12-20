# Classifying Programming Problems: An Integrated Framework

Nov 3, 2026 · @Mark Holcomb

## Summary

Classify every programming problem on six facets that vary independently: the kind of answer it asks for, the shape of its data, what each part of the output depends on, the strategy that computes it, its effects on state and the outside world, and how the program is assembled from parts. A problem's family is its combination of values, so "count the passing scores", "find a path through a maze" and "run a menu until the user quits" land in different places for stated reasons rather than in an ad hoc list.

The first round of research covered one region thoroughly: accumulation over a collection, where Burgos-Ortiz's quantifier families and the fold give an exact account. Each other facet has its own formal anchor in existing work. Complexity theory classifies task kinds. *How to Design Programs* classifies data shapes and ties each to a code template. Levitin's design techniques and HtDP's generative recursion classify strategies. Van Roy and Haridi's computation models and Jackson's problem frames classify effects and interaction. Loop-invariant derivation patterns (Gries; Furia, Meyer and Velder) supply the correctness reasoning that goes with each strategy.

The facets classify problems; they do not by themselves order a book. The sequencing principle proposed here is to introduce new values on one facet at a time while the others stay familiar, and to return to each family at every new data shape.

## Scope: what the first research missed

Almost every source in the first round classifies loops over a collection: plans, variable roles, loop patterns, quantifier families, recursion schemes. That region is real and important, but an introductory course on programming and problem solving spans far more. The scope used here is the union of a typical CS1 and its bridge into CS2, checked against the [CS2023 Software Development Fundamentals](https://csed.acm.org/?p=1374) core: values and expressions, decisions, iteration, functions and recursion, records and classes, arrays and linked structures, strings, files and console I/O, testing and debugging, and the common algorithms for searching, sorting, and tree and graph traversal.

| Region of programming | Example problems | Covered by the first research? |
| --- | --- | --- |
| Direct computation and formulas | Unit conversion, area, compound interest | Barely: one category (Direct Solution) in Burgos-Ortiz |
| Case analysis and decisions | Letter grade, leap year, access rules | One category (Case Analysis), no deeper structure |
| Numeric generation | Digit sum, primality, GCD, Collatz length | No: these traverse values generated from a number, not a stored collection |
| Accumulation over collections | Sum, count, any, all, max, search, map, filter | Yes, thoroughly |
| Positional and order problems | Reverse, rotate, is-sorted, sort | Partly: named as "outside the formula" |
| Strings and text | Palindrome, word count, parse a date, Caesar cipher | No |
| Data modeling | Design a record, choose fields, state invariants | No |
| State and update | Bank account, inventory, linked-list insert and delete | No |
| Interaction and I/O | Validation loop, menu, game loop, reading a file | No (Rainfall avoided I/O on purpose) |
| Structural recursion on recursive data | List and tree recursion, nested structures | Partly, through recursion schemes |
| Generative recursion and search | Binary search, merge sort, flood fill, maze, permutations | No |
| Optimization and dynamic programming | Coin change, best route, knapsack | Only as a remark about histomorphisms |
| Simulation and state machines | Dice games, traffic light, vending machine | No |
| Abstraction and generalization | Higher-order functions, generics, interfaces | Partly, through LINQ and folds |
| Design and debugging tasks | Find the bug, write tests, refactor | No (these are task formats, treated separately below) |

The missing regions differ from the covered one in more than subject matter. They vary on dimensions the loop literature holds fixed: whether there is one right answer or many, whether data is given or must be designed, whether the program changes state or talks to a person, and whether the solution follows the data or invents a new decomposition. Those dimensions become the facets in the next section.

## The six facets at a glance

Each facet answers one question about a problem's contract, and the values on one facet can be combined with almost any values on the others. That independence is what lets a small vocabulary describe a large space of problems.

*Diagram: Six independent facets classify any programming problem (six facets of a programming problem · with the reasoning layer beneath)*

Facets 1 to 3 describe the problem itself and can be read off a well-written contract. Facets 4 to 6 describe a solution, so one problem can have several values on them. The sections that follow define each facet's values and the source that anchors it.

## Facet 1: task kind

Task kind is what the contract asks for: one value, a yes or no, some valid answer, how many answers, the best answer, all answers, a new state, or a behavior over time. Complexity theory already defines the first six precisely: a [computational problem](https://en.wikipedia.org/wiki/Computational_problem) is a relation between instances and their valid solutions, and the kinds differ in what they ask about that relation. Update and interaction extend the list to programs whose contract mentions state or time.

| Kind | The contract asks for | Collection example | Example beyond collections | What the contract must settle |
| --- | --- | --- | --- | --- |
| Function | The one correct output | Total of the scores; double each score | Area of a circle; digit sum; reverse a string | Domain (valid inputs), units, rounding |
| Decision | Yes or no | Does any score pass? Is the array sorted? | Is n prime? Is the year a leap year? Is the password valid? | Which inputs count as yes at the boundaries |
| Search | Some solution that satisfies a condition | Position of the first passing score | A factor of n; a path through a maze; a free seat | Which solution if several (first, any); what to return if none |
| Counting | How many solutions | How many scores pass | How many divisors; how many paths | Whether duplicates count separately |
| Optimization | The best solution by an objective | Highest passing score | Fewest coins for change; shortest route | Ties; whether "no solution" is possible |
| Enumeration | All solutions, or a generated sequence | All passing scores | All permutations; primes up to n; the Collatz sequence | Order of output; finite or lazy |
| Update | A new state related to the old one | Sort the array in place | Withdraw from an account; insert a node; move a game piece | The before-and-after relation and which parts stay unchanged |
| Interaction | A behavior over time with a person or device | Read scores until a sentinel | Menu loop, game loop, input validation, a turnstile | The protocol: allowed inputs in each state and the response to each |

### One relation, five questions

The first five kinds can share a single relation, which makes this facet teachable as a set of variations. Fix a scenario and a property, then ask each question about it:

| Kind | Scores, property "passes" | Maze, property "is a path from start to exit" |
| --- | --- | --- |
| Decision | Does any score pass? | Is the exit reachable? |
| Search | Which score passes first? | Find a path. |
| Counting | How many pass? | How many simple paths are there? |
| Optimization | Which passing score is highest? | What is the shortest path? |
| Enumeration | List every passing score. | List every simple path. |

On the left, all five are single loops, and they correspond one-to-one to Burgos-Ortiz's Exists, Search, Count, Max and Filter families. On the right, the same five questions need different strategies (reachability by traversal, path-finding by search, counting and enumeration by backtracking, shortest path by breadth-first search). The left column teaches the kinds; the right column shows students that task kind and data shape together set the difficulty.

### Why this facet matters for contracts

A common contract gap comes from treating a search, counting or optimization problem as a function problem. A search contract that does not say which solution to return, or what to return when none exists, is incomplete. The relation view makes that gap visible: if the relation can hold for zero or several outputs, the contract has to choose. This is the same point as the identity-element rule in the accumulation deep dive, stated for every kind of problem.

## Facet 2: data shape

Data shape is the structure of the inputs and outputs, and it predicts the skeleton of the code before any problem-specific thinking. This is the central idea of [How to Design Programs](https://htdp.org/2023-8-14/Book/index.html): write the data definition, derive a template whose structure mirrors it, then fill in the template. Its parts move from fixed-size data to arbitrarily large data to intertwined data, and each data form has its own template. The table extends HtDP's list with the indexed, keyed and graph-shaped data that a C# course also needs.

| Shape | Examples | Template it predicts | Why it terminates |
| --- | --- | --- | --- |
| Atomic | int, double, bool, char | An expression | No repetition |
| Interval, enumeration, itemization | Grade bands, days of the week, "a number or nothing" | One branch per case; cases cover every value exactly once | No repetition |
| Compound (record) | Point, student, date | Read each field, combine | No repetition |
| Natural number, viewed recursively | n as 0 or n − 1 + 1; n as its digits via n / 10 | Base case plus a call on the smaller number | The number shrinks toward 0 |
| Indexed sequence | Array, string, `List<T>` | Index loop from 0 to length − 1 | The index reaches the length |
| Two-dimensional grid | Board, image, matrix | Nested index loops; neighbors by offset | Both indices are bounded |
| Self-referential | Linked list, nested lists | Case on empty or node; recur on the rest | The rest is smaller |
| Intertwined | Binary tree, file system, expression tree | One method per data definition, calling each other along the arrows | Every child is smaller than its parent |
| Keyed collection | Dictionary, set | Look up, insert, iterate over keys | Finite keys |
| Graph | Maze, social network, prerequisites | Traversal with a visited set | The visited set grows; finitely many nodes |
| Stream | Console input, file lines, events | Read until end or sentinel | Depends on the source; must be stated |
| Function | Predicate, comparator, callback | Call it; pass it on | Inherits the caller's argument |

### Three consequences for the framework

First, data shape and task kind are independent. "Count the matches" is the same task kind on an array, a linked list, a tree and the digits of a number, and only the template changes. That independence is what lets a book revisit the same families at every new shape.

Second, the input shape and the output shape can differ, and the output shape matters as much. Building an array, a list, a string or a tree each needs its own construction pattern, and filling a fixed-size array forces the count-then-fill two-pass plan that a growable list avoids.

Third, data modeling is a problem kind in its own right. When the shape is not given, the first task is to design it: choose fields, choose between a record and an itemization, and state invariants such as "balance is never negative". HtDP puts this step first in every design recipe, and a book can treat it the same way.

## Facet 3: dependency structure

Dependency structure says which parts of the input determine each part of the output. It separates problems that share a task kind and data shape: doubling every score, keeping the passing scores, computing running totals, reversing and sorting all map an array to an array, yet each output element depends on something different. ChatGPT's Route 2 proposed this facet; the version below adds the structural and sequential cases that loops over arrays do not show.

| Dependency | Each output part depends on | Examples |
| --- | --- | --- |
| Local | Only the inputs, through a formula | Area, unit conversion, max of two numbers |
| Pointwise | One corresponding input item | Double each score, uppercase each letter |
| Selection | One input item and a test on it | Keep passing scores, strip spaces |
| Accumulation | All items, combined by one operation | Sum, count, any, max |
| Prefix | All items up to this position | Running total, "stop at the sentinel", balance after each transaction |
| Neighborhood | Nearby items | Consecutive differences, is-sorted, run lengths, blur, Game of Life |
| Aligned | Items at the same position in several inputs | Dot product, merge two sorted arrays, compare two strings |
| Grouped | All items sharing a key | Word frequency, tally by grade, group by department |
| Positional | The item at a computed position | Reverse, rotate, transpose, palindrome check |
| Order-based | The relative order of all items | Sort, median, rank, k-th smallest |
| Structural | Results for the substructures | Tree height, sum of a tree, evaluate an expression tree |
| Sequential state | The previous state and the current input | Simulation step, state machine, Collatz, bank ledger |
| Combinatorial | Choices among pairs, subsets or orderings | All pairs, subset sum, permutations, n-queens |

### A formal test: how do two halves join?

Split the input into a front and a back, solve each half, and ask what operation rebuilds the whole answer. The answer separates the dependency kinds precisely, and it is the content of the homomorphism theorems ([Gibbons 1996](https://cs.ox.ac.uk/publications/publication2365-abstract.html)).

| Dependency | How two halves' results join | Consequence |
| --- | --- | --- |
| Pointwise, selection | Concatenate | Order of processing is free; easy to split or parallelize |
| Accumulation | The combining operation (+, max, or) | Needs only the operation and its identity |
| Prefix | Add the front half's total to each of the back half's results | One pass with a carried value |
| Neighborhood | Concatenate, after handling the items at the seam | Boundary cases are where the bugs are |
| Positional (reverse) | Back half's result, then the front half's | Index arithmetic replaces the join |
| Order-based (sort) | Merge | The join does real work; this is where divide and conquer starts |
| Grouped | Merge the two tables key by key | Keyed data structure required |
| Sequential state | No join: the back half needs the front's final state | Must run in order |
| Combinatorial | Not a split of the input at all | Strategy comes from the choice structure, not the data |

The last two rows mark the boundary of the collection-traversal region. Sequential-state problems are simulations and interactive programs, and combinatorial problems need search. Neither can be organized by walking the data once.

## Facet 4: strategy

Strategy is how the answer gets computed, and the most important split inside it is HtDP's distinction between structural and generative recursion. A structural solution follows the shape of the data, so its subproblems come for free and it terminates because the data is finite. A generative solution invents its own subproblems (halve the range, split around a pivot, try the next move), so the programmer must supply both the decomposition idea and a separate argument that it terminates. Levitin's [design techniques](https://www.csl.mtu.edu/cs4321/www/Lectures/Lecture%201%20-%20Course%20Introduction.htm) refine the generative side.

| Strategy | Idea | Intro examples | What the student must supply |
| --- | --- | --- | --- |
| Direct | Compose known operations | Area, BMI, average of three numbers | The formula |
| Case analysis | One branch per kind of input | Letter grade, leap year, quadrant of a point | Cases that cover every input exactly once |
| Structural traversal | Follow the data: loop over indices, recur on the rest or the children | Sum, count, tree height, linked-list length | The per-item step; the empty case |
| Accumulator | Carry information the structural step would lose | Running max, reverse with an accumulator, "seen so far" | What the accumulator means (its invariant) |
| Brute-force enumeration | Generate every candidate and test it | Trial-division primality, all pairs with a given sum | The candidate set and a test |
| Decrease and conquer | Shrink the problem by one, by a constant factor, or by a variable amount | Insertion sort, binary search, fast exponentiation, Euclid's GCD | The smaller problem and why it is smaller |
| Divide and conquer | Split, solve the parts, join | Merge sort, quicksort, maximum by halves | The split and the join |
| Transform and conquer | Change the representation or presort, then solve an easier problem | Sort then find duplicates; convert to a set; count with a dictionary | Which representation makes the problem easy |
| Space-time tradeoff | Precompute and store to avoid repeated work | Tally array, lookup table, memoization | What to store and how to index it |
| Backtracking search | Extend a partial solution, undo on failure | Maze, n-queens, subsets, Sudoku | Choices, a test for dead ends, and undo |
| Greedy | Take the locally best choice, never undo | Coin change with standard coins, activity selection | An argument that local choices stay globally optimal |
| Dynamic programming | Solve overlapping subproblems once, in order | Fibonacci, coin change in general, edit distance | The subproblem definition and its recurrence |
| Iterative improvement | Repeat a step until nothing changes | Bubble sort passes, Newton's method, simulation to a steady state | The step and a measure that guarantees stopping |

### How strategy relates to the other facets

Strategy is not fixed by the problem. Sorting has structural (insertion sort as a fold of insert), brute-force (selection sort, in Levitin's classification), divide-and-conquer (merge sort) and transform (counting sort) solutions, and comparing them is the core of an algorithms unit. Two pairings are strong enough to teach as rules of thumb. Function and decision problems on recursive data usually have a structural solution, and students should look for it first. Search, counting and optimization problems on combinatorial dependency structure (Facet 3) cannot be solved by one structural pass, so students should expect enumeration, backtracking, greedy or dynamic programming.

The recursion schemes from the first round are the formal account of the structural and accumulator strategies: a fold is structural recursion, a fold with an accumulating parameter is the accumulator strategy, an unfold builds data from a seed, and a hylomorphism is divide and conquer with the intermediate tree left implicit.

## Facet 5: effects and environment

This facet records what the program does besides return a value: whether it changes state that others can see, and whether it talks to a person, a file or a device. Van Roy and Haridi's [computation models](https://webperso.info.ucl.ac.be/~pvr/parts/front.pdf) give the formal ordering. They build each model by adding one concept to a small kernel (declarative, then explicit state, then objects, then concurrency) and argue that each addition makes some programs simpler while making all programs harder to reason about. Jackson's [problem frames](https://en.wikipedia.org/wiki/Problem_frames_approach) classify the interaction side by the relation between the program and its surroundings.

| Effect level | What changes | Intro examples | How students reason about it |
| --- | --- | --- | --- |
| Pure | Nothing outside the method | IsEven, SumDigits, Filter returning a new list | Substitute equals for equals; same input gives same output |
| Local state | Variables inside one method | A loop's counter and accumulator | Trace tables; loop invariants |
| Visible mutation | An argument, an array, or an object's fields | Swap, sort in place, Prepend, Withdraw | Before-and-after states; aliasing; class invariants |
| Console and file I/O | Text read and written | Read a number, print a report, process a file of records | Separate the I/O from a pure core, then test the core |
| Interaction over time | A conversation with a person or device | Validation loop, menu, guessing game, turn-based game | A state machine: states, inputs, responses, end states |
| Concurrency | Several activities at once | (Beyond an intro course) | Interleavings and shared-state hazards |

### Jackson's frames as the interaction vocabulary

Jackson's five basic frames name the common shapes of whole programs. All five show up in introductory work. A **transformation** turns input files into output files by rules (read grades, write a report). An **information display** observes something and presents it (a dashboard, a running total shown each turn). A **simple workpiece** lets a user create and edit objects (a to-do list, a text editor, a drawing). **Commanded behavior**, where an operator's commands control something (a menu-driven inventory system, a game), is the frame most intro "programs" fall into. **Required behavior** (a thermostat, a traffic light) is where state machines become the natural model.

The design rule that follows from both sources is to keep effects at the edges. Fisler's Rainfall discussion argues for teaching "separate I/O from core processing" as a principle, and Van Roy and Haridi's ordering gives the reason: the pure core can be tested and reasoned about by substitution, while the effectful shell stays small. A book can make this concrete by having every interactive program call pure methods that were written and tested first.

## Facet 6: program structure, and the reasoning layer

Program structure is how the solution is assembled from parts. A problem that looks hard is often several easy problems joined, and the join is where students fail; the Composition section below covers that evidence in detail. The values on this facet, from least to most structure:

| Structure | What it means | Examples |
| --- | --- | --- |
| Single plan | One family, one method | Count the evens |
| Helper decomposition | Name a subproblem and solve it in its own method ("wishful thinking" in HtDP's design by composition) | AverageDigit from SumDigits and CountDigits; IsPrime used by CountPrimes |
| Plan composition | Several plans abutted, merged into one pass, or nested | Rainfall; range as max minus min; selection sort as "find min index" nested in a pass |
| Procedural abstraction | Turn similar methods into one with a parameter for the part that varies | Filter with a predicate; Fold with an operation; a comparator for sorting |
| Data abstraction | Hide a representation behind operations and protect its invariants | A Stack or BankAccount class; a linked list behind Add and Remove |
| Type abstraction | Make code work for many element types | Generic `LinkedList<T>`; `Max<T>` with a comparison |

### The reasoning layer

Every facet value comes with a way to argue that a solution is correct, and a book that classifies problems can also classify the arguments. Five kinds of reasoning cover the introductory range.

| Reasoning | Applies to | What students write |
| --- | --- | --- |
| Contract | Every problem | Inputs, precondition, postcondition, and the answer for empty or no-solution inputs |
| Tests from the contract | Every problem | Boundary cases from Facet 2 (empty, one item, ties, limits) and Facet 1 (none found, several found) |
| Loop or recursion invariant | Accumulator, traversal and decrease-and-conquer strategies | What is true after k steps; why the final state implies the postcondition |
| Termination measure | Generative strategies and interaction loops | A quantity that shrinks each step, or the input that ends the protocol |
| Class invariant | Visible mutation and data abstraction | What every public method must preserve, such as "balance ≥ 0" |

Invariants are usually taught as something to guess. Furia, Meyer and Velder's [survey](https://arxiv.org/pdf/1211.4470), building on Gries and Dijkstra, classifies how an invariant is *derived* from the postcondition, which turns guessing into a small set of moves. Constant relaxation replaces a bound with a variable ("sum of a\[0..n)" becomes "sum of a\[0..i)"). Term dropping removes a conjunct (linear search drops "and the target is found"). Uncoupling splits one variable into two related ones, aging shifts a variable back by one iteration to fix off-by-one timing, and backward reasoning derives an inner loop's goal from what the outer loop needs. Their worked examples span searching, arithmetic, sorting, dynamic programming and data structures, so the same moves serve the whole strategy facet.

### The student-facing procedure

Students need a procedure that walks them through the facets when facing a blank page. Loksa et al. (CHI 2016) taught high-school students [six explicit stages](https://faculty.washington.edu/ajko/papers/Loksa2016ProgrammingProblemSolving.pdf): reinterpret the prompt, search for analogous problems, search for solutions, evaluate a solution before coding, implement, and evaluate the implementation. Compared with a control camp, the taught group showed more independent problem-solving, more self-initiated work and larger self-efficacy gains (48 students; the authors note a time-of-day confound). The facets give content to the first three stages. Reinterpreting the prompt means writing the contract and naming the task kind and data shape. Searching for analogous problems means looking up the family with the same facet values. Searching for solutions means choosing a strategy that fits.

Task formats such as tracing, explaining, debugging, testing and modifying code are a separate axis from all six facets. Any problem can be posed in any format, and Xie et al.'s skill sequence (read before write, semantics before templates) governs that axis.

## Validation: 28 problems on six facets

A framework for all of programming should give every problem in the scope a value on every facet, and it should separate problems that students confuse. The set below spans an introductory course and its bridge to CS2. The classifications are mine and have not been checked by a second rater.

| Problem | Task kind | Data shape | Dependency | Strategy | Effects | Structure |
| --- | --- | --- | --- | --- | --- | --- |
| Fahrenheit to Celsius | Function | Atomic | Local | Direct | Pure | Single plan |
| Letter grade from a score | Function | Interval | Local | Case analysis | Pure | Single plan |
| Is the year a leap year? | Decision | Atomic | Local | Case analysis | Pure | Single plan |
| Ask for a password until it is correct | Interaction | Stream | Sequential state | Traversal of input until valid | Interaction | Single plan |
| Sum of the digits of n | Function | Natural number (digits) | Accumulation | Structural on n / 10 | Pure | Single plan |
| Is n prime? | Decision | Natural number | Accumulation (for all candidates) | Brute-force enumeration | Pure | Single plan |
| GCD of two numbers | Function | Two naturals | Sequential state | Decrease and conquer (Euclid) | Pure | Single plan |
| Highest score | Optimization | Indexed sequence | Accumulation | Structural traversal | Pure | Single plan |
| Index of the first negative value | Search | Indexed sequence | Accumulation (first match) | Traversal with early exit | Pure | Single plan |
| Array of the passing scores | Enumeration | Sequence to sequence | Selection | Structural, count then fill | Pure | Abutment of two plans |
| Balance after each transaction | Function | Sequence to sequence | Prefix | Accumulator | Pure | Single plan |
| Is the array sorted? | Decision | Indexed sequence | Neighborhood | Traversal with early exit | Pure | Single plan |
| Reverse an array in place | Update | Indexed sequence | Positional | Two-index traversal | Visible mutation | Single plan |
| Is the string a palindrome? | Decision | String | Positional | Two-index traversal with early exit | Pure | Single plan |
| Word frequencies in a text | Function | String to keyed collection | Grouped | Transform (split), then traverse | Pure | Abutment |
| Selection sort | Update | Indexed sequence | Order-based | Brute force (repeated minimum) | Visible mutation | Nesting |
| Merge sort | Function | Sequence | Order-based | Divide and conquer | Pure | Helper decomposition |
| Binary search | Search | Sorted sequence | Positional, guided by order | Decrease and conquer | Pure | Single plan |
| Rainfall average | Function, partial | Sequence or stream | Prefix, selection, accumulation | Structural | Pure or console I/O | Merging or abutment |
| Bank account with Withdraw | Update | Record (class) | Sequential state | Case analysis with a guard | Visible mutation | Data abstraction |
| Insert into a sorted linked list | Update | Self-referential | Order-based, local | Structural traversal | Visible mutation | Single plan |
| Height of a binary tree | Function | Intertwined | Structural | Structural recursion | Pure | Single plan |
| Tic-tac-toe winner | Decision | Grid | Aligned (rows, columns, diagonals) | Brute force over eight lines | Pure | Helper decomposition |
| Menu-driven inventory | Interaction | Stream and keyed collection | Sequential state | Command loop with case analysis | Interaction | Composition and data abstraction |
| Path through a maze | Search | Grid as graph | Combinatorial | Backtracking | Pure, or a mutated visited set | Helper decomposition |
| Fewest coins for change | Optimization | Natural number and coin set | Combinatorial, overlapping | Greedy (standard coins) or dynamic programming | Pure | Single plan |
| Generic `Max<T>` with a comparer | Optimization | Sequence and a function | Accumulation | Structural traversal | Pure | Type abstraction |
| Traffic-light controller | Interaction | Enumeration of states | Sequential state | Case analysis per state (state machine) | Interaction | Single plan |

### What the table shows

Every problem received a value on every facet, including the ones the first research could not place (password loop, GCD, word frequencies, bank account, maze, traffic light). Two cells needed more than one value: Rainfall has three dependency kinds because it is a composed problem, which is what Facet 6 is for. Coin change has two strategies because greedy works only for some coin systems, which is a good lesson about strategy depending on the input domain.

The facets separate pairs that students confuse. "Does any score fail?" and "is the array sorted?" share task kind, data shape and strategy, and differ only in dependency (accumulation versus neighborhood); the neighborhood version is where the off-by-one bug at the last index appears. Sum of digits and sum of an array share everything except data shape, which is why they can be taught as one family in two chapters. Binary search and linear search differ in data shape (sorted) and strategy, and a student who misses the precondition "sorted" has misread the data shape.

An obvious next step is to test whether the facets can be applied consistently. Sajaniemi validated the roles of variables with a second classifier, and Ben-Ari and Sajaniemi measured how well 51 educators could assign roles after brief training. The same design would work here: two instructors classify the same problem set independently, and the facets or their values get revised where they disagree.

## Sequencing: organizing a book with the facets

The facets say what kinds of problems exist; a book still has to choose one facet as its spine and decide when each value of the others appears. The proposal here is to use data shape as the spine, revisit the task kinds at every shape, and introduce strategies and effects in order of reasoning difficulty. This is HtDP's ordering (fixed-size data, arbitrarily large data, abstraction, intertwined data, generative recursion, accumulators) extended with the effects and interaction a C# course needs.

Three arguments support data shape as the spine. A new shape gives students a template before they have any problem-specific idea, which addresses Muller et al.'s finding that novices "do not know where to start". Task kinds are independent of shape (Facet 2), so the same five questions can recur in every part, which is the grouping of similar problems that pattern-oriented instruction depends on. Strategies get harder in a known order (structural before generative), and each new shape opens new strategies at the right moment: arrays bring binary search, recursive data brings structural recursion, graphs bring backtracking.

The alternatives are worth naming. A spine of strategies is the standard algorithms-course organization (Levitin) and suits a second course better. A spine of task kinds (all decision problems, then all search problems) groups problems whose code looks very different, which would weaken the template support novices need.

### A sketch of the parts

Each part adds one new data shape and at most one new value on each other facet. The "five questions" row in every part is the same exercise set (decision, search, counting, optimization, enumeration) posed on the new shape.

| Part | New data shape | Task kinds | New strategies | New effects | New structure |
| --- | --- | --- | --- | --- | --- |
| 1. Values and decisions | Atomic; intervals and itemizations | Function, decision | Direct, case analysis | Pure methods; console output | Helper methods |
| 2. Repetition over numbers and input | Natural numbers; input streams | The five questions over generated values; interaction | Structural on n, brute-force enumeration, accumulator | Local state; validation and menu loops | Plan composition |
| 3. Modeling with records | Records and classes | Function, update | Case analysis on fields | Visible mutation; class invariants | Data abstraction |
| 4. Sequences | Arrays and strings | The five questions; positional, neighborhood and order-based problems | Two-index traversal, early exit, decrease and conquer, sorting | In-place mutation; file I/O | Nesting; count-then-fill |
| 5. Recursive data | Linked lists, then trees | The five questions again | Structural recursion; accumulators | Mutating links | Procedural and type abstraction |
| 6. Keys, grids and graphs | Dictionaries, sets, grids, graphs | Grouped problems; search, counting and optimization over combinations | Transform and conquer, backtracking, greedy, a first dynamic program | Visited sets | Choosing a data structure |
| 7. Whole programs | Combinations of the above | Interaction | State machines | Jackson's frames: transformation, workpiece, commanded behavior | A pure core with an I/O shell |

This table is a starting proposal for discussion, not a tested sequence. Its testable claim is narrower: if every part reruns the five questions, a student's error rate on each task kind should fall across parts, which the learning-curve method of Demirtas et al. (2024) could measure.

## Deep dive: accumulation problems

This section and the next two zoom into one region of the framework: problems whose dependency structure is accumulation over a collection (Facet 3). Here a single formula connects four views of a problem. The goal view says what the answer means, the specification view writes it as a quantifier, the plan view says what state the loop keeps, and the code view gives the loop and later the LINQ expression.

*Diagram: One formula ties the four views of a problem together (four views of one problem · linked by the four questions)*

The same four answers appear in every view: as a goal statement, as the parts of the quantifier, as the loop's state, and as the code's initialization, test and update.

### The formal shape

Burgos-Ortiz et al. write a quantification problem as Q over a traversal domain, with an optional filter and an expression per item. In functional terms that is a filter, a map, and a reduce with a starting value:

```latex
\mathop{Q}_{x \leftarrow xs \,\mid\, p(x)} f(x) \;=\; \mathrm{reduce}(\oplus,\, e)\big(\mathrm{map}\ f\ (\mathrm{filter}\ p\ xs)\big)
```

Bird's first homomorphism theorem says every list homomorphism has this reduce-after-map form, so the formula is the general case for this family, not one example of it ([Gibbons 1996](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/8DB1295DC8EB3C4942FB635C439B016E/S0956796800001908a.pdf/functional_pearls.pdf)).

### Four questions a student can ask

Each symbol in the formula becomes a plain question. Students answer these before writing any code, and the answers fill in the loop skeleton directly.

| Symbol | Question | Where the answer goes in the loop |
| --- | --- | --- |
| p | Which items count? | The `if` inside the loop |
| f | What does each item contribute? | The expression added, compared, or stored |
| ⊕ | How do two contributions combine? | The update statement |
| e | What is the answer when no items count? | The initialization before the loop, and the empty-input test |

Two algebraic facts about ⊕ do further teaching work. If ⊕ has no identity (max, min, first match), the problem has no natural answer for empty input, so the contract needs a precondition or an explicit "none" result. This is why Burgos-Ortiz requires a non-empty collection for Max, Min and Search, and why LINQ's `Max` and unseeded `Aggregate` throw on empty sequences while `Sum` returns 0.

If ⊕ has an absorbing element (true for or, false for and), the loop can stop as soon as the accumulator reaches it. That is the formal reason Exists, ForAll and Search allow early exit, and it explains Barua and Cheon's termination dimension and the short-circuit behavior of `Any` and `All`.

### Where the formula stops

Many beginner problems fall outside this shape, and the catalog needs named families for them. Each is a small extension of the core idea.

- Prefix results: running totals, "stop at the sentinel". The answer at each position depends on everything before it (scan, take-while).
- Neighborhood: consecutive differences, "is it sorted", runs. The step reads two adjacent items (pair each item with the next).
- Composite state: average, max with its index. One pass needs a tuple of accumulators; this is where composition begins.
- Generation: digits of a number, a countdown, a range. The structure is produced from a seed (unfold).
- Case analysis: no collection at all; the result is chosen by conditions that must cover every input once.
- Rearrangement: reverse, sort. Halves combine with real work (merge), or the result depends on positions across the whole input.
- Search over combinations: pairs, subsets, paths. Nested traversals or recursion over choices; this is where algorithm design paradigms take over.

## Collection problems: the quantification catalog

The first nine families come from Burgos-Ortiz's quantification taxonomy; Filter and Tally are added because de Raadt and Barua and Cheon treat them as distinct plans. Each row fills the four questions once, so a chapter entry can be generated from its row.

| Family | Question it answers | Combine (⊕) | Empty input / loop start | Early exit | Main variable role | C# LINQ |
| --- | --- | --- | --- | --- | --- | --- |
| Sum | What is the total of the contributions? | + | 0 | No | Gatherer | `Sum` |
| Product | What is the product of the contributions? | × | 1 | On 0, if allowed | Gatherer | `Aggregate(1, …)` |
| Count | How many items satisfy p? | + of 1s | 0 | No | Gatherer | `Count(p)` |
| Exists | Does any item satisfy p? | or | false | On true | One-way flag | `Any(p)` |
| ForAll | Does every item satisfy p? | and | true | On false | One-way flag | `All(p)` |
| Search | Which item (or position) first satisfies p? | keep the first | None: needs a "not found" result | On found | One-way flag plus most-recent holder | `First`, `FirstOrDefault`, `FindIndex` |
| Max / Min | Which value is best by a criterion? | max, min | None: precondition, first element, or an extreme seed | No | Most-wanted holder | `Max`, `Min`, `MaxBy` |
| Map | What new collection comes from transforming each item? | append | Empty collection | No | Gatherer (collection) | `Select` |
| Filter | Which items should be kept? | append if p | Empty collection | No | Gatherer (collection) | `Where` |
| Tally | How many items fall in each category? | + per key | All counts 0 | No | Gatherer (array or dictionary) | `GroupBy` with `Count` |

Three notes on the table. Max seeded with `int.MinValue` (de Raadt's "extreme opposite" initialization) works by inventing an identity, which is worth naming because it fails when the criterion has no natural extreme. Burgos-Ortiz files Max under Extremal while Barua and Cheon file it under Searching; the disagreement is a good exercise, since max can be read as either a combine or a running comparison. Count's role depends on the loop: counting every input is a stepper in Sajaniemi's scheme, while counting matches is a gatherer.

### Acquisition is a separate axis

Burgos-Ortiz gives each family's loop for a numeric range, an array, a stream, a linked list and an iterator, and Barua and Cheon make acquisition one of their four dimensions. For a course that runs from basic C# into data structures, this is the reuse point. The same Count or Search plan reappears unchanged when students meet `List<T>`, a hand-built linked list, or a queue; only the traversal changes.

## Composition

Composition gets its own layer because a student can know Sum, Count and Filter separately and still fail to combine them. De Raadt's three integration types, Fisler's composition operators and the functional laws describe the same four moves.

| Move | De Raadt | Fisler's code | Formal counterpart | Question for the student |
| --- | --- | --- | --- | --- |
| Do one plan, then the next | Abutment | `;` | Function composition (a pipeline) | What does the second step need from the first? |
| Do two plans in the same pass | Merging | `&` or `\|` | Tupling: two folds become one fold over a pair (the "banana split" law) | Do both plans traverse the same items with the same filter? |
| Put one plan inside another | Nesting | (inside a task) | The inner plan becomes the outer fold's step, or a nested quantifier | Which plan runs once per item of the other? |
| Protect a step from bad input | Guarded exception | `→` | Case analysis on a result with no identity | Which inputs make this step undefined? |

Fusion connects the first two rows: a filter followed by a sum equals one loop with an `if` inside. Students can learn both forms and the rule that converts one into the other, which is more useful than declaring one of them correct.

### Rainfall as the checkpoint problem

Use Fisler's wording: average the non-negative values that appear before the first -999, with negatives other than -999 possible. The six tasks map onto the catalog as Take-while (sentinel), Filter (negatives), Sum, Count, Guard (division by zero) and Average.

```latex
\mathrm{avg}(xs) = \frac{\mathrm{sum}(ys)}{\mathrm{count}(ys)}, \quad ys = \mathrm{filter}(x \ge 0)\big(\mathrm{takeWhile}(x \ne -999)\ xs\big), \quad \text{defined only if } ys \neq [\,]
```

The three common solution structures are the composition moves applied differently:

- Clean First abuts a cleaning pass, then sums and counts the cleaned list.
- Clean Multiple runs two separate cleaning-and-accumulating passes.
- Single Loop merges everything into one fold over a (sum, count) pair, fused with both filters.

In Fisler's data, 87 of 218 students wrote Clean First, 43 Clean Multiple and 38 Single Loop. The most frequent coded error was a partial division-by-zero guard: 33 students checked the original list for emptiness but not the cleaned one. A Java CS1 given the same wording produced 50 Single Loop solutions out of 51, and Simon's C# cohort of 149 had 36% with no pertinent code.

Two teaching points follow. First, order matters: filter and take-while do not commute here, because removing negatives first also removes -999 and the sentinel never fires. Second, the guard belongs after cleaning, because average has no identity and the empty case appears only after filtering. Both points are instances of rules students can check with the four questions.

## Learning progression

Students should meet each family concretely, learn to recognize it, then write it, and only then see the shared formula. This order follows four findings: Xie et al. (2019) sequence tracing before template use and report better completion and fewer errors; subgoal-labeled worked examples raised early scores and lowered variance across a semester of 265 students (Margulieux et al. 2020); concrete plans showed cleaner learning curves than abstract ones (Demirtas et al. 2024); and grouping similar problems helped students see structure (Muller et al. 2007).

1. Trace one family in a worked example. Label the subgoals (initialize, get next item, test, update, finish) and name each variable's role.
2. Read variants of the same family with different cover stories. Students mark subgoals and roles and explain the code in plain English.
3. Write the family from a skeleton with fading support: complete a blank, then a whole loop body, then the whole loop.
4. Answer the four questions in prose before coding. Repeat steps 1 to 4 for three or four families.
5. Introduce the shared formula once those families are familiar. Compare their four answers in one table and show that only p, f, ⊕ and e changed.
6. Classify unlabeled problems in mixed sets before writing code. This is Burgos-Ortiz's "categorize the problem" step and it trains discrimination between families.
7. Compose: two goals with abutment, then merging, then nesting, with Rainfall as a checkpoint. Students say which move they chose and why.
8. Re-express: write the LINQ form, convert between loop and pipeline by fusion, and predict empty-input behavior from the identity rule.
9. Change acquisition: rerun known families over `List<T>`, a linked list, a stream of input lines and recursion.
10. Extend beyond the formula: scan, neighborhood, unfold, rearrangement, then search over combinations as the bridge to algorithm design.

## Chapter template and exercises

Each family gets one entry with the same fields, so readers learn where to look and the entries can be compared side by side.

1. Name and the one-sentence question it answers.
2. A contract: inputs, output, precondition, and the result for empty or no-match input.
3. The four answers: which items, what each contributes, how they combine, the empty answer.
4. A worked example with subgoal labels and variable roles, plus the loop invariant in words.
5. Acquisition variants: array, `List<T>`, linked list, input stream.
6. The LINQ form and how its behavior differs from the loop (laziness, early exit, empty input).
7. Boundary tests: empty, no match, one item, ties, overflow.
8. Related families and the confusions between them (Count versus Exists, Search versus Filter, Max versus Search).
9. Composition hooks: which other families it is commonly merged with or nested inside.

### Exercise types

Each type targets one skill, and a chapter can use them in this order.

| Exercise | Skill it builds | Example prompt |
| --- | --- | --- |
| Trace | Reading semantics | Fill in the values of `count` and `i` after each iteration. |
| Explain | Recognizing a template | Describe what this loop computes in one English sentence. |
| Classify | Discrimination | Which family is this problem? Answer the four questions. No code. |
| Complete | Writing with a template | Fill in the initialization and update. |
| Write | Writing from a contract | Given the contract and tests, write the method. |
| Boundary | Contracts and identity | What should this return for an empty list? Write the test first. |
| Compose | Plan composition | Solve with two passes, then merge into one. Say which is clearer. |
| Rewrite | Equivalence | Convert the loop to LINQ and back. Note any behavior that changed. |

Classify problems should not name the family in their wording. Burgos-Ortiz recommend rewording a problem until it matches a category; doing that rewording is the exercise.

## Appendix: review of the two earlier answers

ChatGPT's fact-checking is mostly accurate and its corrections to my first answer are fair. Its weakness is integration: it lists seven routes and five dimensions in parallel without showing the mechanism that ties them together, so a reader still has to do the weaving.

### Claims checked against the sources

| Claim | Verdict | What the source shows |
| --- | --- | --- |
| "Consume, produce, or both" is too coarse for a top level | Agree | The split overlaps (map consumes and produces) and does not tell a beginner what to compute. I withdraw it as the organizing level. |
| Histomorphisms describe DP but do not by themselves give DP's efficiency | Agree | Sharing or memoization of subresults is a separate concern. |
| Sajaniemi's roles covered nearly all variables in that corpus | Confirmed | [109 programs from three Pascal textbooks](https://ppig.org/files/2002-PPIG-14th-sajaniemi.pdf); 1.1% classified "other", none in the two novice books. |
| Fisler's Rainfall study is not causal evidence for functional pipelines | Confirmed | [Five courses, four schools, 218 coded solutions](https://web.cs.wpi.edu/~kfisler/Pubs/icer14-rainfall/icer14.pdf), list input with no I/O. Fisler herself disclaims a paradigm argument. |
| Fisler's version has six tasks | Confirmed | Sentinel, Negative, Sum, Count, DivZero, Average. |
| "Most novice errors are plan-composition errors" was too broad | Agree | I relayed a secondary summary. The narrower claim stands: composition is a documented, consequential difficulty. |
| De Raadt names three integration types | Confirmed, one label off | The [source](https://michaelderaadt.net/wp-content/uploads/2020/12/strategies-reference.pdf) calls the first one "abutment", not "sequence". |
| Barua and Cheon analyze loops on four dimensions | Confirmed | [Acquisition, manipulation, storage, termination](https://www.cs.utep.edu/cheon/techreport/tr14-65.pdf); seven loop patterns. They file Max under Searching, which differs from Burgos-Ortiz. |
| Burgos-Ortiz links contracts to goal categories and schemas | Confirmed, but undersold | The source has a precise taxonomy (below). ChatGPT's Route 1 table (Compute, Decide, Find, Update, Reorder...) is its own synthesis, not the paper's. |
| More specific plans showed clearer learning than abstract ones | Confirmed | [Ten plans across seven semesters](https://icer2024.acm.org/details/icer-2024-papers/30/Validating-Refining-and-Identifying-Programming-Plans-Using-Learning-Curve-Analysis), using learning-curve analysis. |
| LINQ differs from loops on laziness, short-circuiting, empty input | Agree | The empty-input differences follow from a single rule about identity elements (next section). |

### One correction to ChatGPT's dependency argument

ChatGPT shows that sort does not satisfy sort(xs ++ ys) = sort(xs) ++ sort(ys), while map and filter do. The equation is right but the conclusion needs adjusting. Sort is still a list homomorphism; its halves combine with merge instead of concatenation, and [Gibbons (1996)](https://cs.ox.ac.uk/publications/publication2365-abstract.html) uses exactly this to derive mergesort from insertion sort.

The useful distinction is therefore the operation that joins two halves' results. Concatenation gives the element-wise families (map, filter). A simple operation on values gives the summary families (sum, any, max). An operation that does real work gives rearrangements (merge for sort). That is a sharper version of ChatGPT's Route 2.

### What both answers missed

- Burgos-Ortiz's quantifier form is the bridge between the student-facing catalog and the formal theory, and it was available in a source ChatGPT already cited.
- The identity element of the combining operation predicts the loop's initial value, the answer for empty input, and which LINQ calls throw. The absorbing element predicts when a loop may stop early.
- Each composition operator has a formal counterpart that tells students when plans can share a loop and when their order matters.
- Neither answer used the instruction-design research on sequencing skills ([Xie et al. 2019](https://faculty.washington.edu/ajko/papers/Xie2019IntroCSTheoryOfInstruction.pdf)) or subgoal-labeled worked examples ([Margulieux, Morrison and Decker 2020](https://doaj.org/article/9a2c85d66fd54ec9ab019e9a510bbf17)).
- Simon (2013) ran Rainfall in a C# CS1 with 149 students, which is the closest published comparison point for a C# book (reported in Fisler 2014).

## Open questions and next steps

- [ ] Recover the full list of about thirty algorithmic patterns from Muller, Ginat and Haberman. The original catalog was published in Hebrew (Ginat et al. 2001); the 2004 and 2007 ITiCSE papers or the authors are the likely route.
- [ ] Read Muller et al. (2007) in full before citing effect sizes; only the abstract has been checked.
- [ ] Read Spohrer and Soloway (1986) in full before citing any error proportions.
- [ ] Find a citable source for the banana-split (tupling) law, likely Fokkinga, and for fusion, before using them in the book.
- [ ] Decide where Max lives: Extremal (Burgos-Ortiz) or Searching (Barua and Cheon), or present both readings.
- [ ] Test the catalog's granularity with course data. Demirtas et al. (2024) show how to fit learning curves per plan; the same method could check which families students learn as separate skills.
- [ ] Test whether teaching named operations (`Where`, `Sum`, `Count`) changes Rainfall structures in a C# course, comparing against Simon's C# results and Fisler's Java comparison group.
- [ ] Read the full source pages behind the Microsoft LINQ empty-sequence behavior before printing exact exception types.

Added when the scope widened to all of programming:

- [ ] Run a two-rater test: two instructors classify 50 or more problems on the six facets independently, and the facets get revised where agreement is low.
- [ ] Decide whether interaction belongs on Facet 1 (task kind), Facet 5 (effects), or both. It currently appears on both, which is a sign the facets overlap there.
- [ ] Decide whether nested quantification (all pairs, matrix operations, "for each row, for each column") needs its own dependency value; it is currently split between aligned and combinatorial.
- [ ] Look for empirical studies of teaching generative recursion, backtracking and dynamic programming in a first course. None were found in this pass.
- [ ] Look for a taxonomy of string-processing problems for novices. None was found; strings are currently classified only as an indexed sequence.
- [ ] Read HtDP's chapters on generative recursion and accumulators in full rather than from the table of contents, since Facet 4 leans on them.
- [ ] Read Gries (1981) directly for the invariant-derivation heuristics; they are cited here through Furia, Meyer and Velder.

## Source register

The first table lists the forty-five sources from the first round, grouped by strand. The second lists the sources added when the scope widened to all of programming. The Checked column records what was actually opened while preparing this document; update it as you read.

| Source | What it holds | Tags | Checked |
| --- | --- | --- | --- |
| [Meijer, Fokkinga, Paterson 1991, Bananas, Lenses, Envelopes and Barbed Wire](https://research.utwente.nl/files/6142049/meijer91functional.pdf) | Founding calculus of recursion operators: cata, ana, hylo, para | formal, recursion-schemes | Not yet opened |
| Bird and de Moor 1997, Algebra of Programming | Book-length calculational theory of programs over datatypes | formal, textbook | Not yet opened |
| [Hutton 1999, Universality and expressiveness of fold](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/CDBAA53C7120E23CBBBE206FD47FDBAA/S0956796899003500a.pdf/tutorial_on_the_universality_and_expressiveness_of_fold.pdf) | Map and filter defined as folds; the universal property for proofs | formal, fold, intro | Not yet opened |
| Gibbons 2003, Origami Programming | Readable introduction to folds and unfolds on lists and trees | formal, fold, intro | Not yet opened |
| [Hinze, Wu, Gibbons 2013, Unifying Structured Recursion Schemes (ICFP)](https://www.cs.ox.ac.uk/people/Ralf.Hinze/publications/ICFP13.pdf) | Unifies recursion schemes with adjoint folds; word count as a paramorphism | formal, recursion-schemes | Abstract or excerpt |
| [Hinze and Wu 2016, extended study (JFP)](https://www.cambridge.org/core/journals/journal-of-functional-programming/article/unifying-structured-recursion-schemes/2CF2B29B85890E893F9761EA1C3B709E) | Extended version with a tour of schemes in Haskell | formal, recursion-schemes | Abstract or excerpt |
| [Hinze, Wu, Gibbons 2015, Conjugate Hylomorphisms (POPL)](https://www.cs.ox.ac.uk/publications/publication8837-abstract.html) | Nearly every structured recursion scheme as one conjugate rule | formal, recursion-schemes | Abstract or excerpt |
| [Wu 2013, Structured Sharing for Dynamic Programming (IFL)](https://www.cs.ru.nl/P.Achten/IFL2013/symposium_proceedings_IFL2013/ifl2013_submission_24.pdf) | Histomorphisms describe DP; efficiency needs explicit sharing | formal, dynamic-programming | Not yet opened |
| Bird 1987, An Introduction to the Theory of Lists | Homomorphism lemma: every list homomorphism is a reduce after a map | formal, homomorphism | Not yet opened |
| [Gibbons 1996, The Third Homomorphism Theorem (JFP)](https://cs.ox.ac.uk/publications/publication2365-abstract.html) | Left-and-right computable implies homomorphism; mergesort from insertion sort | formal, homomorphism, sorting | Abstract or excerpt |
| [Hu, Iwasaki, Takeichi 1996, List homomorphisms by tupling and fusion](https://unpaywall.org/10.1007%2F3-540-61550-4_166) | Making non-homomorphisms homomorphic by carrying extra state | formal, composition | Abstract or excerpt |
| [Burgos-Ortiz, Galve-Francés, García-Martín 2000, From Problems to Programs (EuroPLoP)](https://hillside.net/europlop/HillsideEurope/Papers/EuroPLoP2000/2000_Burgos-OrtizEtAl_FromProblemsToPrograms.pdf) | Classify by postcondition into quantification families, then apply a loop schema | taxonomy, contracts, cs-ed, core | Full text read |
| [Barua and Cheon 2014, Catalog of While Loop Specification Patterns](https://www.cs.utep.edu/cheon/techreport/tr14-65.pdf) | Seven loop patterns on four dimensions, each with an intended-function spec | taxonomy, loops, verification | Full text read |
| [de Raadt, Programming Strategies Reference](https://michaelderaadt.net/wp-content/uploads/2020/12/strategies-reference.pdf) | Eighteen CS1 plans plus abutment, merging and nesting | plans, composition, cs-ed | Full text read |
| [Sajaniemi 2002, Visualizing Roles of Variables (PPIG)](https://ppig.org/files/2002-PPIG-14th-sajaniemi.pdf) | Nine roles derived from 109 textbook programs, with frequencies | roles, empirical | Full text read |
| [Sajaniemi, Roles of Variables home page](https://saja.kapsi.fi/var_roles/role_changes.html) | Versions of the role set and teaching materials | roles | Abstract or excerpt |
| [Ben-Ari and Sajaniemi 2004 (ITiCSE)](https://cs.uef.fi/pub/Reports/A-2003-6.pdf) | 51 educators learn and assign roles; their views on teaching them | roles, empirical | Abstract or excerpt |
| Soloway 1986, Learning to Program = Learning to Construct Mechanisms and Explanations (CACM) | Plans, plan composition, and the origin of Rainfall | plans, composition, foundational | Not yet opened |
| [Spohrer and Soloway 1986](https://citeseerx.ist.psu.edu/document?doi=56ddbdf20da2c1a26c7983de13d489bee238a907&repid=rep1&type=pdf) | Novice bugs and plan composition in introductory Pascal | plans, errors, empirical | Not yet opened |
| [Fisler 2014, The Recurring Rainfall Problem (ICER)](https://web.cs.wpi.edu/~kfisler/Pubs/icer14-rainfall/icer14.pdf) | 218 solutions coded by composition structure and per-task errors | composition, rainfall, empirical | Full text read |
| [Fisler and Castro 2017, Sometimes, Rainfall Accumulates (ICER)](https://franciscastro.github.io/pdf/prepub-icer-2017.pdf) | Talk-alouds with four students choosing among schemas | composition, rainfall, qualitative | Abstract or excerpt |
| [Castro and Fisler 2020 (SIGCSE)](https://franciscastro.github.io/pdf/prepub-sigcse-2020.pdf) | How novices move between task-level and code-level thinking | plans, process | Abstract or excerpt |
| Simon 2013, Soloway's Rainfall Problem Has Become Harder (LaTiCE) | Rainfall in a C# CS1 with 149 students | rainfall, C#, empirical | Not yet opened |
| [Muller, Ginat, Haberman 2007, Pattern-Oriented Instruction (ITiCSE)](https://karlsmithmn.org/aree/article-2290) | Pattern-taught group decomposed and constructed solutions better | patterns, instruction, empirical | Abstract or excerpt |
| [Muller, Haberman, Averbuch 2004 (ITiCSE)](https://stemedhub.org/groups/cleerhub/wiki/article:1923) | Teacher workshop; choosing and sequencing problems by pattern | patterns, instruction | Abstract or excerpt |
| [Muller 2002, SIGCSE doctoral consortium summary](https://www.radford.edu/~sigcse/DC02/participants/muller.html) | About thirty algorithmic patterns and their definition format | patterns, catalog | Abstract or excerpt |
| [Demirtas, Zheng, Fowler, Cunningham 2024 (ICER)](https://icer2024.acm.org/details/icer-2024-papers/30/Validating-Refining-and-Identifying-Programming-Plans-Using-Learning-Curve-Analysis) | Learning curves for ten plans over seven semesters | plans, granularity, empirical | Abstract or excerpt |
| [Jain, Demirtas, Cunningham 2025, PLAID (CHI)](https://arxiv.org/pdf/2502.10618) | Process and tool for instructors to identify domain-specific plans | plans, tooling | Abstract or excerpt |
| [Cunningham 2020, Purpose-first Programming (PPIG DC; CHI 2021 paper follows)](https://www.ppig.org/files/2020-PPIG-31st-DC-cunningham.pdf) | Teaching plans by their purpose; subgoals guide plan integration | plans, instruction | Abstract or excerpt |
| [Xie et al. 2019, A Theory of Instruction for Introductory Programming Skills (CSE)](https://faculty.washington.edu/ajko/papers/Xie2019IntroCSTheoryOfInstruction.pdf) | Four skills in sequence: tracing, syntax, reading templates, writing with templates | instruction, sequencing, empirical | Abstract or excerpt |
| [Margulieux, Morrison, Decker 2020 (IJ STEM Education)](https://doaj.org/article/9a2c85d66fd54ec9ab019e9a510bbf17) | Semester-long subgoal-labeled worked examples, 265 students | subgoals, instruction, empirical | Abstract or excerpt |
| [Morrison, Margulieux, Guzdial 2015 (ICER)](https://scholarworks.gsu.edu/items/530e13c6-feb5-4b72-844f-9184f5ddbe9d) | Given versus self-generated subgoal labels in text-based programming | subgoals, empirical | Abstract or excerpt |
| Felleisen, Findler, Flatt, Krishnamurthi, How to Design Programs | Design recipe; code templates follow the shape of the data | design-recipe, textbook | Not yet opened |
| [Levitin, Introduction to the Design and Analysis of Algorithms](https://www.pearson.com/en-us/subject-catalog/p/Levitin-Levitin-Introd-Design-Analys-Algo-3-3rd-Edition/P200000003403/9780137541133) | Algorithms classified by design technique | algorithms, paradigms, textbook | Not yet opened |
| Skiena, The Algorithm Design Manual | Catalog of named problems indexed by input and output | algorithms, catalog | Not yet opened |
| Garey and Johnson 1979, Computers and Intractability | Catalog of NP-complete problems | complexity, catalog | Not yet opened |
| Rabhi and Lapalme 1999, Algorithms: A Functional Programming Approach | Design paradigms written as higher-order functions | algorithms, functional | Not yet opened |
| Cole 1989, Algorithmic Skeletons | Reusable patterns of parallel computation | parallel, skeletons | Not yet opened |
| McCool, Robison, Reinders 2012, Structured Parallel Programming | Map, reduce, scan, stencil, pipeline and related patterns | parallel, patterns | Not yet opened |
| [Asanović et al. 2006, The Landscape of Parallel Computing Research](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2006/EECS-2006-183.html) | Thirteen "dwarfs" of computation and communication | parallel, motifs | Abstract or excerpt |
| Jackson 2001, Problem Frames | Classifies whole software problems by machine, world and requirement | requirements, software | Not yet opened |
| [Microsoft Learn, Enumerable.All](https://learn.microsoft.com/en-us/dotnet/api/system.linq.enumerable.all) | LINQ semantics, including empty-sequence behavior | C#, LINQ, reference | Not yet opened |
| Ginat, Menashe, Taya 2013 (ISSEP) | Novice difficulties with interleaved pattern composition | composition, empirical, lead | Not yet opened |
| Hassan, Cunningham, Zilles 2023 (ICER) | Beacons, variable roles and abstract tracing for reading program intent | roles, tracing, lead | Not yet opened |
| Proulx 2000 (SIGCSE) and Wallingford's elementary patterns | Loop and programming patterns that Burgos-Ortiz builds on | patterns, lead | Not yet opened |

| Source | What it holds | Tags | Checked |
| --- | --- | --- | --- |
| [Felleisen et al., How to Design Programs 2e, table of contents](https://htdp.org/2023-8-14/Book/index.html) | Data-definition taxonomy; structural versus generative recursion; accumulators | data-shape, strategy, design-recipe | Abstract or excerpt |
| [Levitin, problem types and design techniques (lecture notes)](https://www.csl.mtu.edu/cs4321/www/Lectures/Lecture%201%20-%20Course%20Introduction.htm) | Seven problem types and eight design techniques | strategy, algorithms, domains | Abstract or excerpt |
| [Skiena, Stony Brook Algorithm Repository](https://algorist.com/algorist.html) | Catalog of named problems in seven categories | algorithms, catalog, domains | Full text read |
| [Van Roy and Haridi 2004, CTM front matter](https://webperso.info.ucl.ac.be/~pvr/parts/front.pdf) | Computation models built by adding one concept at a time | effects, paradigms, formal | Abstract or excerpt |
| [Computational problem (Wikipedia)](https://en.wikipedia.org/wiki/Computational_problem) | Decision, search, counting, optimization and function problems as relations | task-kind, formal | Full text read |
| [Problem frames approach (Wikipedia)](https://en.wikipedia.org/wiki/Problem_frames_approach) | Jackson's five basic frames for whole programs | effects, interaction, requirements | Full text read |
| [Furia, Meyer, Velder, Loop invariants: analysis, classification, and examples](https://arxiv.org/pdf/1211.4470) | Five ways to derive an invariant from a postcondition, across many algorithm domains | reasoning, invariants, formal | Full text read |
| [Loksa et al. 2016, Programming, Problem Solving, and Self-Awareness (CHI)](https://faculty.washington.edu/ajko/papers/Loksa2016ProgrammingProblemSolving.pdf) | Six explicit problem-solving stages; controlled camp study, 48 students | process, metacognition, empirical | Full text read |
| [ACM CS2023, Software Development Fundamentals core](https://csed.acm.org/?p=1374) | Curricular scope of a first course | scope, curriculum | Full text read |
| FunCS sections [1.3](https://fundamentals-of-computer-science.github.io/ch1/ch1-3.html), [2.4](https://fundamentals-of-computer-science.github.io/ch2/ch2-4.html), [3.3](https://fundamentals-of-computer-science.github.io/ch3/ch3-3.html), [4.4](https://fundamentals-of-computer-science.github.io/ch4/ch4-4.html) | The current course's problem set, used only to check scope | scope, course | Full text read |
| Gries 1981, The Science of Programming | Deriving programs and loop invariants from specifications | reasoning, invariants, textbook, lead | Not yet opened |
