# Branches 6, 7, 10, 11 problems, rewritten with the checklist

## What changed

Every problem from the original tab is here (39 leaves and 6 composites), rewritten with the full checklist and every decision so far, including the comment style for examples. Five things come up in this tab for the first time, and each is handled one way here so you can judge it:

- Each problem that needs a struct either asks the student to write it, with its members in a bulleted list, or gives it in a code block inside that problem. The two alternate through 10.x so students practice both reading and creating types, and every problem stands on its own. (Decided in review.)

- A result with many slots (7.1-C's 26 letters) is shown by element: store the result, then comments give its length, the slots that matter, and "every other slot is 0". Short results list the whole array. (Decided in review.)

- An efficiency requirement goes on a Restriction line: 6.2-C says "make one pass over each array, with no nested loops". The note says to check it by reading. (Decided in review.)

- Doubles that can't be compared exactly give a tolerance in the comment, as in `// returns 3.14159 (within 0.0001)`. (Decided in review.)

- In-place methods that leave unused slots (11.2-C, Q5) use `// a now begins {…}`, as 5.5-C does.

Other changes: the original reused `Student` for two different records, so the name-and-score record is now `Result` and 10.4 keeps `Student`. Helpers the original suggested became Structure lines where reuse is the point (`Contains` in 6.3, `IsLeapYear`, `LineTotal`, `Average`, `LetterCounts`). Section-level hints moved into instructor notes. `s[i]` and character arithmetic are named as prerequisites in 7.1-C and Q1.

## Notation for students

Each problem names the method you write and says what it takes and returns. You write the header yourself.

A call that returns a value is written as a statement with a comment: `DotProduct({1, 2, 3}, {4, 5, 6});   // returns 32`. Literals in braces are shorthand for arrays, and `{"a", "to"}` is an array of strings. Examples that build structs, or that change an array, are written as real C#, with comments for anything that isn't code, such as `// a is now {4, 2, 3, 1}`.

A "Structure:" line names a helper method or earlier piece of work your solution must use. A "Restriction:" line limits how you may solve it.

## 6.1 Lockstep

### 6.1-A DotProduct

Write a method `DotProduct` that takes two arrays of integers, `a` and `b`, and returns the sum of the products of their matching values: `a[0] * b[0] + a[1] * b[1] + …`. The original arrays are left unchanged.

You may assume `a.Length == b.Length`.

```
DotProduct({1, 2, 3}, {4, 5, 6});   // returns 32
DotProduct({-1, 2}, {3, 4});        // returns 5
DotProduct({}, {});                 // returns 0
```

> Instructor note: one index drives both arrays, which is the whole idea of lockstep.

### 6.1-B PairwiseMax

Write a method `PairwiseMax` that takes two arrays of integers, `a` and `b`, and returns a new array holding the larger value of each matching pair. The original arrays are left unchanged.

You may assume `a.Length == b.Length`.

```
PairwiseMax({1, 7, 3}, {4, 2, 3});   // returns {4, 7, 3}
PairwiseMax({-1, -5}, {-2, -3});     // returns {-1, -3}
PairwiseMax({}, {});                 // returns {}
```

> Instructor note: the tie at 3 and the negatives are both safe for a correct solution. Hidden test: the inputs are unchanged after the call.

### 6.1-C ArraysEqual

Write a method `ArraysEqual` that takes two arrays of integers and returns true if they have the same length and the same values in the same order, and false otherwise. The lengths may differ. The original arrays are left unchanged.

```
ArraysEqual({1, 2}, {1, 2});      // returns true
ArraysEqual({1, 2}, {2, 1});      // returns false
ArraysEqual({1, 2}, {1, 2, 3});   // returns false
ArraysEqual({}, {});              // returns true
```

> Instructor note: the length check has to come first, or the loop reads past the shorter array. `a == b` compiles but compares references, so it returns false on the first example. That's 17.7's lesson again with arrays.

## 6.2 Merge

### 6.2-A MergeSorted

Write a method `MergeSorted` that takes two arrays of integers and returns a new array, in ascending order, holding every value from both. The original arrays are left unchanged.

You may assume both arrays are in ascending order.

```
MergeSorted({1, 4, 6}, {2, 3, 7});   // returns {1, 2, 3, 4, 6, 7}
MergeSorted({}, {5});                // returns {5}
MergeSorted({2, 2}, {2});            // returns {2, 2, 2}
MergeSorted({}, {});                 // returns {}
```

> Instructor note: there are three indices, one into each input advancing at different rates and one into the result. When one input runs out, the other's leftovers are copied over. This is 15.6-C on arrays.

### 6.2-B Interleave

Write a method `Interleave` that takes two arrays of integers, `a` and `b`, and returns a new array that takes values alternately from `a` and `b`, starting with `a`. When one runs out, the rest of the other follows. The original arrays are left unchanged.

```
Interleave({1, 3, 5}, {2, 4});   // returns {1, 2, 3, 4, 5}
Interleave({}, {7, 8});          // returns {7, 8}
Interleave({9}, {});             // returns {9}
```

> Instructor note: the same three indices as 6.2-A, but which input comes next is fixed instead of decided by comparing values. Students who see that can adapt their merge.

### 6.2-C CountCommonSorted

Write a method `CountCommonSorted` that takes two arrays of integers and returns how many values appear in both. The original arrays are left unchanged.

You may assume both arrays are in ascending order with no repeated values.

Restriction: make one pass over each array, with no nested loops.

```
CountCommonSorted({1, 3, 5, 7}, {3, 4, 5});   // returns 2
CountCommonSorted({1, 2}, {3, 4});            // returns 0
CountCommonSorted({}, {1});                   // returns 0
```

> Instructor note: the merge walk advances whichever index points at the smaller value, and counts when they match. Check the restriction by reading the code. Reissuing without it gives the nested-loop version from 6.3, and comparing how many comparisons each makes is a good cost question.

## 6.3 Set operations

> Instructor note for 6.3: with arrays only, each of these is an outer pass over one array with a `Contains` search over the other, so the Structure line makes the helper explicit.

### 6.3-A ContainsAll

Write a method `ContainsAll` that takes two arrays of integers, `a` and `b`, and returns true if every value in `b` also appears in `a`, and false otherwise. An empty `b` gives true. The original arrays are left unchanged.

Structure: use a helper method `Contains` that takes an array of integers and an integer and returns true or false.

```
ContainsAll({1, 2, 3}, {3, 1});   // returns true
ContainsAll({1, 2}, {2, 4});      // returns false
ContainsAll({1}, {});             // returns true
```

> Instructor note: an "all" over `b` whose test is an "any" over `a`, two 2.3 quantifiers nested. The statement settles the empty case, so vacuous truth isn't a trap here.

### 6.3-B Intersection

Write a method `Intersection` that takes two arrays of integers, `a` and `b`, and returns a new array of the values that appear in both, in `a`'s order. The original arrays are left unchanged.

You may assume neither array has repeated values.

Structure: use `Contains`.

```
Intersection({5, 1, 3}, {3, 5, 9});   // returns {5, 3}
Intersection({1}, {2});               // returns {}
Intersection({}, {1});                // returns {}
```

> Instructor note: a 4.1 filter on `a` whose condition is `Contains(b, x)`, so both the count pass and the fill pass make the inner search.

### 6.3-C Difference

Write a method `Difference` that takes two arrays of integers, `a` and `b`, and returns a new array of the values in `a` that don't appear in `b`, in `a`'s order. The original arrays are left unchanged.

Structure: use `Contains`.

```
Difference({1, 2, 3, 4}, {2, 4});   // returns {1, 3}
Difference({1, 2}, {});             // returns {1, 2}
Difference({}, {1});                // returns {}
```

> Instructor note: 6.3-B with the condition negated. Students who wrote B should change one character, and noticing that is the point.

## 6.4 All pairs

> Instructor note for 6.4: each of these needs an inner loop that starts at `j = i + 1`, which visits each pair once and never pairs a position with itself.

### 6.4-A CountPairsSummingTo

Write a method `CountPairsSummingTo` that takes an array of integers and an integer `k`, and returns how many pairs of different positions hold values that add up to `k`. Each pair of positions counts once. The original array is left unchanged.

```
CountPairsSummingTo({1, 5, 3, 3, 7}, 6);   // returns 2
CountPairsSummingTo({3}, 6);               // returns 0
CountPairsSummingTo({}, 6);                // returns 0
```

> Instructor note: the two 3s form one pair. Starting the inner loop at 0 counts every pair twice and also pairs each 3 with itself, giving 6 for the first example. `{3}` catches self-pairing alone.

### 6.4-B HasDuplicate

Write a method `HasDuplicate` that takes an array of integers and returns true if any value appears more than once, and false otherwise. The original array is left unchanged.

```
HasDuplicate({3, 1, 4, 1});   // returns true
HasDuplicate({1, 2, 3});      // returns false
HasDuplicate({});             // returns false
```

> Instructor note: the general version of 2.5-C's adjacent check. A good follow-up: sorting first would allow 2.5-C instead, but is that allowed when the input must stay unchanged?

### 6.4-C ClosestPairGap

Write a method `ClosestPairGap` that takes an array of integers and returns the smallest difference between the values at any two different positions, as a number that isn't negative. The original array is left unchanged.

You may assume the array has at least two values.

```
ClosestPairGap({10, 4, 7, 15});   // returns 3
ClosestPairGap({5, 5});           // returns 0
ClosestPairGap({1, 100});         // returns 99
```

> Instructor note: 2.2's select-best over pairs, with `Math.Abs` of the difference as the key. The best can start at `int.MaxValue` or at the first pair's gap. Starting at 0 returns 0 for every input.

## 7.1 Frequency

> Instructor note for 7.1: a tally array uses each value as an index, `counts[v]++`. That only works for a small known range, so every statement gives its range.

### 7.1-A DigitCounts

Write a method `DigitCounts` that takes an array of integers and returns a new array of 10 integers, where slot d holds how many times d appears. The original array is left unchanged.

You may assume every value is from 0 to 9.

```
DigitCounts({1, 3, 3, 9});   // returns {0, 1, 0, 2, 0, 0, 0, 0, 0, 1}
DigitCounts({});             // returns {0, 0, 0, 0, 0, 0, 0, 0, 0, 0}
```

> Instructor note: the smallest tally, one line inside the loop. It feeds branch 1's K6 `MostFrequentDigit`.

### 7.1-B DiceHistogram

Write a method `DiceHistogram` that takes an array of die rolls and returns a new array of 6 integers, where slot 0 counts ones, slot 1 counts twos, and so on. The original array is left unchanged.

You may assume every roll is from 1 to 6.

```
DiceHistogram({6, 1, 6, 3});   // returns {1, 0, 1, 0, 0, 2}
DiceHistogram({});             // returns {0, 0, 0, 0, 0, 0}
```

> Instructor note: the values don't start at 0, so the index is `roll - 1`. Writing `counts[roll]++` crashes on the first 6.

### 7.1-C LetterCounts

Write a method `LetterCounts` that takes a string and returns a new array of 26 integers, where slot 0 counts the letter a, slot 1 counts b, and so on.

You may assume the string holds only lowercase letters from a to z.

```
int[] c = LetterCounts("banana");
// c.Length is 26
// c[0] is 3, c[1] is 1, c['n' - 'a'] is 2
// every other slot is 0

c = LetterCounts("");
// c.Length is 26, and every slot is 0
```

> Instructor note: prerequisites `s[i]` and character arithmetic, which the book doesn't teach yet, so teach them first: a `char` behaves like a small number, and `'a'` through `'z'` are consecutive. The index is `word[i] - 'a'`, the 7.1-B offset again with characters.

## 7.2 Group by key

### 7.2-A CountByLength

Write a method `CountByLength` that takes an array of strings and an integer `maxLen`, and returns a new array of `maxLen + 1` integers, where slot k counts the words of length k. The original array is left unchanged.

You may assume no word is longer than `maxLen`.

```
CountByLength({"a", "to", "be", "tree"}, 4);   // returns {0, 1, 2, 0, 1}
CountByLength({}, 2);                          // returns {0, 0, 0}
```

> Instructor note: the size is `maxLen + 1` because lengths run from 0 to `maxLen`. Allocating `maxLen` slots crashes on "tree".

### 7.2-B SumByCategory

Write a method `SumByCategory` that takes two arrays of integers, `categories` and `amounts`, and an integer `numCategories`. `categories[i]` is the category of the amount `amounts[i]`. It returns a new array of `numCategories` integers holding the total for each category. The original arrays are left unchanged.

You may assume the two arrays have the same length and every category is from 0 to `numCategories - 1`.

```
SumByCategory({0, 2, 0, 1}, {10, 5, 7, 3}, 3);   // returns {17, 3, 5}
SumByCategory({}, {}, 2);                        // returns {0, 0}
```

> Instructor note: the tally adds an amount where 7.1 added 1: `totals[categories[i]] += amounts[i]`. The double indexing is the new part, and tracing one iteration in a state table makes it clear.

### 7.2-C ScoreBands

Write a method `ScoreBands` that takes an array of scores and returns a new array of 10 integers counting the scores in the bands 0–9, 10–19, and so on, with the last band covering 90–100. The original array is left unchanged.

You may assume every score is from 0 to 100.

```
ScoreBands({5, 15, 90, 99, 100});   // returns {1, 1, 0, 0, 0, 0, 0, 0, 0, 3}
ScoreBands({});                     // returns {0, 0, 0, 0, 0, 0, 0, 0, 0, 0}
```

> Instructor note: the band is `score / 10`, except that 100 / 10 is 10, past the end. The last band is wider on purpose, and the 100 in the example catches it.

## 7.3 Index and invert

### 7.3-A FirstPositions

Write a method `FirstPositions` that takes an array of integers and returns a new array of 10 integers, where slot d holds the index of d's first appearance, or -1 if d doesn't appear. The original array is left unchanged.

You may assume every value is from 0 to 9.

```
FirstPositions({3, 1, 3});   // returns {-1, 1, -1, 0, -1, -1, -1, -1, -1, -1}
FirstPositions({});          // returns {-1, -1, -1, -1, -1, -1, -1, -1, -1, -1}
```

> Instructor note: the result starts filled with -1, a fill loop before the main loop. The second 3 must not overwrite the first, so the update is guarded by "still -1".

### 7.3-B InvertPermutation

Write a method `InvertPermutation` that takes an array of integers, `p`, and returns a new array `inv` where `inv[p[i]] == i` for every i. The original array is left unchanged.

You may assume `p` holds each number from 0 to `p.Length - 1` exactly once.

```
InvertPermutation({2, 0, 1});   // returns {1, 2, 0}
InvertPermutation({0, 1, 2});   // returns {0, 1, 2}
InvertPermutation({});          // returns {}
```

> Instructor note: the whole loop body is `inv[p[i]] = i`. Students usually write `inv[i] = p[i]`, which copies the array and fails the first example. Checking `inv[p[0]] == 0` by hand separates the two.

### 7.3-C IsPermutation

Write a method `IsPermutation` that takes an array of integers and returns true if it holds each number from 0 to its length minus 1 exactly once, and false otherwise. The original array is left unchanged.

```
IsPermutation({2, 0, 1});   // returns true
IsPermutation({0, 0, 1});   // returns false
IsPermutation({0, 3});      // returns false
IsPermutation({});          // returns true
```

> Instructor note: a `bool[] seen` of the same length records each value. The 3 has to be rejected before it's used as an index, which is the 1.0 guard `v >= 0 && v < values.Length && !seen[v]`, with short-circuiting keeping the index safe. Hidden test: `{-1, 0}` returns false.

## 10.1 Field access and derived values

### 10.1-A LineTotal

Write a struct `Product` and a static method `LineTotal`:

- `Product` has public fields `Name` (a string), `Price` (a double), `Quantity` (an int) and `InStock` (a bool), and a constructor that takes the four values in that order.

- `LineTotal` takes a `Product` and returns its price times its quantity, as a double.

```
LineTotal(new Product("Pen", 1.50, 4, true));    // returns 6.0
LineTotal(new Product("Pad", 2.00, 0, false));   // returns 0.0
```

> Instructor note: the warm-up, two field reads and a multiplication. 10.3-B reuses it.

### 10.1-B IsBefore

This struct is given:

```
struct Time
{
    public int Hours;
    public int Minutes;

    public Time(int hours, int minutes)
    {
        Hours = hours;
        Minutes = minutes;
    }
}
```

Write a method `IsBefore` that takes two `Time` values, `a` and `b`, and returns true if `a` comes strictly before `b` on the same day, and false otherwise.

You may assume both are valid times, with hours from 0 to 23 and minutes from 0 to 59.

```
IsBefore(new Time(9, 30), new Time(10, 0));   // returns true
IsBefore(new Time(10, 0), new Time(9, 30));   // returns false
IsBefore(new Time(9, 30), new Time(9, 45));   // returns true
IsBefore(new Time(9, 30), new Time(9, 30));   // returns false
```

> Instructor note: compare hours first, and minutes only when the hours tie. The tempting shortcut `a.Hours <= b.Hours && a.Minutes < b.Minutes` fails the first example, since 30 isn't less than 0. Converting both times to minutes since midnight sidesteps the problem.

### 10.1-C DayOfYear

Write a struct `Date` and a static method `DayOfYear`:

- `Date` has public int fields `Year`, `Month` and `Day`, and a constructor that takes the three values in that order.

- `DayOfYear` takes a `Date` and returns which day of the year it is, counting January 1 as day 1.

You may assume the date is valid.

Structure: use `IsLeapYear`.

```
DayOfYear(new Date(2024, 1, 1));     // returns 1
DayOfYear(new Date(2023, 3, 1));     // returns 60
DayOfYear(new Date(2024, 3, 1));     // returns 61
DayOfYear(new Date(2024, 12, 31));   // returns 366
```

> Instructor note: the clean plan is a table, `int[] monthDays = {31, 28, 31, ...}`, summed over the months before `d.Month`, plus a leap day after February. Twelve `if` statements is the alternative that shows why the table is better.

## 10.2 Itemization

> Instructor note for 10.2: each record has a field that decides how its other fields are read, so each method is a switch on that field. In A and C students write the struct, because the shape of the record is part of the design, and in B it's given, so students practice reading one.

### 10.2-A Area

Write a struct `Shape` and a static method `Area`:

- `Shape` has a public string field `Kind` and public double fields `A` and `B`, and a constructor that takes the three values in that order.

- `Area` takes a `Shape` and returns its area as a double. For "circle", `A` is the radius. For "square", `A` is the side. For "rect", `A` and `B` are the two sides. For any other kind, it returns 0.0. `B` is ignored unless the kind is "rect".

```
Area(new Shape("circle", 1, 0));    // returns 3.14159 (within 0.0001)
Area(new Shape("square", 2, 0));    // returns 4.0
Area(new Shape("rect", 2, 3));      // returns 6.0
Area(new Shape("hexagon", 1, 0));   // returns 0.0
```

> Instructor note: `B` means nothing for a circle or a square, which is what makes this itemization. A switch expression with a discard arm for unknown kinds is the expected form.

### 10.2-B Fee

This struct is given:

```
struct Payment
{
    public string Method;
    public double Amount;

    public Payment(string method, double amount)
    {
        Method = method;
        Amount = amount;
    }
}
```

Write a method `Fee` that takes a `Payment` and returns its fee as a double. "cash" has no fee, "card" costs 2% of the amount, and "credit" costs 0.30 plus 3% of the amount. Any other method has no fee.

```
Fee(new Payment("cash", 50));      // returns 0.0
Fee(new Payment("card", 100));     // returns 2.0
Fee(new Payment("credit", 100));   // returns 3.3 (within 0.001)
Fee(new Payment("check", 20));     // returns 0.0
```

> Instructor note: each arm uses a different formula, so this is 1.1 inside 1.2a with the case chosen by a field. Writing `2 / 100 * p.Amount` gives 0 for card.

### 10.2-C ApplyMove

This struct is given:

```
struct Point
{
    public int X;
    public int Y;

    public Point(int x, int y)
    {
        X = x;
        Y = y;
    }
}
```

Write a struct `Move` and a static method `ApplyMove`:

- `Move` has a public string field `Direction` and a public int field `Steps`, and a constructor that takes both in that order.

- `ApplyMove` takes a `Point` and a `Move` and returns a new `Point` moved by the command. "N" adds `Steps` to `Y`, "S" subtracts from `Y`, "E" adds to `X`, and "W" subtracts from `X`. Any other direction returns a point at the same position. The original point is left unchanged.

```
Point p = ApplyMove(new Point(0, 0), new Move("N", 3));   // p.X is 0, p.Y is 3
p = ApplyMove(new Point(1, 1), new Move("W", 2));         // p.X is -1, p.Y is 1
p = ApplyMove(new Point(1, 1), new Move("Q", 5));         // p.X is 1, p.Y is 1
```

> Instructor note: `Point` is a struct, so changing the parameter and returning it leaves the caller's point alone. This is the book's `MoveRight` generalized over a direction. Hidden test: after `ApplyMove(q, new Move("E", 1))`, `q` is unchanged.

## 10.3 Collections of records

### 10.3-A CheapestInStock

This struct is given:

```
struct Product
{
    public string Name;
    public double Price;
    public int Quantity;
    public bool InStock;

    public Product(string name, double price, int quantity, bool inStock)
    {
        Name = name;
        Price = price;
        Quantity = quantity;
        InStock = inStock;
    }
}
```

Write a method `CheapestInStock` that takes an array of `Product` values and returns the name of the cheapest product that is in stock, or "" if none is. If several tie, it returns the first of them in the array. The original array is left unchanged.

```
Product[] items =
{
    new Product("Pen", 1.50, 4, true),
    new Product("Ink", 0.90, 2, false),
    new Product("Pad", 2.00, 1, true)
};
CheapestInStock(items);     // returns "Pen"

Product[] soldOut = { new Product("Ink", 0.90, 2, false) };
CheapestInStock(soldOut);   // returns ""
```

> Instructor note: the cheapest product overall is the out-of-stock Ink, which catches a solution that finds the best and checks stock afterward. The filter and the select-best have to be merged, and the best can't simply start at `items[0]`.

### 10.3-B InventoryValue

Write a method `InventoryValue` that takes an array of `Product` values and returns the total of price times quantity across all of them, as a double. The original array is left unchanged.

Structure: use your `Product` struct and `LineTotal` method for the price times the quantity.

```
Product[] items =
{
    new Product("Pen", 1.50, 4, true),
    new Product("Pad", 2.00, 3, true)
};
InventoryValue(items);               // returns 12.0
InventoryValue(new Product[] {});    // returns 0.0
```

> Instructor note: a 2.1 sum whose term is `LineTotal`. Calling the helper is the point.

### 10.3-C RankStudents

Write a struct `Result` and a static method `RankStudents`:

- `Result` has a public string field `Name` and a public int field `Score`, and a constructor that takes both in that order.

- `RankStudents` takes an array of names and an array of integer scores, where `scores[i]` belongs to `names[i]`. It returns a new array of `Result` values, sorted by score from highest to lowest, with each name still matched to its score. The original arrays are left unchanged.

You may assume the two arrays have the same length and no two scores are equal.

```
Result[] r = RankStudents({"Ana", "Ben", "Cy"}, {88, 95, 70});
// r[0].Name is "Ben", r[0].Score is 95
// r[1].Name is "Ana", r[1].Score is 88
// r[2].Name is "Cy", r[2].Score is 70

r = RankStudents({}, {});   // r.Length is 0
```

> Instructor note: this reverses chapter 3.5's parallel-array problem. Build the records first, then sort them. Sorting `scores` alone is the bug the chapter warns about, and here it would pair Ana with 95. Q4 reuses `Result`.

## 10.4 Nested data

### 10.4-A BestAverageStudent

This struct is given:

```
struct Student
{
    public string Name;
    public int[] Grades;

    public Student(string name, int[] grades)
    {
        Name = name;
        Grades = grades;
    }
}
```

Write a method `BestAverageStudent` that takes an array of `Student` values and returns the name of the student with the highest average grade. If several tie, it returns the first of them in the array. The original array is left unchanged.

You may assume the array isn't empty and every student has at least one grade.

Structure: compute each average with a helper method `Average` that takes an array of integers and returns a double.

```
Student[] roster =
{
    new Student("Ana", new int[] {80, 90}),
    new Student("Ben", new int[] {95, 70}),
    new Student("Cy", new int[] {88, 86})
};
BestAverageStudent(roster);   // returns "Cy"

Student[] tied = { new Student("Ana", new int[] {90}), new Student("Ben", new int[] {90}) };
BestAverageStudent(tied);     // returns "Ana"
```

> Instructor note: the averages are 85, 82.5 and 87. Ben has the single highest grade, which catches a solution that compares maximums instead of averages. `Average` inside a 2.2 select-best is the intended shape.

### 10.4-B CountWithFailingGrade

Write a struct `Student` and a static method `CountWithFailingGrade`:

- `Student` has a public string field `Name` and a public field `Grades` (an array of integers), and a constructor that takes both in that order.

- `CountWithFailingGrade` takes an array of `Student` values and returns how many students have at least one grade below 60. The original array is left unchanged.

```
Student[] roster =
{
    new Student("Ana", new int[] {80, 55}),
    new Student("Ben", new int[] {70, 75}),
    new Student("Cy", new int[] {50, 40})
};
CountWithFailingGrade(roster);              // returns 2
CountWithFailingGrade(new Student[] {});    // returns 0
```

> Instructor note: the inner plan is an "any" and the outer plan is a count. Cy has two failing grades but counts once, which catches an inner loop that adds to the outer count directly.

### 10.4-C OwnerOfTopGrade

This struct is given:

```
struct Student
{
    public string Name;
    public int[] Grades;

    public Student(string name, int[] grades)
    {
        Name = name;
        Grades = grades;
    }
}
```

Write a method `OwnerOfTopGrade` that takes an array of `Student` values and returns the name of the student who holds the highest single grade on the roster. If several students hold it, it returns the first of them in the array. The original array is left unchanged.

You may assume the array isn't empty and every student has at least one grade.

```
Student[] roster = { new Student("Ana", new int[] {80, 90}), new Student("Ben", new int[] {95, 70}) };
OwnerOfTopGrade(roster);   // returns "Ben"

Student[] tied = { new Student("Ana", new int[] {95}), new Student("Ben", new int[] {95}) };
OwnerOfTopGrade(tied);     // returns "Ana"
```

> Instructor note: a select-best over every grade in every record, carrying the owner's name along with the best value. It can be a nested loop or use a per-student `Max` helper, and comparing the two is worthwhile.

## 11.1 Swap, fill and shift

### 11.1-A SwapEnds

Write a method `SwapEnds` that takes an array of integers and returns nothing. It swaps the first and last values in place.

```
int[] a = {1, 2, 3, 4};
SwapEnds(a);
// a is now {4, 2, 3, 1}

int[] b = {5};
SwapEnds(b);
// b is still {5}

int[] c = {};
SwapEnds(c);
// c is still {}
```

> Instructor note: the empty array needs a guard, because `values[values.Length - 1]` is `values[-1]`. A single value swaps with itself, which is harmless.

### 11.1-B FillRange

Write a method `FillRange` that takes an array of integers and three integers, `start`, `end` and `v`, and returns nothing. It sets every slot from index `start` up to, but not including, index `end` to `v`.

You may assume `0 <= start`, `start <= end`, and `end <= values.Length`.

```
int[] a = {0, 0, 0, 0};
FillRange(a, 1, 3, 7);
// a is now {0, 7, 7, 0}

int[] b = {1, 2};
FillRange(b, 0, 0, 9);
// b is still {1, 2}
```

> Instructor note: the same exclusive end as `Slice`, and matching the two conventions is worth pointing out.

### 11.1-C ShiftLeftInPlace

Write a method `ShiftLeftInPlace` that takes an array of integers and returns nothing. It moves every value one place to the left in place. The first value is dropped and the last slot becomes 0.

```
int[] a = {1, 2, 3};
ShiftLeftInPlace(a);
// a is now {2, 3, 0}

int[] b = {5};
ShiftLeftInPlace(b);
// b is now {0}

int[] c = {};
ShiftLeftInPlace(c);
// c is still {}
```

> Instructor note: shifting left has to go from left to right, the opposite of 5.1-C's right shift. Asking students why each direction needs its own order is the real exercise.

## 11.2 In-place versions of earlier plans

### 11.2-A ClampInPlace

Write a method `ClampInPlace` that takes an array of integers and two integers, `lo` and `hi`, and returns nothing. In the original array, replace values below `lo` with `lo` and values above `hi` with `hi`. Leave the other values unchanged.

You may assume `lo <= hi`.

Structure: use `Clamp`.

```
int[] a = {-5, 3, 12};
ClampInPlace(a, 0, 10);
// a is now {0, 3, 10}

int[] b = {};
ClampInPlace(b, 0, 1);
// b is still {}
```

> Instructor note: each slot depends only on its own old value, so changing it in place is safe. That's the property 11.2-B and `Smooth` test.

### 11.2-B RunningTotalInPlace

Write a method `RunningTotalInPlace` that takes an array of integers and returns nothing. Replace each value in place with the sum of the original values from the start through that position.

```
int[] a = {3, 1, 4};
RunningTotalInPlace(a);
// a is now {3, 4, 8}

int[] b = {};
RunningTotalInPlace(b);
// b is still {}
```

> Instructor note: the body is `values[i] += values[i - 1]` for i from 1. It works in place because each step needs the previous slot's new value. `Smooth` breaks in place because it needs old values. Asking students to predict which of the two survives an in-place rewrite tests whether they understand why.

### 11.2-C RemoveInPlace

Write a method `RemoveInPlace` that takes an array of integers and an integer `x`, and returns an integer. It moves every value not equal to `x` to the front of the array, keeping their order, and returns how many there are. What's left in the slots after them doesn't matter.

```
int[] a = {2, 1, 2, 3};
int n = RemoveInPlace(a, 2);   // n is 2
// a now begins {1, 3}

int[] b = {2, 2};
n = RemoveInPlace(b, 2);       // n is 0

int[] c = {4};
n = RemoveInPlace(c, 2);       // n is 1
// c now begins {4}
```

> Instructor note: a write index trails the read index and only advances on a kept value. It's the book's two-index filter with the output inside the input, and the core of the 3–5 tab's N6 and of Q5 below. Tests compare only the first `n` slots.

## Composites

Three of these are standard interview problems. Here students reach them from plans they already have, which is the point of placing them after the leaves.

| Problem | Leaves | Interaction | The subtle point |
| --- | --- | --- | --- |
| Q1 IsAnagram | 7.1-C twice, then 6.1-C | Pipeline | Two tallies compared in lockstep |
| Q2 MostCommonValue | 7.1 + 2.2-B | Pipeline | The tally needs 101 slots, not 100 |
| Q3 TwoSumSorted | 6.4 improved | Two pointers | Sortedness says which pointer to move |
| Q4 TopThree | 10.3 + 5.3 + copy | Partial sort | Three rounds of selection sort on a copy are enough |
| Q5 DedupeSortedInPlace | 11.2-C + 2.5 | Merged | Compare with the last kept value, not the previous slot |
| Q6 CategoryReport | 7.2-B + 5.3 + 13.5 | Sort by a derived key | Sort an index array so names and totals stay matched |

### Q1 IsAnagram

Write a method `IsAnagram` that takes two strings and returns true if one is a rearrangement of the other's letters, and false otherwise.

You may assume both strings hold only lowercase letters from a to z.

Structure: use `LetterCounts` and `ArraysEqual`.

```
IsAnagram("listen", "silent");   // returns true
IsAnagram("aab", "abb");         // returns false
IsAnagram("ab", "abc");          // returns false
IsAnagram("", "");               // returns true
```

> Instructor note: prerequisite `s[i]`, as in 7.1-C. With the leaves in hand the method is one line, `ArraysEqual(LetterCounts(a), LetterCounts(b))`. "aab" and "abb" have the same letters and length, which catches a check that only compares which letters appear.

### Q2 MostCommonValue

Write a method `MostCommonValue` that takes an array of integers and returns the value that appears most often. If several tie, it returns the smallest of them. The original array is left unchanged.

You may assume the array isn't empty and every value is from 0 to 100.

```
MostCommonValue({3, 7, 3, 7, 1});   // returns 3
MostCommonValue({2, 9, 9});         // returns 9
MostCommonValue({100});             // returns 100
```

> Instructor note: the tally is `new int[101]`, and the `{100}` example crashes `new int[100]`. Scanning the tally upward with a strict `>` makes the smallest value win ties. This is branch 1's K6 generalized from digits.

### Q3 TwoSumSorted

Write a method `TwoSumSorted` that takes an array of integers and an integer `k`, and returns true if the values at two different positions add up to `k`, and false otherwise. The original array is left unchanged.

You may assume the array is in ascending order.

```
TwoSumSorted({1, 2, 4, 7, 11}, 9);   // returns true
TwoSumSorted({1, 2, 3}, 10);         // returns false
TwoSumSorted({5, 5}, 10);            // returns true
TwoSumSorted({5}, 10);               // returns false
```

> Instructor note: start one index at each end. If the sum is too small, move the left index right, and if it's too large, move the right index left, stopping when they meet. 6.4-A's nested loops also work, so the statement doesn't require two pointers. Reissue with "Restriction: make one pass, with no nested loops." once students have seen it, and count comparisons on a large array to show why it matters. `{5}` checks that a value can't pair with itself.

### Q4 TopThree

Write a method `TopThree` that takes an array of `Result` values (each with a string `Name` and an integer `Score`) and returns a new array of strings holding the names of the three highest scorers, highest first. If there are fewer than three results, it returns all of the names, highest first. The original array is left unchanged.

You may assume no two scores are equal.

```
Result[] roster =
{
    new Result("Ana", 88),
    new Result("Ben", 95),
    new Result("Cy", 70),
    new Result("Dee", 91)
};
TopThree(roster);   // returns {"Ben", "Dee", "Ana"}

Result[] one = { new Result("Ana", 88) };
TopThree(one);      // returns {"Ana"}
```

> Instructor note: copy the array, then run selection sort's outer loop only three times, or fewer. That partial sort is a real technique, and it comes from understanding what each pass of selection sort guarantees. Hidden test: `roster` is in its original order after the call.

### Q5 DedupeSortedInPlace

Write a method `DedupeSortedInPlace` that takes an array of integers and returns an integer. It moves one copy of each distinct value to the front of the array, in order, and returns how many distinct values there are. What's left in the slots after them doesn't matter.

You may assume the array is in ascending order.

```
int[] a = {1, 1, 2, 3, 3};
int n = DedupeSortedInPlace(a);   // n is 3
// a now begins {1, 2, 3}

int[] b = {4, 4, 4};
n = DedupeSortedInPlace(b);       // n is 1
// b now begins {4}

int[] c = {};
n = DedupeSortedInPlace(c);       // n is 0
```

> Instructor note: 11.2-C's write index with 2.5's neighbor test. The comparison is against `values[write - 1]`, the last value kept. Comparing against `values[i - 1]` happens to work for sorted input, and asking students why checks whether they understand the invariant.

### Q6 CategoryReport

Write a method `CategoryReport` that takes an array of category names, an array of category numbers and an array of amounts, and returns nothing. `numbers[i]` is the category of `amounts[i]`, and category c's name is `names[c]`. It prints one line per category, the name and its total as `name: total`, with the largest total first. The original arrays are left unchanged.

You may assume the last two arrays have the same length, every category number is a valid index into `names`, and no two totals are equal.

Structure: compute the totals with `SumByCategory`.

```
CategoryReport({"food", "rent", "fun"}, {0, 1, 0, 2}, {30, 500, 20, 40});
// prints:
// rent: 500
// food: 50
// fun: 40
```

> Instructor note: sorting the totals alone loses which name each belongs to, which is 10.3-C's problem again. The fix is to sort an array of indices `{0, 1, 2}` by `totals[index]` and print through it. That's a new idea worth naming: sorting a permutation instead of the data. Hidden test: a category with no amounts prints a total of 0, last.
