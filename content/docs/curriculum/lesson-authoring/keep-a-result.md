---
title: Keep a result
draft: true
lesson: AGG
acts: [AGG, MEAN, BEST]
chapter: 3
pipeline_step: 10
---

# Keep a result

**What should your program say when the sensor sends no readings?** You can still say how much it recorded in total. Can you name a reading that was higher than all the others? Can you give an average?

By the end, you’ll be able to choose what to remember as you scan an array, explain why it stays correct, and write a method that handles the smallest allowed input.

[Guided example](#guided-example) · [Pre-quiz](#pre-quiz) · [Lesson](#lesson) · [Quiz](#quiz) · [Exercises](#exercises) · [Run checks](#run-checks)

## Page contract

This is an authoring spec. Present the question and task text to students. Keep the keys, trap codes, checks and hidden cases on the author side. There is one example, pre-quiz, reading, quiz and exercise sequence for the whole page. The [catalog](../../catalog/README.md) keeps the existing Studio lesson ID AGG and title *Which value survives the scan?* for continuity. The page title is *Keep a result*.

| Act in [plan.json](../course-graph/plan.json) | Object | Decision |
|---|---|---|
| AGG · Which value survives the scan? | 2.1 Accumulate | Which values contribute and how does the result start? |
| MEAN · What is the denominator? | 2.7 Derived summaries | Which values does the divisor count? |
| BEST · Keep a value or its position? | 2.2 Select best | Which actual member wins, including on a tie? |

**Entry.** Students have written a range total and a forward array traversal. They can read a method call, evaluate an indexed expression, compare integers and convert an operand before division. Arrays are non-null. Every intermediate integer operation fits in `int`, including products. Array positions start at zero. In the text, `[4, 7]` pictures two slots. Show `int[] a = { 4, 7 };` when students need C# syntax. Examples print with a decimal point. Accept equivalent numeric results within `0.000001`. The display of a missing result belongs to the caller unless an exercise specifies a return value.

**Dependency handoff.** The graph supplies hard edges. Short names below resolve the older catalog links while those notes are still being migrated. A retrieval miss opens the earlier worked step, then a different input. These checks sample entry skills and carry no mastery score.

| Retrieval | Prior objective IDs | Catalog names |
|---|---|---|
| P1 | TOTAL-1, TOTAL-2, TOTAL-3, TOTAL-5 | range-total.summarize, identity-value.define, range-total.trace, range-total.apply |
| P2 | VISIT-3, VISIT-5 | visit-array.trace, visit-array.apply |
| P3 | CALL-4, CALL-6 | call.trace, call.apply |
| P4 | IF-4, IF-6, DIV-4 | if.trace, if.apply, division.trace |
| P5 | REAL-4, REAL-6 | real.trace, real.apply |

### Ledger

The language focus is how a declaration, repeated update and final use fit together **across a loop boundary**. No new C# grammar is required. The [construct list](construct-list.md) provides the grammar cards. The active example uses the IDs below. Only the style comparison needs the supplied `foreach` template.

- **Storage and control** — `int`, `double`, `variable`, `assign`, `add-assign`, `compound-update`, `increment`, `array`, `array-length`, `index`, `for`, `if`, `else`, `comparison`, `equality`.
- **Calls and results** — `method`, `call`, `return`, `void`, `write-line`, `cast`, `integer-division`, `real-division`.
- **Register pairs** — “sum of the values” ↔ Sum, “mean of the readings” ↔ Mean, “position of the first highest reading” ↔ FirstHigh. Show the goal once per method. The line gloss and its subgoal have separate panels. Color the identifier, call, operator and literal as in the code. Keep the wording intelligible without color.

| Object | Evidence in order |
|---|---|
| Accumulator pattern | Name the parts in C2, gloss C3, compose C7 and Q11, translate back in E3. |
| Seed and identity | Define and sort in C4. Break a choice in C6 and Q4. Apply it in E1. |
| Running total and prefix | State in C5, justify the update in C5, break a reset in Q4, supply code and a claim in E10. |
| Population and mean | Define and sort in C8. Justify the shared condition in C9, break a divisor in E6 and design the method in E8. |
| Candidate and first maximum | Define and sort in C11. State and justify the prefix claim in C12. Break it on ties in C14 and Q3. |
| Empty input | State the three contracts in C16. Break an unconditional first-slot read in Q13. Choose a policy in E6. |
| Return to accumulation | Retrieve TOTAL-5 in P1. Keep the labels and change how the contribution is reached in C7, Q5 and E7. |
| Style | Revisit VISIT’s loop choice in C17. Compare two correct alternatives and restyle in E11. |

### Objective map and coverage

Each row names one [objective note](../../catalog/objectives/) with its observable sentence, strand, direction, scale, prerequisites and trap. **Build** precedes any commitment. In each cell `Q3a/9` means part a of question 3, [problem-kind 9](../../question-design/01-problem-kinds-and-primitives.md). Stage and context belong to the item. A dash means no independent score. For each scored row require three committed responses in different contexts, using at least two problem-kinds and including one quiz response. Count the first attempt only. For a writing claim require a stage 3 or later exercise, the correct boundary behavior and an explanation on a second input. These are authoring targets. No score is stored. The longer writing tasks supply the final evidence. A quiz scaffold by itself cannot certify independent writing.

| Catalog objective | Graph | Build | Quiz | Exercises |
|---|---|---|---|---|
| accumulate.summarize | AGG-1 | G6/13 C1/13 | Q1b/13 Q8a/16 | E2b/16 |
| accumulate.analyze | AGG-2 | C2/30 | Q1a/27 Q8b/30 | E7b/28 |
| sum-of-values.translate | AGG-2 | C3/3 | Q2a/3 Q11a/4 | E3b/4 |
| seed.define | AGG-2 | C4/2 | — | — |
| accumulate.trace | AGG-3 | G1/7 C5a/9 | Q4a/9 Q14/11 | E8b/9 |
| running-total.state | AGG-3 | C5b/35 | Q2b/2 Q11b/35 | E10b/2 |
| seed.evaluate | AGG-4 | C6/38 | Q4b/38 Q10a/37 | E9b/38 |
| accumulate.apply | AGG-5 | C7a/19 | Q10b/19 | E2a/19 E5/20 E10a/22 |
| accumulate.apply.2 | AGG-6 | C7b/19 | Q5/19 | E3a/19 E7a/21 |
| mean.analyze | MEAN-1 | C8/31 | — | — |
| mean.apply | MEAN-2 | C9/19 | — | — |
| mean.create | MEAN-3 | C10/43 | Q7/43 | E6a/45 E8a/21 |
| best-position.summarize | BEST-1 | C11/13 | — | — |
| best-position.analyze | BEST-2 | C12/30 | — | — |
| best-position.trace | BEST-3 | G3/7 C13/9 | Q3a/9 Q9a/12 | E4b/9 |
| best-position.evaluate | BEST-4 | C14/38 | — | — |
| best-position.apply | BEST-5 | C15/19 | Q9b/19 | E4a/19 E9a/21 |
| seed-choice.evaluate | BEST-6 | C16/37 | Q3b/38 Q13/37 | E6b/38 |
| accumulate.style | AGG-5 | C17/47 | — | E11/49 |

The second application of accumulation, `accumulate.apply.2`, is the return from range totals. The sole scored owner of E8a is `mean.create`. Its implementation also practices `mean.apply`. Generate one objective per response part. Q6 and Q12 retrieve earlier skills and stay outside this lesson’s coverage count. C5 and C7 each have two short stops, one per target. Deliver E1 as a practice mask. Answer every closed choice with a confidence mark (guessing, unsure, sure). Require the supporting line or a concrete input for every binary choice. On open work commit code or a paper answer before revealing any test outcome or solution.

## Guided example

**Your job.** A freezer records four temperatures in order. Give the total, the mean and the position of the first highest reading. If nothing arrived, print the total and then “No readings”. Never change a reading.

**Before** — `readings` holds `[-6, -2, -2, -3]`. The screen is empty. **After** — the screen shows `-13`, `-3.25` and `1` on successive lines. The array still holds the original four readings. Hide the after view until the run reaches it.

```csharp
static int Sum(int[] readings)
{
    int total = 0;
    for (int i = 0; i < readings.Length; i++)
    {
        total += readings[i];
    }
    return total;
}

static double Mean(int[] readings)
{
    return (double)Sum(readings) / readings.Length;
}

static int FirstHigh(int[] readings)
{
    int best = 0;
    for (int i = 1; i < readings.Length; i++)
    {
        if (readings[i] > readings[best])
        {
            best = i;
        }
    }
    return best;
}

static void Report(int[] readings)
{
    Console.WriteLine(Sum(readings));
    if (readings.Length == 0)
    {
        Console.WriteLine("No readings");
    }
    else
    {
        Console.WriteLine(Mean(readings));
        Console.WriteLine(FirstHigh(readings));
    }
}
```

Start in `Report`. Step into the first call to `Sum`. On the second call inside `Mean`, show the same four inputs and the returned total in one collapsed step, with the full trace available. Keeping the helpers separate makes the precondition on each visible. This version visits the array more than once.

| Subgoal and trigger | Before → after | Why this step belongs here |
|---|---|---|
| Choose a starting result · before the first update | Sum has seen nothing → `total = 0`. FirstHigh already has one member → `best = 0` and start at 1. | The same numeral can mean an amount or a position. Only the latter needs an actual slot. |
| Keep the result true as we go · once per new reading | The result covers the earlier slots → it covers those slots plus this one. | Add a value once. Replace a winner only on strict improvement. |
| Report the answer · once the relevant values have been visited | Running state → returned number → displayed line. | An empty array still has a sum. The caller checks for a member before asking for a mean or winner. |

**Line panels.** Keep the left column visible. On a line change, move the highlight to the selected line and update both right-hand panels. On narrow screens put both below the line. Braces share the panel of the block they delimit.

| Code anchor | Read it like… | What this does |
|---|---|---|
| `static int Sum(int[] readings)` | Define a method named Sum that takes an array of integers called readings and returns an integer. | Specify the total we want back. |
| `int total = 0;` | Declare an integer named total and store zero in it. | Start the sum before any readings arrive. |
| `for (int i = 0; i < readings.Length; i++)` | Start i at zero. Before each pass check that i is less than the array length. Increase i by one after the body. | Visit every slot once. |
| `total += readings[i];` | Add the value at position i in readings to total and store the sum in total. | Include this reading. |
| `return total;` | End this call and give the current value of total to the caller. | Hand back the completed sum. |
| `static double Mean(int[] readings)` | Define Mean with an integer array parameter and a double result. | Allow a fractional answer. |
| `return (double)Sum(readings) / readings.Length;` | Call Sum, convert its result to double, divide by the array length and return the quotient. | Average all the readings. |
| `static int FirstHigh(int[] readings)` | Define FirstHigh with an integer array parameter and an integer result. | Find where the first highest reading occurred. |
| `int best = 0;` | Declare an integer named best and store zero in it. | Give the first position the lead. |
| `for (int i = 1; i < readings.Length; i++)` | Start i at one. Repeat while i is less than the array length, increasing i by one after each pass. | Compare each remaining reading once. |
| `if (readings[i] > readings[best])` | Compare the two indexed values and run the body only if the left value is greater. | Leave an earlier winner in place on a tie. |
| `best = i;` | Store the current value of i in best. | Remember where the new high occurred. |
| `return best;` | Finish the call and give the caller the value in best. | Report a position. |
| `static void Report(int[] readings)` | Define Report with an integer array parameter and no return value. | Display the summary. |
| `Console.WriteLine(Sum(readings));` | Call Sum, display the returned integer and start a new line. | Always show the total. |
| `if (readings.Length == 0)` | Run this block if the array has zero slots. | Detect missing readings before asking for a winner or mean. |
| `Console.WriteLine("No readings");` | Display the string “No readings” followed by a newline. | Explain the missing answers. |
| `else` | Enter this block when the preceding test was false. | Handle a nonempty array. |
| `Console.WriteLine(Mean(readings));` | Call Mean, display the returned double and start a new line. | Show the average. |
| `Console.WriteLine(FirstHigh(readings));` | Call FirstHigh, display the returned integer and start a new line. | Show the winning position. |

### Instructor run sheet

Reveal one row at a time in the active call. These columns align two separate scans by the number of readings covered. The first row of FirstHigh comes from initialization.

| Readings covered | New value | Sum before → after | Winning position before → after | Why |
|---|---|---|---|---|
| 1 | −6 | 0 → −6 | unset → 0 | Only member |
| 2 | −2 | −6 → −8 | 0 → 1 | −2 is higher than −6 |
| 3 | −2 | −8 → −10 | 1 → 1 | Equal, so keep the first |
| 4 | −3 | −10 → −13 | 1 → 1 | Lower |

Pause **before** executing the named step. G1–G5 use prediction (7). Allow one guess, then reveal the state change and the reason. G6 closes the example with purpose (13). No score.

| Stop | Prompt | Key and reveal |
|---|---|---|
| G1 · second addition | What will total hold after the second reading? | −8. Combine −6 and −2. |
| G2 · division | Which number will Mean return? | −3.25. Convert −13 before dividing by 4. |
| G3 · first comparison | Which position will be in best when i becomes 2? | 1. Its reading beats slot 0. |
| G4 · equality | Will position 2 take the lead? Select the comparison that decides it. | No. `-2 > -2` is false. |
| G5 · replay on `[]` | What two lines will appear? | 0 and No readings. No pass and no call to either partial helper. |
| G6 · close | Choose the report’s job. Give a total, average and first high position when available, print every reading, or return the highest temperature? | First option. The final line contains 1 while the highest reading is −2. |

## Pre-quiz

**Try these from memory. Predictions are welcome.** Budget 35–45 seconds per card, under four minutes total. Ask for confidence, then reveal the key and the named earlier step. The lesson will explain how the predictions fit together.

| ID / problem-kind | Student prompt | Key and next hint |
|---|---|---|
| P1 / 19 | Complete the loop that adds the integers from 1 through n. `int t = __; for (int i = 1; i <= n; i++) t += __;` What is t for n = 0? | `0`, `i`, 0. Recall the value before any pass. |
| P2 / 19 | Complete `for (int i = 0; i __ a.Length; i++)` and list the positions visited for lengths 0 and 2. | `<`, none, then 0 and 1. Length itself is outside the array. |
| P3 / 19 | Complete `static int Twice(int x) { __ x + x; }`. What does `int y = Twice(3);` store in y? | `return` and 6. Follow the value back to the call. |
| P4 / 19 | Complete `if (x __ 0) count++;` to count strictly negative readings. How often does it increment for 0, −1 and 3? | `<` and once. Equality at zero matters. |
| P5 / 5 | With `int t = 7, n = 2;` predict `(double)(t / n)`. Move the conversion to get 3.5. | 3. Convert t or n before division, for example `(double)t / n`. |

## Lesson

Present one stop at a time. Each check takes less than a minute. After a miss show the explanation in the key, let the learner retry and unlock the next stop on success. Show the example first and collapse it during recall. Trap codes in parentheses are author tags shared with the quiz.

### C1 · What is being collected?

Suppose three tickets cost 4, 7 and 2 dollars. Add the prices and you get 13. Add one for each price above 3 and you get 2. Multiply the prices and you get 56. The loop visited the same tickets each time. Look at what each pass contributes to tell the jobs apart.

**Check.** A method starts at zero and executes `if (price > 3) n++;` for every price. Choose “count prices above 3”, “sum prices above 3” or “count all tickets”. **Key** — count prices above 3. The test decides when one is added. An increment can happen less often than the loop runs (pass-count).

### C2 · Which variable carries the answer?

In Sum, `i` tells us where to look. It is the **stepper**. The variable `total` remembers the work so far. It is the **accumulator**, also called a gatherer. The pattern is to start it once, update it inside the loop, then return it after the loop.

**Check.** On Sum, label the starting line, the update and the line that sends the result back. Tap the stepper. **Key** — `int total = 0;`, `total += readings[i];`, `return total;` and `i`. The stepper advances even when a condition skips an update (index).

### C3 · Read the update

“Find the sum of the scores” names the whole job. “Include this score” gives one reason for a step. To translate `total += scores[i];`, describe exactly which values the machine uses and where the answer goes.

**Check.** Complete “Add ___ to ___ and store the result in ___” using `scores[i]`, `i` and `total`. A choice may repeat. **Key** — `scores[i]`, `total`, `total`. “Find the sum” would leave the source and destination unstated (purpose).

### C4 · What is true before the first pass?

An empty bag of tickets costs zero. A product of factors starts at one, because multiplying by one leaves the first factor alone. Try starting at zero instead. After multiplying by 7, you would still have zero.

> **Definition · Seed and identity**  
> The seed is the starting state before the updates. An identity is a value that leaves any operand unchanged when combined with it on either side. Zero works for addition, one for multiplication. A count starts at zero because nothing has been counted yet.

**Check.** Say what a seed is. Sort 0, 1 and `a[0]` as starting values for a sum over every slot, a product over every slot or neither. Both methods must work on empty arrays. **Key** — initial state, then sum, product, neither. An empty array has no slot 0. Even on `[5]` starting at 5 and visiting slot 0 again adds it twice (first-slot, zero).

### C5 · Pause the loop

Imagine a curtain after the first two readings. Only −6 and −2 are visible. Those first two slots form a **prefix**. The total is −8. Slide the curtain one slot and add the newly visible reading once. Now it is −10.

**C5a · Check.** Start at zero and add only positive values. Fill the final total for `[]` and `[-3, 0]`. **Key** — 0 and 0. One scan had no passes and the other had two, with no contributions (no-match).

> **Guarantee · Running total**  
> A loop invariant is a claim that stays true at the same point on each pass. At the test in Sum, total equals the sum of the first i readings. It holds initially because the empty prefix sums to zero. The body includes precisely the next reading and the step increases i by one. At exit i equals the length, so the claim covers the whole array.

**C5b · Check.** At the loop test in Sum, complete “after k completed passes, total holds ___”. Choose “the sum of the first k values”, “the latest value” or “the sum of the first k + 1 values”. **Key** — first k. Replacing `+=` with `=` would keep only the latest value. Moving the declaration into the body would start over each pass (latest, reset).

### C6 · How small can a failing input be?

Suppose a method promises the product of every value, including the empty product. A student starts with zero. An empty input is already enough to expose the problem. The loop never gets a chance to repair the seed.

**Check.** A sum method returns immediately after its first addition and otherwise returns zero on empty input. Give a shortest failing array and both answers. **Key** — e.g. `[2, 1]`, expected 3, actual 2. Empty and singleton arrays both pass. The second value must change the result (early).

### C7 · Bring back the range sum

Here is an earlier problem. Add all integers from 1 through n, for n at least zero.

```csharp
static int RangeSum(int n)
{
    int total = 0;
    for (int i = 1; i <= n; i++)
    {
        total += i;
    }
    return total;
}
```

**C7a · Check.** To multiply all values of `a`, replace the two blanks in `int p = __; for (int i = 0; i < a.Length; i++) p __ a[i]; return p;`. **Key** — `1` and `*=`. The product before the first factor is one (zero).

**C7b · Check.** Keep the three subgoals from the example. In RangeSum, switch the input to `int[] a`. Rewrite the loop header and contribution for `[7, 2, 8]`. Which two statements stay? **Key** — `for (int i = 0; i < a.Length; i++)` and `total += a[i];`. Keep the initial zero and final return. The result is 17. Adding positions gives 3 (index). The part that changed is how we reach the next value.

### C8 · Who counts toward the mean?

For `[4, -7, 8]`, the positive readings total 12. There are two of them. Their mean is 6. Dividing by three would include −7 in the count after leaving it out of the sum.

> **Definition · Population and mean**  
> The population is the group of values your question includes. Its mean is their sum divided by how many there are. With no included values there is no mean. A zero reading still counts when it belongs to the group. A missing result and a mean of zero are different answers.

**Check.** Define the mean in words and say which values form the population for “mean of nonnegative readings” on `[-1, 0, 5]`. Sort the slots into included and excluded. Name the divisor. **Key** — sum divided by the number included, slots 1 and 2 included, slot 0 excluded, divisor 2. Count zero once (population).

### C9 · Keep the fraction

Seven points in two rounds gives 3.5. In C#, `7 / 2` produces 3 because both operands are integers. Converting that 3 to double cannot restore the lost half.

> **Guarantee · Same group**  
> If total and count both start at zero and both update under the same test, each accepted reading contributes its value once and its presence once. A rejected reading changes neither. When count is positive, `(double)total / count` computes that group’s mean to floating-point precision.

**Check.** An integer array contains all the scores. Complete `return ___ / scores.Length;` to keep fractional results on nonempty input. What must the caller check? **Key** — `(double)Sum(scores)` and `scores.Length > 0`. A cast around the completed quotient is too late (fraction).

### C10 · Design the missing case first

The device might send four readings and still send **no positive readings**. Decide what the caller should learn in that case before writing the division. The interface may specify a message or reserve a result that no valid mean can equal.

**Check.** Arrange cards for “report the mean of values above 10, or show ‘None’”. **Key** — initialize both quantities, visit all readings and update both only above 10, check the selected count, then print either None or the fractional quotient. Reject “check array length only” with `[7]` (no-match). Reveal a worked order on retry.

### C11 · What did the caller ask for?

On `[9, 2, 9]`, the highest value is 9. Its first position is 0. A **candidate** is a member currently in the lead. Saving its position lets you look up its value too.

**Check.** State what a candidate is. For `[2, 8, 6]` after two visits, sort 8, 1 and 6 into candidate value, candidate position and unseen value. Which does FirstHigh return at the end? **Key** — 8, 1, 6. Return 1 (position).

### C12 · Start with someone who can win

In `[-8, -5]` zero beats both readings. It was never recorded. When we write `int best = 0;` in FirstHigh, zero is a **position**. Its reading is −8. This explains why the loop starts at 1.

> **Guarantee · First high**  
> At the test, best is the first position of a highest reading among the first i slots. The only position in a prefix of length one wins. A higher reading replaces the candidate. A lower or equal reading leaves the earliest winner in place.

**Check.** At the first test, what do `i`, `best` and `readings[best]` hold for that pair? **Key** — 1, 0, −8. The first slot already belongs to the prefix (zero, position).

### C13 · Follow the tie

A tie means two readings have the same value. When the earlier reading is already the winner, a strict comparison preserves its position.

**Check.** Fill the winning positions after each visit on `[-7, -3, -3, -4]`. **Key** — 0, 1, 1, 1. At the second −3 the strict test fails (tie).

### C14 · Break a plausible change

Changing `>` to `>=` makes the later equal value replace the earlier one. The highest **value** stays the same. A test that checks only that value misses the error.

**Check.** Give a shortest input that distinguishes the positions and give both results. **Key** — any equal pair such as `[2, 2]`, giving 0 and 1 respectively. Both winning values are 2 (tie).

### C15 · Turn the comparison around

For the first lowest reading, keep the first slot in the lead until a strictly smaller value arrives. The seed, traversal and return still refer to positions.

**Check.** Complete `for (int i = 1; i < a.Length; i++) { if (a[i] __ a[best]) best = __; } return __;`. **Key** — `<`, `i`, `best`. Storing `a[i]` could turn a negative reading into an illegal position (position).

### C16 · Which start can the contract defend?

> **Guarantee · Empty input**  
> With no values, an ordinary sum returns 0 and a product returns 1. There is no first highest member or mean. Report tests the length before either helper. For a selection, test the number selected.

What about starting a minimum at `int.MaxValue`? Taking the smaller of that value and any integer always gives back the integer. That makes it an identity for minimum on integers. On an empty array it gives you a number, yet no slot supplied it. The same issue arises with `int.MinValue` for a maximum. A member’s position needs an actual member.

**Check.** Choose a start and an empty policy for “sum”, “first smallest position” and “mean”. Prove one rejected choice wrong. **Key** — start the sum at zero. For the position, check for a member first and start at slot zero when present. For the mean, start sum and count at zero and report absence if count stays zero. Reading slot zero on `[]` is invalid (first-slot). Compare the [four seed cases](../../catalog/examples/) after the attempt.

### C17 · Which loop would you hand to someone else?

Compare `for (int i = 0; i < a.Length; i++) total += a[i];` with `foreach (int x in a) total += x;`. In the second form x receives each element in order. Both compute the same sum. Only the first gives you a position directly.

**Preference, then rule check (47, 42).** Pick a form and give a reason. Our house rule prefers `foreach` for a forward pass that needs only values. Which version meets the rule for Sum? Point to the use of the position that makes FirstHigh a different case. **Key** — the second for Sum. FirstHigh saves `i` for its return value. Either preference earns the check for giving a reason. No mastery points.

## Quiz

Fourteen cards in this order. Hide the right column and any choice marked as the answer. Commit all parts of a card before feedback. Ask for confidence on each part. Give the named counterexample or reasoning on a miss. An incorrect “sure” answer returns once after two other cards, or in the next session for the last two cards. Use the variation column, preserve the tagged error and keep the retry outside the evidence count. In a paired item, freeze part a before showing b. Present equivalent answers in shuffled order. Require typed recall before showing any bank for that response.

The objective map assigns a level to each part via its catalog objective. Problem-kind numbers specify the interaction. For short snippets supply the enclosing method and the standard forward loop over `a` where indicated. A “scan” starts at 0, continues while `i < a.Length` and increments i once per pass. All snippets return the named result after the scan unless the prompt specifies a fault.

| Card | Prompt | Key, feedback and variant |
|---|---|---|
| Q1 | **a** A library needs the number of overdue loans. Pick a plan and justify it. Count values above zero, total the days, or find the longest delay? **b** Read `int n = 0;` then scan with `if (a[i] > 0) n++;`. Does the method count loans, overdue loans or days late? | **a** Conditional count, because each overdue loan contributes one. **b** Overdue loans. A single loan 5 days late contributes 1 (pass-count). Retry with weights below 3. |
| Q2 | **a** Translate `litres += tank[j];` as one complete operation. **b** In a forward sum starting at zero, state what litres holds after k completed passes. | **a** Read slot j, add its value to litres and store the result back in litres. Require source, operation and destination (purpose). **b** Sum of the first k tank values. “The last tank” would describe replacement (latest). Retry with minutes per lap. |
| Q3 | **a** On `[-5, -1, -1]`, fill best after initialization and each strict improvement test. **b** A classmate instead stores a highest **value** starting at 0. Give a shortest nonempty counterexample and both values. | **a** 0, 1, 1. A final 2 selects the later tie (tie). **b** Any negative singleton, e.g. `[-4]`, expected −4, actual 0 (zero). Retry with `[-8, -8, -9]` and a negative pair. |
| Q4 | **a** An account starts at 0 and adds only fees above 5. Fill start and end for `[]` and `[5, 1]`. **b** A different method totals all fees but exits just after the first addition. Give a shortest failure. | **a** 0 → 0 twice. The second run still visits two fees (no-match). **b** Two fees with a nonzero second one, e.g. `[1, 3]` gives 1 instead of 4 (early). Retry with durations above 8 and `[8, 7]`. |
| Q5 | Rewrite the body of `static int TotalSteps(int[] a)`. Start from the range loop that sums 1 through n. Only the three subgoal labels are visible. Which line reads a value? | Start at 0, scan positions 0 through length minus one and execute `total += a[i];`, then return total. On `[8, 1]` the answer is 9. Adding positions gives 1 (index). Retry on `[5, 0, 4]`. |
| Q6 / 11 · CALL-4 | `static int Advance(int x) { return x + 2; }` is called in `int x = 3; Console.WriteLine(Advance(x)); Console.WriteLine(x);`. Type both lines. | 5 then 3. The parameter receives a copy (caller). Retry with starting value 7. |
| Q7 | Design a report for the average price of paid tickets. Prices of zero are free. Order the plan cards and discard two extras. Cards give “sum and count start at 0”, “include both for positive prices”, “if count is zero display Free”, “otherwise divide converted sum by count”, “divide by ticket count”, “convert the integer quotient”. | Use the first four in that order. `[0, 2, 3]` gives 2.5. Dividing by 3 counts a free ticket and converting late gives 2 (population, fraction). Retry with positive tips and the message None. |
| Q8 | A method has four lines. Line 1 is `int p = 1;`, line 2 is the scan header, line 3 is `p *= a[i];` and line 4 is `return p;`. **a** Select the lines that establish and extend the product. **b** Assign stepper and accumulator to i and p. | **a** 1 and 3. Returning the product only hands it back. **b** i steps and p accumulates (index). Retry with `sum += a[i] * a[i];` and initial 0. |
| Q9 | **a** A program prints the first lowest **position** for `[6, 2, 2, 5]`. Choose 1, 2 or 5 and identify the winning slot. **b** Complete the loop in FirstLow, given `int best = 0;` and `return best;` on nonempty input. | **a** 1. Reading 2 occurs twice (position, tie). **b** Start i at 1, continue while below length, increment i and replace best with i only for `a[i] < a[best]`. Retry on `[7, 7, 9]`. |
| Q10 | **a** Choose a correct product method for all factor arrays. A starts at 0. B starts at 1 and multiplies once per slot. C sets p to 1 inside every pass before multiplying and starts at 1 outside too. Give a failing input for each rejected method. **b** Write the missing initialization and body for a forward scan that counts damaged parcels, encoded by negative numbers. | **a** B. Empty refutes A, and `[2, 3]` refutes C (zero, reset). **b** `int count = 0;` and `if (a[i] < 0) count++;` with the supplied final return. Retry with `[4, 2]` and a zero-count task. |
| Q11 | **a** Assemble “add the current deposit at index i to balance and store the result in balance” from tokens including `balance`, `+=`, `=`, `deposits`, `[`, `i`, `]` and `;`. **b** Starting at zero, which claim holds at every loop test? Balance is the latest deposit, the total through slot i inclusive, or the total of the first i deposits? Show why at i = 0. | **a** `balance += deposits[i];`. Assignment alone loses the previous amount (latest, purpose). **b** First i. At i = 0 nothing has been added yet (prefix). Retry with distances per leg. |
| Q12 / 10 · VISIT-3 | For `for (int i = a.Length - 1; i >= 0; i--)` give the number of body executions on lengths 0, 1 and 3. List the positions for length 3. | 0, 1, 3 and positions 2, 1, 0. An empty array starts at −1 (bound). Retry with length 4. |
| Q13 | A race can have no finishers. Choose a pair of policies for total time and first fastest position. A starts both from slot 0. B sums from zero and reports no winner on empty, otherwise starts best at position 0. C returns position 0 even on empty. Give an input that breaks both rejected plans. | B. `[]` has total 0 and no legal position. A reads a missing slot and C invents a finisher (first-slot). Retry with a highest-scoring entry and no entries. |
| Q14 | A scanner starts t at zero, adds each strictly positive adjustment and prints t after the loop. Type the displayed line for `[2, -8, 0, 5]`. What line appears for `[-1]`? | 7 and 0. The second positive addition builds on the first. Reset or replacement yields 5 (reset, latest, no-match). Retry with `[1, 0, 9, -3]`. |

## Exercises

**Student directions.** Write or assemble the solution before you run the visible case. Say what the result means after k visits. When you miss, identify the first prefix where your claim fails, repair it and try a fresh input. Keep the hidden tests and reference code folded until commitment. A code solution earns credit for any equivalent implementation that meets the contract and the stated restriction. Compare claims by meaning.

**Author directions.** Each mask hides pieces of one complete solution. Stages 1–4 progressively remove more support. Use different data on the next attempt. The translation in stage 4 supplies the behavior of each line without its C# spelling. Then remove that support for Parsons and the independent methods. Flagged formats (4, 21, 22, 49) can be answered on paper with the key and supplied runs. Do not send student code to an execution service.

| Task | Prompt and visible support | Key and feedback |
|---|---|---|
| E1 · stage 1 / 19 | **Product.** Given the full reference method with only the initial value and update operator blank, restore both. Try `[3, 5]` → 15. | 1 and `*=`. Ask what would happen on zero passes. Practice only. |
| E2 · stage 2 | **a** Write SumSquares with the “start, include, report” labels and state cards for `[2, -3]`, showing 0 → 4 → 13. **b** Mark the lines that initialize and include each squared value. | **a** See SumSquares. **b** The zero declaration and the `+=` statement. Check that the current value is squared before addition. |
| E3 · stage 3 | **a** Move from summing range values to summing daily sales in TotalSales. Reveal only “choose a starting result” and the signature. Supply the other labels. Try `[3, 8]` → 11. **b** On a separate card assemble the line “Add the value of fees at slot j to cost and store it in cost” from a token bank. | **a** Keep the running result true, report it. Accept equivalent labels. The range position selects the sale. **b** `cost += fees[j];`. Provide extra tokens `=`, `i` and `+`. |
| E4 · stage 4 | **a** Write FirstLow using only this translation. “Take a nonempty integer array. Store 0 in an integer called best. Start i at 1, repeat while it is below the length and increase it by one each time. If slot i holds less than slot best, store i in best. Return best after the loop.” **b** Trace the resulting positions on `[8, 6, 6, 1]`. | **a** See FirstLow. **b** 0, 1, 1, 3. A replacement on equality selects slot 2 too early. |
| E5 · Parsons | **CountEven.** Arrange the blocks below and discard two. Return the number of even readings. Try `[-2, 0, 3]` → 2. | Order B, E, A, D, G. C resets the answer and F reports the length instead of the count. |
| E6 · design | **a** Give tests with expected results for the average of strictly positive payments, returning −1 for no payments. Include a mixed group with a fractional answer, a nonempty group without a match and empty input. **b** A colleague starts a smallest **member** at `int.MaxValue` and returns that value on empty input. Give two inputs that produce the same number but require different reports. | **a** e.g. `[0, 3, 6]` → 4.5, `[0, -8]` → −1, `[]` → −1. **b** `[]` and `[int.MaxValue]`. Only the singleton has a member. Require membership reasoning. |
| E7 · independent | **a** Your old method sums the integers from 1 to n. Write `static int TotalChange(int[] changes)` for signed daily changes, returning 0 for no days. Try `[6, -9, 2]` → −1. **b** Mark the statements that belong to the accumulation and circle the expression that changes from the range version. | **a** See TotalChange. **b** Initial value, contribution and return, with `changes[i]` replacing the old contribution `i`. The loop header also changes to array bounds. |
| E8 · independent | **a** Design and write `static double MeanPositive(int[] samples)`. Include only values above zero, return −1 for no qualifying values. Try `[0, 1, 4]` → 2.5. State why −1 is available. **b** On `[-4, 0]` and `[2, -1, 5]`, fill the final total and count. | **a** Accept one scan or equivalent correct helpers. A positive mean can never be −1. **b** (0, 0) and (7, 2). The numerator and divisor describe the same group. |
| E9 · independent | **a** A high jump record belongs to the first jumper to reach the highest mark. Write `static int Winner(int[] marks)`. Return −1 if nobody jumped. Try `[4, 7, 7]` → 1. **b** A rival always returns immediately after inspecting the first jumper. Give a shortest nonempty failure with both results. | **a** See Winner. No valid position is negative. **b** `[1, 2]` should give 1, returns 0. A tie alone would fail to expose that fault. |
| E10 · restriction | **a** Write `static int CountAbove(int[] scores, int limit)` using a forward `for` loop and no helper. Try `[3, 4, 5]` at 4 → 1. **b** Add an invariant in your own words. | **a** See CountAbove. **b** After k visits, count is the number of the first k scores strictly above limit. Require the prefix, condition and quantity. |
| E11 · style | Rewrite CountAbove using `foreach`. Name a reason to prefer either version. Check the house rule and say whether it also applies to Winner. | See CountAboveEach. Equal results for empty, boundary and mixed data. Winner needs a position. Credit a reasoned preference independently of the rule. No score. |

**E5 blocks.** Supply `static int CountEven(int[] a)` and the enclosing method braces. Shuffle these pieces. Keep indentation as a response.

| Block | Code |
|---|---|
| A | `if (a[i] % 2 == 0) count++;` |
| B | `int count = 0;` |
| C | `count = 0;` |
| D | `}` |
| E | `for (int i = 0; i < a.Length; i++) {` |
| F | `return a.Length;` |
| G | `return count;` |

### Reference solutions

These are instructor keys. For E5 use the assembled CountEven method. For E6 accept any tests meeting the three case descriptions.

```csharp
static int Product(int[] a)
{
    int p = 1;
    for (int i = 0; i < a.Length; i++)
    {
        p *= a[i];
    }
    return p;
}

static int SumSquares(int[] a)
{
    int total = 0;
    for (int i = 0; i < a.Length; i++)
    {
        total += a[i] * a[i];
    }
    return total;
}

static int TotalSales(int[] sales)
{
    int total = 0;
    for (int i = 0; i < sales.Length; i++)
    {
        total += sales[i];
    }
    return total;
}

static int FirstLow(int[] a)
{
    int best = 0;
    for (int i = 1; i < a.Length; i++)
    {
        if (a[i] < a[best])
        {
            best = i;
        }
    }
    return best;
}

static int CountEven(int[] a)
{
    int count = 0;
    for (int i = 0; i < a.Length; i++)
    {
        if (a[i] % 2 == 0) count++;
    }
    return count;
}

static int TotalChange(int[] changes)
{
    int total = 0;
    for (int i = 0; i < changes.Length; i++)
    {
        total += changes[i];
    }
    return total;
}

static double MeanPositive(int[] samples)
{
    int total = 0;
    int count = 0;
    for (int i = 0; i < samples.Length; i++)
    {
        if (samples[i] > 0)
        {
            total += samples[i];
            count++;
        }
    }
    if (count == 0) return -1;
    return (double)total / count;
}

static int Winner(int[] marks)
{
    if (marks.Length == 0) return -1;
    int best = 0;
    for (int i = 1; i < marks.Length; i++)
    {
        if (marks[i] > marks[best]) best = i;
    }
    return best;
}

static int CountAbove(int[] scores, int limit)
{
    int count = 0;
    for (int i = 0; i < scores.Length; i++)
    {
        if (scores[i] > limit) count++;
    }
    return count;
}

static int CountAboveEach(int[] scores, int limit)
{
    int count = 0;
    foreach (int score in scores)
    {
        if (score > limit) count++;
    }
    return count;
}
```

## Run checks

Keep the table out of the student view. Visible examples and instructor-only cases are separate. For Report, `/` marks a line break. Arguments and results below are the input to the build check. Use fresh arrays on each call and compare them with their original contents afterward.

| Method | Visible or held | Arguments | Expected |
|---|---|---|---|
| Report | visible | [-6,-2,-2,-3] | -13/-3.25/1 |
| Report | visible | [] | 0/No readings |
| Report | held | [0] | 0/0/0 |
| Report | held | [5,1,5] | 11/3.6666666666666665/0 |
| Report | held | [-8,-4] | -12/-6/1 |
| Sum | held | [] | 0 |
| Sum | held | [9,-9,7] | 7 |
| Mean | held | [2,3] | 2.5 |
| FirstHigh | held | [-1,-1] | 0 |
| FirstHigh | held | [-5,-4,-3] | 2 |
| RangeSum | visible | 0 | 0 |
| RangeSum | held | 4 | 10 |
| Product | visible | [3,5] | 15 |
| Product | held | [] | 1 |
| Product | held | [-2,4] | -8 |
| Product | held | [6,0,8] | 0 |
| SumSquares | visible | [2,-3] | 13 |
| SumSquares | held | [] | 0 |
| SumSquares | held | [-4] | 16 |
| TotalSales | visible | [3,8] | 11 |
| TotalSales | held | [] | 0 |
| TotalSales | held | [5,0,4] | 9 |
| FirstLow | visible | [8,6,6,1] | 3 |
| FirstLow | held | [-4,-4] | 0 |
| FirstLow | held | [3] | 0 |
| CountEven | visible | [-2,0,3] | 2 |
| CountEven | held | [] | 0 |
| CountEven | held | [3,5] | 0 |
| CountEven | held | [2,4] | 2 |
| TotalChange | visible | [6,-9,2] | -1 |
| TotalChange | held | [] | 0 |
| TotalChange | held | [13] | 13 |
| TotalChange | held | [1,-5,2] | -2 |
| MeanPositive | visible | [0,1,4] | 2.5 |
| MeanPositive | held | [] | -1 |
| MeanPositive | held | [0,-3] | -1 |
| MeanPositive | held | [7] | 7 |
| MeanPositive | held | [-1,2,4,5] | 3.6666666666666665 |
| Winner | visible | [4,7,7] | 1 |
| Winner | held | [] | -1 |
| Winner | held | [-8] | 0 |
| Winner | held | [-7,-2,-2,-4] | 1 |
| Winner | held | [7,4,8] | 2 |
| CountAbove | visible | [3,4,5],4 | 1 |
| CountAbove | held | [],0 | 0 |
| CountAbove | held | [4,4],4 | 0 |
| CountAbove | held | [5,6],4 | 2 |
| CountAboveEach | visible | [3,4,5],4 | 1 |
| CountAboveEach | held | [],0 | 0 |
| CountAboveEach | held | [4,4],4 | 0 |
| CountAboveEach | held | [5,6],4 | 2 |

From the repository root, run `node content/docs/curriculum/lesson-authoring/check-pilot.mjs --run` to validate the spec, compile the C# fences in a temporary directory and replay these cases. Omit `--run` for the documentation checks alone. This spec precedes a reviewed Studio question set. Only the publisher writes item records.
