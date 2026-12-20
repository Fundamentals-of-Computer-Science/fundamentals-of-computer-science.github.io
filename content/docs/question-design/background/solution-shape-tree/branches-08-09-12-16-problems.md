# Branches 8, 9, 12, 16 problems, rewritten with the checklist

## What changed

Every problem from the original tab is here (30 leaves and 6 composites), rewritten with the full checklist and every decision so far. Four things come up here for the first time, and each is handled one way so you can judge it:

- Grids are written as real C# initializers, for integers (`int[,] g = {{1, 2}, {3, 4}};`) and for true/false values alike, with one row per line. A grid a method returns is shown in a comment in the same layout. (Decided in review.)
- Prerequisites the book doesn't teach yet (`int[,]`, string indexing and `char` methods, `Random`) are listed once in an instructor note at the start of each branch. Problems that need something beyond that list (`Substring`, the `(char)` cast) name it in their own note. (Decided in review.)
- Simulation rules are written in prose, in the order they happen, with words like "first" and "then" carrying the order. (Decided in review.)
- Random results are checked by property: the comment states what must hold (length, range, same values) and that two generators with the same seed give equal results. (Decided in review.)

Other changes: helpers the original suggested became Structure lines (`InBounds`, `IsVowel`, `CountNeighbors`, `IsPrime`, `IsPerfect`, `CollatzSteps`, `LifeStep`). "Written without `Split`" became a Restriction line. `Fighter` is now given in 16.1-A. Examples beyond four moved into hidden tests.

## Notation for students

Each problem names the method you write and says what it takes and returns. You write the header yourself.

A call that returns a value is written as a statement with a comment: `RowSums({{1, 2, 3}, {4, 5, 6}});   // returns {6, 15}`. Braces are shorthand for arrays, and double braces for a grid with one inner pair per row. Longer grids are declared as real C#, one row per line. Examples that change an array, or that build values first, are written as real C# with comments for anything that isn't code.

A "Structure:" line names a helper method or earlier piece of work your solution must use. A "Restriction:" line limits how you may solve it.

## 8.1 Row and column reductions

> Instructor note for branch 8: prerequisite rectangular 2D arrays, `int[,]` and `bool[,]`, with `g.GetLength(0)` for rows, `g.GetLength(1)` for columns, and initializers like `{{1, 2}, {3, 4}}`. If the book uses jagged `int[][]` instead, only the size calls and the indexing change.

### 8.1-A RowSums

Write a method `RowSums` that takes a 2D array of integers and returns a new array holding the sum of each row. The original grid is left unchanged.

```
RowSums({{1, 2, 3}, {4, 5, 6}});   // returns {6, 15}
RowSums({{-1, 1}});                // returns {0}
RowSums({{2}, {3}, {4}});          // returns {2, 3, 4}
```

> Instructor note: 2.1 once per row, with a fresh accumulator for each. Declaring the accumulator outside the outer loop gives `{6, 21}`.

### 8.1-B ColumnMax

Write a method `ColumnMax` that takes a 2D array of integers and returns a new array holding the largest value in each column. The original grid is left unchanged.

You may assume the grid has at least one row.

```
ColumnMax({{3, 9}, {7, 2}, {5, 8}});   // returns {7, 9}
ColumnMax({{-4, -1}});                 // returns {-4, -1}
```

> Instructor note: the loops swap roles, with the outer loop over columns. Each column's best starts at its row-0 value, and the negatives catch a best that starts at 0.

### 8.1-C CountAllPositiveRows

Write a method `CountAllPositiveRows` that takes a 2D array of integers and returns how many rows hold only positive values. The original grid is left unchanged.

You may assume the grid has at least one column.

```
CountAllPositiveRows({{1, 2}, {-1, 5}, {3, 4}});   // returns 2
CountAllPositiveRows({{0, 1}});                    // returns 0
```

> Instructor note: the inner plan is 2.3's "all" and the outer plan is a count, the same nesting as 10.4-B with a grid in place of records. The 0 checks that zero isn't positive.

## 8.2 Diagonals and regions

### 8.2-A Trace

Write a method `Trace` that takes a square 2D array of integers and returns the sum of its main diagonal, from top left to bottom right. The original grid is left unchanged.

You may assume the grid is square.

```
Trace({{1, 2}, {3, 4}});                          // returns 5
Trace({{-1, 5, 5}, {5, 2, 5}, {5, 5, 3}});        // returns 4
Trace({{7}});                                     // returns 7
```

> Instructor note: one loop over `g[i, i]` is enough. Students who write nested loops with `if (r == c)` get the right answer slowly, and showing the single loop is the lesson.

### 8.2-B IsSymmetric

Write a method `IsSymmetric` that takes a square 2D array of integers and returns true if `g[r, c] == g[c, r]` for every r and c, and false otherwise. The original grid is left unchanged.

You may assume the grid is square.

```
IsSymmetric({{1, 2}, {2, 1}});   // returns true
IsSymmetric({{1, 2}, {3, 1}});   // returns false
IsSymmetric({{5}});              // returns true
```

> Instructor note: the inner loop only needs the columns above the diagonal, starting at `c = r + 1`, which is 6.4's all-pairs bound in grid form.

### 8.2-C Transpose

Write a method `Transpose` that takes a 2D array of integers and returns a new grid whose rows are the original's columns. The original grid is left unchanged.

```
Transpose({{1, 2, 3}, {4, 5, 6}});   // returns {{1, 4}, {2, 5}, {3, 6}}
Transpose({{7}});                    // returns {{7}}
```

> Instructor note: the result is `new int[cols, rows]`, with the dimensions swapped. A square-only test would miss that, so the first example is 2 × 3.

## 8.3 Grid neighbors

> Instructor note for 8.3: cells on the edge have fewer neighbors, and reading past the edge crashes. The `InBounds` helper, used as a short-circuit guard before each read, handles every edge case at once.

### 8.3-A CountNeighbors

Write a method `CountNeighbors` that takes a 2D array of true/false values and two integers, `r` and `c`, and returns how many of the up to eight cells around row `r`, column `c` are true. The cell itself doesn't count. The original grid is left unchanged.

You may assume `r` and `c` name a cell in the grid.

Structure: check each neighbor with a helper method `InBounds` that takes four integers (the number of rows, the number of columns, a row and a column) and returns true if that cell is in the grid.

```
bool[,] all = {
    {true, true, true},
    {true, true, true},
    {true, true, true}
};
CountNeighbors(all, 1, 1);   // returns 8
CountNeighbors(all, 0, 0);   // returns 3

bool[,] one = {{true}};
CountNeighbors(one, 0, 0);   // returns 0
```

> Instructor note: the usual loop runs `dr` and `dc` from -1 to 1 and skips (0, 0). Forgetting the skip gives 9 for the first call. The corner and the 1 × 1 grid check the bounds guard.

### 8.3-B LifeStep

Write a method `LifeStep` that takes a 2D array of true/false values and returns a new grid of the same size holding the next generation of Conway's Game of Life. True means alive. A live cell with 2 or 3 live neighbors stays alive, a dead cell with exactly 3 live neighbors becomes alive, and every other cell is dead. Neighbors are the up to eight cells around a cell. The original grid is left unchanged.

Structure: use 8.3-A's `CountNeighbors`.

```
bool[,] blinker = {
    {false, false, false},
    {true,  true,  true },
    {false, false, false}
};
bool[,] next = LifeStep(blinker);
// next is {
//     {false, true, false},
//     {false, true, false},
//     {false, true, false}
// }
```

> Instructor note: the row flips to a column, the "blinker". Every cell is decided from the old grid, so the result is a new grid, for the same reason as 3.3-B's `Smooth`. Updating in place produces a different shape on the first step. Hidden test: the 2 × 2 block inside a 4 × 4 grid stays the same.

### 8.3-C IsLocalMax

Write a method `IsLocalMax` that takes a 2D array of integers and two integers, `r` and `c`, and returns true if the value at row `r`, column `c` is greater than each of its up to four neighbors above, below, left and right, and false otherwise. The original grid is left unchanged.

You may assume `r` and `c` name a cell in the grid.

Structure: use 8.3-A's `InBounds`.

```
int[,] g = {{1, 2, 1}, {2, 5, 2}, {1, 2, 1}};
IsLocalMax(g, 1, 1);   // returns true
IsLocalMax(g, 0, 1);   // returns false
IsLocalMax(g, 0, 0);   // returns false

int[,] h = {{9, 1}, {1, 1}};
IsLocalMax(h, 0, 0);   // returns true
```

> Instructor note: four neighbors where 8.3-A used eight, and only the offsets change. A small offset table, `int[] dr = {-1, 1, 0, 0}`, keeps it to one loop.

## 9.1 Character classification

> Instructor note for branch 9: prerequisites `s[i]` for a character, `s.Length`, `char.IsLetter`, `char.IsDigit`, `char.ToUpper` and `char.ToLower`, and the fact that a `char` behaves like a small number, so `c - 'a'` and `c - '0'` give positions and digit values.

### 9.1-A CountVowels

Write a method `CountVowels` that takes a string and returns how many of its characters are vowels (a, e, i, o, u), in either case.

Structure: put the vowel test in a helper method `IsVowel` that takes a character and returns true or false.

```
CountVowels("Programming");   // returns 3
CountVowels("AEIOU");         // returns 5
CountVowels("");              // returns 0
```

> Instructor note: 2.1-B over characters. `char.ToLower` halves `IsVowel`'s length, and the capitals catch a lowercase-only check.

### 9.1-B IsValidIdentifier

Write a method `IsValidIdentifier` that takes a string and returns true if it's a valid simple identifier, and false otherwise. A valid identifier isn't empty, starts with a letter or an underscore, and holds only letters, digits and underscores.

```
IsValidIdentifier("total_2");   // returns true
IsValidIdentifier("2total");    // returns false
IsValidIdentifier("my-var");    // returns false
IsValidIdentifier("");          // returns false
```

> Instructor note: the first character has its own rule, so the plan is a check on `s[0]` followed by 2.3's "all" from index 1. The empty check has to come first, or `s[0]` crashes. Hidden test: `"_x"` returns true.

### 9.1-C AllDigits

Write a method `AllDigits` that takes a string and returns true if it isn't empty and holds only the digits 0 to 9, and false otherwise.

```
AllDigits("4071");   // returns true
AllDigits("40a1");   // returns false
AllDigits("");       // returns false
```

> Instructor note: the empty string is false, which overrides a plain "all", so the statement says it outright. This is a hand-written part of what 13.2-C's `int.TryParse` does.

## 9.2 Tokenizing and parsing

> Instructor note for 9.2: the Restriction lines keep the plans visible. Once students can write these, `Split` is a library shortcut for plans they already understand.

### 9.2-A WordCount

Write a method `WordCount` that takes a string and returns how many words it holds. Words are separated by one or more spaces, and there may be spaces at either end.

Restriction: don't use `Split`.

```
WordCount("the cat  sat");   // returns 3
WordCount(" hi ");           // returns 1
WordCount("   ");            // returns 0
WordCount("");               // returns 0
```

> Instructor note: count the positions where a word starts, a non-space whose previous character is a space or doesn't exist. That's 2.5's neighbor comparison over characters. Counting spaces and adding 1 fails all four examples.

### 9.2-B SumOfDigitsIn

Write a method `SumOfDigitsIn` that takes a string and returns the sum of its digit characters, each counted on its own.

```
SumOfDigitsIn("a1b22c");   // returns 5
SumOfDigitsIn("none");     // returns 0
```

> Instructor note: the digit's value is `c - '0'`. Adding `c` itself sums character codes and returns 149 for the first example. "22" adds 2 + 2, not 22.

### 9.2-C ParseNumbers

Write a method `ParseNumbers` that takes a string of whole numbers separated by commas and returns them as an array of integers, in order. An empty string gives an empty array.

You may assume the numbers aren't negative and there are no spaces.

Restriction: don't use `Split` or `int.Parse`.

```
ParseNumbers("3,14,159");   // returns {3, 14, 159}
ParseNumbers("7");          // returns {7}
ParseNumbers("");           // returns {}
```

> Instructor note: the count pass counts commas and adds 1, except for the empty string. The fill pass builds each number with `value = value * 10 + digit`, 1.4a-B's accumulator run forward over characters. On a comma it stores the value and resets, and the last number is stored after the loop.

## 9.3 Building output

### 9.3-A Repeat

Write a method `Repeat` that takes a string `s` and an integer `n`, and returns `s` repeated `n` times.

You may assume `n >= 0`.

```
Repeat("ab", 3);   // returns "ababab"
Repeat("x", 0);    // returns ""
Repeat("", 4);     // returns ""
```

> Instructor note: 2.1 with strings, starting from the identity "". It's the helper 13.5-A's `Row` needs.

### 9.3-B CapitalizeWords

Write a method `CapitalizeWords` that takes a string and returns it with the first letter of each word in uppercase. Everything else stays the same.

You may assume words are separated by single spaces, with no spaces at either end.

```
CapitalizeWords("hello big world");   // returns "Hello Big World"
CapitalizeWords("a");                 // returns "A"
CapitalizeWords("");                  // returns ""
```

> Instructor note: a 3.2 position-aware map over characters, with 9.2-A's word-start test. Strings can't change in place, so the result is built one character at a time.

### 9.3-C Caesar

Write a method `Caesar` that takes a string and an integer `k`, and returns the string with every lowercase letter shifted forward `k` places in the alphabet, wrapping from z back to a. Other characters stay the same.

You may assume `0 <= k` and `k <= 25`.

```
Caesar("abc", 1);          // returns "bcd"
Caesar("xyz", 3);          // returns "abc"
Caesar("hi there!", 13);   // returns "uv gurer!"
```

> Instructor note: prerequisite the `(char)` cast. The shifted letter is `(char)((c - 'a' + k) % 26 + 'a')`, 1.4b's modular arithmetic on letter positions. "xyz" checks the wraparound.

## 12.1 Sequences

### 12.1-A Range

Write a method `Range` that takes two integers, `a` and `b`, and returns a new array of every whole number from `a` to `b`, inclusive, in order.

You may assume `a <= b`.

```
Range(3, 6);    // returns {3, 4, 5, 6}
Range(-2, 1);   // returns {-2, -1, 0, 1}
Range(5, 5);    // returns {5}
```

> Instructor note: the size is `b - a + 1`, and slot i holds `a + i`. A size of `b - a` is the classic fencepost error, and it loses the last value.

### 12.1-B FirstNFibonacci

Write a method `FirstNFibonacci` that takes an integer `n` and returns a new array of the first `n` Fibonacci numbers, starting 0, 1.

You may assume `n >= 0`.

```
FirstNFibonacci(6);   // returns {0, 1, 1, 2, 3, 5}
FirstNFibonacci(1);   // returns {0}
FirstNFibonacci(0);   // returns {}
```

> Instructor note: each slot comes from the two before it, a scan over the output instead of the input. Writing slot 1 without checking `n` crashes for n = 1. Comparing this with 1.6-A's recursive `Fib` shows why the array version is faster.

### 12.1-C StepRange

Write a method `StepRange` that takes three integers, `start`, `end` and `step`, and returns a new array holding `start`, `start + step`, `start + 2 * step` and so on, stopping before the values pass `end`. If `start` is already past `end`, it returns an empty array.

You may assume `step > 0`.

```
StepRange(0, 10, 3);   // returns {0, 3, 6, 9}
StepRange(5, 5, 2);    // returns {5}
StepRange(6, 5, 1);    // returns {}
```

> Instructor note: the size is `(end - start) / step + 1` when `start <= end`, and 0 otherwise. Deriving that formula from the first example, instead of counting with a loop, is the exercise.

## 12.2 Generate and filter

> Instructor note for 12.2: candidates are generated one by one and only some are kept. The output size is known in advance in A and found by a count pass in B and C.

### 12.2-A FirstNPrimes

Write a method `FirstNPrimes` that takes an integer `n` and returns a new array of the first `n` primes, in increasing order.

You may assume `n >= 0`.

Structure: test each candidate with 4.5-B's `IsPrime`.

```
FirstNPrimes(5);   // returns {2, 3, 5, 7, 11}
FirstNPrimes(1);   // returns {2}
FirstNPrimes(0);   // returns {}
```

> Instructor note: the size is n, but nobody knows how far the candidates go, so this is 1.5's condition-driven loop with a fill index. The loop runs while the array isn't full. Compare with 4.5-B's `PrimesUpTo`, where the range is known and the count isn't.

### 12.2-B PerfectNumbersUpTo

Write a method `PerfectNumbersUpTo` that takes an integer `n` and returns a new array of every perfect number from 1 to `n`, in increasing order.

Structure: test each number with branch 1's K2 `IsPerfect`.

```
PerfectNumbersUpTo(30);   // returns {6, 28}
PerfectNumbersUpTo(5);    // returns {}
```

> Instructor note: 4.5's count-then-fill with a helper condition. Both passes call `IsPerfect`, so ask students how much work n = 10,000 does. Hidden test: `PerfectNumbersUpTo(0)` returns `{}`.

### 12.2-C CollatzSequence

Write a method `CollatzSequence` that takes an integer `n` and returns a new array holding the Collatz sequence from `n` down to 1, including both ends. Each next value is half the current one if it's even, and three times it plus one if it's odd.

You may assume `n >= 1`.

Structure: size the array with 1.5-A's `CollatzSteps`.

```
CollatzSequence(6);   // returns {6, 3, 10, 5, 16, 8, 4, 2, 1}
CollatzSequence(2);   // returns {2, 1}
CollatzSequence(1);   // returns {1}
```

> Instructor note: the count pass is `CollatzSteps` plus 1, and the fill pass runs the same loop again and records each value.

## 16.1 Turn-based loops

> Instructor note for 16.1: the loop runs until something happens, and each pass applies a few rules in a fixed order. The order is part of the spec, so each statement gives the steps in the order they happen, and most bugs come from changing that order.

### 16.1-A Duel

This struct is given:

```
struct Fighter
{
    public int HP;
    public int Attack;

    public Fighter(int hp, int attack)
    {
        HP = hp;
        Attack = attack;
    }
}
```

Write a method `Duel` that takes two `Fighter` values, `a` and `b`, and returns "A" or "B" for the winner. The fighters take turns striking, and A goes first. Each strike lowers the other fighter's HP by the striker's attack, and the fight ends at once, with the striker winning, if that leaves the other fighter's HP at 0 or below.

You may assume both attacks are greater than 0.

```
Duel(new Fighter(10, 3), new Fighter(8, 4));   // returns "A"
Duel(new Fighter(5, 5), new Fighter(5, 5));    // returns "A"
Duel(new Fighter(2, 1), new Fighter(9, 2));    // returns "B"
```

> Instructor note: in the first fight, B's HP goes 8, 5, 2, -1 while A's goes 10, 6, 2, so A lands the winning strike before B's third. The win check comes right after each strike, not after a full round, and the second fight is exactly that case. This is a small version of the BattleSystem project.

### 16.1-B MonthsToGoal

Write a method `MonthsToGoal` that takes three doubles, `deposit`, `ratePercent` and `goal`, and returns how many months it takes a savings account to reach at least `goal`. The balance starts at 0. Each month, `deposit` is added first, and then `ratePercent` percent of the new balance is added as interest.

You may assume `deposit > 0`, `ratePercent >= 0` and `goal > 0`.

```
MonthsToGoal(100, 1, 300);   // returns 3
MonthsToGoal(100, 1, 101);   // returns 1
MonthsToGoal(100, 0, 300);   // returns 3
```

> Instructor note: the balances are 101, 203.01 and 306.04. Applying interest before the deposit gives 100, 201 and 303.01, and the 101 goal catches that order, because month 1 then ends at 100. Compute interest as `balance * ratePercent / 100` so 101 comes out exact.

### 16.1-C ElevatorDistance

Write a method `ElevatorDistance` that takes an array of requested floors and returns the total number of floors an elevator travels. It starts at floor 0 and visits the requested floors in order. The original array is left unchanged.

```
ElevatorDistance({5, 2, 8});   // returns 14
ElevatorDistance({0, 0});      // returns 0
ElevatorDistance({});          // returns 0
```

> Instructor note: the state is the current floor, and each request adds `Math.Abs(next - current)` and then moves. It's a 2.1 sum whose term depends on state from the step before, 2.5's neighbor comparison with floor 0 as the first neighbor.

## 16.2 Seeded randomness

> Instructor note for 16.2: prerequisite `System.Random` with a seed, so `new Random(42)` gives the same sequence every run. The exact numbers depend on the .NET version, so the examples check properties: every result follows the rules, and two generators with the same seed give equal results.

### 16.2-A RollDice

Write a method `RollDice` that takes a `Random` and an integer `n`, and returns a new array of `n` dice rolls from 1 to 6, made with the generator passed in.

You may assume `n >= 0`.

```
int[] r = RollDice(new Random(5), 1000);
// r.Length is 1000, and every value is from 1 to 6

int[] x = RollDice(new Random(42), 10);
int[] y = RollDice(new Random(42), 10);
// x and y hold the same values in the same order

RollDice(new Random(1), 0);   // returns {}
```

> Instructor note: the call is `rng.Next(1, 7)`, whose upper bound is exclusive, so `rng.Next(1, 6)` never rolls a 6. Inspect the range to confirm that every face is possible. A finite sample can omit a face. Passing the generator in, instead of creating one inside, is what makes the equal-seeds check possible.

### 16.2-B Shuffle

Write a method `Shuffle` that takes an array of integers and a `Random`, and returns nothing. It shuffles the array in place with the Fisher–Yates method: for each i from `values.Length - 1` down to 1, pick a random index j from 0 to i, inclusive, with the generator, and swap `values[i]` with `values[j]`.

```
int[] a = {1, 2, 3, 4, 5};
Shuffle(a, new Random(3));
// a holds 1, 2, 3, 4 and 5, rearranged

int[] b = {1, 2, 3, 4, 5};
int[] c = {1, 2, 3, 4, 5};
Shuffle(b, new Random(7));
Shuffle(c, new Random(7));
// b and c hold the same values in the same order

int[] d = {};
Shuffle(d, new Random(1));
// d is still {}
```

> Instructor note: the index is `rng.Next(0, i + 1)`. Writing `rng.Next(0, i)` never lets a value stay in place, and `rng.Next(0, values.Length)` gives a biased shuffle. Neither bug shows up in a property test, so check by reading the code. Checking "the same values" can reuse 7.1's tallies or sort-and-compare.

### 16.2-C EstimatePi

Write a method `EstimatePi` that takes a `Random` and an integer `samples`, and returns a double. It picks `samples` random points in the unit square, taking each point's x and y from `rng.NextDouble()`, and returns 4 times the fraction of points with `x * x + y * y <= 1`.

You may assume `samples > 0`.

```
EstimatePi(new Random(9), 100000);   // returns 3.14159 (within 0.05)

double e1 = EstimatePi(new Random(1), 1000);
double e2 = EstimatePi(new Random(1), 1000);
// e1 and e2 are equal
```

> Instructor note: the count of hits divided by `samples` is integer division unless one side is a double, which gives 0 or 4.

## Composites

These are listed from least to most intertwined. Three of them (islands, spiral order and run-length compression) are well-known interview problems.

| Problem | Leaves | Interaction | The subtle point |
| --- | --- | --- | --- |
| R1 CompressString | 2.6 + 9.3 | Transfer | The same plan as the 3–5 tab's N5, with characters |
| R2 MostFrequentWord | 9.2 + 6.4 + 2.2-B | Pipeline | Tokenize to an array first, then count |
| R3 LifeRun | 8.3-B repeated + 6.1-C in 2D | Simulation over grids | A blinker returns to its start after 2 steps |
| R4 FirstTimeAtDistance | 16.1 + 2.4 | Randomness injected as data | The moves are a parameter, so the walk can be tested |
| R5 SpiralOrder | 8.2 with four moving bounds | Index bookkeeping | Non-square grids must not repeat a row or column |
| R6 CountIslands | 8.3 + recursion + marking | Recursive flood fill | Mark a cell before recursing, or the recursion never ends |

### R1 CompressString

Write a method `CompressString` that takes a string and returns it with each run of equal neighboring characters replaced by the character followed by the run's length.

```
CompressString("aaabcc");   // returns "a3b1c2"
CompressString("z");        // returns "z1"
CompressString("");         // returns ""
```

> Instructor note: the 3–5 tab's N5 on a string, and the run that ends at the last character is the same trap. No count pass is needed, since strings grow with `+`, and students should notice that.

### R2 MostFrequentWord

Write a method `MostFrequentWord` that takes a string of words and returns the word that appears most often. If several tie, it returns the one that appears first. An empty string gives "".

You may assume the words are lowercase and separated by single spaces, with no spaces at either end.

Restriction: don't use `Split`.

```
MostFrequentWord("the cat and the hat");   // returns "the"
MostFrequentWord("a b");                   // returns "a"
MostFrequentWord("");                      // returns ""
```

> Instructor note: prerequisite `Substring`. First split the text into a `string[]` with 9.2's plans: count the spaces, add 1, and fill using `Substring`. Then count each word's occurrences with an inner loop and keep the best. Without a dictionary this is quadratic, and saying so sets up why dictionaries exist.

### R3 LifeRun

Write two methods:

- `Run` takes a 2D array of true/false values and an integer `steps`, and returns a new grid after applying 8.3-B's `LifeStep` `steps` times. With 0 steps it returns a copy. The original grid is left unchanged.
- `GridsEqual` takes two 2D arrays of true/false values and returns true if they have the same size and the same value in every cell, and false otherwise.

You may assume `steps >= 0`.

Structure: use 8.3-B's `LifeStep`.

```
bool[,] blinker = {
    {false, false, false},
    {true,  true,  true },
    {false, false, false}
};
GridsEqual(Run(blinker, 2), blinker);   // returns true
GridsEqual(Run(blinker, 1), blinker);   // returns false

bool[,] block = {
    {false, false, false, false},
    {false, true,  true,  false},
    {false, true,  true,  false},
    {false, false, false, false}
};
GridsEqual(Run(block, 5), block);       // returns true
```

> Instructor note: `GridsEqual` is 6.1-C in 2D, length checks on both dimensions included. The tests check known patterns instead of exact grids, the same property-style testing as 16.2.

### R4 FirstTimeAtDistance

Write a method `FirstTimeAtDistance` that takes an array of moves and an integer `k`, and returns the index of the first move after which a walker is exactly `k` away from 0, or -1 if that never happens. The walker starts at 0, and each move is +1 or -1. The original array is left unchanged.

You may assume every move is 1 or -1, and `k > 0`.

```
FirstTimeAtDistance({1, 1, -1, 1, 1}, 2);   // returns 1
FirstTimeAtDistance({-1, -1}, 2);           // returns 1
FirstTimeAtDistance({1, -1, 1, -1}, 2);     // returns -1
```

> Instructor note: a random walk is then two lines: generate the moves with a seeded `Random`, as in 16.2-A, and call this. Keeping the random part outside the method under test is the same design as 13–14's P2 `Play`, and this is a good place to say the rule out loud.

### R5 SpiralOrder

Write a method `SpiralOrder` that takes a 2D array of integers and returns a new array of its values in clockwise spiral order, starting at the top left. The original grid is left unchanged.

You may assume the grid has at least one row and one column.

```
SpiralOrder({{1, 2, 3}, {4, 5, 6}, {7, 8, 9}});   // returns {1, 2, 3, 6, 9, 8, 7, 4, 5}
SpiralOrder({{1, 2}, {3, 4}, {5, 6}});            // returns {1, 2, 4, 6, 5, 3}
SpiralOrder({{7}});                               // returns {7}
```

> Instructor note: keep four bounds: top, bottom, left and right. Walk the top row, the right column, the bottom row backward and the left column upward, shrinking the matching bound after each. The 3 × 2 grid is the real test, because without a check before the bottom row and left column, the last pass repeats values.

### R6 CountIslands

Write a method `CountIslands` that takes a 2D array of true/false values and returns how many groups of true cells it holds, where cells connect only up, down, left and right. The original grid is left unchanged.

Structure: use 8.3-A's `InBounds`.

Restriction: fill each group with a recursive helper method.

```
bool[,] g = {
    {true,  true,  false, false},
    {false, true,  false, true },
    {false, false, false, true },
    {true,  false, false, false}
};
CountIslands(g);       // returns 3

bool[,] empty = new bool[2, 2];
CountIslands(empty);   // returns 0
```

> Instructor note: scan every cell. When an unvisited true cell is found, count an island and flood its group with the recursive helper, which marks cells visited and recurses into in-bounds neighbors. The mark has to happen before the recursive calls, or two neighbors call each other forever. A separate `bool[,] visited` keeps the input unchanged, which the statement requires.
