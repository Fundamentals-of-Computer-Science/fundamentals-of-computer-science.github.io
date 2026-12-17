---
title: Integers and doubles candidate lesson groupings
draft: true
---

# Integers and doubles candidate lesson groupings

[Back to the map](README.md) · [Pacing and preservation review](review.md) · [Source ledger](source-coverage.md)

These are candidate boundaries, not a prescribed number of lessons. Problem seeds are proposed adaptations or combinations; exact original prompts remain in the linked source ranges. Each eventual blueprint must state domains, result behavior, mutation/preservation, supplied tools and construction requirements before its independent exercises are finalized.

<a id="2-representation"></a>
## Choose a useful numeric representation

**Planning ID:** 2-representation · **Strand:** Data and memory · **Load signal:** Possible consolidation

**Problem class:** Choose storage for the information and predict which declarations preserve its meaning.

**Entry requirements:** [1-state](chapter-1.md#1-state)

**Teach here:** int range and 32-bit representation; double approximation and precision; type-compatible assignments; choosing counts versus measurements.

**Revisit:** variables, copies, output and method calls.

**Methods and language tools:** int, double, int.MinValue/MaxValue; numeric literals.

**Supplied tools and limits:** Output calls and experimental values supplied; checked arithmetic and culture-sensitive parsing are not assumed.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Choose representations for item counts and measured weights. |
| Written reference | Predict accepted int/double declarations. |
| Written reference | Trace a numeric copy while changing the original. |
| Independent exercise | Choose representations for pages, temperature, attempts and GPA, explaining each choice. |
| Independent exercise | Investigate a value near a type limit and explain the loss or rejection observed. |

**Quiz focus:** Decide whether int x = 7.0 is accepted and explain why the written decimal form matters.

**Independent evidence:** Choose types and explain assignment compatibility and independent value copies.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** May join the first numeric-computation family; retain direct evidence for type constraints and limits rather than only practical arithmetic.

**Original material retained beyond the five seeds:** Integer bounds, double precision example, representation choices, compile/error predictions, numeric state tables.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch2/ch2-1.md:1](../../../ch2/ch2-1.md)–5 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch2/ch2-1.md:6](../../../ch2/ch2-1.md)–9 | How Does C# Represent Numbers? | Lead retention destination; teaching/reference |
| [ch2/ch2-1.md:10](../../../ch2/ch2-1.md)–36 | Integers | Lead retention destination; teaching/reference |
| [ch2/ch2-1.md:37](../../../ch2/ch2-1.md)–88 | The Mechanism | Lead retention destination; teaching/reference |
| [ch2/ch2-1.md:89](../../../ch2/ch2-1.md)–161 | Doubles | Lead retention destination; teaching/reference |
| [ch2/ch2-1.md:162](../../../ch2/ch2-1.md)–208 | Choosing Between int and double | Lead retention destination; teaching/reference |
| [ch2/ch2-1.md:209](../../../ch2/ch2-1.md)–269 | Type Constraints | Lead retention destination; teaching/reference |
| [ch2/ch2-1.md:270](../../../ch2/ch2-1.md)–331 | Evaluating and Rebinding | Lead retention destination; teaching/reference |
| [ch2/ch2-1.md:332](../../../ch2/ch2-1.md)–350 | Observing Values | Lead retention destination; teaching/reference |
| [ch2/ch2-1.md:351](../../../ch2/ch2-1.md)–410 | Review | Lead retention destination; retained practice bank |
| [ch2/index.md:1](../../../ch2/index.md)–6 | Opening context / continuation | Lead retention destination; chapter orientation/reference |
| [ch2/index.md:7](../../../ch2/index.md)–14 | Chapter 2: Integers and Doubles | Lead retention destination; chapter orientation/reference |
| [ch2/index.md:15](../../../ch2/index.md)–23 | Chapter Sections | Lead retention destination; chapter orientation/reference |

<a id="2-whole-units"></a>
## Compute whole units and what remains

**Planning ID:** 2-whole-units · **Strand:** Computation · **Load signal:** Coherent with a boundary check

**Problem class:** Compute a quantity, its whole groups and its leftover part.

**Entry requirements:** [2-representation](chapter-2.md#2-representation)

**Teach here:** numeric arithmetic; integer division and truncation; remainder; divisibility; finite integer results.

**Revisit:** expressions, types and boolean operators.

**Methods and language tools:** +, -, *, /, %; int arithmetic and comparisons.

**Supplied tools and limits:** Inputs are stated integers; numeric overflow is investigated separately from ordinary bounded packing tasks.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Compute full boxes and loose items from a quantity and box capacity. |
| Written reference | Convert total minutes to hours and remaining minutes. |
| Written reference | Determine parity or divisibility from a remainder. |
| Independent exercise | Compute a whole-number quotient with negative input and explain truncation. |
| Independent exercise | Write a divisibility condition and check near-boundary arithmetic against the stated numeric context. |

**Quiz focus:** Explain the quotient and remainder for an unfamiliar input and identify the operand types.

**Independent evidence:** Use quotient and remainder for a new whole-unit problem and explain result types.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Overflow/underflow need a short explicitly contextualized experiment; do not let it overwhelm quotient/remainder construction.

**Original material retained beyond the five seeds:** Arithmetic and runtime wrap examples; integer division including negative operands; modulo; even-number condition; bound expressions retained with correctness flag.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch2/ch2-2.md:1](../../../ch2/ch2-2.md)–5 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch2/ch2-2.md:6](../../../ch2/ch2-2.md)–11 | How Do We Compute With Integers and Doubles? | Lead retention destination; teaching/reference |
| [ch2/ch2-2.md:12](../../../ch2/ch2-2.md)–41 | Computation Transforms State | Lead retention destination; teaching/reference |
| [ch2/ch2-2.md:42](../../../ch2/ch2-2.md)–176 | Addition, Subtraction, and Multiplication | Lead retention destination; teaching/reference; correction: arithmetic-context |
| [ch2/ch2-2.md:177](../../../ch2/ch2-2.md)–262 | Integer Division | Lead retention destination; teaching/reference |
| [ch2/ch2-2.md:263](../../../ch2/ch2-2.md)–353 | Modulo (Remainder) | Lead retention destination; teaching/reference |
| [ch2/ch2-2.md:915](../../../ch2/ch2-2.md)–993 | Review | Lead retention destination; retained practice bank |

**Resolve before authored examples or assessment:**

- **arithmetic-context:** Wrapping examples need their arithmetic context and compile-time/runtime distinction made explicit. Keep numeric limits and overflow experiments, but verify the exact source snippets and expected outcomes before migration.

<a id="2-fractional-results"></a>
## Keep the fractional part of a calculation

**Planning ID:** 2-fractional-results · **Strand:** Computation · **Load signal:** Watch closely

**Problem class:** Compute a ratio or average without accidental truncation, then compare according to a stated rule.

**Entry requirements:** [2-whole-units](chapter-2.md#2-whole-units), [1-rules](chapter-1.md#1-rules)

**Teach here:** double division; promotion; cast before computation; approximate equality; numeric comparisons and mixed precedence.

**Revisit:** numeric arithmetic and boolean expressions.

**Methods and language tools:** (double), mixed arithmetic, comparison operators; ranges and compound numeric conditions.

**Supplied tools and limits:** Numeric inputs supplied; no tolerance library or decimal type added as a required topic.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Compute an average of two integer scores with its fractional part. |
| Written reference | Compare int/int, double/int and int/double division. |
| Written reference | Predict an approximate decimal comparison and explain the representation issue. |
| Independent exercise | Repair a ratio whose conversion happens after integer division. |
| Independent exercise | Write and verify inclusive and disjoint numeric conditions around a computed value. |

**Quiz focus:** Explain why assigning integer division into a double does not restore the fractional part.

**Independent evidence:** Construct a correctly typed fractional calculation and explain evaluation order and comparison boundaries.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Representation and arithmetic may merge with the preceding group; comparisons may act as a bridge to classification. Keep both precision and order-of-operations coverage explicit.

**Original material retained beyond the five seeds:** Double/mixed division, promotion, casts, precision limits, comparisons, compound conditions, arithmetic precedence and numeric evaluation reviews.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch2/ch2-2.md:354](../../../ch2/ch2-2.md)–427 | Double Division | Lead retention destination; teaching/reference |
| [ch2/ch2-2.md:428](../../../ch2/ch2-2.md)–568 | Mixing Integers and Doubles | Lead retention destination; teaching/reference |
| [ch2/ch2-2.md:569](../../../ch2/ch2-2.md)–629 | Precision Limits | Lead retention destination; teaching/reference |
| [ch2/ch2-2.md:630](../../../ch2/ch2-2.md)–758 | Comparison Operators | Lead retention destination; teaching/reference |
| [ch2/ch2-2.md:759](../../../ch2/ch2-2.md)–846 | Compound Conditions | Lead retention destination; teaching/reference |
| [ch2/ch2-2.md:847](../../../ch2/ch2-2.md)–884 | Order of Operations | Lead retention destination; teaching/reference |
| [ch2/ch2-2.md:885](../../../ch2/ch2-2.md)–914 | From Computation to Control | Lead retention destination; teaching/reference |
| [ch2/ch2-2.md:915](../../../ch2/ch2-2.md)–993 | Review | Additional use or integration; retained practice bank |

<a id="2-classification"></a>
## Classify a number and request an acceptable input

**Planning ID:** 2-classification · **Strand:** Control flow · **Load signal:** Watch closely

**Problem class:** Turn an accepted numeric input into the required category or response.

**Entry requirements:** [2-fractional-results](chapter-2.md#2-fractional-results), [1-interaction](chapter-1.md#1-interaction)

**Teach here:** ordered numeric ranges; switch expressions and patterns; value-producing mapping versus actions; parsing versus range validation.

**Revisit:** branches, input retry loops, conditions and methods.

**Methods and language tools:** switch, literal/relational/or/tuple patterns, _, int.Parse; if/else and while.

**Supplied tools and limits:** Assume parseable integer text where range validation is requested. Parse failure is explained, not treated as handled by the retry loop.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Classify a score by ordered grade thresholds. |
| Written reference | Map day numbers or grouped months using switch. |
| Written reference | Validate positive or bounded numeric input before processing it. |
| Independent exercise | Classify a temperature with exact inclusive boundaries. |
| Independent exercise | Choose switch or branches for a sign result and an extra-credit action, justifying the distinction. |

**Quiz focus:** Choose the branch at an exact boundary and distinguish invalid numeric text from an out-of-range number.

**Independent evidence:** Implement complete boundaries and explain why parsing success and accepted range are different checks.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Classification and input validation can be separate families if their independent tasks compete. Existing text loops should be reused rather than reintroduced.

**Original material retained beyond the five seeds:** Grades/temperature/day/month examples, pattern forms including tuple examples, choosing switch/if, numeric input and positive-integer retry.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch2/ch2-3.md:1](../../../ch2/ch2-3.md)–5 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch2/ch2-3.md:6](../../../ch2/ch2-3.md)–13 | Control Flow with Numbers | Lead retention destination; teaching/reference |
| [ch2/ch2-3.md:14](../../../ch2/ch2-3.md)–144 | Branching on Numeric Ranges | Lead retention destination; teaching/reference |
| [ch2/ch2-3.md:145](../../../ch2/ch2-3.md)–261 | Switch Expressions | Lead retention destination; teaching/reference |
| [ch2/ch2-3.md:262](../../../ch2/ch2-3.md)–334 | Choosing Between if-else and switch | Lead retention destination; teaching/reference |
| [ch2/ch2-3.md:335](../../../ch2/ch2-3.md)–403 | Reading Numeric Input | Lead retention destination; teaching/reference |
| [ch2/ch2-3.md:762](../../../ch2/ch2-3.md)–822 | FizzBuzz | Additional use or integration; retained integration reference |
| [ch2/ch2-3.md:1097](../../../ch2/ch2-3.md)–1100 | Review | Lead retention destination; retained practice bank |
| [ch2/ch2-3.md:1101](../../../ch2/ch2-3.md)–1116 | Part 1: Definitions | Lead retention destination; retained practice bank |
| [ch2/ch2-3.md:1117](../../../ch2/ch2-3.md)–1144 | Part 2: Translations | Lead retention destination; retained practice bank |
| [ch2/ch2-3.md:1145](../../../ch2/ch2-3.md)–1157 | Part 3: Writing Code | Lead retention destination; retained practice bank |
| [ch2/ch2-3.md:1183](../../../ch2/ch2-3.md)–1206 | Part 5: Complete Programs | Additional use or integration; retained integration bank |
| [ch2/ch2-4.md:847](../../../ch2/ch2-4.md)–866 | Part 6: Complete Programs | Additional use or integration; retained integration bank; correction: numeric-domains |

<a id="2-accumulation"></a>
## Build a result across a numeric range

**Planning ID:** 2-accumulation · **Strand:** Control flow · **Load signal:** Coherent with transfer

**Problem class:** Visit a numeric range and combine selected contributions into a result.

**Entry requirements:** [2-classification](chapter-2.md#2-classification)

**Teach here:** counting bounds; accumulator identity; conditional contribution; updates and off-by-one errors.

**Revisit:** loops, expressions, conditions and ordinary methods.

**Methods and language tools:** while, ++/--, compound assignment; SumTo, factorial loop, CountDivisible.

**Supplied tools and limits:** Method syntax available from Chapter 1; shorthand is taught as equivalent syntax, not an extra algorithm.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Compute the sum from 1 through n. |
| Written reference | Compute a factorial product with the correct initial value. |
| Written reference | Sum only multiples of a given divisor. |
| Independent exercise | Count qualifying values using CountDivisible. |
| Independent exercise | Compute a sum of squares and justify the loop bounds and initial value. |

**Quiz focus:** Choose the initial result for a product and trace a loop whose body executes zero times.

**Independent evidence:** Write a bounded loop, choose its seed and contribution, and trace both an empty iteration range and a nonempty one.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Counting and accumulation belong together; the overlapping branches of FizzBuzz are a classification/loop integration reference, not evidence of accumulator mastery.

**Original material retained beyond the five seeds:** Counting/iteration tables, shorthand, factorial, modulo filtering, sum odd/multiple values, FizzBuzz, SumTo and CountDivisible; FizzBuzz retained for combined practice.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch2/ch2-3.md:404](../../../ch2/ch2-3.md)–537 | Counting Loops | Lead retention destination; teaching/reference |
| [ch2/ch2-3.md:538](../../../ch2/ch2-3.md)–561 | Shorthands for Updating | Lead retention destination; teaching/reference |
| [ch2/ch2-3.md:562](../../../ch2/ch2-3.md)–661 | The Accumulator Pattern | Lead retention destination; teaching/reference |
| [ch2/ch2-3.md:662](../../../ch2/ch2-3.md)–761 | Filtering with Modulo | Lead retention destination; teaching/reference |
| [ch2/ch2-3.md:762](../../../ch2/ch2-3.md)–822 | FizzBuzz | Lead retention destination; retained integration reference |
| [ch2/ch2-3.md:823](../../../ch2/ch2-3.md)–892 | Wrapping Loops in Methods | Lead retention destination; teaching/reference |
| [ch2/ch2-3.md:1097](../../../ch2/ch2-3.md)–1100 | Review | Additional use or integration; retained practice bank |
| [ch2/ch2-3.md:1101](../../../ch2/ch2-3.md)–1116 | Part 1: Definitions | Additional use or integration; retained practice bank |
| [ch2/ch2-3.md:1117](../../../ch2/ch2-3.md)–1144 | Part 2: Translations | Additional use or integration; retained practice bank |
| [ch2/ch2-3.md:1145](../../../ch2/ch2-3.md)–1157 | Part 3: Writing Code | Additional use or integration; retained practice bank |
| [ch2/ch2-3.md:1158](../../../ch2/ch2-3.md)–1182 | Part 4: Iteration Tables | Lead retention destination; retained practice bank |

<a id="2-search"></a>
## Stop when the first satisfactory value is found

**Planning ID:** 2-search · **Strand:** Control flow · **Load signal:** Possible consolidation

**Problem class:** Examine candidates until a first match is found or the permitted search is exhausted.

**Entry requirements:** [2-accumulation](chapter-2.md#2-accumulation)

**Teach here:** search state; found versus exhausted exit; preserve the answer at termination.

**Revisit:** loop bounds, boolean guards and arithmetic.

**Methods and language tools:** while with found flags; divisibility and growth conditions.

**Supplied tools and limits:** State a bounded search range or a guaranteed-termination numeric domain. No implicit break requirement.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Find the first value in a range divisible by both 3 and 5. |
| Written reference | Find the first power of two above a threshold. |
| Written reference | Show the result when a bounded search has no match. |
| Independent exercise | Find the first satisfying value without incrementing past the answer. |
| Independent exercise | Repair a search whose exit state cannot distinguish a match from exhaustion. |

**Quiz focus:** Explain whether a final state means found or exhausted and whether it still identifies the answer.

**Independent evidence:** Return or report a found result and an absent result correctly and explain the final candidate state.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Can join accumulation only if students explicitly contrast visiting every contribution with stopping at a match; retain search-state evidence.

**Original material retained beyond the five seeds:** Bounded first-match example, no-match output, power-of-two exercise and guard-based exit preference.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch2/ch2-3.md:893](../../../ch2/ch2-3.md)–990 | The Search Pattern | Lead retention destination; teaching/reference |
| [ch2/ch2-3.md:1097](../../../ch2/ch2-3.md)–1100 | Review | Additional use or integration; retained practice bank |
| [ch2/ch2-3.md:1101](../../../ch2/ch2-3.md)–1116 | Part 1: Definitions | Additional use or integration; retained practice bank |
| [ch2/ch2-3.md:1117](../../../ch2/ch2-3.md)–1144 | Part 2: Translations | Additional use or integration; retained practice bank |

<a id="2-digits"></a>
## Process an integer one digit at a time

**Planning ID:** 2-digits · **Strand:** Control flow · **Load signal:** Coherent with composition

**Problem class:** Extract, use and remove a component until no unprocessed components remain.

**Entry requirements:** [2-whole-units](chapter-2.md#2-whole-units), [2-accumulation](chapter-2.md#2-accumulation)

**Teach here:** extract a digit; remove a digit; progress over a shrinking representation; zero/domain treatment.

**Revisit:** division/remainder, accumulation and search.

**Methods and language tools:** % 10, / 10; SumDigits, CountDigits.

**Supplied tools and limits:** Use a stated nonnegative or positive domain; explicitly decide what zero means. Method wrappers reuse Chapter 1 syntax.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Compute a digit sum. |
| Written reference | Count digits and state the zero convention. |
| Written reference | Detect whether a specified digit occurs. |
| Independent exercise | Reverse digits for a domain with a stated overflow bound. |
| Independent exercise | Compute a digit product including a zero digit. |

**Quiz focus:** Identify the extracted digit and remaining number after one step, including the stated zero convention.

**Independent evidence:** Construct a shrinking-state loop and explain the last digit, next remaining value and base input cases.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Digit search/reversal/product are proposed variations; the original sum/count and validated full program remain retained. Do not assess unstated negative-input behavior.

**Original material retained beyond the five seeds:** Original digit sum and CountDigits examples, SumDigits review and complete positive-input digit program.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch2/ch2-3.md:991](../../../ch2/ch2-3.md)–1096 | Digit Manipulation | Lead retention destination; teaching/reference |
| [ch2/ch2-3.md:1097](../../../ch2/ch2-3.md)–1100 | Review | Additional use or integration; retained practice bank |
| [ch2/ch2-3.md:1101](../../../ch2/ch2-3.md)–1116 | Part 1: Definitions | Additional use or integration; retained practice bank |
| [ch2/ch2-3.md:1117](../../../ch2/ch2-3.md)–1144 | Part 2: Translations | Additional use or integration; retained practice bank |
| [ch2/ch2-3.md:1145](../../../ch2/ch2-3.md)–1157 | Part 3: Writing Code | Additional use or integration; retained practice bank |
| [ch2/ch2-3.md:1183](../../../ch2/ch2-3.md)–1206 | Part 5: Complete Programs | Lead retention destination; retained integration bank |

**Resolve before authored examples or assessment:**

- **numeric-domains:** Zero, negatives, nonempty inputs and overflow assumptions are not uniformly stated beside reusable operations. State each operation domain and empty/zero behavior in its blueprint; do not erase boundary questions to simplify an example.

<a id="2-composition"></a>
## Build a larger numeric result from named computations

**Planning ID:** 2-composition · **Strand:** Methods · **Load signal:** Possible consolidation

**Problem class:** Break a result into useful computations, connect their outputs and trace a call back to its caller.

**Entry requirements:** [2-digits](chapter-2.md#2-digits), [1-methods](chapter-1.md#1-methods)

**Teach here:** multi-statement numeric methods; caller/local state trace; compose helper results; return-type consequences.

**Revisit:** method headers, parameters, loops and numeric algorithms.

**Methods and language tools:** Twice, Square, IsEven, LetterGrade, SumDigits, CountDigits, AverageDigit, SumSquares.

**Supplied tools and limits:** Ordinary methods throughout. Previously written digit and arithmetic methods are available, with explicit signatures.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Compute AverageDigit from digit sum and digit count, retaining its stated integer result. |
| Written reference | Build SumSquares using Square. |
| Written reference | Return a classification string from LetterGrade. |
| Independent exercise | Write a filtered numeric method such as SumOddsUpTo. |
| Independent exercise | Trace and repair a composed calculation that confuses a local parameter with the caller variable. |

**Quiz focus:** Trace a nested call and explain where each helper result is used.

**Independent evidence:** Write and call a multi-statement method, reuse a helper, and justify the output type.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Do not reteach elementary headers. Retain only if helper composition and call-state reasoning add enough new work; otherwise distribute those checks across numeric families.

**Original material retained beyond the five seeds:** Small numeric methods, Square/IsNegative/LetterGrade, call traces, loop bodies, CountEvensUpTo, AverageDigit and SumSquares.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch2/ch2-3.md:823](../../../ch2/ch2-3.md)–892 | Wrapping Loops in Methods | Additional use or integration; teaching/reference |
| [ch2/ch2-4.md:1](../../../ch2/ch2-4.md)–5 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch2/ch2-4.md:6](../../../ch2/ch2-4.md)–11 | Methods with Numbers | Lead retention destination; teaching/reference |
| [ch2/ch2-4.md:12](../../../ch2/ch2-4.md)–157 | Small Methods | Lead retention destination; teaching/reference |
| [ch2/ch2-4.md:158](../../../ch2/ch2-4.md)–217 | How a Method Call Executes | Lead retention destination; teaching/reference |
| [ch2/ch2-4.md:218](../../../ch2/ch2-4.md)–369 | Multi-Statement Method Bodies | Lead retention destination; teaching/reference; correction: numeric-domains |
| [ch2/ch2-4.md:370](../../../ch2/ch2-4.md)–477 | Methods Calling Methods | Lead retention destination; teaching/reference; correction: numeric-domains |
| [ch2/ch2-4.md:757](../../../ch2/ch2-4.md)–760 | Review | Additional use or integration; retained practice bank; correction: numeric-domains |
| [ch2/ch2-4.md:761](../../../ch2/ch2-4.md)–776 | Part 1: Definitions | Additional use or integration; retained practice bank; correction: numeric-domains |
| [ch2/ch2-4.md:777](../../../ch2/ch2-4.md)–787 | Part 2: Method Headers | Lead retention destination; retained practice bank; correction: numeric-domains |
| [ch2/ch2-4.md:788](../../../ch2/ch2-4.md)–819 | Part 3: Translations | Lead retention destination; retained practice bank; correction: numeric-domains |
| [ch2/ch2-4.md:820](../../../ch2/ch2-4.md)–831 | Part 4: Writing Code | Lead retention destination; retained practice bank; correction: numeric-domains |
| [ch2/ch2-4.md:832](../../../ch2/ch2-4.md)–846 | Part 5: Tracing | Additional use or integration; retained practice bank; correction: numeric-domains |

<a id="2-recursion"></a>
## Compute from the answer for a smaller input

**Planning ID:** 2-recursion · **Strand:** Methods · **Load signal:** New mechanism

**Problem class:** Define a computation through a directly answerable input and a smaller instance of the same question.

**Entry requirements:** [2-composition](chapter-2.md#2-composition)

**Teach here:** base case; recursive case; smaller-input progress; pending operations and returns; loops versus recursion.

**Revisit:** methods, conditions, digits and accumulators.

**Methods and language tools:** Recursive Factorial, SumTo, CountDigits, SumDigits, Power; call/result traces.

**Supplied tools and limits:** Keep input validation iterative. Inputs and arithmetic bounds are stated; runtime tail-call optimization is not assumed.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Revisit digit count using the remaining digits as a smaller input. |
| Written reference | Trace recursive factorial with multiplication pending. |
| Written reference | Write recursive digit sum. |
| Independent exercise | Write power using a stated nonnegative exponent domain. |
| Independent exercise | Write and compare a loop and recursive SumTo or Power implementation. |

**Quiz focus:** Name the base case and smaller input and show the operation waiting for a recursive result.

**Independent evidence:** State a base case, justify decreasing input, write the recursive method and trace its returned values.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Protect its own space unless call execution is already strong. Base cases and return unwinding cannot be replaced by recognition of familiar formulas.

**Original material retained beyond the five seeds:** All recursive definitions and traces, factorial, SumTo, CountDigits, Power comparisons, recursive SumDigits and validated full program.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch2/ch2-4.md:478](../../../ch2/ch2-4.md)–690 | Recursion | Lead retention destination; teaching/reference; correction: numeric-domains |
| [ch2/ch2-4.md:691](../../../ch2/ch2-4.md)–756 | Loops vs. Recursion | Lead retention destination; teaching/reference; correction: numeric-domains |
| [ch2/ch2-4.md:757](../../../ch2/ch2-4.md)–760 | Review | Lead retention destination; retained practice bank; correction: numeric-domains |
| [ch2/ch2-4.md:761](../../../ch2/ch2-4.md)–776 | Part 1: Definitions | Lead retention destination; retained practice bank; correction: numeric-domains |
| [ch2/ch2-4.md:788](../../../ch2/ch2-4.md)–819 | Part 3: Translations | Additional use or integration; retained practice bank; correction: numeric-domains |
| [ch2/ch2-4.md:820](../../../ch2/ch2-4.md)–831 | Part 4: Writing Code | Additional use or integration; retained practice bank; correction: numeric-domains |
| [ch2/ch2-4.md:832](../../../ch2/ch2-4.md)–846 | Part 5: Tracing | Lead retention destination; retained practice bank; correction: numeric-domains |
| [ch2/ch2-4.md:847](../../../ch2/ch2-4.md)–866 | Part 6: Complete Programs | Lead retention destination; retained integration bank; correction: numeric-domains |

**Resolve before authored examples or assessment:**

- **numeric-domains:** Zero, negatives, nonempty inputs and overflow assumptions are not uniformly stated beside reusable operations. State each operation domain and empty/zero behavior in its blueprint; do not erase boundary questions to simplify an example.

<a id="2-records"></a>
## Represent and compute with a numeric record

**Planning ID:** 2-records · **Strand:** Custom types · **Load signal:** Watch closely

**Problem class:** Keep related numeric facts together, compute with the record and return useful structured results.

**Entry requirements:** [1-records](chapter-1.md#1-records), [2-fractional-results](chapter-2.md#2-fractional-results), [2-classification](chapter-2.md#2-classification), [2-composition](chapter-2.md#2-composition)

**Teach here:** mixed-field records; arithmetic on fields; numeric factories and transformed values; composed record reports.

**Revisit:** struct copying, methods, numeric arithmetic and validation.

**Methods and language tools:** Rectangle, Point, Coordinate, Student, Product, Pair, Dimensions, Time; Area/Perimeter/IsSquare, Make/Print, MoveRight/MoveUp, ToMinutes/FromMinutes/AddTime.

**Supplied tools and limits:** Rewrite adapted examples using already-taught ordinary methods. Original Func/Action notation remains in the source bank with a prerequisite correction flag.

### Problem family

| Role | Proposed problem seed |
| --- | --- |
| Guiding | Represent a Time and add durations through conversion to minutes and back. |
| Written reference | Construct a rectangle and compute area, perimeter and square status. |
| Written reference | Validate a student score and build a grade report. |
| Independent exercise | Return a moved Point while preserving the original. |
| Independent exercise | Build a validated rectangle report using construction and calculation methods. |

**Quiz focus:** Predict a transformed Point and its preserved source; explain the quotient/remainder in a Time conversion.

**Independent evidence:** Define a mixed-field record, construct/compute/display it, and demonstrate preservation when returning a transformed value.

**Support to fade:** Explain the guiding construction, then use the quiz to expose the central mistake. The written references keep the reasoning visible but remove some prompts. Independent exercises state behavior and checks without supplying the target implementation or prescribing an algorithm unless that algorithm itself is the assessed objective.

**Boundary and pacing question:** Time is a substantial composition example; geometry and the student report are alternative references. Split representation from composition if required rather than trimming useful problems.

**Original material retained beyond the five seeds:** Every original numeric struct and factory/predicate/display example; Point copy traces; student report including retry trace; full Time and Rectangle programs.

### Source destinations

These ranges include the original examples and practice inside them. Secondary destinations share responsibility for integration or transfer; the first named destination in the ledger is the retention owner.

| Original source range | Material | Role here |
| --- | --- | --- |
| [ch2/ch2-5.md:1](../../../ch2/ch2-5.md)–5 | Opening context / continuation | Lead retention destination; teaching/reference |
| [ch2/ch2-5.md:6](../../../ch2/ch2-5.md)–29 | Custom Types with Numbers | Lead retention destination; teaching/reference |
| [ch2/ch2-5.md:30](../../../ch2/ch2-5.md)–97 | Structs with Integer Fields | Lead retention destination; teaching/reference |
| [ch2/ch2-5.md:98](../../../ch2/ch2-5.md)–173 | Mixed-Type Structs | Lead retention destination; teaching/reference |
| [ch2/ch2-5.md:174](../../../ch2/ch2-5.md)–246 | Value Type Semantics | Lead retention destination; teaching/reference |
| [ch2/ch2-5.md:247](../../../ch2/ch2-5.md)–304 | Arithmetic with Fields | Lead retention destination; teaching/reference |
| [ch2/ch2-5.md:305](../../../ch2/ch2-5.md)–401 | Functions That Take Objects | Lead retention destination; teaching/reference; correction: function-notation |
| [ch2/ch2-5.md:402](../../../ch2/ch2-5.md)–489 | Functions That Return Objects | Lead retention destination; teaching/reference; correction: function-notation |
| [ch2/ch2-5.md:490](../../../ch2/ch2-5.md)–542 | Functions That Display Objects | Lead retention destination; teaching/reference; correction: function-notation |
| [ch2/ch2-5.md:543](../../../ch2/ch2-5.md)–604 | Combining Struct Fields with Control Flow | Lead retention destination; teaching/reference; correction: function-notation |
| [ch2/ch2-5.md:605](../../../ch2/ch2-5.md)–608 | Putting It Together: Student Grade Report | Lead retention destination; teaching/reference; correction: function-notation |
| [ch2/ch2-5.md:609](../../../ch2/ch2-5.md)–640 | The Functions | Lead retention destination; teaching/reference; correction: function-notation |
| [ch2/ch2-5.md:641](../../../ch2/ch2-5.md)–661 | The Main Program | Lead retention destination; teaching/reference; correction: function-notation |
| [ch2/ch2-5.md:662](../../../ch2/ch2-5.md)–844 | Tracing the Program | Lead retention destination; teaching/reference; correction: function-notation |
| [ch2/ch2-5.md:845](../../../ch2/ch2-5.md)–848 | Review | Lead retention destination; retained practice bank; correction: function-notation |
| [ch2/ch2-5.md:849](../../../ch2/ch2-5.md)–859 | Part 1: Definitions | Lead retention destination; retained practice bank; correction: function-notation |
| [ch2/ch2-5.md:860](../../../ch2/ch2-5.md)–901 | Part 2: Translations | Lead retention destination; retained practice bank; correction: function-notation |
| [ch2/ch2-5.md:902](../../../ch2/ch2-5.md)–915 | Part 3: Writing Code | Lead retention destination; retained practice bank; correction: function-notation |
| [ch2/ch2-5.md:916](../../../ch2/ch2-5.md)–940 | Part 4: State Tables | Lead retention destination; retained practice bank; correction: function-notation |
| [ch2/ch2-5.md:941](../../../ch2/ch2-5.md)–980 | Part 5: Complete Programs | Lead retention destination; retained practice bank; correction: function-notation |
| [ch2/ch2-5.md:981](../../../ch2/ch2-5.md)–1002 | Chapter 2 Complete | Lead retention destination; chapter synthesis/reference; correction: function-notation |

**Resolve before authored examples or assessment:**

- **function-notation:** Func/Action/lambda use precedes the intended later introduction of behavior values. Adapt Chapter 2 record functions to ordinary methods. Preserve their behavior and all original record problems; teach behavior notation in the array methods strand.

