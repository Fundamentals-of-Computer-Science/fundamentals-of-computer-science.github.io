# Branches 3–5 problems, rewritten with the checklist

## What changed

Every problem from the original Branches 3–5 tab is here (42 leaves and 6 composites), rewritten with the full checklist and the decisions from the branch 2, 15 and 13–14 reviews. Five things come up in this branch for the first time, and each is handled one way here so you can judge it:

- Methods that return a new array say "The original array is left unchanged.", and the instructor note adds a hidden test that checks the input afterward. Examples for in-place methods are real C#: declare an array, call the method, and a comment says what the array holds afterward. (Decided in review.)

- When a problem needs a type, either the student writes it as part of the problem (5.4-A's `Team`, because creating types is a skill worth assessing) or the type is given and the examples use real C# with it (5.4-B's `Pair`). Which one depends on whether the type is part of the point. (Decided in review.)

- A required algorithm ("use selection sort") goes on a Restriction line, since it's a tool rule. When the output can't show it, the note says to check it by reading the code. (Decided in review.)

- When more than one output is correct (5.2-C), the prose says what's accepted, and the example's comment states the property with "in any order". (Decided in review.)

- In 5.5-C, unused slots hold 0 in the examples, and the comment describes only the used part of the array.

A few other changes follow from earlier decisions. Bounds such as lo ≤ hi became "You may assume" lines in C# form. Helpers the original only suggested became Structure lines where reusing them is the point (`Clamp`, `Slice`, `IsPrime`). Selection sort's problem is renamed `SortDescending`, so the Restriction line can be swapped for insertion sort without renaming. Instructor-facing plans that sat under section headings moved into notes.

## Notation for students

Each problem names the method you write and says what it takes and returns. You write the header yourself.

A call that returns a value is written as a statement with a comment, `Doubled({1, -2, 3});   // returns {2, -4, 6}`. The array literal in the call is shorthand. Examples for methods that change their array are written as real C#: the array is declared, the method is called, and a comment says what the array holds afterward, such as `// a is now {3``, 2, ``1``}`.

A "Structure:" line names a helper method or earlier piece of work your solution must use. A "Restriction:" line limits which tools you may use.

## 3.1 Elementwise transform

### 3.1-A Doubled

Write a method `Doubled` that takes an array of integers and returns a new array with every value doubled. The original array is left unchanged.

```
Doubled({1, -2, 3});   // returns {2, -4, 6}
Doubled({});           // returns {}
```

> Instructor note: doubling the input in place and returning it passes both examples. The hidden test catches it: after `Doubled(a)` with `a = {1, -2, 3}`, `a` is still `{1, -2, 3}`. This is the book's `Negated` versus `DoubleAll` distinction.

### 3.1-B Absolutes

Write a method `Absolutes` that takes an array of integers and returns a new array holding the absolute value of each value. The original array is left unchanged.

```
Absolutes({-3, 0, 4});   // returns {3, 0, 4}
Absolutes({});           // returns {}
```

> Instructor note: a warm-up. `Math.Abs` and a conditional are both fine. Hidden test: the input is unchanged after the call.

### 3.1-C ClampAll

Write a method `ClampAll` that takes an array of integers and two integers, `lo` and `hi`, and returns a new array. Each value below `lo` becomes `lo`, each value above `hi` becomes `hi`, and the rest stay the same. The original array is left unchanged.

You may assume `lo <= hi`.

Structure: put the rule for one value in a helper method `Clamp` that takes three integers and returns an integer.

```
ClampAll({-5, 3, 12}, 0, 10);   // returns {0, 3, 10}
ClampAll({0, 10}, 0, 10);       // returns {0, 10}
ClampAll({}, 0, 1);             // returns {}
```

> Instructor note: `Clamp` is a 1.2a case analysis and gets its own `Debug.Assert` tests, and `ClampAll` maps it. The second example checks that values equal to a bound stay put, which catches `<=` written for `<`.

## 3.2 Position-aware

### 3.2-A MultiplyByIndex

Write a method `MultiplyByIndex` that takes an array of integers and returns a new array where each value is multiplied by its index. The first index is 0. The original array is left unchanged.

```
MultiplyByIndex({5, 5, 5});   // returns {0, 5, 10}
MultiplyByIndex({});          // returns {}
```

> Instructor note: with equal values the index is the only thing that varies, so multiplying by `i + 1` shows up at once as `{5, 10, 15}`.

### 3.2-B NegateOddPositions

Write a method `NegateOddPositions` that takes an array of integers and returns a new array where the values at odd indices (1, 3, 5, …) are negated and the rest are unchanged. The original array is left unchanged.

```
NegateOddPositions({1, 2, 3, 4});   // returns {1, -2, 3, -4}
NegateOddPositions({-5, -6});       // returns {-5, 6}
NegateOddPositions({7});            // returns {7}
```

> Instructor note: the condition is on `i`, not on `values[i]`. Students who test `values[i] % 2` get `{-1, 2, -3, 4}`. The second example shows that negating a negative makes it positive.

### 3.2-C ShiftedRight

Write a method `ShiftedRight` that takes an array of integers and returns a new array of the same length, where each value has moved one place to the right. The first slot becomes 0 and the last value is dropped. The original array is left unchanged.

```
ShiftedRight({1, 2, 3});   // returns {0, 1, 2}
ShiftedRight({9});         // returns {0}
ShiftedRight({});          // returns {}
```

> Instructor note: each output slot reads a different index, `result[i] = values[i - 1]`, so index 0 is a special case. Since a new `int[]` already holds zeros, the loop can simply start at 1.

## 3.3 Neighbor-aware

### 3.3-A Differences

Write a method `Differences` that takes an array of integers and returns a new array one shorter, where each value is the next element minus the current one. An empty array gives an empty array. The original array is left unchanged.

```
Differences({3, 7, 4, 10});   // returns {4, -3, 6}
Differences({5});             // returns {}
Differences({});              // returns {}
```

> Instructor note: `new int[values.Length - 1]` throws on the empty example, so the length needs a guard.

### 3.3-B Smooth

Write a method `Smooth` that takes an array of integers and returns a new array of doubles. Each value is replaced by the average of itself and its neighbors, including any fraction. A value in the middle averages three numbers, the first and last average two, and a value with no neighbors averages only itself.

```
Smooth({3, 6, 9});   // returns {4.5, 6.0, 7.5}
Smooth({2, 4});      // returns {3.0, 3.0}
Smooth({4});         // returns {4.0}
Smooth({});          // returns {}
```

> Instructor note: every average must use the original values, which a separate result array guarantees. Integer division gives 4 for (3 + 6) / 2, so the first example catches it. The ends are the 3.3-C guard problem again.

### 3.3-C LocalPeaks

Write a method `LocalPeaks` that takes an array of integers and returns a new array of true/false values. A position is `true` when its value is greater than every neighbor it has. The first and last values have one neighbor each, and a value with no neighbors counts as a peak.

```
LocalPeaks({1, 5, 2, 8, 3});   // returns {false, true, false, true, false}
LocalPeaks({4, 1});            // returns {true, false}
LocalPeaks({3, 3});            // returns {false, false}
LocalPeaks({7});               // returns {true}
```

> Instructor note: a guard such as `(i == 0 || values[i] > values[i - 1])` handles each end without a separate branch, which is the short-circuit guard from the composition layer. The `{3, 3}` example checks that a tie isn't a peak.

## 3.4 Running/prefix

### 3.4-A RunningTotal

Write a method `RunningTotal` that takes an array of integers and returns a new array where each slot holds the sum of the values from index 0 up to and including that index. The original array is left unchanged.

```
RunningTotal({3, 1, 4});   // returns {3, 4, 8}
RunningTotal({-2, 2});     // returns {-2, 0}
RunningTotal({});          // returns {}
```

> Instructor note: this is a fold that writes its accumulator into the result at every step.

### 3.4-B RunningMax

Write a method `RunningMax` that takes an array of integers and returns a new array where each slot holds the largest value from index 0 up to and including that index. The original array is left unchanged.

```
RunningMax({2, 5, 3, 7, 1});   // returns {2, 5, 5, 7, 7}
RunningMax({-3, -1});          // returns {-3, -1}
RunningMax({});                // returns {}
```

> Instructor note: the negatives catch a running maximum that starts at 0, which gives `{0, 0}`.

### 3.4-C BalanceHistory

Write a method `BalanceHistory` that takes an integer starting balance and an array of integer transactions, in order. A positive transaction is a deposit and a negative one is a withdrawal. It returns a new array holding the balance after each transaction. The original array is left unchanged.

```
BalanceHistory(100, {-20, 50, -200});   // returns {80, 130, -70}
BalanceHistory(0, {});                  // returns {}
```

> Instructor note: the starting balance isn't an output slot. Students who put it at index 0 return an array one too long.

## 4.1 Filter by value

> Instructor note for 4.1: with arrays only, every filter is the book's two-pass plan. Count the matches, allocate an array of that size, then fill it using a second index. 4.5 practices the plan where the counting step is the hard part.

### 4.1-A Evens

Write a method `Evens` that takes an array of integers and returns a new array of its even values, in their original order. The original array is left unchanged.

```
Evens({1, 2, 3, 4, 6});   // returns {2, 4, 6}
Evens({1, 3});            // returns {}
Evens({});                // returns {}
```

> Instructor note: the usual bug is filling with `result[i]` instead of a separate fill index, which writes past the end of `result` on the first example.

### 4.1-B AboveThreshold

Write a method `AboveThreshold` that takes an array of integers and an integer `t`, and returns a new array of the values strictly greater than `t`, in their original order. The original array is left unchanged.

```
AboveThreshold({5, 12, 8, 20}, 8);   // returns {12, 20}
AboveThreshold({8, 8}, 8);           // returns {}
AboveThreshold({}, 0);               // returns {}
```

> Instructor note: the count pass and the fill pass must use the same condition. If one says `>` and the other `>=`, the 8 makes the counts disagree and the fill writes past the end.

### 4.1-C Without

Write a method `Without` that takes an array of integers and an integer `x`, and returns a new array holding every value except those equal to `x`, in their original order. The original array is left unchanged.

```
Without({2, 1, 2, 3}, 2);   // returns {1, 3}
Without({2, 2}, 2);         // returns {}
Without({1}, 5);            // returns {1}
```

> Instructor note: the same plan as 4.1-A with the condition negated. Hidden test: `Without({}, 2) -> {}`.

## 4.2 Filter by position

> Instructor note for 4.2: the output size can be computed directly, so there's no counting pass. Seeing that it isn't needed is part of the skill.

### 4.2-A EveryOther

Write a method `EveryOther` that takes an array of integers and returns a new array of the values at even indices (0, 2, 4, …), in order. The original array is left unchanged.

```
EveryOther({10, 20, 30, 40, 50});   // returns {10, 30, 50}
EveryOther({10, 20});               // returns {10}
EveryOther({});                     // returns {}
```

> Instructor note: the size is `(values.Length + 1) / 2`. Students who write `Length / 2` lose the last value of the first example.

### 4.2-B Slice

Write a method `Slice` that takes an array of integers and two integers, `start` and `end`, and returns a new array of the values from index `start` up to, but not including, index `end`. The original array is left unchanged.

You may assume `0 <= start`, `start <= end`, and `end <= values.Length`.

```
Slice({1, 2, 3, 4, 5}, 1, 4);   // returns {2, 3, 4}
Slice({1, 2}, 0, 2);            // returns {1, 2}
Slice({1, 2}, 1, 1);            // returns {}
```

> Instructor note: the result is indexed from 0 and the source from `start`, so the copy is `result[i] = values[start + i]`. The exclusive end matches how .NET and most languages describe ranges, and 4.2-C and 4.3-B reuse this method.

### 4.2-C LastN

Write a method `LastN` that takes an array of integers and an integer `n`, and returns a new array of the last `n` values. If the array has fewer than `n` values, it returns all of them. The original array is left unchanged.

You may assume `n >= 0`.

Structure: use 4.2-B's `Slice`.

```
LastN({1, 2, 3, 4}, 2);   // returns {3, 4}
LastN({1, 2}, 5);         // returns {1, 2}
LastN({1}, 0);            // returns {}
```

> Instructor note: the work is computing the start, `values.Length - Math.Min(n, values.Length)`. Without the `Min`, the second example passes a negative start to `Slice`.

## 4.3 Prefix or suffix by condition

### 4.3-A TakeWhilePositive

Write a method `TakeWhilePositive` that takes an array of integers and returns a new array of the values from the start up to, but not including, the first value that isn't positive. If every value is positive, it returns all of them. The original array is left unchanged.

```
TakeWhilePositive({3, 5, -1, 4});   // returns {3, 5}
TakeWhilePositive({-2, 1});         // returns {}
TakeWhilePositive({1, 2});          // returns {1, 2}
TakeWhilePositive({});              // returns {}
```

> Instructor note: the 4 after the -1 catches a filter, which keeps every positive value and returns `{3, 5, 4}`. The difference between "while" and "where" is the point of the problem.

### 4.3-B DropLeadingZeros

Write a method `DropLeadingZeros` that takes an array of integers and returns a new array without the zeros at the start. Zeros later in the array stay. The original array is left unchanged.

```
DropLeadingZeros({0, 0, 3, 0, 5});   // returns {3, 0, 5}
DropLeadingZeros({0, 0});            // returns {}
DropLeadingZeros({});                // returns {}
```

> Instructor note: the plan is a 2.4 search for the first nonzero index, then 4.2-B's `Slice` from there. With all zeros the search finds nothing, so the slice has to start at `values.Length`. A search that returns -1 for "not found" needs translating before the slice.

### 4.3-C TrimTrailing

Write a method `TrimTrailing` that takes an array of integers and an integer `x`, and returns a new array without the copies of `x` at the end. Copies of `x` earlier in the array stay. The original array is left unchanged.

```
TrimTrailing({4, 0, 2, 0, 0}, 0);   // returns {4, 0, 2}
TrimTrailing({0}, 0);               // returns {}
TrimTrailing({1, 2}, 0);            // returns {1, 2}
TrimTrailing({}, 0);                // returns {}
```

> Instructor note: this is 4.3-B mirrored, with a backward search for the last value that isn't `x`. Writing it by adapting 4.3-B is good practice in reading a solution you already have.

## 4.4 Dedupe

### 4.4-A RemoveAdjacentDuplicates

Write a method `RemoveAdjacentDuplicates` that takes an array of integers and returns a new array where each run of equal neighboring values is collapsed to one copy. The original array is left unchanged.

```
RemoveAdjacentDuplicates({1, 1, 2, 2, 2, 1});   // returns {1, 2, 1}
RemoveAdjacentDuplicates({5});                  // returns {5}
RemoveAdjacentDuplicates({});                   // returns {}
```

> Instructor note: the keep test is "index 0, or different from the value before". The final 1 shows that this isn't the same as removing every duplicate.

### 4.4-B Distinct

Write a method `Distinct` that takes an array of integers and returns a new array holding each value once, in the order of its first appearance. The original array is left unchanged.

```
Distinct({3, 1, 3, 2, 1});   // returns {3, 1, 2}
Distinct({7, 7});            // returns {7}
Distinct({});                // returns {}
```

> Instructor note: the keep test for index i is "no earlier index holds the same value". That's a 2.3 quantifier over indices 0 to i - 1 inside a filter, and it's the first filter whose condition needs the array itself.

### 4.4-C Uniques

Write a method `Uniques` that takes an array of integers and returns a new array of the values that appear exactly once in the whole array, in their original order. The original array is left unchanged.

```
Uniques({4, 5, 4, 6});   // returns {5, 6}
Uniques({1, 1});         // returns {}
Uniques({9});            // returns {9}
Uniques({});             // returns {}
```

> Instructor note: the condition counts a value's occurrences in the whole array. Students who adapt 4.4-B's earlier-only check keep the first 4 and return `{4, 5, 6}`.

## 4.5 Count, then fill

> Instructor note for 4.5: the output size isn't a simple filter count, so the first pass is a problem in its own right.

### 4.5-A Digits

Write a method `Digits` that takes an integer `n` and returns an array of its digits, most significant digit first.

You may assume `n >= 0`.

```
Digits(4071);   // returns {4, 0, 7, 1}
Digits(9);      // returns {9}
Digits(0);      // returns {0}
```

> Instructor note: the first pass is the book's `CountDigits` from chapter 2.3, including its n = 0 case. The fill pass peels digits from the right, so it fills the array from the end.

### 4.5-B PrimesUpTo

Write a method `PrimesUpTo` that takes an integer `n` and returns an array of the primes less than or equal to `n`, in increasing order.

Structure: test each number with a helper method `IsPrime` that takes an integer and returns true or false.

```
PrimesUpTo(10);   // returns {2, 3, 5, 7}
PrimesUpTo(2);    // returns {2}
PrimesUpTo(1);    // returns {}
```

> Instructor note: students who did branch 1 already have `IsPrime` and K3's `CountPrimesUpTo`, which is the first pass. Both passes call `IsPrime` on the same numbers, which is a fair moment to talk about the cost of repeated work. Hidden test: `PrimesUpTo(0) -> {}`, and a negative `n` gives `{}` too.

### 4.5-C IndicesOf

Write a method `IndicesOf` that takes an array of integers and an integer `x`, and returns a new array of every index where `x` appears, in increasing order. The original array is left unchanged.

```
IndicesOf({4, 8, 4, 4}, 4);   // returns {0, 2, 3}
IndicesOf({1}, 2);            // returns {}
IndicesOf({}, 2);             // returns {}
```

> Instructor note: this filter outputs positions, not values. Students who copy their `Evens` code and change the condition fill with `values[i]` and return `{4, 4, 4}`.

## 5.1 Reverse and rotate

### 5.1-A ReverseInPlace

Write a method `ReverseInPlace` that takes an array of integers and returns nothing. It reverses the array in place.

```
int[] a = {1, 2, 3, 4};
ReverseInPlace(a);
// a is now {4, 3, 2, 1}

int[] b = {1, 2, 3};
ReverseInPlace(b);
// b is now {3, 2, 1}

int[] c = {};
ReverseInPlace(c);
// c is still {}
```

> Instructor note: the swap loop runs to the middle, `i < values.Length / 2`. A loop that runs to `Length` swaps every pair twice and leaves the array unchanged, which both non-empty examples catch. The odd length checks that the middle value stays put.

### 5.1-B RotateLeft

Write a method `RotateLeft` that takes an array of integers and an integer `k`, and returns a new array with every value moved `k` places to the left, wrapping around to the end. The original array is left unchanged.

You may assume `k >= 0`.

```
RotateLeft({1, 2, 3, 4, 5}, 2);   // returns {3, 4, 5, 1, 2}
RotateLeft({1, 2, 3}, 3);         // returns {1, 2, 3}
RotateLeft({1, 2, 3}, 4);         // returns {2, 3, 1}
RotateLeft({}, 2);                // returns {}
```

> Instructor note: the copy is `result[i] = values[(i + k) % values.Length]`. The empty example is the trap, since `% 0` throws `DivideByZeroException` and needs a guard. The k = 4 example checks that `k` can exceed the length.

### 5.1-C RotateRightOneInPlace

Write a method `RotateRightOneInPlace` that takes an array of integers and returns nothing. It moves every value one place to the right in place, and the last value wraps around to the front.

```
int[] a = {1, 2, 3, 4};
RotateRightOneInPlace(a);
// a is now {4, 1, 2, 3}

int[] b = {7};
RotateRightOneInPlace(b);
// b is still {7}

int[] c = {};
RotateRightOneInPlace(c);
// c is still {}
```

> Instructor note: save the last value, shift from the right end leftward, then write the saved value at index 0. Shifting from the left copies the first value into every slot. This is insertion sort's shift practiced on its own.

## 5.2 Partition

### 5.2-A EvensThenOdds

Write a method `EvensThenOdds` that takes an array of integers and returns a new array with the even values first and the odd values after them. Each group keeps its original order. The original array is left unchanged.

```
EvensThenOdds({3, 2, 5, 8, 6});   // returns {2, 8, 6, 3, 5}
EvensThenOdds({1, 3});            // returns {1, 3}
EvensThenOdds({});                // returns {}
```

> Instructor note: two passes fill one result array with a single fill index, evens on the first pass and odds on the second. The output is the input's size, so there's no counting pass. Hidden test: `{-3, -2} -> {-2, -3}`, which catches an odd test written as `% 2 == 1`.

### 5.2-B PartitionAround

Write a method `PartitionAround` that takes an array of integers and an integer `pivot`, and returns a new array with the values less than `pivot` first, then the values equal to it, then the values greater. Each group keeps its original order. The original array is left unchanged.

```
PartitionAround({5, 1, 7, 5, 3}, 5);   // returns {1, 3, 5, 5, 7}
PartitionAround({9, 1, 7, 3}, 5);      // returns {1, 3, 9, 7}
PartitionAround({9, 8}, 1);            // returns {9, 8}
```

> Instructor note: this is 5.2-A with three passes. The first example happens to come out sorted, and the second is there so students don't conclude this is a sort.

### 5.2-C NegativesFirstInPlace

Write a method `NegativesFirstInPlace` that takes an array of integers and returns nothing. It rearranges the array in place so that every negative value comes before every value that isn't negative. Any order within each group is accepted.

```
int[] a = {3, -1, 4, -5};
NegativesFirstInPlace(a);
// a is now -1 and -5 in any order, followed by 3 and 4 in any order

int[] b = {-2, -3};
NegativesFirstInPlace(b);
// b is now -2 and -3 in any order

int[] c = {};
NegativesFirstInPlace(c);
// c is still {}
```

> Instructor note: this is the first spec with more than one correct output, so the test checks two properties instead of comparing arrays. No non-negative value comes before a negative one, and the array holds the same values as before. A swap with a write index for the next negative is enough. It's a good moment to show students how to write a property-based check.

## 5.3 Sort

### 5.3-A SortDescending

Write a method `SortDescending` that takes an array of integers and returns nothing. It sorts the array in place from largest to smallest.

Restriction: use selection sort.

```
int[] a = {3, 9, 1, 9};
SortDescending(a);
// a is now {9, 9, 3, 1}

int[] b = {5};
SortDescending(b);
// b is still {5}

int[] c = {};
SortDescending(c);
// c is still {}
```

> Instructor note: this is the book's selection sort with the comparison flipped, and asking which single character changes is a good comprehension check. The output can't show which sort was used, so check the restriction by reading the code. Reissue with "Restriction: use insertion sort." for the isomorph.

### 5.3-B CountShifts

Write a method `CountShifts` that takes an array of integers and returns an integer. It sorts the array in place from smallest to largest and returns how many times a value was shifted one place to the right.

Restriction: use insertion sort.

```
int[] a = {3, 1, 2};
int n = CountShifts(a);   // n is 2
// a is now {1, 2, 3}

int[] b = {1, 2, 3};
n = CountShifts(b);       // n is 0
// b is still {1, 2, 3}

int[] c = {3, 2, 1};
n = CountShifts(c);       // n is 3
// c is now {1, 2, 3}
```

> Instructor note: the count makes chapter 3.3's cost comparison measurable. A sorted input does no shifts and a reversed one does the most, which matches the book's best and worst cases. Here the restriction is checkable by output, because another sort gives different counts.

### 5.3-C SortByAbsoluteValue

Write a method `SortByAbsoluteValue` that takes an array of integers and returns nothing. It sorts the array in place by absolute value, smallest first. Values with the same absolute value keep their original order.

```
int[] a = {-4, 1, -2, 3};
SortByAbsoluteValue(a);
// a is now {1, -2, 3, -4}

int[] b = {2, -2};
SortByAbsoluteValue(b);
// b is still {2, -2}

int[] c = {-2, 2};
SortByAbsoluteValue(c);
// c is still {-2, 2}

int[] d = {3, -3, 1};
SortByAbsoluteValue(d);
// d is now {1, 3, -3}
```

> Instructor note: the tie rule asks for a stable sort. Insertion sort is stable when it shifts only on a strict `>`. Selection sort isn't: on `{3, -3, 1}` it swaps the 1 to the front with the 3, which moves the 3 past the -3 and gives `{1, -3, 3}`. The two-element examples catch an insertion sort written with `>=`. Ask students which of the book's two sorts they chose, and why it matters here.

## 5.4 Chunk and flatten

> Instructor note for 5.4: the book has no arrays of arrays yet, so A and B use chapter 3.5's structs holding arrays and arrays of structs. C needs `int[][]`.

### 5.4-A AllScores

Write a struct `Team` and a static method `AllScores`:

- `Team` has a public field `Scores`, an array of integers, and a constructor that takes an array of integers and stores it in `Scores`.

- `AllScores` takes an array of `Team` values and returns a new array of integers holding every team's scores, team by team, in order. The original teams are left unchanged.

```
Team[] teams = { new Team(new int[] {3, 4}), new Team(new int[] {}), new Team(new int[] {5}) };
int[] all = AllScores(teams);    // all is {3, 4, 5}

Team[] empties = { new Team(new int[] {}), new Team(new int[] {}) };
all = AllScores(empties);        // all is {}

all = AllScores(new Team[] {});  // all is {}
```

> Instructor note: writing `Team` is part of the problem, since a struct holding an array is chapter 3.5's pattern. In `AllScores`, the size comes from a first pass that sums each team's `Scores.Length`, which is 4.5's count-then-fill with a fold as the count. The empty teams check that the fill index neither skips nor crashes.

### 5.4-B Pairs

This struct is given:

```
struct Pair
{
    public int First;
    public int Second;
}
```

Write a method `Pairs` that takes an array of integers and returns a new array of `Pair` values, where each pair holds two consecutive values from the array. The original array is left unchanged.

You may assume the array's length is even.

```
Pair[] p = Pairs(new int[] {1, 2, 3, 4});
// p.Length is 2
// p[0].First is 1, p[0].Second is 2
// p[1].First is 3, p[1].Second is 4

Pair[] q = Pairs(new int[] {});
// q.Length is 0
```

> Instructor note: the output is half the length, and pair i reads `values[2 * i]` and `values[2 * i + 1]`. This is 3.2's position-aware read with a stride of 2.

### 5.4-C Chunks

Write a method `Chunks` that takes an array of integers and an integer `size`, and returns an array of arrays of integers. It splits the values into consecutive chunks of `size` values each, in order, and the last chunk may be shorter. The original array is left unchanged.

You may assume `size > 0`.

```
Chunks({1, 2, 3, 4, 5}, 2);   // returns {{1, 2}, {3, 4}, {5}}
Chunks({1, 2}, 5);            // returns {{1, 2}}
Chunks({}, 3);                // returns {}
```

> Instructor note: prerequisite `int[][]`, which the book doesn't teach yet, so hold this problem until it does. The number of chunks is `(values.Length + size - 1) / size`, the rounding-up trick from 4.2-A in general form. The last chunk's size is the smaller of `size` and what remains.

## 5.5 Insert and remove

### 5.5-A InsertAt

Write a method `InsertAt` that takes an array of integers and two integers, `i` and `v`, and returns a new array one longer, with `v` at index `i` and the later values moved one place right. The original array is left unchanged.

You may assume `0 <= i` and `i <= values.Length`.

```
InsertAt({1, 2, 3}, 1, 9);   // returns {1, 9, 2, 3}
InsertAt({1, 2}, 2, 9);      // returns {1, 2, 9}
InsertAt({}, 0, 9);          // returns {9}
```

> Instructor note: this is chapter 4.1's grow-by-copying with the gap in the middle. The copy has three parts: before the gap, the new value, and after the gap with an offset of 1.

### 5.5-B RemoveAt

Write a method `RemoveAt` that takes an array of integers and an integer `i`, and returns a new array one shorter, without the value at index `i`. The original array is left unchanged.

You may assume `0 <= i` and `i < values.Length`.

```
RemoveAt({1, 2, 3}, 0);   // returns {2, 3}
RemoveAt({1, 2, 3}, 2);   // returns {1, 2}
RemoveAt({5}, 0);         // returns {}
```

> Instructor note: the mirror of 5.5-A. Students who wrote `InsertAt` should see the same three-part copy with the offset reversed.

### 5.5-C InsertSorted

Write a method `InsertSorted` that takes an array of integers and two integers, `count` and `v`, and returns an integer. The first `count` slots of the array hold values in ascending order, and the slots after them are unused. If there's an unused slot, it inserts `v` in place so the first `count + 1` slots are in ascending order, and returns the new count. If there's no unused slot, it changes nothing and returns -1.

You may assume `0 <= count` and `count <= values.Length`.

```
int[] a = {1, 4, 6, 0, 0};
int n = InsertSorted(a, 3, 5);   // n is 4
// a now begins {1, 4, 5, 6}

int[] b = {2, 0};
n = InsertSorted(b, 1, 1);       // n is 2
// b is now {1, 2}

int[] c = new int[1];
n = InsertSorted(c, 0, 7);       // n is 1
// c is now {7}

int[] d = {1, 2};
n = InsertSorted(d, 2, 3);       // n is -1
// d is still {1, 2}
```

> Instructor note: this is one step of insertion sort, shifting right until the gap is in place. It's also the fixed-capacity bookkeeping from the CircularQueue project, so it works as a warm-up before that. Tests compare only the first `n` slots, since the unused ones may hold anything. Hidden test: `{1, 2, 0}` with count 2 and v 9 returns 3 and begins `{1, 2, 9}`, which catches a shift loop that doesn't stop at the gap.

## Composites

These are listed from least to most intertwined. Most pair a reduction from branch 2 with a shape from this tab.

| Problem | Leaves | Interaction | The subtle point |
| --- | --- | --- | --- |
| N1 NormalizeToMax | 2.2 → 3.1 | Parameterized pipeline | Integer division turns every value but the max into 0 |
| N2 AboveAverageValues | 2.7 → 4.1 | Parameterized pipeline | The average's fraction isn't stated (deliberate trap) |
| N3 Median | copy + 5.3 + 2.7 | Pipeline that protects its input | Sorting the input in place changes the caller's array |
| N4 PerfectShuffle | 3.2 into 5 | Index mapping | Each output slot's source index has to be worked out |
| N5 RunLengthEncode | 2.6 + 4.5 | Merged | The output size is twice the number of runs |
| N6 MoveZerosToEndInPlace | 4.1 in place + 11 | Merged | A write index trails the read index, then zeros fill the rest |

### N1 NormalizeToMax

Write a method `NormalizeToMax` that takes an array of integers and returns a new array of doubles, where each value is divided by the array's largest value. The original array is left unchanged.

You may assume the array isn't empty and its largest value is positive.

```
NormalizeToMax({2, 4, 8});   // returns {0.25, 0.5, 1.0}
NormalizeToMax({3, -3});     // returns {1.0, -1.0}
NormalizeToMax({5});         // returns {1.0}
```

> Instructor note: the max has to exist before the map starts, which is the parameterized-pipeline shape. Writing `values[i] / max` with two ints gives `{0, 0, 1}`. The examples settle that the result has fractions, so the trap is in the code, not the statement.

### N2 AboveAverageValues

Write a method `AboveAverageValues` that takes an array of integers and returns a new array of the values strictly above the average of all the values, in their original order. An empty array gives an empty array. The original array is left unchanged.

```
AboveAverageValues({70, 80, 90});   // returns {90}
AboveAverageValues({-1, -2});       // returns {-1}
AboveAverageValues({5, 5});         // returns {}
AboveAverageValues({});             // returns {}
```

> Instructor note: this is branch 2's C1 with a filter in place of the count, and it keeps C1's deliberate trap: the statement doesn't say the average includes its fraction. Only the negative example exposes integer division, because C# truncates the average of -1 and -2 toward zero, to -1, and nothing is strictly above that.

### N3 Median

Write a method `Median` that takes an array of integers and returns a double: the middle value after sorting, or the average of the two middle values when the length is even. The original array is left unchanged.

You may assume the array isn't empty.

```
Median({5, 1, 3});      // returns 3.0
Median({4, 1, 3, 2});   // returns 2.5
Median({7});            // returns 7.0
```

> Instructor note: the plan is copy, sort the copy, and pick the middle. Sorting `values` directly passes every visible example, and the hidden test catches it: after `Median(a)` with `a = {5, 1, 3}`, `a` is still `{5, 1, 3}`. That's chapter 3.4's reference semantics showing up in a real problem.

### N4 PerfectShuffle

Write a method `PerfectShuffle` that takes an array of integers and returns a new array that interleaves the first half with the second half, starting with the first half's first value. The original array is left unchanged.

You may assume the array's length is even.

```
PerfectShuffle({1, 2, 3, 4, 5, 6});   // returns {1, 4, 2, 5, 3, 6}
PerfectShuffle({1, 2});               // returns {1, 2}
PerfectShuffle({});                   // returns {}
```

> Instructor note: for `half = values.Length / 2`, `result[2 * i] = values[i]` and `result[2 * i + 1] = values[i + half]`. Students should derive both index formulas from the first example before writing the loop.

### N5 RunLengthEncode

Write a method `RunLengthEncode` that takes an array of integers and returns a new array that lists each run of equal neighboring values as the value followed by the run's length. The original array is left unchanged.

```
RunLengthEncode({4, 4, 1, 1, 1, 4});   // returns {4, 2, 1, 3, 4, 1}
RunLengthEncode({7});                  // returns {7, 1}
RunLengthEncode({});                   // returns {}
```

> Instructor note: the count pass counts runs, which is 1 plus one for each index whose value differs from the one before, and it needs its own empty check. The fill pass is 2.6's run tracking, writing two slots whenever a run ends, including the run that ends at the array's end.

### N6 MoveZerosToEndInPlace

Write a method `MoveZerosToEndInPlace` that takes an array of integers and returns nothing. It moves every 0 to the end of the array in place, keeping the other values in their original order.

```
int[] a = {0, 1, 0, 3, 12};
MoveZerosToEndInPlace(a);
// a is now {1, 3, 12, 0, 0}

int[] b = {0, 0};
MoveZerosToEndInPlace(b);
// b is still {0, 0}

int[] c = {5};
MoveZerosToEndInPlace(c);
// c is still {5}
```

> Instructor note: this is the book's two-index filter done inside one array. The write index copies each nonzero value forward, and the slots from the write index to the end are then set to 0. It's a standard interview problem, and students reach it here from plans they already have. Hidden test: `{}` stays `{}`.
