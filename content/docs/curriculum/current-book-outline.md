---
title: Current book coverage and beta lesson planning outline
draft: true
---

# Current book coverage and beta lesson planning outline

The current book develops programming through four kinds of data: booleans, numbers, arrays, and classes connected into linked lists. Across those chapters, students repeatedly store data, compute with it, control execution, define reusable computations, and build larger representations. The repeated questions provide continuity, but the individual sections contain very different amounts of new work. A beta lesson sequence should follow the procedures students need to learn, rather than treating each existing section as one lesson.

This is a fresh decomposition of the current source as of **30 October 2026**. It covers all twenty-one teaching pages: Chapter 0 and five sections in each of Chapters 1–4. It inventories concepts, programming tools, worked examples, and distinct practice families. It groups repeated translation exercises rather than reproducing every individual prompt. The companion [source index](current-book-source-index.md) lists all 403 headings across the twenty-six source files, including the home page and chapter overviews; the [source manifest](current-book-sources.json) records their hashes.

## Scope and reading guide

The [current home page](../../index.md) establishes `ch0/` through `ch4/` as the book's sequence. The separate [FunCS index](../../FunCS/index.md) calls itself **Archived Materials**; `current/` contains draft files. Neither supplies additional required coverage here. In particular, the archived characters-and-strings chapter is not a chapter of the current sequence. Text does appear in the current book as console input, labels, struct fields, and later object operations.

Existing beta maps and prototypes do not determine this inventory's boundaries. The proposed teaching units near the end are material to organize into lessons; they are not a replacement chapter map or a decision about lesson count. The repository's existing primary-home, blueprint, content-review, and release process can be applied after those boundaries are discussed.

“Tools” has three meanings in this outline:

- **Language and library tools:** syntax and existing operations such as `while`, `int.Parse`, and `Math.Sqrt`.
- **Constructed tools:** computations and data structures students learn to implement, such as `SumDigits`, `Filter`, and `LinkedList<T>`.
- **Reasoning tools:** translations, truth tables, expression evaluation, state tables, iteration tables, and memory diagrams.

These distinctions matter in assessment. Reading an implementation, tracing it, calling a supplied implementation, and constructing one independently provide different evidence of learning.

## Current chapter hierarchy

| Chapter | Current sections | Main progression |
| --- | --- | --- |
| 0 — Before Beginning | Programming; data organization; the five strands; definitions, translations, visualizations; practice protocol | Understand the book's model of programming and how to practice |
| 1 — Booleans | Data and Memory; Computation; Control Flow; Methods; Custom Types | Store and combine truth values, make decisions, repeat actions, define methods, group state |
| 2 — Integers and Doubles | Data and Memory; Computation; Control Flow; Methods; Custom Types | Reason about numeric representation, build loop algorithms, compose and recurse, model numeric records |
| 3 — Arrays | Data and Memory; Basic Computation; Problem Solving with Arrays; Methods on Arrays; Complex Data with Arrays | Understand references, traverse and transform collections, construct algorithms, parameterize behavior, combine structures |
| 4 — Classes and Linked Lists | Data and Memory; Basic Computation; Problem Solving with Linked Lists; Higher-Order Methods; Generics | Define reference types, control access, build and modify chains, process recursive data, parameterize element and result types |

The five-strand framework is stated as **Data Definition → Basic Computation → Control Flow → Functions → Abstraction**. The later chapters adapt those headings: Chapter 3's third section is already a collection of algorithms, and Chapter 4's fourth and fifth sections are higher-order methods and generics. The chapter numbers alone therefore understate the growth in scope.

## Chapter 0 Before Beginning

Source: [Chapter 0](../../ch0/index.md).

**Concepts and sequence**

1. Programming as defining data and computing with it.
2. Data as information; computation as transformation with a before and an after.
3. Input-to-output notation: `data_in → data_out`.
4. Data organization as a guide to computation, illustrated by finding a book by genre, author, and title.
5. The five recurring strands and their questions.
6. Exact definitions, code-to-English translations, and visual representations.
7. Practice in both directions: read code and write its meaning; read a description and write code.
8. Attempt, identify a specific question, consult the text, restart, compare, identify mistakes, and produce a corrected answer.

**Tools and examples**

- Computation arrows; addition, uppercasing text, and numeric comparison as transformations.
- A small boolean declaration as an example of code translation.
- Memory layouts, flowcharts, and data-structure diagrams are introduced as categories of explanation.
- The nine-step practice protocol is the main procedure being taught.

**Problems and evidence**

There is no numbered problem bank or end-of-chapter programming assignment. The chapter establishes a way to approach later exercises. Applying the practice protocol to an actual small problem would be new beta activity design, not migration of an existing Chapter 0 assessment.

**Planning implication**

Keep the distinction between understanding a computation, running a program, and mastering the book's study method. The current chapter does not itself provide a complete console-project setup or a sustained program-execution lesson. The beta's approved introductory tour adds such experience and should be identified as an intentional addition.

## Chapter 1 Booleans

The chapter is substantially broader than boolean logic. It introduces the initial state model, most basic control structures, ordinary methods, and custom value types.

### Section 1 Data and memory

Source: [1.1](../../ch1/ch1-1.md).

**Concepts**

- Types, values, and the two boolean values.
- Variables as named storage; binding as the association between a name and its current value.
- Sequential execution and program state as a set of bindings.
- Declaration with initialization versus rebinding an existing variable.
- Reading a variable versus writing to a variable; evaluate the right side before binding the left side.
- Value-type copying: copying a boolean creates an independent stored value.
- Observing state through output; an action can have an effect without returning a usable value.

**Tools**

`bool`, `true`, `false`, declaration, `=`, variable evaluation, `Console.WriteLine`, and the notation `bool → void`. State tables record values after statements; token-by-token explanations connect syntax to storage actions.

**Examples and problem families**

- Translate declarations, assignments, copies, and output calls.
- Write declarations and updates from descriptions.
- Copy one boolean, rebind the original, and determine what remains in the copy.
- Complete a multi-variable state table, including variables that do not yet exist.
- Create a value and display it.

**Boundary to preserve**

A copied value is not a continuing connection to its source. This is the first comparison point for array and class aliases later.

### Section 2 Computation

Source: [1.2](../../ch1/ch1-2.md).

**Concepts**

- An expression produces a value; literals and variable reads are expressions too.
- Computation reads state, transforms values, and may bind a result.
- Unary and binary operations; input/output type signatures.
- NOT, AND, OR, equality, and inequality.
- Truth tables as complete descriptions of boolean operations.
- Compound expressions, precedence, and parentheses.
- Short-circuit evaluation: an operand can be skipped even though it appears in the expression.

**Tools**

`!`, `&&`, `||`, `==`, `!=`, parentheses, truth tables, stepwise expression evaluation, and state tables containing computed bindings.

**Examples and problem families**

- Translate expressions and write them from descriptions such as “both,” “either,” “opposite,” and “different.”
- Reconstruct NOT, AND, and OR truth tables.
- Evaluate expressions such as `true || false && false` and `!(true && false) || false`.
- Identify exactly which operands are evaluated in short-circuited expressions.
- Distinguish a computed truth value from the later assignment that stores it.

**Boundary to preserve**

Computing the correct result and identifying the actual evaluation path are separate tasks. A truth table alone does not establish short-circuit understanding.

### Section 3 Control flow

Source: [1.3](../../ch1/ch1-3.md).

**Concepts and procedures**

1. Conditional execution with `if`.
2. Block scope, visibility of local variables, and updating an outer variable from an inner block.
3. Two-way decisions with `if`/`else`.
4. Ordered alternatives with `else if`; only the selected branch executes.
5. Nested decisions and the distinction between nesting and a compound condition.
6. Strings as the practical means of receiving user input.
7. Displaying a prompt, reading text, and comparing it to an expected response.
8. Repetition with `while`; checking the condition before each pass.
9. Repeating until input is accepted or a sentinel is entered.
10. Initialization, a condition, and progress toward termination; diagnosing an infinite loop.

**Tools**

`if`, `else`, `else if`, braces, `while`, `string`, string literals and equality, `Console.ReadLine`, `Console.WriteLine`, flowcharts, branch traces, loop traces, and scoped state.

**Examples and problem families**

- Translate or write single, two-way, priority, and nested decisions.
- Predict changes to outer variables and repair a variable used outside its scope.
- Password check: read text and display access granted or denied.
- Command loop: continue until `"exit"`.
- Loop-until-valid input and a loop that never changes its condition.
- Trace nested branches and write only the resulting console output.
- Count the iterations of a short loop and distinguish the final condition check from a body execution.
- Complete programs: ask “Play again?” until `"no"`; validate a username before asking for a password, with different messages for different failures.

**Boundary to preserve**

This section contains several teaching units. Input/output, scope, branch selection, and loop termination each introduce a distinct source of errors. A single “control flow lesson” would conceal those boundaries.

### Section 4 Methods

Source: [1.4](../../ch1/ch1-4.md).

**Concepts**

- Translate an input/output type signature into a method header.
- Define a named computation with typed parameters and a body.
- Distinguish a parameter from the argument supplied at a call.
- Evaluate arguments, bind parameters, compute, return, and bind or use the result at the call site.
- Multiple parameters; zero-parameter methods; `void` methods.
- `return` ends the method and supplies its result.
- Construct a boolean operation by composing operators or by branching over cases.
- Check a proposed operation against every row of its truth table.

**Tools and constructed operations**

Ordinary methods, method calls, parameter lists, block bodies, `return`, and `void`. Examples include `Not`, `Identity`, `Reject`, `And`, `Or`, `First`, and display methods. The main constructions are `Xor` and `Nor`.

**Problems**

- Read headers, translate definitions and calls, and write constant-returning, selecting, and display methods.
- Implement XOR by branching after seeing composition.
- Implement NOR by composition after seeing branching.
- Implement NAND and implication using both strategies.
- Independent review: implement XNOR and inhibition using both strategies and verify their tables.

**Boundary to preserve**

The section explicitly postpones `Func`, `Action`, and lambdas until behavior needs to become an argument. Ordinary method construction is the intended first reusable-computation procedure.

### Section 5 Custom types

Source: [1.5](../../ch1/ch1-5.md).

**Concepts**

- A struct defines a type; declaring an object creates storage for its fields.
- Public fields and accessibility.
- Field assignment and field evaluation through dot notation.
- Initialize fields before reading them in the demonstrated local-variable pattern.
- Struct assignment copies field values.
- Methods can receive structs, compute from their fields, create and return structs, or display them.
- Compose custom data, boolean computation, methods, input, and decisions.

**Tools and examples**

`struct`, `public`, field declarations, `object.Field`, struct assignment, object-valued parameters and returns, and string concatenation for labels. Recurring types are `Door`, `Switch`, `Light`, and `Permission`. Named operations include `IsSecure`, `CanEnter`, `IsUnlocked`, door-making methods, and printing methods.

**Problems**

- Define and initialize a permission record; read and display its fields.
- Translate struct declarations, field access, predicates, factories, and display methods.
- Write a `Switch` and an `IsOff` method.
- Trace a copied struct as different fields change in the original and the copy.
- Follow a complete door-status program driven by two yes/no inputs.
- Independent complete program: define `Lock`, read `IsEngaged` and `RequiresKey`, and classify its security.

**Chapter handoff**

Students leave Chapter 1 with a small language for complete programs: named state, expressions, input/output, branching, loops, methods, and grouped data. Chapter 2 extends these ideas to numbers rather than introducing programming from the beginning again.

## Chapter 2 Integers and doubles

### Section 1 Data and memory

Source: [2.1](../../ch2/ch2-1.md).

**Concepts and tools**

- Integers, 32-bit storage, and the signed `int` range from −2³¹ through 2³¹ − 1.
- Doubles, 64-bit floating-point storage, decimal-valued literals, and approximate numeric representation.
- Choosing a representation for counts versus measurements.
- Type constraints: an integer literal can initialize a `double`, but a `double` literal does not implicitly initialize an `int`.
- Numeric declaration, evaluation, copying, rebinding, and output.
- `int.MinValue`, `int.MaxValue`, `Console.WriteLine`, and state tables.

**Problems**

- Choose a type for pages, package weight, login attempts, temperature, and GPA.
- Predict which assignments compile, including `7.0` or `0.0` assigned to `int`.
- Translate numeric declarations and write declarations from descriptions.
- Trace independent numeric copies and computed bindings.
- Recall what the numeric types represent and why integer bounds exist.

### Section 2 Computation

Source: [2.2](../../ch2/ch2-2.md).

**Concepts and tools**

- Addition, subtraction, and multiplication; finite integer arithmetic and wrapping examples.
- Integer division and truncation, including a negative-operand example.
- Remainder with `%`; divisibility and parity.
- Double division and mixed numeric operands.
- Promotion and explicit casts; converting before division versus storing an already-truncated result in a `double`.
- Floating-point precision and unreliable exact equality for some computed decimal values.
- Numeric comparisons that produce booleans.
- Compound range conditions and arithmetic/comparison/logical precedence.

**Problems**

- Predict numeric results and types for integer, double, mixed, and casted arithmetic.
- Predict the source's runtime wrapping examples around the integer bounds.
- Compute quotient and remainder; determine whether a number is even.
- Compute an average that retains a fractional result.
- Diagnose `double ratio = x / y` when both operands are integers.
- Evaluate comparisons and construct inclusive ranges, negativity tests, and disjoint conditions.
- Complete a state table containing quotient, remainder, and a divisibility result.

**Boundary to preserve**

An expression's operand types determine its computation before the result is assigned. The receiving variable's type does not retroactively change integer division.

### Section 3 Control flow

Source: [2.3](../../ch2/ch2-3.md).

**Concepts and procedures**

1. Classify numeric ranges with ordered branches.
2. Produce a value with a switch expression: literal, relational, grouped `or`, tuple-pattern examples, and a fallback `_`.
3. Choose between a value-producing mapping and branches that perform actions.
4. Read numeric text with `int.Parse`; repeat input when a successfully parsed number is outside the accepted range.
5. Construct counting loops with start, boundary, and update.
6. Use update shorthand and diagnose off-by-one errors.
7. Accumulate a sum or product, choosing an appropriate initial value.
8. Act only on values satisfying a condition.
9. Search for a first match and distinguish successful search from exhausting a range.
10. Decompose an integer into digits with `% 10` and `/ 10`.

**Tools and named examples**

`switch`, patterns, `=>`, `_`, `int.Parse`, `while`, `++`, `--`, compound assignment, counters, accumulators, found flags, iteration tables, `SumTo`, `CountDivisible`, and digit-processing methods. FizzBuzz combines divisibility, overlapping cases, and ordered output decisions.

**Problems**

- Classify grades and temperatures; map day numbers and months to text.
- Decide whether a sign classification or an extra-credit message calls for a switch expression or `if`/`else`.
- Keep requesting a positive integer.
- Display `1` through `n`, compute factorial, sum multiples of 3, and sum odd numbers.
- Count integers divisible by a given divisor.
- Find the first value divisible by both 3 and 5; find the first power of 2 greater than 1000.
- Count digits and compute digit sums.
- Trace a factorial accumulator.
- Complete programs: validate a positive number and display its digit sum; map a day number and handle an out-of-range value.

**Boundary to preserve**

Range validation assumes parsing succeeded. The chapter names parse failure but explicitly leaves `try`/`catch` recovery outside its subset. Searching also emphasizes exit conditions in the loop guard rather than introducing `break` as the main pattern.

### Section 4 Methods

Source: [2.4](../../ch2/ch2-4.md).

**Concepts**

- Numeric methods can return numbers, booleans, or strings.
- Trace control entering a method, local parameter bindings, and the return to the caller.
- Package loops and local state into multi-statement bodies.
- Compose methods; distinguish a helper's result from the enclosing computation.
- Recursion as a base case and a recursive call on a smaller input.
- Trace pending work and returned results through recursive calls.
- Compare loop and recursive implementations of the same computation.

**Constructed tools and examples**

`Twice`, `Square`, `Add`, `IsEven`, `IsNegative`, `Classify`, `LetterGrade`, `SumDigits`, `CountDigits`, `AverageDigit`, `Factorial`, `CountEvensUpTo`, `SumSquares`, `SumTo`, and `Power`. The source's `AverageDigit` is an integer-returning computation; it should not be silently described as a fractional mean.

**Problems**

- Read numeric method headers and translate definitions and calls.
- Write small arithmetic, predicate, and grade-classification methods.
- Implement factorial and filtered accumulation in a method.
- Build `SumSquares` using a separately written `Square`.
- Trace `Factorial(3)`, `SumTo(3)`, `CountDigits(84)`, and a call such as `Twice(x)`.
- Write recursive digit count and digit sum.
- Write power once using a loop and once using recursion.
- Write a complete program with iterative input validation and recursive processing after validation.

**Boundary to preserve**

Writing a method, composing previously written methods, and designing a recursive method need distinct checks. The final program deliberately separates a retry loop from the recursive computation.

### Section 5 Custom types

Source: [2.5](../../ch2/ch2-5.md).

**Concepts and tools**

- Structs with integer fields and mixed field types.
- Value copying revisited with coordinates and numeric records.
- Arithmetic and predicates over fields.
- Functions that receive, return, or display structured values.
- Return a changed point rather than assuming a copied argument mutates its caller.
- Combine input validation, record construction, classification, and reporting.
- The current source writes many functions as `Func<...>` or `Action<...>` lambda values; this is a prerequisite mismatch with the earlier method sequence.

**Examples and problems**

- `Rectangle`, `Point`, `Coordinate`, `Student`, `Product`, `Pair`, and `Dimensions`.
- Calculate area and perimeter; test whether a rectangle is square or a point is at the origin.
- Create records with `MakeRectangle`, `MakePoint`, `MakeUnitSquare`, and `MakeStudent`; display them with print functions.
- Translate or write `SumCoordinates`, `MoveRight`, and `MoveUp`.
- Trace a student-grade report, including rejected scores followed by a valid score.
- Build a `Time` program with `MakeTime`, `ToMinutes`, `FromMinutes`, `AddTime`, and `PrintTime`; normalization follows from division and remainder.
- Trace independent `Pair` copies.
- Complete program: validate rectangle dimensions, create the record, and display area, perimeter, and square status.

**Chapter handoff**

Numeric algorithms supply the reusable patterns for collections: count, accumulate, filter by a condition, search, and reduce a problem to a smaller one. Structs supply the records that arrays will later contain.

## Chapter 3 Arrays

### Section 1 Data and memory

Source: [3.1](../../ch3/ch3-1.md).

**Concepts**

- An array is ordered, fixed in size, and contains elements of one type.
- References identify objects; an array variable stores a reference rather than all its elements.
- Allocation and initialization are distinct from declaring the reference variable.
- Zero-based indexing; the book's “go to the array and shift by an index” access model.
- Read and write meanings of element-access notation.
- Default values, `.Length`, and the valid index range.
- Assignment copies a reference; two variables can reach one array.
- Rebinding a reference differs from changing an element in the shared array.
- Equal contents do not imply that two arrays are the same object.

**Tools**

`T[]`, `new T[n]`, `array[index]`, `.Length`, state tables, and memory diagrams with variables separated from array objects.

**Problems**

- Translate array creation, writes, reads, and aliases, including token-by-token access explanations.
- Create arrays of integers, booleans, and doubles.
- Predict what one name observes after another name changes a shared element.
- Trace reference assignment and element mutation.
- Draw multiple variables pointing to one array and a separate array with matching contents.
- Explain why a change through an alias is visible through the original variable.

### Section 2 Basic computation

Source: [3.2](../../ch3/ch3-2.md).

**Concepts and procedures**

- Traverse forward and backward with an index.
- Coordinate initialization, condition, access, and update.
- Read elements, change them in place, or fill them using an index-based formula.
- Read user input into a collection.
- Swap two elements without losing either value.
- Count elements satisfying a condition and sum all elements.
- Explain how changes made during traversal are visible through aliases.
- Diagnose skipped elements, off-by-one bounds, and out-of-bounds access.

**Tools**

`while`, `.Length`, index variables, a temporary variable for swapping, conditional counting, accumulators, `int.Parse`, and iteration tables recording index, element, condition, and result.

**Problems**

- Translate a traversal and predict its output.
- Write backward traversal and construct its iteration table.
- Fill a countdown or index-derived array.
- Swap two specified positions.
- Count scores at or above a threshold and compute their sum.
- Repair three common traversal mistakes: `<= Length`, starting at 1, and starting a backward traversal at `Length`.
- Trace a program that replaces low scores, then processes the changed data.
- Complete program: fill eight positions with 1–8, zero the even-indexed positions, and sum the remaining values.

**Boundary to preserve**

Even positions and even values are different predicates. The final task specifically selects positions, while later filtering tasks often select values.

### Section 3 Problem solving with arrays

Source: [3.3](../../ch3/ch3-3.md).

**Concepts and algorithms**

1. Accumulation: sum, product, conditional count, and average.
2. Track a maximum or minimum; initialize from actual data when the algorithm requires it.
3. Linear search with a found flag and a `-1` missing-index sentinel.
4. Any/all checks and stopping as soon as the answer is settled.
5. Track the index of a best value, not just the value itself.
6. Two-pass filtering: count matches, allocate exactly enough storage, then fill using a separate destination index.
7. Reverse into a new array through an index mapping.
8. Selection sort: find the next minimum and swap it into the sorted prefix.
9. Insertion sort: insert the next value into the sorted prefix by shifting elements.
10. Compose several passes to solve a larger question.

**Problems**

- Diagnose a product initialized to zero and trace extrema on all-negative data.
- Compute products, negative counts, averages, and counts of letter-grade categories.
- Search for a target; find a first match or report absence.
- Check for any failing/negative value or whether all values satisfy a condition.
- Find an index of minimum or maximum.
- Filter even values, values above a threshold, or scores classified as B or better.
- Reverse an array and explain the old-to-new index mapping.
- Trace selection sort and insertion sort pass by pass; identify swaps or shifts.
- Compute a range and determine whether an array is sorted.
- Repair filter destination-index and reverse-index errors; inspect a selection-sort example presented as a bug exercise.
- Complete program: compute an average, retain values above it, sum them, and display the result.

**Boundary to preserve**

Finding one result, modifying an existing collection, and returning a new collection are different problem contracts. Sorting also adds nested traversal and a changing sorted region; it deserves more than being bundled into generic “array practice.”

### Section 4 Methods on arrays

Source: [3.4](../../ch3/ch3-4.md).

**Concepts and sequence**

- Introduce `for` by relating its initialization, condition, and update to a familiar `while` traversal.
- Package computations that read arrays, mutate arrays, or return newly allocated arrays.
- Array parameters receive copied references, so element mutation can affect the caller.
- Compose ordinary array methods.
- Recognize repeated traversal structure and pass the changing behavior as an argument.
- Distinguish actions, transforms, predicates, and combining functions.
- Read `Action` and `Func` parameter types.
- Build and trace `ForEach`, `Fold`, `Map`, and `Filter`.
- Use named behavior or inline lambdas and compose collection operations.

**Constructed tools**

`Sum`, `Product`, `DoubleAll`, `ZeroOut`, `Negated`, `Max`, `Min`, `SelectionSort`, `IndexOf`, `Contains`, `IsSorted`, `Average`, `AddToAll`, and `Range` lead into four higher-order tools:

| Tool | Caller supplies | Result or effect |
| --- | --- | --- |
| `ForEach` | An action on one element | Performs an effect for every element |
| `Fold` | Initial accumulator and a combining function | Returns one accumulated result |
| `Map` | A transformation of one element | Returns a new transformed array |
| `Filter` | A predicate on one element | Returns a new array containing selected elements |

**Problems**

- Rewrite `while` as `for`, translate `for`, and predict backward output.
- Explain what a method returns and whether it changes the original array.
- Write ordinary array methods from their behavior descriptions.
- Read higher-order signatures and trace Fold's accumulator, Map's result positions, and Filter's selected output.
- Use Fold for sum of squares or product; Map for offsets or negation; Filter for thresholds, parity, or negativity.
- Compose Filter with Fold or Map.
- Diagnose the wrong Fold initial value, wrong behavior parameter shape/order, ignoring a returned Map array, and an invalid minimum initialization.

**Boundary to preserve**

The section shows implementations of the higher-order tools, while many exercises ask students to call them. The beta must decide separately where students construct each tool and where they use an available tool to solve a problem.

### Section 5 Complex data with arrays

Source: [3.5](../../ch3/ch3-5.md).

**Concepts**

- Parallel arrays can separate facts that belong to the same entity.
- Arrays of structs keep each record's fields together.
- Two-level access: first select an element, then a field.
- Copying a struct out of an array produces a value copy.
- A struct can contain an array reference; copying that struct copies the reference field, producing shared array storage.
- Generalize collection operations to records.
- Separate traversal from an action on one record.
- Choose a best record using caller-supplied comparison behavior.
- Compose an inner computation on a record's array with an outer traversal or comparison across records.

**Tools and examples**

`Student[]`, `Book[]`, `Product[]`, `Door[]`, `Team`, and `Player`; array-valued fields such as `Grades` and `Scores`; `FilterDoors`, `FoldStudents`, `ForEachDoor`, `ForEachStudent`, and `Best`. Comparison examples choose the higher grade or alphabetically earlier student; `string.Compare` appears as a supporting operation.

**Problems**

- Define a book record, create an array of books, and select the book with most pages.
- Predict whether changing a copied student's grade changes the array element.
- Define a team containing scores and compute its average.
- Trace copied teams or players whose scalar fields are independent but whose array field is shared; draw the memory diagram.
- Construct `ForEachBook`, write `PrintTitle`, and call them together.
- Write a student predicate and call a supplied filter.
- Write a two-book “better” function and call a supplied `BestBook`.
- Filter and display insecure doors.
- Create products, find the cheapest, filter affordable ones, and choose the most expensive.
- Compare students by average grade; independent composition asks for the student whose lowest grade is highest.

**Chapter handoff**

The central preparation for classes is the distinction between the value stored in a variable and the object reachable through a reference. The nested struct/array examples are essential evidence that this distinction transfers beyond a single array variable.

## Chapter 4 Classes and linked lists

### Section 1 Data and memory

Source: [4.1](../../ch4/ch4-1.md).

**Concepts and sequence**

- Define a class as a reference type, contrasted with a struct.
- Create an object with `new`; distinguish the object from a variable containing its reference.
- Initialize an object using a constructor and `this`.
- Copy a class reference and observe shared mutation.
- Class members; the public/private boundary.
- Model a node containing a value and a nullable reference to another node.
- Use `null` to mark the absence of a next node.
- Build chains, follow references, and recognize cycles.
- Compare array indexing and fixed size with linked traversal and changes at the front.

**Tools and examples**

`class`, constructors, `new`, `this`, `public`, `private`, nullable reference notation `?`, `null`, `Value`, and `Next`. Examples include `Rectangle`, `Point`, `BankAccount`, `Vault`, `LinkedListNode`, `Song`, `Task`, and `Waypoint`.

**Problems**

- Define a point constructor and translate object creation.
- Predict mutation through two references to one point.
- Determine whether outside code can access a vault's fields.
- Describe a song node or define a task node.
- Build a three-node chain; count objects separately from reference variables.
- Draw a cycle and explain what the references connect.
- Trace aliases to a head or a later node and changes to `Next`.
- Define linked waypoints and a student class.
- Explain why the direct self-referential node representation uses a reference type.
- Choose a structure for frequent front insertion/removal and infrequent positional lookup.

### Section 2 Basic computation

Source: [4.2](../../ch4/ch4-2.md).

**Concepts**

- Move an operation from a standalone function into a class as an instance method.
- The receiving object supplies `this`; other arguments supply explicit parameters.
- Distinguish methods that compute results from methods that change object state.
- Trace interactions between two objects and identify the receiver of each call.
- Use private storage and public operations to control changes.
- Read-only properties expose a value through a getter while restricting outside writes.
- Distinguish field access, property access, and method calls despite their shared dot notation.

**Tools and examples**

Rectangle `Area`, `Perimeter`, `IsSquare`, `Diagonal`, and `ScaleUp`; Counter `Increment`, `Reset`, and `Count`; BankAccount `Deposit`, `Withdraw`, `GetBalance`, `Balance`, and `Transfer`; node `HasNext`. Supporting library tools are `Math.Sqrt`, `Math.PI`, string `.Length`, `.ToUpper()`, `.ToLower()`, and `.Equals()`.

**Problems**

- Translate instance calls and write methods that calculate or mutate.
- Trace two counters independently.
- Trace transfers between accounts, including a transfer that the shown condition rejects.
- Add a read-only property and determine which outside statements compile.
- Build a `Circle` with a private radius, constructor, area method, read-only radius, and scaling method.
- Trace `Scoreboard.Add` and `TransferTo`, naming `this` and `other` on each call.
- Compare a standalone function and an instance method in their definition, object input, and call syntax.

### Section 3 Problem solving with linked lists

Source: [4.3](../../ch4/ch4-3.md).

**Concepts and procedures**

1. Traverse with a `current` reference; process its value, then follow `Next` until `null`.
2. Transfer counting, summation, extrema, and conditional-count patterns from arrays to chains.
3. Wrap the chain in a `LinkedList` class with a private `head`.
4. Prepend by connecting the new node to the former head before changing head.
5. Display and count through the public interface.
6. Distinguish a natural empty result from an invalid operation; throw when an extremum is unavailable.
7. Search with early return.
8. Append by traversing to the last node, with a separate empty-list case.
9. Remove the first node by rebinding head.
10. Insert or remove at a position by finding a predecessor and rewiring references.
11. Explain why clients should not directly control the chain representation.

**Constructed tools**

`LinkedList`, `Prepend`, `Append`, `Display`, `Count`, `Sum`, `Max`, `Min`, `Contains`, `RemoveFirst`, `InsertAt`, and `RemoveAt`; review adds `CountAbove` and `RemoveLast`. Error signaling uses `throw new InvalidOperationException(...)`. Traversal/state tables and before/after node diagrams explain the algorithms.

**Problems**

- Predict traversal output and count matching nodes.
- Trace sum, construct minimum on a nonempty chain, and count values above a threshold.
- Predict the order created by repeated prepends or mixed prepend/append calls.
- Implement sum with zero for an empty list and min/max with the specified empty-list exception.
- Count nodes visited by successful or unsuccessful search.
- Compare nodes visited by Prepend and Append.
- Draw successive indexed insertions/removals and trace a complete sequence of interface calls.
- Independently write `RemoveLast`, including empty and singleton cases.
- Diagnose skipped-head traversal, a condition that misses the tail and dereferences an empty head, and append without empty-list handling.
- Explain specific damage that public access to `head` could allow.

**Boundary to preserve**

Using the wrapper's interface and constructing its representation-changing methods are separate objectives. Indexed operations also need explicit contracts for invalid indices before their exercises become beta assessments.

### Section 4 Higher-order methods

Source: [4.4](../../ch4/ch4-4.md).

**Concepts and sequence**

- Treat a list as empty or as a value followed by a smaller list.
- Relate numeric recursion to recursive processing through `node.Next`.
- Use public entry methods and private recursive helpers with the same name but different parameters.
- Introduce method overloading, expression-bodied methods, and null-matching switch expressions.
- Transfer ForEach, Filter, and Map from arrays to lists.
- Construct new results in the original order; using Prepend changes that order.
- Define Fold recursively with an accumulator and a smaller remainder of the list.
- Recognize tail-recursive shape and rewrite the computation iteratively.
- Chain higher-order method calls and distinguish the source list from a returned list.

**Examples and problems**

- Recursive `Count`; construct recursive `Sum`; translate recursive `Contains`.
- Call ForEach to display transformed values or only values passing an internal condition.
- Filter negative values or values above a threshold and predict result order.
- Map offsets, squares, or scaling; diagnose reversal caused by Prepend.
- Fold to sum, count, multiply, subtract from an initial amount, or track a maximum.
- Trace each smaller-list call, the accumulator passed to it, and the base case.
- Write an iterative Fold and recursive ForEach/Contains/Max.
- Chain Filter with Fold to count failures or sum passing scores; compose Filter, Map, and Fold.
- Diagnose an incorrect initial accumulator or displaying the original after filtering.
- Explain differences between array and list versions; examine what a boolean-valued Contains would require from the int-only Fold interface.

**Boundary to preserve**

Three changes occur here: recursive data processing, methods that accept behavior, and composition through returned collections. They should not all be introduced by a single unexplained recursive Fold example.

### Section 5 Generics

Source: [4.5](../../ch4/ch4-5.md).

**Concepts and sequence**

- Replace duplicated element-specific node/list types with a type parameter.
- Distinguish a generic class definition from a concrete use such as `LinkedList<string>`.
- Separate operations that only traverse from those that must inspect or compare element values.
- Revisit equality for unconstrained element types and classes with reference identity.
- Generalize ForEach and Filter while retaining the element type.
- Give Map a method-level output type distinct from the list's element type.
- Give Fold an accumulator/result type distinct from the element type.
- Read explicit type arguments and infer method type arguments from calls.
- Combine abstraction over behavior with abstraction over data type.

**Constructed tools**

`LinkedListNode<T>`, `LinkedList<T>`, `Action<T>`, `Func<T, bool>`, `Map<U>(Func<T, U>)`, and `Fold<U>(U, Func<U, T, U>)`. Equality uses `.Equals()` in the shown Contains implementation. `.ToString()` supports a numeric-to-text mapping.

**Problems**

- Define generic `Wrapper<T>` and `Pair<T>` classes.
- Create typed lists of strings, rectangles, and bank accounts.
- Predict whether Contains finds a separately created rectangle with matching fields.
- Filter accounts by balance and rectangles by shape or area.
- Display rectangle areas with ForEach.
- Map records to balances, areas, booleans, strings, or new rectangles.
- Fold records into total balances, total areas/perimeters, or a textual summary.
- Trace a generic Fold and identify inferred result types.
- Chain selection and transformation or selection and reduction.
- Explain why Map needs a separate type parameter but Filter does not, and what changes from the int-only Fold.

**Chapter handoff**

The endpoint is a student-built generic collection abstraction. `List<T>`, `Dictionary<TKey, TValue>`, `Queue<T>`, and LINQ's Where/Select/Aggregate are named as connections at the end; the current chapter does not teach them as replacement implementations or develop separate units for them.

## Tools that develop across chapters

### Programming procedures

| Procedure | First substantial treatment | Later transfer |
| --- | --- | --- |
| Read state, evaluate, then bind | 1.1–1.2 | Numeric values; fields; elements; reference fields |
| Decide which code executes | 1.3 | Numeric ranges; filters; search; empty-list cases |
| Repeat with a condition and progress | 1.3 | Counters in 2.3; indices in 3.2; references in 4.3 |
| Accumulate a result | 2.3 | Array totals/extrema; Fold; generic accumulators |
| Find a first satisfying value | 2.3 | Array IndexOf/Contains and list Contains |
| Define and call a method | 1.4 | Multi-statement numeric methods; collection methods; instance methods |
| Group related fields | 1.5 | Numeric records; arrays of structs; classes |
| Explain what assignment copies | 1.1 and 1.5 | Array aliases; structs with array fields; class and node aliases |
| Solve through a smaller input | 2.4 | Smaller node chains; recursive Fold; generic recursive Fold |
| Construct a result collection | 3.3 | Map/Filter on arrays and linked lists |
| Supply behavior to a traversal | 3.4 | Structured records; instance higher-order methods; generics |
| Protect and change a representation | 4.1–4.3 | Private recursive helpers and generic list internals |
| Separate element and result types | 4.5 | Generic Map and Fold |

Numeric “filter loops” in 2.3 act conditionally; collection Filter in 3.3–3.4 constructs a new collection. They share predicate reasoning but do not have the same output contract.

### Supporting language and library coverage

- **Text:** `string`, literals, equality, concatenation, console input/output, `.Length`, case conversion, `.Equals()`, `string.Compare`, and `.ToString()` appear as supporting tools. Character encodings, a full string-algorithm sequence, and a separate `char` chapter belong to the archive rather than the current required sequence.
- **Numerics:** `int`, `double`, arithmetic, casts/promotion, bounds, floating-point precision, comparisons, `int.Parse`, `Math.Sqrt`, `Math.PI`, and `Math.Max` support the main problem families.
- **Errors:** the text names rejected code and runtime failures, asks students to diagnose them, and later teaches explicit throwing. A systematic exception-handling/recovery unit is not present.
- **Functions:** ordinary methods precede function-valued behavior in the intended sequence; `Func`, `Action`, and lambdas become explicit tools for collection processing. Instance receivers, properties, overloads, and generic methods extend this later.
- **Collections:** arrays and the custom singly linked list are the implemented structures. Other standard collections and LINQ are closing connections, not independently taught problem-solving tools.

### Reasoning and visualization tools

The book's tools should remain recognizable in the beta even when their presentation becomes interactive.

| Student question | Existing book representation | Beta tool alignment |
| --- | --- | --- |
| What value does this expression produce? | Evaluation steps; operator applications; call results | `reduction` with `evalDetail` |
| Which statement runs next? | Flowcharts; branch traces; loop iteration steps | `controlFlow` with `loopTrace` |
| What values and objects exist after this step? | State tables; field tables; reference and node diagrams | `memory` |
| Which inputs make this operation true? | Truth tables | A table-based reasoning activity; expression evaluation when tracing a particular case |
| What does this source form mean? | Code/English translations and token explanations | Source annotations and translation practice |
| Which state belongs to this call? | Caller/callee traces and recursive call chains | Memory call frames when frame state is the actual focus |

The [lesson-kit grammar](../../beta/Funcs/lesson-kit/concept-lesson-kit.jsx) already treats arrays, object fields, linked nodes, and call frames as memory shapes. This inventory does not require a new visualizer family for each chapter. A sorting activity can combine execution steps with array memory; a linked insertion can combine execution steps with references before and after the write.

## Problem families and what they demonstrate

The new sequence should preserve the range of tasks, not merely the vocabulary used in their prompts.

| Family | Representative source work | Evidence sought |
| --- | --- | --- |
| Recall a definition or read a signature | Type, state, scope, parameter, reference, generic type | Accurate meaning and input/output interpretation |
| Translate code into English | Assignment, conditions, methods, field access, loops | Read the actual operation and its order |
| Write code from a precise description | A declaration, branch, method, or constructor | Produce the required syntax and behavior |
| Predict a result | Expressions, console output, aliases, method calls | Apply the execution model before running |
| Trace execution | State tables, iteration tables, recursive traces | Explain intermediate changes, not just the final answer |
| Draw storage and references | Arrays, struct fields, shared arrays, node chains | Distinguish values, identities, aliases, and links |
| Diagnose and repair | Scope errors, bounds, accumulator seeds, wrong result object | Locate a cause and explain why the correction works |
| Construct an operation | Boolean logic, digit methods, search, filtering, sorting | Design and implement a procedure |
| Use a supplied abstraction | FilterStudents, BestBook, Map/Filter/Fold calls | Select and supply behavior through an interface |
| Compose operations | Average then filter; nested student data; chained list processing | Connect result types and preserve each operation's contract |
| Compare approaches | Composition/branching; loops/recursion; arrays/lists | Explain why two procedures agree or suit different work |
| Write a complete program | Login, digit report, rectangle report, array analysis | Integrate input, state, computation, control, and output |

For each eventual lesson, specify at least one independent task that goes beyond reproducing its worked example. A correct trace does not show that a student can write the method; a correct call to a supplied method does not show that the student can implement that method.

## Proposed teaching units before grouping into beta lessons

These units describe coherent work a student can learn and demonstrate. Several may become acts within one concept lesson; others may require their own lesson. They deliberately do not force the source into the previous two-or-three-lesson chapter target. Nothing in this list marks content as omitted or deferred.

### Chapter 0 candidates

1. **Describe a computation:** identify the input, output, and organization of the data.
2. **Read a small example and practice deliberately:** translate, attempt, ask a precise question, compare, and correct.

A console run/read tour can connect these to the existing beta introduction, with its added coverage recorded explicitly.

### Chapter 1 candidates

1. **Store and observe boolean state:** declare, read, copy, rebind, and display.
2. **Compute a boolean result:** operators, truth tables, grouping, and short-circuit evaluation.
3. **Choose a path:** conditions, scopes, alternatives, and nested decisions.
4. **Make a decision from input:** prompt, read a string, compare, and display the chosen result.
5. **Repeat until a condition changes:** trace the repeated check, update state, and establish termination.
6. **Define and call a method:** parameters, arguments, return values, and actions.
7. **Construct a new boolean operation:** move from a truth table to composition or branching and verify all cases.
8. **Represent related state:** define a struct, access fields, explain copies, and pass records through methods.

Dependencies: state before expression tracing; expression results before branch conditions; simple decisions before nested decisions and retry loops; methods and field access before the integrated door program. Input can appear earlier through a supplied call, but it needs an explicit explanation before independent input programs.

### Chapter 2 candidates

1. **Choose and store numbers:** type choice, assignment constraints, and bounds.
2. **Predict numeric computation:** division, remainder, casts, precision, and comparisons.
3. **Classify and validate a number:** ranges, switch results, input conversion, and accepted domains.
4. **Count and accumulate:** loop boundaries, sum/product identities, and conditional processing.
5. **Search a numeric range:** stopping conditions, a found result, and an exhausted search.
6. **Process digits:** remove one digit, use it, and update the remaining number.
7. **Package and compose numeric methods:** parameters, local state, return, and helper calls.
8. **Compute recursively:** base case, smaller input, returned result, and comparison with a loop.
9. **Model a numeric record:** fields, copy behavior, construction, computation, and a complete report.

Dependencies: division/remainder before digit algorithms and Time conversion; accumulation before factorial and SumSquares; call execution before recursion. A helper method can be supplied during early loop practice if independent method construction has a different primary home.

### Chapter 3 candidates

1. **Create and address an array:** allocation, defaults, indices, and valid bounds.
2. **Explain shared array storage:** reference copies, mutation, and rebinding.
3. **Traverse and update elements:** forward/backward access, filling, swapping, and iteration tables.
4. **Summarize a collection:** sum, product, count, average, extrema, and index of a best value.
5. **Search and decide:** first match, missing result, any/all, and sortedness checks.
6. **Build a result array:** two-pass filtering and reverse mappings.
7. **Order a collection:** selection and insertion sort, sorted regions, swaps, and shifts.
8. **Define array methods:** read-only, mutating, and new-result contracts; `for` as a familiar loop form.
9. **Pass behavior into a traversal:** distinguish and use actions, predicates, transforms, and combiners.
10. **Construct and compose higher-order tools:** ForEach, Fold, Map, and Filter, with construction evidence separate from use.
11. **Combine records and arrays:** parallel-array motivation, arrays of records, arrays inside records, and nested computations.

Dependencies: references before array method effects; traversal before search, filtering, and sorting; concrete repeated loops before higher-order abstraction; struct copying plus array references before shared array fields. Best-by-criterion needs both record access and behavior parameters.

### Chapter 4 candidates

1. **Define and initialize a reference type:** class, constructor, object identity, and aliases.
2. **Give an object behavior:** receiver, `this`, explicit arguments, and state changes.
3. **Control access:** private fields, public methods, and read-only properties.
4. **Connect objects into a chain:** nullable next references, null termination, aliases, and cycles.
5. **Traverse a chain:** count, sum, extrema, conditional work, and search.
6. **Encapsulate and change a list:** wrapper, head, prepend, append, and removal at the front.
7. **Rewire at a position:** predecessor traversal, insertion/removal order, and empty/singleton/boundary cases.
8. **Process the smaller rest of a list:** recursive definitions, public/private overloads, and base cases.
9. **Pass behavior to list methods:** ForEach, Filter, Map, order preservation, and source/result separation.
10. **Fold a list:** accumulator recursion, iterative equivalent, and composition.
11. **Parameterize the stored type:** generic nodes/lists and equality behavior.
12. **Separate stored and produced types:** generic Map/Fold, type inference, and composed record processing.

Dependencies: reference identity and null before node traversal; a concrete traversal before its higher-order version; numeric recursion before recursive list work; ordinary list interfaces before generics. Generic equality needs an explicit treatment rather than a mechanical substitution of `T` for `int`.

## Source issues to settle during composition

These are concrete inconsistencies or contract gaps found while decomposing the book. They belong beside the relevant lesson-planning decisions; the inventory does not change the source.

1. **Chapter 0 references do not all match current Chapter 0.** Sections [1.1](../../ch1/ch1-1.md) and [1.4](../../ch1/ch1-4.md) refer back to examples and typed signatures such as `length: string → number` or `not: bool → bool`. The current [Chapter 0](../../ch0/index.md) supplies transformation examples but not those signature lessons. Either teach the notation before relying on it or introduce it where first used.

2. **The intended method progression and the actual function notation disagree.** [1.4, Later Function Values](../../ch1/ch1-4.md#later-function-values) defers `Func`, `Action`, and lambdas. [2.5, Functions That Take Objects](../../ch2/ch2-5.md#functions-that-take-objects) uses them and refers to earlier `Func<int, bool>` signatures. Preserve the custom-type problems while deciding whether to express them with ordinary methods or add an explicit earlier prerequisite.

3. **An empty maximum has conflicting contracts.** [4.3](../../ch4/ch4-3.md#throwing-for-invalid-state) teaches throwing for the maximum of an empty list. [4.4's review](../../ch4/ch4-4.md#review) asks for a recursive Max whose null base returns `int.MinValue`. A helper's neutral base case and the public method's empty-input contract need to be distinguished. Do not present these as interchangeable public behaviors without explanation.

4. **The BankAccount field type drifts.** [4.2](../../ch4/ch4-2.md#properties) defines an integer balance and integer `Balance` property. [4.5](../../ch4/ch4-5.md#putting-it-together) describes double balances and uses an inferred Map assigned to `LinkedList<double>`. Establish one class definition for the examples or explicitly change it before teaching generic type inference.

5. **Indexed list updates need a complete domain.** [4.3's InsertAt and RemoveAt](../../ch4/ch4-3.md#insertat) discuss index zero and indices beyond the end, but the implementations do not first reject negative indices. Decide the permitted index range and the behavior for every invalid input before writing independent tests or asking students to generalize the methods.

6. **A purported sorting bug needs an answer-key review.** The third bug exercise in [3.3](../../ch3/ch3-3.md#part-5-bug-identification) starts the inner search at `outer`, comparing the initial candidate with itself before considering later elements. That comparison is redundant, but by itself does not prevent the shown selection sort from sorting. The lesson should not require students to call a harmless extra comparison a correctness failure.

7. **Some explanatory models need tighter boundaries.** For example, [4.4](../../ch4/ch4-4.md#fold) moves from “no pending computation after the recursive call” to a claim about nothing accumulating on the call stack. The beta explanation should distinguish the algorithm's tail-recursive shape from runtime stack behavior. Likewise, integer wrapping examples should name the arithmetic context they assume before serving as universal rules.

8. **Input domains are not consistently collected beside numeric algorithms.** CountDigits, SumDigits, Power, factorial, nonempty extrema, and averages rely on different assumptions about zero, negative values, empty inputs, or arithmetic range. Each migrated problem needs its domain beside its required behavior. The complete programs sometimes validate positive input, but that does not automatically establish the contract for every reusable method.

These are targeted composition findings, not a full technical audit or a claim that every source example has been compiled. A blueprint should resolve the relevant items before its examples and answer keys become authoritative.

## Adjacent material to map separately

The repository also contains substantial practice outside the current chapter pages. These files are useful for a later assessment pass, but their problems should not silently be attributed to the book sections above.

| Material | Observed scope | Role in later planning |
| --- | --- | --- |
| [Chapter 2 lab](../labs/chapter-2/student-lab.md) | Numeric experiments and numeric programs, organized around 2.1–2.4 | Additional practice and independent checks for numbers, loops, methods, and recursion |
| [Chapter 3 lab](../labs/chapter-3/student-lab.md) | Arrays, representations, traversal, computation, search/filtering, ordering, behavior arguments, and a report | Transfer and construction evidence for collection procedures |
| [Chapter 4 lab](../labs/chapter-4/student-lab.md) | Copies, classes, interactions between objects, chains, traversal, and supplied/custom list work | Evidence for reference reasoning and explicit distinctions between supplied and constructed tools |
| [Project 2 Fractions](../projects/project-2-fractions.md) | Fraction representation, normalized results, arithmetic, and a workbench | A larger structured-data composition task with requirements beyond simply reading Chapter 2 |
| [Project 3 Playlists](../projects/project-3-playlists.md) | Song/Playlist records, arrays, collection operations, and a console manager | Integration of array algorithms, structured data, and preservation contracts |
| Lab and project quizzes beside these files | Separate practice/assessed forms and answer material | An assessment audit after lesson destinations are chosen |

The listed student lab/project files are marked as drafts in their source. This is a locator map, not a new full inventory of all lab, quiz, and project prompts. The existing [Syntax Subset Reference](../../Syntax_Subset_Reference.md) is also a useful cross-check after source decomposition; it is not a substitute for reading the chapter's actual problems.

## How to turn this outline into a lesson sequence

Start with the student procedure and its independent task. Then choose the examples, definitions, visualizations, and scaffolding that make that task learnable.

For each proposed concept lesson, record:

1. **Procedure:** a concrete action such as “trace a while loop,” “write a method that builds a filtered array,” or “insert a node without losing the rest of the chain.”
2. **Inputs and prerequisites:** the syntax, data model, and earlier procedures the student must already use.
3. **Coverage:** source concepts, named examples, and problem families assigned here as their primary home; later uses recorded as review.
4. **Opening problem:** the need that makes the new tool useful.
5. **Worked construction:** the subgoals and intermediate states the student must understand.
6. **Fading practice:** first explain or complete part of a solution, then construct it with less support.
7. **Independent task:** specify what students must write themselves, what tools are supplied, the valid input domain, output behavior, mutation/preservation requirements, and relevant boundary cases.
8. **Transfer task:** reuse the procedure with a different representation, condition, or composition.
9. **Destination for remaining material:** retain it as review, place it in named enrichment, defer it to a named later lesson, or explicitly propose omission with a reason.

The first chapter-map discussion can use the Chapter 1 candidates above. In particular, decide whether methods and structs remain in the initial boolean chapter, and how input-driven decisions connect to boolean evaluation and loops. Those decisions affect the prerequisites for every later chapter. Once those boundaries are agreed, assign the source coverage before drafting student-facing prose; then proceed through blueprints, authored content review, and rendered release review.
