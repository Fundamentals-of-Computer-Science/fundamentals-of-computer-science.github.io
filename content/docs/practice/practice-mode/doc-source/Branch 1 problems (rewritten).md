# Branch 1 problems, rewritten with the checklist

## What changed

Every problem from the original Branch 1 tab is here (33 leaves and 6 composites), rewritten with the full checklist and every decision so far. Four things come up here for the first time, and each is handled one way so you can judge it:

- Boundary problems had up to six examples. The four-example cap still holds: the visible examples sit on the edges most likely to be misread, and the other boundary checks are hidden tests in the note. The prose states every range exactly. (Decided in review.)

- "Write it twice" (1.0-A) is now one problem with one Restriction line. The second way is a reissue of the same problem with a different Restriction, which the note gives. (Decided in review.)

- Formulas are written in words or with C# operators (`*`, `/`, `-`), never with ×, − or superscripts, and π is named as `Math.PI`. (Decided in review.)

- 1.6's piecewise definitions stay in math style, `fib(n) = fib(n - 1) + fib(n - 2)`, with C# minus signs and a "Restriction: use recursion." line. (Decided in review.)

Other changes: helpers the original suggested became Structure lines (`TicketPrice`, `ReverseNumber`, `IsPrime`, `DigitSum`). Ranges such as "a ≤ b" became "You may assume" lines in C# form. Approximate doubles give a tolerance. Examples use the comment style.

## Notation for students

Each problem names the method you write and says what it takes and returns. You write the header yourself. A call that returns a value is written as a statement with a comment: `Xor(true, false);   // returns true`.

A "Structure:" line names a helper method or earlier piece of work your solution must use. A "Restriction:" line limits how you may solve it.

## 1.0 Boolean expression design

### 1.0-A Xor

Write a method `Xor` that takes two true/false values, `a` and `b`, and returns true when exactly one of them is true, and false otherwise.

Restriction: the body is a single `return` statement that uses only `&&`, `||` and `!`, with no `if`.

```
Xor(true, true);     // returns false
Xor(true, false);    // returns true
Xor(false, true);    // returns true
Xor(false, false);   // returns false
```

> Instructor note: the examples are the whole truth table. Reissue the same problem with "Restriction: use `if` statements, with no `&&` or `||`." and compare the two solutions, which is the point. Check both restrictions by reading.

### 1.0-B Implies

Write a method `Implies` that takes two true/false values, `p` and `q`, and returns the value of "if `p` then `q`". It is false only when `p` is true and `q` is false.

```
Implies(true, true);     // returns true
Implies(true, false);    // returns false
Implies(false, true);    // returns true
Implies(false, false);   // returns true
```

> Instructor note: the last row surprises students who read "implies" as "and". The compact composition is `!p || q`.

### 1.0-C CanRent

Write a method `CanRent` that takes an integer `age` and two true/false values, `hasLicense` and `hasCard`, and returns true if the customer can rent a car. A customer can rent if they are at least 21 and have a license, and they are also either at least 25 or have a credit card on file.

```
CanRent(25, true, false);   // returns true
CanRent(22, true, true);    // returns true
CanRent(22, true, false);   // returns false
CanRent(20, true, true);    // returns false
```

> Instructor note: the English mixes "and" and "or", so the grouping is the skill being tested, and each example knocks out one wrong grouping. Hidden test: `CanRent(30, false, true)` returns false, which catches a license check that only applies under 25.

## 1.1 Formula

### 1.1-A CelsiusToFahrenheit

Write a method `CelsiusToFahrenheit` that takes a Celsius temperature as a double and returns it in Fahrenheit, using F = C * 9 / 5 + 32.

```
CelsiusToFahrenheit(0);     // returns 32.0
CelsiusToFahrenheit(100);   // returns 212.0
CelsiusToFahrenheit(-40);   // returns -40.0
CelsiusToFahrenheit(37);    // returns 98.6 (within 0.001)
```

> Instructor note: written as `(9 / 5) * c + 32`, the formula uses integer division and returns `c + 32`. Every example except 0 catches that.

### 1.1-B Hypotenuse

Write a method `Hypotenuse` that takes the two shorter sides of a right triangle, as doubles, and returns the length of the longest side.

```
Hypotenuse(3, 4);    // returns 5.0
Hypotenuse(5, 12);   // returns 13.0
Hypotenuse(1, 1);    // returns 1.414 (within 0.001)
```

> Instructor note: `Math.Sqrt(a * a + b * b)`. `DistanceTo` reuses it.

### 1.1-C RingArea

Write a method `RingArea` that takes two doubles, `outer` and `inner`, the outer and inner radii of a flat ring, and returns the ring's area. The area is `Math.PI` times the difference between the square of `outer` and the square of `inner`.

You may assume `0 <= inner` and `inner <= outer`.

```
RingArea(2, 1);   // returns 9.425 (within 0.001)
RingArea(3, 0);   // returns 28.274 (within 0.001)
RingArea(1, 1);   // returns 0.0
```

> Instructor note: the common mistake is squaring the difference, `Math.PI * (outer - inner) * (outer - inner)`, which gives about 3.14 for the first example.

## 1.2a One variable over ranges

### 1.2a-A TicketPrice

Write a method `TicketPrice` that takes an age and returns the ticket price as an integer. Children under 3 get in free. Ages 3 to 12 pay 8, ages 13 to 64 pay 15, and ages 65 and over pay 10.

You may assume `age >= 0`.

```
TicketPrice(2);    // returns 0
TicketPrice(3);    // returns 8
TicketPrice(13);   // returns 15
TicketPrice(65);   // returns 10
```

> Instructor note: each example sits just inside a range's lower edge. Hidden tests: `TicketPrice(12)` returns 8 and `TicketPrice(64)` returns 15, so there's a test on each side of every boundary.

### 1.2a-B ShippingCost

Write a method `ShippingCost` that takes a package's weight in grams and returns the cost to ship it. Up to and including 500 grams costs 5, up to and including 2000 grams costs 9, and anything heavier costs 15.

You may assume `grams > 0`.

```
ShippingCost(500);    // returns 5
ShippingCost(501);    // returns 9
ShippingCost(2000);   // returns 9
ShippingCost(2001);   // returns 15
```

> Instructor note: "up to" means inclusive, and the prose now says so. Hidden test: `ShippingCost(1)` returns 5.

### 1.2a-C IsLeapYear

Write a method `IsLeapYear` that takes a year and returns true if it's a leap year, and false otherwise. A year is a leap year if it's divisible by 4, except that years divisible by 100 are not, unless they are also divisible by 400.

```
IsLeapYear(2024);   // returns true
IsLeapYear(2023);   // returns false
IsLeapYear(1900);   // returns false
IsLeapYear(2000);   // returns true
```

> Instructor note: the condition-ordering problem in its standard form. An if-chain has to test 400 before 100 before 4, and students who check 4 first get 1900 wrong. 10.1-C reuses it.

## 1.2b Decision table over several variables

### 1.2b-A DoorAction

Write a method `DoorAction` that takes two true/false values, `hasKey` and `locked`, and returns a string. If the door isn't locked, it returns "Walk in". If it's locked and you have the key, it returns "Unlock". If it's locked and you have no key, it returns "Knock".

```
DoorAction(false, false);   // returns "Walk in"
DoorAction(true, false);    // returns "Walk in"
DoorAction(true, true);     // returns "Unlock"
DoorAction(false, true);    // returns "Knock"
```

> Instructor note: the expected form is a tuple switch, `(hasKey, locked) switch { ... }`. The first two rows collapse into one arm with a discard, `(_, false)`.

### 1.2b-B Winner

Write a method `Winner` that takes two strings, player A's pick and player B's pick in rock-paper-scissors, and returns "A" if A wins, "B" if B wins, and "Tie" if they pick the same. Rock beats scissors, scissors beats paper, and paper beats rock.

You may assume each pick is "rock", "paper" or "scissors".

```
Winner("rock", "scissors");    // returns "A"
Winner("rock", "paper");       // returns "B"
Winner("scissors", "paper");   // returns "A"
Winner("paper", "paper");      // returns "Tie"
```

> Instructor note: nine cases collapse to three arms: the tie, the three ways A wins, and everything else. Seeing that collapse is the point. Hidden test: `Winner("paper", "rock")` returns "A".

### 1.2b-C Quadrant

Write a method `Quadrant` that takes two integers, `x` and `y`, and returns which quadrant the point (x, y) is in: 1 for top right, 2 for top left, 3 for bottom left and 4 for bottom right. A point on either axis returns 0.

```
Quadrant(3, 4);     // returns 1
Quadrant(-3, 4);    // returns 2
Quadrant(-3, -4);   // returns 3
Quadrant(0, 5);     // returns 0
```

> Instructor note: the axis case catches `>=` comparisons, which would put (0, 5) in quadrant 1. Hidden tests: `Quadrant(3, -4)` returns 4 and `Quadrant(2, 0)` returns 0.

## 1.3a Accumulate over a range

### 1.3a-A SumOfSquaresTo

Write a method `SumOfSquaresTo` that takes an integer `n` and returns `1 * 1 + 2 * 2 + … + n * n`. When `n` is 0 it returns 0.

You may assume `n >= 0`.

```
SumOfSquaresTo(3);   // returns 14
SumOfSquaresTo(1);   // returns 1
SumOfSquaresTo(0);   // returns 0
```

> Instructor note: the 3 catches a loop that stops at `i < n` and returns 5.

### 1.3a-B SumOddsBetween

Write a method `SumOddsBetween` that takes two integers, `a` and `b`, and returns the sum of the odd numbers from `a` to `b`, inclusive.

You may assume `a <= b`.

```
SumOddsBetween(1, 9);   // returns 25
SumOddsBetween(2, 8);   // returns 15
SumOddsBetween(5, 5);   // returns 5
SumOddsBetween(4, 4);   // returns 0
```

> Instructor note: `(2, 8)` catches a loop that starts at `a` and steps by 2 without checking whether `a` is odd, which sums 2 + 4 + 6 + 8. Hidden test: `SumOddsBetween(-3, 1)` returns -3, which catches an odd test written as `% 2 == 1`.

### 1.3a-C HarmonicSum

Write a method `HarmonicSum` that takes an integer `n` and returns `1.0 / 1 + 1.0 / 2 + … + 1.0 / n` as a double. When `n` is 0 it returns 0.0.

You may assume `n >= 0`.

```
HarmonicSum(1);   // returns 1.0
HarmonicSum(2);   // returns 1.5
HarmonicSum(4);   // returns 2.083 (within 0.001)
HarmonicSum(0);   // returns 0.0
```

> Instructor note: written as `1 / i`, each term is integer division and is 0 for every i above 1. That version returns 1.0 for any n of 1 or more, so it fails the 2 and the 4. The prose writes `1.0 / n`, so a careful reader is warned.

## 1.3b Quantifier over a range

### 1.3b-A IsPrime

Write a method `IsPrime` that takes an integer `n` and returns true if it's prime, and false otherwise. A number is prime if it's greater than 1 and no value from 2 to `n - 1` divides it evenly.

```
IsPrime(2);    // returns true
IsPrime(13);   // returns true
IsPrime(9);    // returns false
IsPrime(1);    // returns false
```

> Instructor note: the 1 is the vacuous-truth trap from the original `sumPrimes` spec. For 2 the loop runs zero times, which has to come out true. 4.5-B, 12.2-A, K3 and K4 reuse it. Hidden tests: `IsPrime(0)` and `IsPrime(-7)` return false.

### 1.3b-B IsPerfectSquare

Write a method `IsPerfectSquare` that takes an integer `n` and returns true if `n == k * k` for some whole number k, and false otherwise.

You may assume `n >= 0`.

```
IsPerfectSquare(16);   // returns true
IsPerfectSquare(15);   // returns false
IsPerfectSquare(1);    // returns true
IsPerfectSquare(0);    // returns true
```

> Instructor note: the natural loop runs k upward while `k * k <= n`, a range whose end isn't given directly. The 0 catches a loop that starts k at 1.

### 1.3b-C IsCoprime

Write a method `IsCoprime` that takes two integers, `a` and `b`, and returns true if they are coprime, and false otherwise. They are coprime if no value from 2 up to and including the smaller of them divides both evenly.

You may assume `a > 0` and `b > 0`.

```
IsCoprime(8, 15);    // returns true
IsCoprime(12, 18);   // returns false
IsCoprime(7, 7);     // returns false
IsCoprime(1, 7);     // returns true
```

> Instructor note: `(7, 7)` catches a range that stops one short of the smaller value.

## 1.3c Count over a range

### 1.3c-A CountDivisors

Write a method `CountDivisors` that takes an integer `n` and returns how many values from 1 to `n`, inclusive, divide `n` evenly.

You may assume `n >= 1`.

```
CountDivisors(12);   // returns 6
CountDivisors(7);    // returns 2
CountDivisors(1);    // returns 1
```

> Instructor note: both ends of the range count, so the 1 and the 7 catch an exclusive bound at either end.

### 1.3c-B CountMultiplesInRange

Write a method `CountMultiplesInRange` that takes three integers, `a`, `b` and `d`, and returns how many values from `a` to `b`, inclusive, are multiples of `d`.

You may assume `d > 0` and `a <= b`.

```
CountMultiplesInRange(1, 20, 6);   // returns 3
CountMultiplesInRange(7, 7, 7);    // returns 1
CountMultiplesInRange(1, 5, 6);    // returns 0
```

> Instructor note: a loop works, and so does a formula. Asking for both is a good "solve it two ways" follow-up.

### 1.3c-C CountWithRemainder

Write a method `CountWithRemainder` that takes four integers, `a`, `b`, `d` and `r`, and returns how many values from `a` to `b`, inclusive, leave remainder `r` when divided by `d`.

You may assume `d > 0`, `0 <= r`, `r < d`, `0 <= a` and `a <= b`.

```
CountWithRemainder(1, 10, 3, 1);   // returns 4
CountWithRemainder(2, 6, 4, 3);    // returns 1
CountWithRemainder(5, 5, 2, 1);    // returns 1
```

> Instructor note: the spec keeps `a` from being negative on purpose, because C#'s `%` gives negative remainders for negative numbers. That makes a good "find the gap in this spec" follow-up.

## 1.4a Digits

> Instructor note for 1.4a: all three problems allow n = 0, where a `while (n > 0)` loop runs zero times. The answer still has to come out right, which it does here but not for `CountDigits`.

### 1.4a-A LargestDigit

Write a method `LargestDigit` that takes an integer `n` and returns its largest digit.

You may assume `n >= 0`.

```
LargestDigit(3829);   // returns 9
LargestDigit(1000);   // returns 1
LargestDigit(7);      // returns 7
LargestDigit(0);      // returns 0
```

> Instructor note: 2.2's select-best with digits in place of array elements. It's a good bridge problem to place right after branch 2.

### 1.4a-B ReverseNumber

Write a method `ReverseNumber` that takes an integer `n` and returns `n` with its digits in reverse order. Leading zeros in the result are dropped.

You may assume `n >= 0`.

```
ReverseNumber(1234);   // returns 4321
ReverseNumber(1200);   // returns 21
ReverseNumber(7);      // returns 7
ReverseNumber(0);      // returns 0
```

> Instructor note: the accumulator update is `result = result * 10 + digit`. The 1200 shows students that the zeros vanish, which they usually don't predict.

### 1.4a-C IsPalindromeNumber

Write a method `IsPalindromeNumber` that takes an integer `n` and returns true if its digits read the same forward and backward, and false otherwise.

You may assume `n >= 0`.

Structure: use `ReverseNumber`.

```
IsPalindromeNumber(12321);   // returns true
IsPalindromeNumber(1221);    // returns true
IsPalindromeNumber(10);      // returns false
IsPalindromeNumber(0);       // returns true
```

> Instructor note: a first taste of the nested-helper composition. The 10 checks that `ReverseNumber`'s dropped zero makes the comparison fail.

## 1.4b Mixed units

### 1.4b-A FormatDuration

Write a method `FormatDuration` that takes a number of seconds and returns it as hours, minutes and seconds, in the form `2h 5m 9s`.

You may assume `seconds >= 0`.

```
FormatDuration(7509);   // returns "2h 5m 9s"
FormatDuration(3600);   // returns "1h 0m 0s"
FormatDuration(59);     // returns "0h 0m 59s"
```

> Instructor note: the minutes come from `seconds % 3600 / 60`. Students who write `seconds / 60` get 125 minutes for the first example.

### 1.4b-B CoinCount

Write a method `CoinCount` that takes a number of cents and returns the fewest coins that make it, using quarters (25), dimes (10), nickels (5) and pennies (1).

You may assume `cents >= 0`.

```
CoinCount(41);   // returns 4
CoinCount(99);   // returns 9
CoinCount(30);   // returns 2
CoinCount(0);    // returns 0
```

> Instructor note: taking the largest coin first gives the fewest coins for US coins. Asking why it works here, and finding coin values where it doesn't (1, 3 and 4 for 6 cents), makes a good extension.

### 1.4b-C AddMinutes

Write a method `AddMinutes` that takes a time of day and a number of minutes, and returns the time that many minutes later, wrapping past midnight. Times are integers in 24-hour hhmm form, so 9:30 is 930 and 23:50 is 2350.

You may assume the time is valid and `minutes >= 0`.

```
AddMinutes(930, 45);    // returns 1015
AddMinutes(2350, 20);   // returns 10
AddMinutes(0, 1440);    // returns 0
```

> Instructor note: two radixes are involved, base 100 for the encoding and 60 and 24 for the clock. The clean plan converts to minutes since midnight, adds, takes `% 1440`, and converts back. Adding 45 directly to 930 gives 975, which isn't a valid time.

## 1.5 Condition-driven loops

### 1.5-A CollatzSteps

Write a method `CollatzSteps` that takes an integer `n` and returns how many steps it takes to reach 1. Each step halves the number if it's even, and triples it and adds 1 if it's odd.

You may assume `n >= 1`.

```
CollatzSteps(6);   // returns 8
CollatzSteps(7);   // returns 16
CollatzSteps(1);   // returns 0
```

> Instructor note: the 1 catches a do-while that takes one step before checking. 12.2-C reuses it.

### 1.5-B Gcd

Write a method `Gcd` that takes two integers, `a` and `b`, and returns their greatest common divisor. Use Euclid's rule: replace (a, b) with (b, a % b) until b is 0, and the answer is a.

You may assume neither is negative and they aren't both 0.

```
Gcd(48, 18);   // returns 6
Gcd(17, 5);    // returns 1
Gcd(9, 0);     // returns 9
Gcd(0, 9);     // returns 9
```

> Instructor note: the rule is given directly, so this is the direct-instruction spec level. The real task is updating two variables at once with a temporary. `(0, 9)` checks that the first step swaps them. 14.2-A reuses it.

### 1.5-C YearsToDouble

Write a method `YearsToDouble` that takes a double `ratePercent` and returns how many whole years it takes money growing by `ratePercent` percent a year, compounded, to at least double.

You may assume `ratePercent > 0`.

```
YearsToDouble(100);   // returns 1
YearsToDouble(50);    // returns 2
YearsToDouble(10);    // returns 8
```

> Instructor note: no starting amount is given, so students have to realize they can start at 1.0. If the parameter were an int, `ratePercent / 100` would truncate to 0 for any rate under 100 and the loop would never end, which is why it's a double.

## 1.6 Recursive numeric definitions

> Instructor note for 1.6: each spec gives a piecewise definition, the spec form this leaf adds, and the task is translating it case for case. Reissue any of them with "Restriction: use a loop." for the "both ways" follow-up.

### 1.6-A Fib

Write a method `Fib` that takes an integer `n` and returns the nth Fibonacci number, defined by this function:

```latex
\mathrm{fib}(n) = \begin{cases} 0 & \text{if } n = 0 \\ 1 & \text{if } n = 1 \\ \mathrm{fib}(n-1) + \mathrm{fib}(n-2) & \text{if } n \ge 2 \end{cases}
```

You may assume `n >= 0`.

Restriction: use recursion.

```
Fib(0);   // returns 0
Fib(1);   // returns 1
Fib(7);   // returns 13
```

> Instructor note: leaving out either base case makes the recursion run past 0 and never stop. The definition is a piecewise function on purpose: each case becomes a base case or the recursive call, and students do that translation themselves.

### 1.6-B GcdRecursive

Write a method `GcdRecursive` that takes two integers, `a` and `b`, and returns their greatest common divisor, defined by this function:

```latex
\gcd(a, b) = \begin{cases} a & \text{if } b = 0 \\ \gcd(b,\ a \bmod b) & \text{if } b > 0 \end{cases}
```

You may assume neither is negative and they aren't both 0.

Restriction: use recursion.

```
GcdRecursive(48, 18);   // returns 6
GcdRecursive(17, 5);    // returns 1
GcdRecursive(9, 0);     // returns 9
GcdRecursive(0, 9);     // returns 9
```

> Instructor note: 1.5-B again. It's tail-recursive, so turning one into the other is the book's tail-recursion-to-loop exercise. The definition writes mod, so students also translate it to %.

### 1.6-C Choose

Write a method `Choose` that takes two integers, `n` and `k`, and returns the binomial coefficient "n choose k", defined by this function:

```latex
\binom{n}{k} = \begin{cases} 1 & \text{if } k = 0 \text{ or } k = n \\ \binom{n-1}{k-1} + \binom{n-1}{k} & \text{if } 0 < k < n \end{cases}
```

You may assume `0 <= k` and `k <= n`.

Restriction: use recursion.

```
Choose(4, 2);   // returns 6
Choose(6, 3);   // returns 20
Choose(5, 0);   // returns 1
Choose(5, 5);   // returns 1
```

> Instructor note: two base cases and two recursive calls, so the call tree branches. Tracing `Choose(4, 2)` by hand shows the same calls repeating, which sets up a later talk about cost. The binomial notation is part of the reading: the method's two parameters are the top and bottom of the brackets.

## Composites

These are listed from least to most intertwined. K6 reaches into branches 7 and 2, so place it after tally arrays.

| Problem | Leaves | Interaction | The subtle point |
| --- | --- | --- | --- |
| K1 MatineePrice | 1.2a → 1.1 | Pipeline with a guard | The discount applies after the age lookup and can't go below 0 |
| K2 IsPerfect | 1.3a, compared with n | Parameterized | Proper divisors leave out n itself |
| K3 CountPrimesUpTo | 1.3b inside 1.3c | Nested | The helper's range depends on the outer loop variable |
| K4 NextPrime | 1.3b inside 1.5 | Nested | "Next" means strictly greater, so the search starts at n + 1 |
| K5 DigitalRoot | 1.4a inside 1.5 | Nested | Repeat while n >= 10, not while n > 0 |
| K6 MostFrequentDigit | 1.4a + 7.1 + 2.2 | Merged | n = 0 has one digit, but the digit loop never runs |

### K1 MatineePrice

Write a method `MatineePrice` that takes an age and a true/false value `matinee`, and returns the ticket price. The regular price is 0 for ages under 3, 8 for ages 3 to 12, 15 for ages 13 to 64, and 10 for ages 65 and up. At a matinee every ticket costs 3 less, but never less than 0.

You may assume `age >= 0`.

Structure: use `TicketPrice`.

```
MatineePrice(30, false);   // returns 15
MatineePrice(10, true);    // returns 5
MatineePrice(70, true);    // returns 7
MatineePrice(2, true);     // returns 0
```

> Instructor note: calling `TicketPrice` and then adjusting is the intended design. Rewriting the whole range chain for matinees gives eight branches and usually a mistake in one of them.

### K2 IsPerfect

Write a method `IsPerfect` that takes an integer `n` and returns true if `n` equals the sum of its divisors smaller than itself, and false otherwise.

You may assume `n >= 1`.

```
IsPerfect(6);    // returns true
IsPerfect(28);   // returns true
IsPerfect(12);   // returns false
IsPerfect(1);    // returns false
```

> Instructor note: including n itself in the sum makes every answer false. 1 has no smaller divisors, so its sum is 0. 12.2-B reuses it.

### K3 CountPrimesUpTo

Write a method `CountPrimesUpTo` that takes an integer `n` and returns how many primes are less than or equal to `n`.

Structure: use `IsPrime`.

```
CountPrimesUpTo(10);   // returns 4
CountPrimesUpTo(2);    // returns 1
CountPrimesUpTo(1);    // returns 0
```

> Instructor note: with the helper this is short. Reissue it with "Restriction: one method, with nested loops." for the merged form, and comparing the two shows why the helper is worth having. 4.5-B uses it as its first pass.

### K4 NextPrime

Write a method `NextPrime` that takes an integer `n` and returns the smallest prime strictly greater than `n`.

Structure: use `IsPrime`.

```
NextPrime(7);    // returns 11
NextPrime(13);   // returns 17
NextPrime(1);    // returns 2
NextPrime(0);    // returns 2
```

> Instructor note: the outer loop has no fixed end, and its stopping condition is a call to the helper. Starting at n returns 7 and 13 for the first two examples.

### K5 DigitalRoot

Write a method `DigitalRoot` that takes an integer `n`, adds up its digits, then adds up the digits of the result, and repeats until one digit remains. It returns that digit.

You may assume `n >= 0`.

Structure: put the digit sum in a helper method `DigitSum` that takes an integer and returns an integer.

```
DigitalRoot(9875);   // returns 2
DigitalRoot(7);      // returns 7
DigitalRoot(0);      // returns 0
```

> Instructor note: 9 + 8 + 7 + 5 = 29, then 2 + 9 = 11, then 1 + 1 = 2. The inner loop is 1.4a's digit sum and the outer loop is 1.5, and the helper keeps them apart.

### K6 MostFrequentDigit

Write a method `MostFrequentDigit` that takes an integer `n` and returns the digit that appears most often in it. If several tie, it returns the smallest of them.

You may assume `n >= 0`.

```
MostFrequentDigit(1223334);   // returns 3
MostFrequentDigit(1122);      // returns 1
MostFrequentDigit(0);         // returns 0
```

> Instructor note: the plan is a tally `int[10]` filled by peeling digits, then 2.2-B's index of the best, scanning upward so the smallest digit wins a tie. A `while (n > 0)` loop never counts the single digit of 0. The tie rule happens to give the right answer anyway, so ask students to explain why their code returns 0.
