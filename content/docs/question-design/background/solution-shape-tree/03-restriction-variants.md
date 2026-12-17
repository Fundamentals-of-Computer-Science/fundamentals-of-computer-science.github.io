# Restriction variants

Each problem here is an earlier problem reissued with a different Restriction line, so students solve the same task with a different tool. A variant's id is the original's id plus a tag after a slash (`2.1-B/rec`), and it counts toward the same plan. On the practice site, the problem list shows each original once with its variants inside it, and practice sets and tool views treat each variant as its own problem.

There are two kinds. A restriction-only variant is one row in the table below: the site builds it from the original, swapping in the new Restriction line and keeping the statement and examples, so a fix to the original reaches its variants too. A reworked variant changes what the method takes or returns (in place versus a new array, a static method versus an instance one), so it's written out in full in the sections after the table.

Tags: `rec` recursion, `loop` a loop instead of recursion or Map/Filter/Fold, `foreach`, `while`, `dowhile`, `inplace`, `new` a new copy, `hof` Map, Filter or Fold.

## Restriction-only variants

Each row is a variant built from the original problem: the same statement and examples, with this Restriction line in place of any the original had. The instructor note works like any other, including Hidden test and Needs.

| Variant | Restriction | Instructor note |
| --- | --- | --- |
| 1.3a-A/rec | use recursion, not a loop. | The sum up to n is n \* n plus the sum up to n - 1, and n = 0 is the base case. Hidden test: SumOfSquaresTo(10) -> 385. |
| 1.4a-A/rec | use recursion, not a loop. | The base case is a single digit (n < 10), which also makes 0 return 0. The recursive case compares n % 10 with the largest digit of n / 10. |
| 1.3b-A/rec | use recursion, not a loop. The public method calls a private helper method that takes `n` and the next divisor to try. | The helper has two base cases: the divisor reached n (prime) and the divisor divides n (not prime). The n <= 1 check stays in the public method. Hidden test: IsPrime(4) -> false. |
| 2.1-B/rec | use recursion, not a loop. The public method calls a private helper method that takes the array and an index. | The index plays the role of the loop variable, and reaching the end of the array is the base case. Hidden tests: {0} -> 1, {59, 59} -> 2. |
| 2.2-A/rec | use recursion, not a loop. The public method calls a private helper method that takes the array and an index. | The base case is the last index, which returns that value, so the helper never needs a starting best. Hidden test: {4, 9} -> 4. |
| 2.3-B/rec | use recursion, not a loop. The public method calls a private helper method that takes the array, `lo`, `hi` and an index. | With && between the check and the recursive call, the recursion stops at the first reading out of range, the same early exit the loop version had. Hidden test: {2}, 3, 9 -> false. |
| 2.4-A/rec | use recursion, not a loop. The public method calls a private helper method that takes the array, `target` and an index. | Two base cases: past the end returns -1, and a match returns the index. Checking the match before recursing is what makes it the first one. Hidden test: {8, 8}, 8 -> 0. |
| 2.5-A/rec | use recursion, not a loop. The public method calls a private helper method that takes the array and an index. | The base case is an index with no value after it, so the empty array has to be handled before the first comparison. Hidden test: {1, 3, 2} -> false. |
| 15.1-A/rec | use recursion, not a loop. The public method calls a private helper method that takes a node. | Shaped like 15.7-A. Hidden test: \[2, 2\] -> 2. |
| 15.1-B/rec | use recursion, not a loop. The public method calls a private helper method that takes a node. | The helper's base case is a node whose Next is null, not a null node, and the empty-list check stays in the public method. |
| 15.1-C/rec | use recursion, not a loop. The public method calls a private helper method that takes a node and that node's position. | The position travels down as a parameter, which is the recursive form of the counter the loop kept. Hidden test: \[4, 8\].IndexOf(4) -> 0. |
| 15.6-B/rec | use recursion, not a loop. The public method calls a private helper method that takes a node. | The helper builds the list for the rest first, then prepends the current value if it's even, so the order comes out right without Append. Hidden test: \[4, 2\] -> \[4, 2\]. |
| 15.7-A/loop | use a loop, not recursion. | The original asked for recursion. Assign both and compare: the helper's node parameter becomes the loop's walker. |
| 15.7-B/loop | use a loop, not recursion. | The loop needs an explicit early return where the recursive version got it from &&. |
| 15.7-C/loop | use a loop, not recursion. | The one where recursion was easier. The loop walks head to tail, so it has to put each value at the front of the string, and the separator now goes after the new value. |
| 2.4-A/foreach | use a `foreach` loop. | A foreach loop has no index, so students keep their own counter and increment it at the end of each pass. Hidden test: {8, 8}, 8 -> 0. |
| 2.2-B/foreach | use a `foreach` loop. | Students track the best value and its index, plus a counter for the current index. Hidden test: {3, 3} -> 0. |
| 1.3b-A/while | use a `while` loop, with no `return` or `break` inside it. | Without an early return, the loop's condition has to do the stopping, something like d < n && n % d != 0, and the answer is read from d after the loop. Hidden test: IsPrime(4) -> false. |
| 2.3-A/while | use a `while` loop, with no `return` or `break` inside it. | The condition carries both the bounds check and the search, and the && order matters: checking the value first reads past the end. Hidden test: {0} -> false. |
| 13.2-A/dowhile | use a `do`-`while` loop, with only one call to `Console.ReadLine` in the method. | The prompt always shows at least once, which is what do-while is for. The message prints only on a bad number, so the body needs an if inside the loop. |

## Reworked variants

## In place or a new one

### 3.1-B/inplace AbsolutesInPlace

Write a method `AbsolutesInPlace` that takes an array of integers and returns nothing. It replaces each value with its absolute value.

```
int[] a = {-3, 0, 4};
AbsolutesInPlace(a);
// a is now {3, 0, 4}

int[] b = {};
AbsolutesInPlace(b);
// b is still {}
```

> Instructor note: variant of 3.1-B, which returned a new array. The examples now show the array before and after, as branch 11 does.

### 3.2-A/inplace MultiplyByIndexInPlace

Write a method `MultiplyByIndexInPlace` that takes an array of integers and returns nothing. It multiplies each value by its index. The first index is 0.

```
int[] a = {5, 5, 5};
MultiplyByIndexInPlace(a);
// a is now {0, 5, 10}

int[] b = {};
MultiplyByIndexInPlace(b);
// b is still {}
```

> Instructor note: variant of 3.2-A. This one needs a for loop: a foreach loop can't assign to the array's slots.

### 5.1-B/inplace RotateLeftInPlace

Write a method `RotateLeftInPlace` that takes an array of integers and an integer `k`, and returns nothing. It moves every value `k` places to the left, wrapping around to the end.

You may assume `k >= 0`.

Restriction: don't create a second array.

```
int[] a = {1, 2, 3, 4, 5};
RotateLeftInPlace(a, 2);
// a is now {3, 4, 5, 1, 2}

int[] b = {1, 2, 3};
RotateLeftInPlace(b, 4);
// b is now {2, 3, 1}

int[] c = {};
RotateLeftInPlace(c, 2);
// c is still {}
```

> Instructor note: variant of 5.1-B. Two plans work: rotate left by one, k % length times, or reverse the first k values, the rest, then the whole array. The empty array makes k % length divide by zero.

### 5.1-A/new Reversed

Write a method `Reversed` that takes an array of integers and returns a new array with the same values in reverse order. The original array is left unchanged.

```
Reversed({1, 2, 3, 4});   // returns {4, 3, 2, 1}
Reversed({1, 2, 3});      // returns {3, 2, 1}
Reversed({});             // returns {}
```

> Instructor note: variant of 5.1-A, which reversed in place. With a second array there's no swapping: result\[i\] = values\[values.Length - 1 - i\]. Hidden test: after Reversed(a) with a = {1, 2}, a is still {1, 2}.

### 5.3-A/new SortedDescending

Write a method `SortedDescending` that takes an array of integers and returns a new array with the same values from largest to smallest. The original array is left unchanged.

Restriction: use selection sort.

```
SortedDescending({3, 9, 1, 9});   // returns {9, 9, 3, 1}
SortedDescending({5});            // returns {5}
SortedDescending({});             // returns {}
```

> Instructor note: variant of 5.3-A. The plan is copy, then sort the copy, as in N3 Median. Hidden test: after SortedDescending(a) with a = {1, 2}, a is still {1, 2}.

### 15.4-A/new Reversed

Add a method `Reversed` to the `LinkedList` class. It takes no arguments and returns a new list with the same values in reverse order. The original list is left unchanged.

```
[1, 2, 3].Reversed();   // returns [3, 2, 1]
[7].Reversed();         // returns [7]
[].Reversed();          // returns []
```

> Instructor note: variant of 15.4-A. Building with Prepend reverses the order, which 15.6 treats as a bug, and here it's the whole solution.

### 15.6-B/inplace KeepEvens

Add a method `KeepEvens` to the `LinkedList` class. It takes no arguments, returns nothing, and removes every node holding an odd value.

```
// list is [1, 2, 3, 4]
list.KeepEvens();
// list is now [2, 4]

// list is [1, 3]
list.KeepEvens();
// list is now []

// list is []
list.KeepEvens();
// list is still []
```

> Instructor note: variant of 15.6-B, which returned a new list. It's 15.3-C's RemoveAll with a predicate, and it has the same two traps: odd values at the head repeat, and the walker must not advance after a removal.

## Map, Filter and Fold, or a loop

### 15.1-A/hof CountEven

Write a method `CountEven` that takes a `LinkedList` of integers and returns how many values are even. The original list is left unchanged.

Restriction: use `Fold`, with no loop.

```
CountEven([3, 4, 6, 1]);   // returns 2
CountEven([5]);            // returns 0
CountEven([]);             // returns 0
```

> Instructor note: variant of 15.1-A. The accumulator is the count so far, and the combine adds 1 only for an even value. Hidden test: \[2, 2\] -> 2.

### 15.6-B/hof Evens

Write a method `Evens` that takes a `LinkedList` of integers and returns a new list of the even values, in their original order. The original list is left unchanged.

Restriction: use `Filter`, with no loop.

```
Evens([1, 2, 3, 4]);   // returns [2, 4]
Evens([1, 3]);         // returns []
Evens([]);             // returns []
```

> Instructor note: variant of 15.6-B. Compare the two: the loop version's walker, test and build all collapse into one lambda.

### 15.7-A/hof CountGreaterThan

Write a method `CountGreaterThan` that takes a `LinkedList` of integers and an integer `k`, and returns how many values are greater than `k`. The original list is left unchanged.

Restriction: use `Filter` and `Fold`, with no loop.

```
CountGreaterThan([5, 12, 3, 8], 7);   // returns 2
CountGreaterThan([5], 5);             // returns 0
CountGreaterThan([], 0);              // returns 0
```

> Instructor note: variant of 15.7-A. The Filter lambda uses k from the method's parameter, which is the first lambda in the course that captures a variable.

### 17.1-A/loop Squares

Add a method `Squares` to the `LinkedList` class. It takes no arguments and returns a new list holding the square of each value. The original list is left unchanged.

Restriction: walk the nodes with a loop, and don't call `Map`.

```
[1, -2, 3].Squares();   // returns [1, 4, 9]
[].Squares();           // returns []
```

> Instructor note: variant of 17.1-A, which asked for Map. Writing the loop is 17.3's "generalize a loop" in reverse. Building with Prepend reverses the order; Append or a tail reference keeps it. Needs: repeat & many

### 17.2-A/loop SumOfPassing

Add a method `SumOfPassing` to the `LinkedList` class. It takes no arguments and returns the sum of the passing scores. A score of 70 or more passes. The original list is left unchanged.

Restriction: walk the nodes with a loop, and don't call `Filter` or `Fold`.

```
[65, 70, 95].SumOfPassing();   // returns 165
[10].SumOfPassing();           // returns 0
[].SumOfPassing();             // returns 0
```

> Instructor note: variant of 17.2-A. The chain becomes one loop with an if inside, and 70 itself checks the "or more". Needs: repeat & choose & many

### 17.2-B/loop DoubledEvens

Add a method `DoubledEvens` to the `LinkedList` class. It takes no arguments and returns a new list of the even values, each doubled, in their original order. The original list is left unchanged.

Restriction: walk the nodes with a loop, and don't call `Filter` or `Map`.

```
[1, 2, 3, 4].DoubledEvens();   // returns [4, 8]
[-2, 5].DoubledEvens();        // returns [-4]
[1, 3].DoubledEvens();         // returns []
```

> Instructor note: variant of 17.2-B. Filter then Map becomes one loop that tests and transforms in the same pass. Needs: repeat & choose & many
