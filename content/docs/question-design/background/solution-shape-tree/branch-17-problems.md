# Branch 17 problems, rewritten with the checklist

## What changed

Every problem from the original Branch 17 tab is here (21 leaves and 6 composites), rewritten with the full checklist and every decision so far. Four things come up here for the first time, and each is handled one way so you can judge it:

- Function parameters are described in course terms, like any other type: "a function `combine` that takes two integers and returns an integer". Generic methods say "works for an array of any element type". Students write the `Func<...>` and `<T>` parts of the header themselves, and the lambdas in the examples settle the types.
- "Use `Map`" became a Restriction line, "Restriction: use `Map`, with no loop.", so the same problem can be reissued as a plain loop.
- Problems that start from given code (17.3) show the code in full, then ask for the general method and the rewrite of the originals. The original's `for (...)` shorthand is gone.
- 17.7-A was a predict-the-output problem. Its statement now asks only for the `Equals` override, and the before-and-after table moved to the instructor note as a seed for the predict practice type.

Other changes: types follow the per-problem rule, with some given in the problem and some written by the student. Three names were changed to avoid clashes: 17.4's record is `Athlete` (it had the same name as M1's `Student`), 17.5-C's struct is `Bounds` (`Range` is already a class in 14.2-C and a method in 12.1-A), and M2 is `GradeCounts` (7.1-C has `LetterCounts`). M6 is `FilterRec`, so it doesn't replace the book's `Filter`. Examples use the comment style, with `Console.WriteLine` where a value has to be read off a returned object.

## Notation for students

These problems use the book's generic `LinkedList<T>` from chapter 4.5 and its methods `Map`, `Filter`, `Fold` and `ForEach`. Lists are written head first in brackets, as in branch 15: `[3, 1, 4]`, with `[]` for an empty list. A call that returns a value is written as a statement with a comment: `Squares([1, -2, 3]);   // returns [1, 4, 9]`.

Each problem names the method or class you write and says what it takes and returns, including any functions it takes. You write the header yourself.

A "Structure:" line names a helper method or earlier piece of work your solution must use. A "Restriction:" line limits how you may solve it.

## 17.1 Supply a behavior

> Instructor note for 17.1 and 17.2: the higher-order method already exists, so the whole answer is a lambda or a short chain of calls inside a method like `static LinkedList<int> Squares(LinkedList<int> values)`.

### 17.1-A Squares

Write a method `Squares` that takes a `LinkedList` of integers and returns a new list holding the square of each value. The original list is left unchanged.

Restriction: use `Map`, with no loop.

```
Squares([1, -2, 3]);   // returns [1, 4, 9]
Squares([]);           // returns []
```

> Instructor note: the answer is `values.Map(x => x * x)`. The -2 shows that squaring needs no special case for negatives.

### 17.1-B LongerThan

Write a method `LongerThan` that takes a `LinkedList` of strings and an integer `n`, and returns a new list of the words with more than `n` letters, in their original order. The original list is left unchanged.

Restriction: use `Filter`, with no loop.

```
LongerThan(["a", "tree", "sky", "forest"], 3);   // returns ["tree", "forest"]
LongerThan(["abc"], 3);                          // returns []
LongerThan(["a", "tree"], 10);                   // returns []
```

> Instructor note: the lambda `w => w.Length > n` uses `n` from the enclosing method. It's the first behavior that depends on something outside itself, and it deserves a sentence: the lambda remembers `n` when it's passed along. `["abc"]` checks the strict boundary.

### 17.1-C PrintScores

Write a method `PrintScores` that takes a `LinkedList` of integers and returns nothing. It prints each score on its own line, in the form `Score: 85`.

Restriction: use `ForEach`, with no loop.

```
PrintScores([85, 92]);
// prints:
// Score: 85
// Score: 92

PrintScores([]);   // prints nothing
```

> Instructor note: this is the effect role. Asking why `Map` would be the wrong tool, since it builds a list nobody uses, connects back to the book's four roles.

## 17.2 Chain calls

### 17.2-A SumOfPassing

Write a method `SumOfPassing` that takes a `LinkedList` of scores and returns the sum of the passing ones. A score of 70 or more passes. The original list is left unchanged.

Restriction: use `Filter` and `Fold`, with no loop.

```
SumOfPassing([65, 70, 95]);   // returns 165
SumOfPassing([10]);           // returns 0
SumOfPassing([]);             // returns 0
```

> Instructor note: `scores.Filter(s => s >= 70).Fold(0, (acc, s) => acc + s)`. The 70 checks the boundary.

### 17.2-B DoubledEvens

Write a method `DoubledEvens` that takes a `LinkedList` of integers and returns a new list of the even values, each doubled, in their original order. The original list is left unchanged.

Restriction: use `Filter` and `Map`, with no loop.

```
DoubledEvens([1, 2, 3, 4]);   // returns [4, 8]
DoubledEvens([-2, 5]);        // returns [-4]
DoubledEvens([1, 3]);         // returns []
```

> Instructor note: the order of the chain matters. `Map` first and then `Filter` returns `[2, 4, 6, 8]` for the first example, because every doubled value is even. Have students predict both orders before running either.

### 17.2-C LettersInLongWords

Write a method `LettersInLongWords` that takes a `LinkedList` of strings and returns the total number of letters across all the words with more than 3 letters. The original list is left unchanged.

Restriction: use the list's higher-order methods, with no loop.

```
LettersInLongWords(["hi", "hello", "sky", "world"]);   // returns 10
LettersInLongWords(["a", "to"]);                       // returns 0
```

> Instructor note: the three-call chain is `Filter`, then `Map<int>` from words to lengths, then `Fold`. The `Map` changes the element type partway through, which students read off the signatures. A two-call version with the length inside the `Fold` is also correct, and comparing the two is worth a minute.

## 17.3 Generalize a loop

> Instructor note for 17.3: each problem gives two methods that differ in one or two places. The student finds what differs, makes it a parameter, writes the general method, and rewrites both originals as one-line calls to it. The hidden tests run the rewritten originals.

### 17.3-A Fold from Sum and Product

These two methods are given:

```
static int Sum(int[] values)
{
    int acc = 0;
    for (int i = 0; i < values.Length; i++)
        acc = acc + values[i];
    return acc;
}

static int Product(int[] values)
{
    int acc = 1;
    for (int i = 0; i < values.Length; i++)
        acc = acc * values[i];
    return acc;
}
```

Write a method `Fold` that takes an array of integers, an integer `init`, and a function `combine` that takes two integers and returns an integer. It starts with `init`, combines it with each value in order, and returns the result. Then rewrite `Sum` and `Product` so each body is a single call to `Fold`. The original array is left unchanged.

```
Fold({2, 3, 4}, 0, (acc, x) => acc + x);   // returns 9
Fold({2, 3, 4}, 1, (acc, x) => acc * x);   // returns 24
Fold({}, 5, (acc, x) => acc + x);          // returns 5
```

> Instructor note: the two loops differ in their starting value and their operation, so both become parameters. The empty example shows that `init` is also what an empty array returns. Hidden tests: the rewritten `Sum({1, 2})` returns 3 and `Product({})` returns 1.

### 17.3-B CountIf from two counting loops

These two methods are given:

```
static int CountNegatives(int[] values)
{
    int count = 0;
    for (int i = 0; i < values.Length; i++)
        if (values[i] < 0)
            count++;
    return count;
}

static int CountEvens(int[] values)
{
    int count = 0;
    for (int i = 0; i < values.Length; i++)
        if (values[i] % 2 == 0)
            count++;
    return count;
}
```

Write a method `CountIf` that takes an array of integers and a function `test` that takes an integer and returns true or false. It returns how many values pass the test. Then rewrite `CountNegatives` and `CountEvens` so each body is a single call to `CountIf`. The original array is left unchanged.

```
CountIf({-1, 2, -3}, x => x < 0);       // returns 2
CountIf({1, 2, 4}, x => x % 2 == 0);    // returns 2
CountIf({}, x => true);                 // returns 0
```

> Instructor note: this produces a method the book doesn't have, which shows students that the four named methods aren't the only possible ones.

### 17.3-C FindIndex from two search loops

These two methods are given:

```
static int IndexOfFirstNegative(int[] values)
{
    for (int i = 0; i < values.Length; i++)
        if (values[i] < 0)
            return i;
    return -1;
}

static int IndexOfFirstOver100(int[] values)
{
    for (int i = 0; i < values.Length; i++)
        if (values[i] > 100)
            return i;
    return -1;
}
```

Write a method `FindIndex` that takes an array of integers and a function `test` that takes an integer and returns true or false. It returns the index of the first value that passes the test, or -1 if none does. Then rewrite both given methods so each body is a single call to `FindIndex`. The original array is left unchanged.

```
FindIndex({5, -2, 7}, x => x < 0);          // returns 1
FindIndex({5, 200, 300}, x => x > 100);     // returns 1
FindIndex({5}, x => x > 100);               // returns -1
```

> Instructor note: the early exit has to survive the generalization. A version that keeps looping and returns the last match fails the second example with 2.

## 17.4 Swappable comparison

### 17.4-A Four questions, one method

This struct and method are given:

```
struct Athlete
{
    public string Name;
    public int Age;
    public int Score;

    public Athlete(string name, int age, int score)
    {
        Name = name;
        Age = age;
        Score = score;
    }
}

// Returns the athlete that no other athlete is better than.
// better(a, b) means "a is better than b".
static Athlete Best(Athlete[] roster, Func<Athlete, Athlete, bool> better)
{
    Athlete best = roster[0];
    for (int i = 1; i < roster.Length; i++)
        if (better(roster[i], best))
            best = roster[i];
    return best;
}
```

Write four methods, `Oldest`, `Youngest`, `TopScorer` and `FirstByName`, that each take an array of `Athlete` values and return one `Athlete`: the oldest, the youngest, the one with the highest score, and the one whose name comes first alphabetically.

You may assume the array isn't empty.

Restriction: each method's body is a single call to `Best`, with no loop.

```
Athlete[] roster =
{
    new Athlete("Ana", 20, 88),
    new Athlete("Ben", 23, 75),
    new Athlete("Cy", 19, 92)
};
Console.WriteLine(Oldest(roster).Name);        // prints Ben
Console.WriteLine(Youngest(roster).Name);      // prints Cy
Console.WriteLine(TopScorer(roster).Name);     // prints Cy
Console.WriteLine(FirstByName(roster).Name);   // prints Ana
```

> Instructor note: `Best` matches chapter 3.5's version, so adjust it if the book's differs. The last method needs `string.Compare(a.Name, b.Name) < 0`, from chapter 3.5. Four lambdas against one method is the reuse argument made concrete.

### 17.4-B BestIndex and ties

Write a method `BestIndex` that takes an array of integers and a function `better` that takes two integers and returns true or false, where `better(a, b)` means "a is better than b". It returns the index of the best value, or -1 for an empty array. It scans from index 0, and a later value becomes the new best only when `better(value, currentBest)` is true. The original array is left unchanged.

```
BestIndex({3, 9, 2}, (a, b) => a > b);    // returns 1
BestIndex({3, 9, 2}, (a, b) => a < b);    // returns 2
BestIndex({5, 5}, (a, b) => a > b);       // returns 0
BestIndex({5, 5}, (a, b) => a >= b);      // returns 1
```

> Instructor note: the last two examples show that how `better` treats equal values decides ties. Students should be able to say why from their own loop. Hidden test: `BestIndex({}, (a, b) => a > b)` returns -1.

### 17.4-C Score with a tie-break

Write a method `TopScorerByName` that takes an array of `Athlete` values and returns the athlete with the highest score, breaking ties by the name that comes first alphabetically.

You may assume the array isn't empty.

Structure: use 17.4-A's `Athlete` and `Best`.

Restriction: the body is a single call to `Best`, with no loop.

```
Athlete[] roster =
{
    new Athlete("Ana", 20, 88),
    new Athlete("Dee", 21, 92),
    new Athlete("Cy", 19, 92)
};
Console.WriteLine(TopScorerByName(roster).Name);    // prints Cy

Athlete[] swapped =
{
    new Athlete("Ana", 20, 88),
    new Athlete("Cy", 19, 92),
    new Athlete("Dee", 21, 92)
};
Console.WriteLine(TopScorerByName(swapped).Name);   // prints Cy
```

> Instructor note: the lambda is `a.Score > b.Score || (a.Score == b.Score && string.Compare(a.Name, b.Name) < 0)`, 1.0's boolean design inside a comparison. The two rosters swap Cy and Dee, so a missing tie-break gives Dee for the first.

## 17.5 Fold to a different type

> Instructor note for 17.5: in every problem the accumulator's type differs from the element type. Students pick `U`, its initial value, and a combine function of type `Func<U, T, U>`, in that order.

### 17.5-A CountSquares

This class is given:

```
class Rectangle
{
    public int Width { get; }
    public int Height { get; }

    public Rectangle(int width, int height)
    {
        Width = width;
        Height = height;
    }

    public bool IsSquare()
    {
        return Width == Height;
    }
}
```

Write a method `CountSquares` that takes a `LinkedList` of `Rectangle` objects and returns how many of them are squares. The original list is left unchanged.

Restriction: use one `Fold`, with no loop.

```
CountSquares([new Rectangle(2, 2), new Rectangle(2, 3), new Rectangle(5, 5)]);   // returns 2
CountSquares([]);                                                                // returns 0
```

> Instructor note: the elements are `Rectangle` and the accumulator is `int`, so the combine is `(acc, r) => r.IsSquare() ? acc + 1 : acc`. Writing `(r, acc)`, the reversed order the book warns about, doesn't compile here because the types differ. Point out that the type mismatch is helping them.

### 17.5-B Join

Write a method `Join` that takes a `LinkedList` of integers and returns the values as one string, separated by a comma and a space. An empty list gives "". The original list is left unchanged.

Restriction: use one `Fold`, with no loop.

```
Join([1, 2, 3]);   // returns "1, 2, 3"
Join([7]);         // returns "7"
Join([]);          // returns ""
```

> Instructor note: starting from "", `(acc, x) => acc + ", " + x` gives ", 1, 2, 3", so the combine treats the first value differently: `acc == "" ? x.ToString() : acc + ", " + x`. The same separator problem as 15.7-C, solved without recursion.

### 17.5-C MinMax

Write a struct `Bounds` and a static method `MinMax`:

- `Bounds` has public int fields `Min` and `Max`, and a constructor that takes both in that order.
- `MinMax` takes a `LinkedList` of integers and returns a `Bounds` holding the smallest and largest values. The original list is left unchanged.

You may assume the list isn't empty.

Restriction: use one `Fold`, with no loop.

```
Bounds b = MinMax([3, 9, -2]);   // b.Min is -2, b.Max is 9
b = MinMax([5]);                 // b.Min is 5, b.Max is 5
```

> Instructor note: the accumulator is a compound value, so two best-holders (2.2) travel through one fold. The initial value is `new Bounds(int.MaxValue, int.MinValue)`, the book's identities applied twice. Each combine step returns a new `Bounds`, which fits struct value semantics.

## 17.6 Parameterize over a type

### 17.6-A Pair

Write a generic class `Pair<T>` with these members:

- Public fields `First` and `Second`, both of type `T`.
- A constructor that takes the two values in that order.
- `Swapped` takes nothing and returns a new `Pair<T>` with the two values exchanged. The original pair is left unchanged.

```
Pair<int> p = new Pair<int>(1, 2);
Pair<int> q = p.Swapped();    // q.First is 2, q.Second is 1
// p.First is still 1, p.Second is still 2

Pair<string> s = new Pair<string>("a", "b").Swapped();   // s.First is "b", s.Second is "a"
```

> Instructor note: the same shape as the book's `Wrapper<T>`, plus one method that has to build a `Pair<T>` without knowing what `T` is.

### 17.6-B ListStack

Write a generic class `ListStack<T>` with these members:

- `Push` takes a value of type `T` and returns nothing.
- `Pop` removes the most recently pushed value and returns it.
- `Peek` returns the most recently pushed value without removing it.
- `IsEmpty` returns true if the stack holds no values, and false otherwise.

`Pop` and `Peek` must not be called on an empty stack.

Structure: start from 15.5-A's `IntStack`, and store the values in a private `LinkedList<T>`.

```
ListStack<string> s = new ListStack<string>();
s.Push("a");
s.Push("b");
s.Pop();       // returns "b"
s.Peek();      // returns "a"
s.Pop();       // returns "a"
s.IsEmpty();   // returns true
s.Pop();       // throws InvalidOperationException
```

> Instructor note: the book's "parameterize the changing part" skill applied to code the student wrote. The only lines that change are the ones that name `int`. It's called `ListStack` so it doesn't clash with .NET's `Stack<T>`.

### 17.6-C Swap

Write a generic method `Swap` that works for an array of any element type. It takes the array and two integers, `i` and `j`, and returns nothing. It swaps the elements at `i` and `j` in place.

You may assume `i` and `j` are valid indices.

```
int[] a = {1, 2, 3};
Swap(a, 0, 2);
// a is now {3, 2, 1}

string[] w = {"x", "y"};
Swap(w, 0, 1);
// w is now {"y", "x"}
```

> Instructor note: the type parameter belongs to the method, not a class, and the calls don't name it, which is chapter 4.5's type inference. The temporary is of type `T`, and that's the line students hesitate over.

## 17.7 Value versus reference equality

### 17.7-A Point equality

This class is given:

```
class Point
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

Add an override of `Equals` to `Point`, so that two points with the same coordinates are equal. `Equals` takes any object and returns true or false, and it returns false for anything that isn't a `Point`.

```
Point p1 = new Point(1, 2);
Point p2 = new Point(1, 2);
p1.Equals(p2);                 // returns true
p1.Equals(new Point(2, 1));    // returns false
p1.Equals("(1, 2)");           // returns false
Console.WriteLine(p1 == p2);   // prints False
```

> Instructor note: prerequisite `override` and the `object` parameter, from chapter 4.5's equality section. The last line is the point: overriding `Equals` doesn't change `==`, which still compares references. The compiler warns about `GetHashCode`; telling students it's needed for later collections is enough. As predict-the-output practice, have students fill this in before and after the override:
>
> |  | before | after |
> | --- | --- | --- |
> | `p1.Equals(p2)` | false | true |
> | `p1 == p2` | false | false |
> | `p1.Equals(p1)` | true | true |

### 17.7-B Fraction equality

This class is given. It doesn't reduce its fractions.

```
class Fraction
{
    public int Num;
    public int Den;

    public Fraction(int num, int den)
    {
        Num = num;
        Den = den;
    }
}
```

Add an override of `Equals` to `Fraction`, so that fractions with the same value are equal, and anything that isn't a `Fraction` is not.

You may assume every denominator is positive.

```
new Fraction(1, 2).Equals(new Fraction(2, 4));   // returns true
new Fraction(1, 2).Equals(new Fraction(1, 3));   // returns false
new Fraction(0, 5).Equals(new Fraction(0, 1));   // returns true
```

> Instructor note: comparing the fields returns false for the first example. Equality comes from what the fields mean, so the test is cross-multiplication, `a.Num * b.Den == b.Num * a.Den`. This pairs with 14.2-A, where the constructor reduces the fraction and comparing fields works again.

### 17.7-C Generic IndexOf

Write a generic method `IndexOf` that works for an array of any element type. It takes the array and a target of the same type, and returns the first index whose element equals the target, or -1 if none does. The original array is left unchanged.

```
IndexOf(new string[] {"a", "b"}, "b");   // returns 1
IndexOf(new int[] {}, 4);                // returns -1

Point[] pts = { new Point(0, 0), new Point(1, 2) };
IndexOf(pts, new Point(1, 2));   // returns 1 with 17.7-A's Equals override, and -1 without it
```

> Instructor note: `arr[i] == target` doesn't compile for an unconstrained `T`, which is chapter 4.5's lesson. With `Equals` it compiles, and the `Point` example shows that the answer depends on how the element type defines equality.

## Composites

Several of these take a problem students already solved with a loop and re-solve it with higher-order methods, the "via abstraction" modifier from the composition layer.

| Problem | Leaves | Interaction | The subtle point |
| --- | --- | --- | --- |
| M1 NamesPassingOnAverage | 10.4 + 2.7 inside 17.2 | Nested in a chain | The `Filter` lambda holds a whole computation |
| M2 GradeCounts | 17.5 + 7.1 | Fold with an array accumulator | The array is shared and changed in place, unlike 17.5-C's struct |
| M3 SecondLargest by Fold | 17.5-C + branch 2's C4 | Merged into one fold | The combine has three cases, and their order matters |
| M4 Not and And | 17.1 + 1.0 | Behaviors that build behaviors | A method can return a lambda |
| M5 Generic Best | 17.4 + 17.6 | Generalized twice | No identity exists for an unknown `T`, so the first element is the starting best |
| M6 FilterRec | 15.6 + 15.7 + 17.6 | Recursive and generic | `Prepend` after the recursive call keeps the order |

### M1 NamesPassingOnAverage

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

Write a method `NamesPassingOnAverage` that takes a `LinkedList` of `Student` values and returns a new list of the names of the students whose average grade is at least 70, in their original order. The original list is left unchanged.

You may assume every student has at least one grade.

Restriction: use `Filter` and `Map`, with no loop in the method itself.

```
NamesPassingOnAverage([
    new Student("Ana", new int[] {80, 90}),
    new Student("Ben", new int[] {60, 70}),
    new Student("Cy", new int[] {70, 70})
]);   // returns ["Ana", "Cy"]

NamesPassingOnAverage([new Student("Ben", new int[] {60, 70})]);   // returns []
```

> Instructor note: the `Filter` lambda needs each student's average, either as a block-bodied lambda or through an `Average(int[])` helper, which is why the restriction says "in the method itself". Cy's exact 70 checks the "at least" boundary.

### M2 GradeCounts

Write a method `GradeCounts` that takes a `LinkedList` of scores and returns a new array of 5 integers counting how many scores earn each letter, in the order A, B, C, D, F. A is 90 and up, B is 80–89, C is 70–79, D is 60–69, and F is below 60. The original list is left unchanged.

Restriction: use one `Fold`, with no loop.

```
GradeCounts([95, 85, 82, 40]);   // returns {1, 2, 0, 0, 1}
GradeCounts([]);                 // returns {0, 0, 0, 0, 0}
```

> Instructor note: the accumulator is a tally array (7.1). The combine increments one slot and returns the same array. Compare with 17.5-C, where each step returns a new struct, and ask why both work. The initial value has to be `new int[5]` inside the method, so every call gets a fresh array. Hidden test: calling it twice returns the same counts both times.

### M3 SecondLargest by Fold

Write a struct `TopTwo` and a static method `SecondLargest`:

- `TopTwo` has public int fields `Largest` and `Second`, and a constructor that takes both in that order.
- `SecondLargest` takes a `LinkedList` of integers and returns the second-largest distinct value. The original list is left unchanged.

You may assume the list holds at least two distinct values.

Restriction: use one `Fold` whose accumulator is a `TopTwo`, with no loop.

```
SecondLargest([5, 9, 3, 9, 7]);   // returns 7
SecondLargest([1, 2]);            // returns 1
SecondLargest([-5, -1, -3]);      // returns -3
```

> Instructor note: the combine has three cases. If x is above the largest, the old largest moves down to second. If x is strictly between the two, it replaces second. Otherwise nothing changes. The examples are branch 2's C4, so the same three bugs show up.

### M4 Not and And

Write two methods:

- `Not` takes a function `p` that takes an integer and returns true or false, and returns a new function of the same kind that is true exactly when `p` is false.
- `And` takes two such functions, `p` and `q`, and returns a new function that is true exactly when both are.

```
Func<int, bool> isEven = x => x % 2 == 0;
Not(isEven)(3);                                  // returns true
[1, 2, 3, 4].Filter(Not(isEven));                // returns [1, 3]
[1, 2, 3, 4].Filter(And(isEven, x => x > 2));    // returns [4]
```

> Instructor note: the body of `Not` is one line, `return x => !p(x);`. That a method can return a behavior is new, and it builds on 1.0, where students wrote the same operators on plain booleans.

### M5 Generic Best

Write a generic method `Best` that works for a `LinkedList` of any element type. It takes the list and a function `better` that takes two values of that type and returns true or false, where `better(a, b)` means "a is better than b". It starts with the first value as the best, a later value becomes the new best only when better(value, currentBest) is true, and it returns the final best.

You may assume the list isn't empty.

```
Best([3, 9, 2], (a, b) => a > b);                                // returns 9
Best(["pear", "fig", "apple"], (a, b) => a.Length < b.Length);   // returns "fig"

Rectangle r = Best([new Rectangle(2, 3), new Rectangle(4, 1), new Rectangle(2, 2)],
                   (a, b) => a.Width * a.Height > b.Width * b.Height);
// r.Width is 2, r.Height is 3
```

> Instructor note: this generalizes chapter 3.5's `Best` over both the comparison and the element type, and the last example reuses 17.5-A's `Rectangle`. There's no identity value for an arbitrary `T`, so the loop starts from the first element, which is why the list can't be empty.

### M6 FilterRec

Add a method `FilterRec` to the book's `LinkedList<T>` class. It takes a function `test` that takes a value of type `T` and returns true or false, and returns a new list of the values that pass, in their original order. The original list is left unchanged.

Restriction: use recursion, not a loop. The public method calls a private helper method that takes a node.

```
[1, 2, 3, 4].FilterRec(x => x % 2 == 0);          // returns [2, 4]
["a", "bb", "ccc"].FilterRec(s => s.Length > 1);  // returns ["bb", "ccc"]
[].FilterRec(x => true);                          // returns []
```

> Instructor note: the helper filters the rest of the list first, then `Prepend`s the current value if it passes. Because the prepend happens after the recursive call, the order comes out right. It pairs with chapter 4.4's review question on the structural problems of a recursive `Filter`, and it turns 15.6's lesson around: there, `Prepend` was the bug.
