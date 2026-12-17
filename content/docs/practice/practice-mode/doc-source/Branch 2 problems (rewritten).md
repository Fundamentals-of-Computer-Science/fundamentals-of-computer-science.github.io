# Branch 2 problems, rewritten with the checklist

## What changed

Every problem from the original Branch 2 tab is here, rewritten with the 12-point checklist from the guidelines tab. Each one now has two parts:

- The student statement: what students see. It has a task sentence first, then any definitions and "you may assume" lines, and at most four examples. The method header isn't shown: students write it from the description and the examples.

- The instructor note, in a quote block: which bug each example targets, plus hidden tests to run but not show.

Other changes: math symbols became the C# forms students type (`<=`, `!=`, `-`), approximate doubles now state a tolerance, every bool problem shows both outcomes, and nothing a solution needs is left to the note.

## Notation for students

Each problem names the method you write and says what it takes and what it returns. You write the full method header yourself, and the examples show the exact types. Arrays are written in braces, like `{3, 0, 12}`, and `{}` is an empty array. A comment after a call shows what it returns: `Sum({1, 2})``;   // returns`` 3`.

## 2.1 Accumulate

### 2.1-A TotalRainfall

Write a method `TotalRainfall` that takes an array of integers, `mm`, and returns the total rainfall across all the days as an integer. Each value is one day's rainfall in millimeters.

You may assume every value is 0 or more.

```
TotalRainfall({3, 0, 12, 5});   // returns 20
TotalRainfall({});              // returns 0
```

> Instructor note: `{}` checks that the total starts at 0. Hidden tests: `{0, 0}` -> 0, `{9}` -> 9.

### 2.1-B CountFailing

Write a method `CountFailing` that takes an array of integers, `scores`, and returns how many of them are failing. A score is failing if it is less than 60.

```
CountFailing({72, 45, 60, 59});   // returns 2
CountFailing({90, 80});           // returns 0
CountFailing({});                 // returns 0
```

> Instructor note: 60 and 59 catch `<=` written for `<`. Hidden tests: `{0}` -> 1, `{59, 59}` -> 2.

### 2.1-C Product

Write a method `Product` that takes an array of integers, `values`, and returns their product as an integer. For an empty array, return 1.

You may assume the product fits in an `int`.

```
Product({2, 3, 4});   // returns 24
Product({5, 0, 7});   // returns 0
Product({-2, 3});     // returns -6
Product({});          // returns 1
```

> Instructor note: a product that starts at 0 passes only `{5, 0, 7}`. Hidden test: `{7}` -> 7.

## 2.2 Select-best

### 2.2-A Coldest

Write a method `Coldest` that takes an array of integer temperatures, `temps`, and returns the lowest one.

You may assume `temps` has at least one value.

```
Coldest({12, -3, 8, -3});   // returns -3
Coldest({-1, -7, -2});      // returns -7
Coldest({5});               // returns 5
```

> Instructor note: `{5}` catches a minimum that starts at 0. The intended fix is starting from `temps[0]`. Hidden test: `{0, -1, 0}` -> -1.

### 2.2-B IndexOfHighestScore

Write a method `IndexOfHighestScore` that takes an array of integers, `scores`, and returns the index of the highest score. If more than one score is the highest, return the smallest of their indices. If `scores` is empty, return -1.

```
IndexOfHighestScore({70, 95, 88, 95});   // returns 1
IndexOfHighestScore({40});               // returns 0
IndexOfHighestScore({});                 // returns -1
```

> Instructor note: the tie at 95 catches `>=` written for `>`, which returns 3. Hidden test: `{-5, -2}` -> 1.

### 2.2-C ClosestTo

Write a method `ClosestTo` that takes an array of integers, `values`, and an integer, `target`, and returns the value in `values` that is closest to `target`. The distance from a value to `target` is `Math.Abs(value - target)`. If two values are equally close, return the smaller value.

You may assume `values` has at least one value.

```
ClosestTo({10, 4, 7, 15}, 8);   // returns 7
ClosestTo({9, 3}, 6);           // returns 3
ClosestTo({-5}, 100);           // returns -5
```

> Instructor note: the best is chosen by distance, not value. In `{9, 3}` the 9 comes first, so ignoring the tie rule returns 9. Hidden test: `{3, 9}, 6` -> 3.

## 2.3 Quantify

### 2.3-A AnyOverdrawn

Write a method `AnyOverdrawn` that takes an array of integer balances, `balances`, and returns `true` if any balance is less than 0, and `false` otherwise.

```
AnyOverdrawn({100, -5, 20});   // returns true
AnyOverdrawn({0, 10});         // returns false
AnyOverdrawn({});              // returns false
```

> Instructor note: 0 checks the boundary. Hidden test: `{-1}` -> true.

### 2.3-B AllInRange

Write a method `AllInRange` that takes an array of integers, `readings`, and two integers, `lo` and `hi`. It returns `true` if every reading is at least `lo` and at most `hi`, and `false` otherwise. For an empty array, return `true`.

You may assume `lo <= hi`.

```
AllInRange({3, 5, 9}, 3, 9);   // returns true
AllInRange({3, 10}, 3, 9);     // returns false
AllInRange({}, 3, 9);          // returns true
```

> Instructor note: the bounds 3 and 9 catch exclusive comparisons. The spec now states the empty case outright, which removes the vacuous-truth trap the original tested. Hidden test: `{9, 3}, 3, 9` -> true.

### 2.3-C NoneDivisibleBy

Write a method `NoneDivisibleBy` that takes an array of integers, `values`, and an integer, `d`. It returns `true` if no value is divisible by `d`, and `false` otherwise. A value is divisible by `d` when `value % d == 0`.

You may assume `d != 0`.

```
NoneDivisibleBy({7, 11, 13}, 3);   // returns true
NoneDivisibleBy({7, 12}, 3);       // returns false
NoneDivisibleBy({}, 5);            // returns true
```

> Instructor note: "none" is "not any", and it's worth making that equivalence explicit. A good extra hidden test is {0}, 4 -> false, which surprises students: 0 is divisible by every nonzero d. Hidden test: `{-6}, 3` -> false.

## 2.4 Search

### 2.4-A IndexOf

Write a method `I``ndex``O``f` that takes an array of integers, `value``s`, and an integer, `target`. It returns the index of the first value that equals `target`, or -1 if no value does.

```
IndexOf({4, 8, 15, 8}, 8);   // returns 1
IndexOf({4}, 9);             // returns -1
IndexOf({}, 4);              // returns -1
```

> Instructor note: the repeated 8 catches a loop that keeps going and returns 3. Hidden test: `{4, 8}, 4` -> 0.

### 2.4-B LastIndexBelow

Write a method `LastIndexBelow` that takes an array of integers, `values`, and an integer, `limit`. It returns the index of the last value that is less than `limit`, or -1 if no value is.

```
LastIndexBelow({5, 2, 9, 1, 7}, 4);   // returns 3
LastIndexBelow({5, 6}, 4);            // returns -1
LastIndexBelow({3}, 4);               // returns 0
```

> Instructor note: a good "solve it two ways" problem: walk backward and stop, or walk forward and overwrite. Hidden tests: `{4}, 4` -> -1, `{}, 4` -> -1.

### 2.4-C NextRepeatOfFirst

Write a method `NextRepeatOfFirst` that takes an array of integers, `values`, and returns an index. Starting at index 1, find the first place where the value at index 0 appears again, and return that index. Return -1 if it never appears again or `values` is empty.

```
NextRepeatOfFirst({3, 7, 3, 3});   // returns 2
NextRepeatOfFirst({3, 7});         // returns -1
NextRepeatOfFirst({3});            // returns -1
NextRepeatOfFirst({});             // returns -1
```

> Instructor note: a search that starts at 0 returns 0 for every non-empty array. Hidden test: `{1, 2, 3, 1}` -> 3.

## 2.5 Neighbor comparison

### 2.5-A IsSorted

Write a method `IsSorted` that takes an array of integers, `values`, and returns `true` if each value is less than or equal to the value after it, and `false` otherwise. An array with zero or one values is sorted.

```
IsSorted({1, 2, 2, 5});   // returns true
IsSorted({3, 1});         // returns false
IsSorted({7});            // returns true
IsSorted({});             // returns true
```

> Instructor note: the repeated 2 catches a strict `<`. Every non-empty example crashes a loop bounded by `i < Length` that reads `values[i + 1]`.

### 2.5-B CountIncreases

A sonar records depths in order. Write a method `CountIncreases` that takes the depths as an array of integers, `depths`, and returns how many readings are greater than the reading just before them.

```
CountIncreases({199, 200, 208, 210, 200, 207});   // returns 4
CountIncreases({5, 5});                           // returns 0
CountIncreases({5});                              // returns 0
```

> Instructor note: `{5, 5}` catches `>=`. Hidden test: `{}` -> 0.

### 2.5-C HasAdjacentDuplicate

Write a method `HasAdjacentDuplicate` that takes an array of integers, `values`, and returns `true` if two neighboring values are equal, and `false` otherwise. Neighbors are the values at indices i and i + 1.

```
HasAdjacentDuplicate({1, 4, 4, 2});   // returns true
HasAdjacentDuplicate({1, 2, 1});      // returns false
HasAdjacentDuplicate({});             // returns false
```

> Instructor note: `{1, 2, 1}` has a repeat that isn't adjacent, which separates this from the general duplicate check (6.4-B). Hidden test: `{9}` -> false.

## 2.6 Run tracking

In these problems, a run is one or more equal values next to each other, or for 2.6-C, a stretch of values where each one is greater than the one before.

### 2.6-A LongestRunOfZeros

Write a method `LongestRunOfZeros` that takes an array of integers, `values`, and returns the length of its longest run of zeros. If there are no zeros, return 0.

```
LongestRunOfZeros({0, 1, 0, 0, 0, 2, 0});   // returns 3
LongestRunOfZeros({0, 0});                  // returns 2
LongestRunOfZeros({1, 2});                  // returns 0
LongestRunOfZeros({});                      // returns 0
```

> Instructor note: `{0, 0}` ends inside a run, which catches updating the best only when a run breaks.

### 2.6-B LongestEqualRun

Write a method `LongestEqualRun` that takes an array of integers, `values`, and returns the length of its longest run of equal values. If `values` is empty, return 0.

```
LongestEqualRun({4, 4, 1, 1, 1, 4});   // returns 3
LongestEqualRun({7});                  // returns 1
LongestEqualRun({});                   // returns 0
```

> Instructor note: the state is the value being repeated plus its count. Hidden test: `{5, 5, 5}` -> 3, which ends in a run.

### 2.6-C LongestIncreasingRun

A stock's closing prices are listed in order. Write a method `LongestIncreasingRun` that takes the prices as an array of integers, `prices`, and returns the length of the longest stretch where each price is greater than the one before it. A single price is a stretch of length 1. If `prices` is empty, return 0.

```
LongestIncreasingRun({1, 3, 5, 4, 6, 7, 8, 2});   // returns 4
LongestIncreasingRun({2, 4, 6});                  // returns 3
LongestIncreasingRun({5, 5});                     // returns 1
LongestIncreasingRun({});                         // returns 0
```

> Instructor note: `{2, 4, 6}` ends inside a run. `{5, 5}` catches `>=` and also returning 0 for no increase.

## 2.7 Average and derived

### 2.7-A Average

Write a method `Average` that takes an array of integers, `scores`, and returns their average as a double, including any fraction. If `scores` is empty, return 0.0.

```
Average({90, 85, 80});   // returns 85.0
Average({1, 2});         // returns 1.5
Average({});             // returns 0.0
```

> Instructor note: `{1, 2}` catches integer division. The phrase "including any fraction" is a new hint that the original didn't give.

### 2.7-B Spread

Write a method `Spread` that takes an array of integers, `values`, and returns the largest value minus the smallest value.

You may assume `values` has at least one value.

```
Spread({12, 4, 7, 2, 9});   // returns 10
Spread({-3, 4});            // returns 7
Spread({5});                // returns 0
```

> Instructor note: students who already have `Max` and `Min` should reuse them. Hidden test: `{0, 0}` -> 0.

### 2.7-C PercentPassing

Write a method `PercentPassing` that takes an array of integers, `scores`, and returns the percentage of scores that pass, as a double from 0.0 to 100.0. A score passes if it is 60 or more. If `scores` is empty, return 0.0. An answer within 0.01 of the expected value counts as correct.

```
PercentPassing({60, 59, 80, 40});   // returns 50.0
PercentPassing({60, 59, 80});       // returns 66.67 (within 0.01)
PercentPassing({100});              // returns 100.0
PercentPassing({});                 // returns 0.0
```

> Instructor note: the two-of-three case catches integer division in both forms: `count / length` gives 0, and `count * 100 / length` gives 66.

## Composites

The leaves each composite combines, which the practice site reads to decide when a composite can appear in a set:

| Problem | Leaves |
| --- | --- |
| C1 CountAboveAverage | 2.7 → 2.1 |
| C2 LongestPrimeRun | 1.3b inside 2.6 |
| C3 StartOfLongestIncreasingRun | 2.6-C + 2.2-B |
| C4 SecondLargest | 2.2 with two holders |
| C5 FirstEqualsPrefixSum | 2.1 + 2.4 |
| C6 CountAboveAverage on a linked list | 2.7 → 2.1 over 15.1 |

### C1 CountAboveAverage

Write a method `CountAboveAverage` that takes an array of integers, `scores`, and returns how many scores are greater than the average of all the scores. If `scores` is empty, return 0.

```
CountAboveAverage({70, 80, 90});   // returns 1
CountAboveAverage({5, 5, 5});      // returns 0
CountAboveAverage({-1, -2});       // returns 1
CountAboveAverage({});             // returns 0
```

> Instructor note: the average must exist before counting starts. Only `{-1, -2}` exposes integer division: C# rounds toward zero, so the integer average is -1 instead of -1.5, and -1 isn't above it. This version doesn't say "use the exact average", so the trap stays (compare 2.7-A).

### C2 LongestPrimeRun

Write a method `LongestPrimeRun` that takes an array of integers, `values`, and returns the length of the longest run of consecutive primes. A number n is prime if n > 1 and no whole number from 2 to n - 1 divides n evenly.

```
LongestPrimeRun({4, 2, 3, 5, 8, 7, 11});   // returns 3
LongestPrimeRun({4, 2, 3});               // returns 2
LongestPrimeRun({1, 4});                  // returns 0
LongestPrimeRun({});                      // returns 0
```

> Instructor note: the intended design is an `IsPrime` helper inside 2.6-A's loop. The 1 checks the n > 1 clause, and `{4, 2, 3}` ends inside a run.

### C3 StartOfLongestIncreasingRun

Write a method `StartOfLongestIncreasingRun` that takes an array of integers, `prices`, and returns the index where the longest increasing stretch begins. A stretch is a sequence of consecutive prices where each price is greater than the one before it. A single price counts as a stretch of length 1. If two stretches are equally long, return the earlier one. If `prices` is empty, return -1.

```
StartOfLongestIncreasingRun({1, 3, 5, 4, 6, 7, 8, 2});   // returns 3
StartOfLongestIncreasingRun({5, 4, 3});                  // returns 0
StartOfLongestIncreasingRun({9});                        // returns 0
StartOfLongestIncreasingRun({});                         // returns -1
```

> Instructor note: this is 2.6-C plus 2.2-B's index tracking. `{5, 4, 3}` is three runs of length 1, so the tie rule decides.

### C4 SecondLargest

Write a method `SecondLargest` that takes an array of integers, `values`, and returns the second-largest distinct value: the largest value that is less than the maximum.

You may assume `values` holds at least two different values.

```
SecondLargest({5, 9, 3, 9, 7});   // returns 7
SecondLargest({1, 2});            // returns 1
SecondLargest({4, 4, 6});         // returns 4
SecondLargest({-5, -1, -3});      // returns -3
```

> Instructor note: `{1, 2}` catches forgetting to push the old maximum down to second. The repeated 9 catches counting a duplicate maximum as second, and the negatives catch both holders starting at 0. The definition "less than the maximum" is new; the original left "distinct" undefined.

### C5 FirstEqualsPrefixSum

Write a method `FirstEqualsPrefixSum` that takes an array of integers, `values`, and returns the first index i where `values[i]` equals the sum of `values[0]` through `values[i - 1]`. For i = 0 that sum is 0. If there is no such index, return -1.

```
FirstEqualsPrefixSum({3, 1, 4, 8, 2});   // returns 2
FirstEqualsPrefixSum({0, 5});            // returns 0
FirstEqualsPrefixSum({1, 2});            // returns -1
FirstEqualsPrefixSum({});                // returns -1
```

> Instructor note: the whole problem is the order of two lines. Adding before checking compares 3 with 3 at index 0 and returns 0 for the first example.

### C6 CountAboveAverage on a linked list

Write a method `CountAboveAverage` that takes a linked list of integers, `scores`, and returns how many scores are greater than their average. If the list is empty, return 0. Use the list's `Fold`, `Filter` and `Count` methods instead of writing a loop. Lists are written in brackets, head first.

```
CountAboveAverage([70, 80, 90]);   // returns 1
CountAboveAverage([-1, -2]);       // returns 1
CountAboveAverage([]);             // returns 0
```

> Instructor note: this checks transfer: the plan stays the same while the structure and the tool change. The integer-division trap carries over, since dividing the folded `int` sum by the count truncates the same way.

## Predict-the-output practice (draft)

These calls were drafted as "predict before coding" lines inside the problems. Following your review, they're now a separate practice type: students predict each result by hand, and the answer column is for the key.

| Problem | Call | Answer |
| --- | --- | --- |
| 2.1-A | `TotalRainfall({7, 7})` | 14 |
| 2.1-B | `CountFailing({60})` | 0 |
| 2.1-C | `Product({-1, -1})` | 1 |
| 2.2-A | `Coldest({4, 9})` | 4 |
| 2.2-B | `IndexOfHighestScore({3, 3})` | 0 |
| 2.2-C | `ClosestTo({1, 5}, 3)` | 1 |
| 2.3-A | `AnyOverdrawn({0})` | false |
| 2.3-B | `AllInRange({2}, 3, 9)` | false |
| 2.3-C | `NoneDivisibleBy({0}, 4)` | false |
| 2.4-A | `IndexOf({8, 8}, 8)` | 0 |
| 2.4-B | `LastIndexBelow({1, 1}, 4)` | 1 |
| 2.4-C | `NextRepeatOfFirst({5, 5})` | 1 |
| 2.5-A | `IsSorted({1, 3, 2})` | false |
| 2.5-B | `CountIncreases({1, 2, 1, 2})` | 2 |
| 2.5-C | `HasAdjacentDuplicate({6, 6})` | true |
| 2.6-A | `LongestRunOfZeros({0, 5, 0, 0})` | 2 |
| 2.6-B | `LongestEqualRun({2, 2, 3})` | 2 |
| 2.6-C | `LongestIncreasingRun({3, 2, 1})` | 1 |
| 2.7-A | `Average({1, 2, 2})` | 1.67 (within 0.01) |
| 2.7-B | `Spread({-2, -8})` | 6 |
| 2.7-C | `PercentPassing({70, 10})` | 50.0 |
| C1 | `CountAboveAverage({1, 2, 3, 10})` | 1 |
| C2 | `LongestPrimeRun({2, 9, 2})` | 1 |
| C3 | `StartOfLongestIncreasingRun({4, 1, 2})` | 1 |
| C4 | `SecondLargest({8, 1, 8})` | 1 |
| C5 | `FirstEqualsPrefixSum({2, 2})` | 1 |
| C6 | `CountAboveAverage([4, 4, 1])` | 2 |
