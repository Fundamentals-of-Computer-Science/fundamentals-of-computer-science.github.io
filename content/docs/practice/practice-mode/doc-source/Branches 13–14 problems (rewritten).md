# Branches 13–14 problems, rewritten with the checklist

## What changed

Every problem from the original Branches 13–14 tab is here, rewritten with the checklist and the decisions from the branch 2 and branch 15 reviews. Four things are specific to this branch, and each is handled one way here so you can judge it:

- Prose says what the program asks for and prints, and the transcript fixes the exact text. The prose doesn't repeat prompt strings.

- A required helper method, or a required reuse of earlier work, goes on a "Structure:" line. "Restriction:" is kept for tool rules such as "use a while loop" or "use recursion". (Decided in review.)

- Problems use only tools the book has already taught. Where a problem needs a new one (`double.Parse`, `int.TryParse`), the instructor note names it as a prerequisite, and the book teaches it first. (Decided in review; the draft's "New tool:" lines are gone.)

- Output that reports a count uses a labeled format ("Scores: 2"), which avoids the "1 scores" plural problem.

## Notation for students

A transcript shows a console session. Text in [brackets] is what the user types, and the user presses Enter after it. Everything else is printed by your program and must match exactly. When typing follows a prompt on the same line, as in `Age: [25]`, the prompt is printed with `Console.Write`, so no line break comes after it.

Examples for classes are code with comments, read top to bottom. A comment after a call says what it returns and how the object changed, as in `a.Withdraw(30);   // returns true, a.Balance is now 70`. When a method reads input and returns a value, the call comes first with a comment giving the result, and the console session follows it.

Each problem names the method or class you write and says what it takes and returns. You write the headers yourself. Methods in 13 are `static` methods that `Main` can call.

A "Structure:" line names a helper method or earlier piece of work that your solution must use. A "Restriction:" line limits which tools you may use.

## 13.1 Read and parse one value

### 13.1-A AgeInTen

Write a method `AgeInTen` that takes no arguments and returns nothing. It asks for the user's age, then prints how old the user will be in ten years.

You may assume the user types a whole number.

```
Age: [25]
In ten years you will be 35.
```

```
Age: [0]
In ten years you will be 10.
```

> Instructor note: forgetting `int.Parse` and printing `"..." + age + 10` gives "2510".

### 13.1-B SumOfTwo

Write a method `SumOfTwo` that takes no arguments and returns nothing. It asks for two whole numbers and prints their sum.

You may assume the user types whole numbers.

```
First: [4]
Second: [9]
Sum: 13
```

```
First: [-4]
Second: [4]
Sum: 0
```

> Instructor note: a warm-up. The second transcript checks that negative input parses.

### 13.1-C CelsiusInput

Write a method `CelsiusInput` that takes no arguments and returns nothing. It asks for a Celsius temperature, which may have a decimal part, and prints it in Fahrenheit.

Structure: do the conversion with 1.1-A's `CelsiusToFahrenheit`.

```
Celsius: [37.5]
Fahrenheit: 99.5
```

```
Celsius: [100]
Fahrenheit: 212
```

> Instructor note: C# prints the double 212.0 as "212", which surprises students. Saying so up front avoids a confused office hour.
> Prerequisite: `double.Parse`, taught before this problem.

## 13.2 Validation loop

### 13.2-A ReadIntInRange

Write a method `ReadIntInRange` that takes a prompt string and two integers, `lo` and `hi`, and returns an integer. It prints the prompt and reads a whole number. While the number is below `lo` or above `hi`, it prints a message naming the range and asks again. It returns the first number in range.

You may assume the user always types a whole number, and that `lo <= hi`.

Structure: put the range check in a helper method `IsInRange` that takes three integers and returns `true` or `false`.

```
int n = ReadIntInRange("Pick 1-10: ", 1, 10);   // n is 7 after this session:
Pick 1-10: [0]
Must be between 1 and 10.
Pick 1-10: [11]
Must be between 1 and 10.
Pick 1-10: [7]
```

> Instructor note: this is the book's loop-until-valid pattern, made reusable. `IsInRange` gets `Debug.Assert` tests, and the loop doesn't need any. Hidden transcript: `[10]` on the first try returns 10, which checks the inclusive bound.

### 13.2-B ReadYesNo

Write a method `ReadYesNo` that takes a prompt string and returns `true` or `false`. It prints the prompt and reads a line. It returns `true` for "yes" and `false` for "no". For any other answer it prints a message and asks again. Answers must match exactly, in lowercase.

```
bool more = ReadYesNo("Continue? ");   // more is false after this session:
Continue? [maybe]
Please answer yes or no.
Continue? [no]
```

```
bool more = ReadYesNo("Continue? ");   // more is true after this session:
Continue? [yes]
```

> Instructor note: the loop condition joins two comparisons with `&&`, and students often write `||` and loop forever. Hidden transcript: `[YES]` is rejected, which checks the exact-match rule.

### 13.2-C ReadPositiveInt

Write a method `ReadPositiveInt` that takes a prompt string and returns an integer greater than 0. It prints the prompt and reads a line. If the line isn't a whole number, it prints one message. If it's a whole number but not positive, it prints a different message. In both cases it asks again.

```
int q = ReadPositiveInt("Quantity: ");   // q is 12 after this session:
Quantity: [abc]
That isn't a number.
Quantity: [-4]
Must be positive.
Quantity: [12]
```

> Instructor note: this is students' first `out` parameter, which 14.4-B builds on. Hidden transcript: `[0]` gets "Must be positive."
> Prerequisite: `int.TryParse(text, out int value)`, taught before this problem.

## 13.3 Sentinel and until-done loops

### 13.3-A Rainfall

Write a method `Rainfall` that takes no arguments and returns nothing. It reads daily rainfall readings, one whole number per line with no prompt, until the user types 99999. Negative readings are sensor errors and are skipped. It then prints the average of the other readings, including any fraction, or a message if there were none. The 99999 is not a reading.

You may assume every line is a whole number.

Structure: put the skip test in a helper method `IsValidReading` that takes an integer and returns `true` or `false`.

```
[5]
[-3]
[10]
[99999]
Average: 7.5
```

```
[-1]
[99999]
No data
```

> Instructor note: this is Soloway's problem with its six goals. The usual failures are adding 99999 to the sum, integer division (which prints 7), and dividing by a zero count. The second transcript covers the last one. As a leaf, it states "including any fraction" outright.

### 13.3-B ScoresUntilBlank

Write a method `ScoresUntilBlank` that takes no arguments and returns nothing. It reads scores, one whole number per line with no prompt, until the user enters an empty line. It then prints how many scores were entered and the highest one, or a message if there were none.

You may assume every non-empty line is a whole number.

```
[80]
[95]
[70]
[]
Scores: 3, highest: 95
```

```
[]
No scores
```

> Instructor note: the empty check has to come before `int.Parse`, which throws on an empty string. Hidden transcript: `[-5]`, `[]` prints "Scores: 1, highest: -5", which catches a highest that starts at 0.

### 13.3-C ShoppingTotal

Write a method `ShoppingTotal` that takes no arguments and returns nothing. It asks for item prices, which may have a decimal part, until the user types "done". It then prints the total.

You may assume every line other than "done" is a number.

```
Price: [2.50]
Price: [1.25]
Price: [done]
Total: 3.75
```

```
Price: [done]
Total: 0
```

> Instructor note: the word has to be checked before parsing. The prompt appears on every read, including the last, so it goes at the top of the loop body.

## 13.4 Menu and command loops

### 13.4-A CounterMenu

Write a method `CounterMenu` that takes no arguments and returns nothing. It keeps a count that starts at 0, and it repeatedly prompts for a command:

- "inc" adds 1 to the count.

- "dec" subtracts 1.

- "show" prints the count.

- "quit" prints a goodbye and ends the method.

- Anything else prints a message and changes nothing.

```
> [inc]
> [inc]
> [show]
2
> [dec]
> [oops]
Unknown command
> [show]
1
> [quit]
Bye
```

> Instructor note: this is loop, read, dispatch, with one piece of state. A switch on the command with a discard arm is the natural form.

### 13.4-B CalculatorMenu

Write a method `CalculatorMenu` that takes no arguments and returns nothing. It prints a menu once, then repeatedly asks for a choice. Choice 1 asks for two whole numbers and prints their sum, choice 2 does the same for their product, and choice 0 ends the method.

You may assume the numbers are whole numbers.

Structure: read the choice with 13.2-A's `ReadIntInRange`.

```
1) Add  2) Multiply  0) Quit
Choice: [1]
a: [3]
b: [4]
7
Choice: [5]
Must be between 0 and 2.
Choice: [2]
a: [5]
b: [6]
30
Choice: [0]
```

> Instructor note: the invalid choice is handled entirely by the reused method, which is the point of the Structure line.

### 13.4-C ConverterMenu

Write a method `ConverterMenu` that takes no arguments and returns nothing. It repeatedly asks for a command:

- "c" asks for a Celsius value and prints it in Fahrenheit.

- "f" asks for a Fahrenheit value and prints it in Celsius, using C = (F - 32) * 5 / 9.

- "q" ends the method.

- Anything else prints a message.

Values may have a decimal part.

```
Command: [c]
Value: [100]
212
Command: [f]
Value: [32]
0
Command: [x]
Unknown command
Command: [q]
```

> Instructor note: the inverse formula is given, so the work is the menu. Students who reorder the formula as `5 / 9 * (F - 32)` get 0 for every "f" conversion, because `5 / 9` is integer division. The given order avoids that, and asking why makes a good follow-up.

## 13.5 Formatted and pattern output

### 13.5-A Triangle

Write a method `Triangle` that takes an integer, `n`, and returns nothing. It prints `n` rows of stars, where row i (counting from 1) has i stars.

Structure: build each row with a helper method `Row` that takes an integer and returns a string of that many stars.

```
Triangle(3);
// prints:
// *
// **
// ***
```

```
Triangle(0);   // prints nothing
```

> Instructor note: `Row` is testable with `Debug.Assert`, and `Triangle` is a two-line loop around it.

### 13.5-B TimesTable

Write a method `TimesTable` that takes an integer, `n`, and returns nothing. It prints an n-by-n multiplication table. Values in a row are separated by one tab character, with no tab at the end of a row.

Structure: build each row with a helper method `TableRow` that takes two integers, the row number and `n`, and returns the row as a string.

```
TimesTable(3);
// prints, with a tab between values:
// 1	2	3
// 2	4	6
// 3	6	9
```

> Instructor note: the no-trailing-tab rule is the separator problem from 15.7-C and 17.5-B.

### 13.5-C HollowBox

Write a method `HollowBox` that takes two integers, `width` and `height`, and returns nothing. It prints a rectangle made of `#` characters, with spaces inside.

You may assume `width` and `height` are both at least 2.

Structure: build each row with a helper method `BoxRow` that takes three integers (the row number, `width` and `height`) and returns the row as a string.

```
HollowBox(4, 3);
// prints:
// ####
// #  #
// ####
```

```
HollowBox(2, 2);
// prints:
// ##
// ##
```

> Instructor note: each position is a 1.0 decision: print `#` if it's in the first or last row or column. The 2 × 2 box has no inside at all.

## 14.1 Mutator with a guard

In these classes, fields are private and the values in state sequences are read-only properties, as in chapter 4.2.

### 14.1-A BankAccount.Withdraw

Write a class `BankAccount` with these members:

- A constructor that takes an integer starting balance.

- `Balance`, a read-only property holding the current balance as an integer.

- `Withdraw` takes an integer `amount` and returns `true` or `false`. It succeeds only if `amount` is greater than 0 and no more than the balance, and then subtracts it. When it fails, the balance doesn't change.

```
BankAccount a = new BankAccount(100);
a.Withdraw(30);    // returns true, a.Balance is now 70
a.Withdraw(100);   // returns false, a.Balance is still 70
a.Withdraw(-5);    // returns false, a.Balance is still 70
a.Withdraw(70);    // returns true, a.Balance is now 0
```

> Instructor note: the last call checks that withdrawing exactly the balance is allowed. The -5 catches a guard that only checks the upper limit, since subtracting -5 would add money.

### 14.1-B Roster.AddStudent

Write a class `Roster` that stores names in a private `string[]`, with these members:

- A constructor that takes an integer `capacity`: the most names the roster can hold.

- `Count`, a read-only property holding how many names it holds.

- `AddStudent` takes a string `name` and returns `true` if it added the name. It returns `false`, and adds nothing, if the roster is full or already holds that exact name.

```
Roster r = new Roster(2);
r.AddStudent("Ana");   // returns true, r.Count is now 1
r.AddStudent("Ana");   // returns false, r.Count is still 1
r.AddStudent("Ben");   // returns true, r.Count is now 2
r.AddStudent("Cy");    // returns false, r.Count is still 2
```

> Instructor note: the duplicate check should search only the first `Count` slots. Searching the whole array works with `==`, but `names[i].Equals(name)` crashes on an empty slot.

### 14.1-C Thermostat

Write a class `Thermostat` with these members:

- A constructor that takes an integer starting target.

- `Target`, a read-only property.

- `Raise` takes nothing and returns nothing. It adds 1 to the target, unless the target is already 30.

- `Lower` takes nothing and returns nothing. It subtracts 1, unless the target is already 10.

You may assume the starting target is from 10 to 30.

```
Thermostat t = new Thermostat(29);
t.Raise();   // t.Target is now 30
t.Raise();   // t.Target is still 30
t.Lower();   // t.Target is now 29

Thermostat u = new Thermostat(10);
u.Lower();   // u.Target is still 10
```

> Instructor note: this guard clamps where 14.1-A refuses. Asking which behavior suits a thermostat and which suits a bank is a good two-minute discussion.

## 14.2 Constructor that sets up an invariant

### 14.2-A Fraction

Write a class `Fraction` with these members:

- A constructor that takes two integers, a numerator and a denominator.

- `Num` and `Den`, read-only properties. The fraction is stored in lowest terms, with a positive denominator.

The denominator must not be 0.

Structure: reduce with 1.5-B's `Gcd`.

```
Fraction f = new Fraction(2, 4);    // f.Num is 1, f.Den is 2
Fraction g = new Fraction(3, -6);   // g.Num is -1, g.Den is 2
Fraction h = new Fraction(0, 5);    // h.Num is 0, h.Den is 1
new Fraction(1, 0);                 // throws ArgumentException
```

> Instructor note: `Gcd` needs absolute values, and the sign moves to the numerator. Once the invariant holds, comparing fields is a correct equality test, which 17.7-B contrasts.

### 14.2-B Clock

Write a class `Clock` with these members:

- A constructor that takes two integers, hours and minutes. Either may be larger than a clock shows.

- `Hours` (0 to 23) and `Minutes` (0 to 59), read-only properties holding the normalized time of day.

You may assume both arguments are 0 or more.

```
Clock c = new Clock(25, 70);    // c.Hours is 2, c.Minutes is 10
Clock d = new Clock(23, 59);    // d.Hours is 23, d.Minutes is 59
Clock e = new Clock(0, 1440);   // e.Hours is 0, e.Minutes is 0
```

> Instructor note: 25 hours and 70 minutes is 26:10, which wraps to 2:10. Converting to minutes since midnight is the clean plan, as in 1.4b-C.

### 14.2-C Range

Write a class `Range` with these members:

- A constructor that takes two integers, in either order.

- `Lo` and `Hi`, read-only properties, where `Lo` is the smaller and `Hi` the larger.

- `Contains` takes an integer and returns `true` if it's from `Lo` to `Hi` inclusive, and `false` otherwise.

```
Range r = new Range(5, 2);
// r.Lo is 2, r.Hi is 5
r.Contains(5);   // returns true
r.Contains(6);   // returns false
```

> Instructor note: because the constructor guarantees the order, `Contains` needs no special cases. That's the payoff of an invariant, and it's worth saying out loud.

## 14.3 State machine transitions

### 14.3-A TrafficLight

Write a class `TrafficLight` with these members:

- `State`, a read-only property holding "Green", "Yellow" or "Red". A new light is "Green".

- `Next` takes nothing and returns nothing. It moves Green to Yellow, Yellow to Red, and Red to Green.

```
TrafficLight t = new TrafficLight();
// t.State is "Green"
t.Next();   // t.State is now "Yellow"
t.Next();   // t.State is now "Red"
t.Next();   // t.State is now "Green"
```

> Instructor note: a switch expression on the current state gives the next one.

### 14.3-B Door

Write a class `Door` whose `State` is "Closed", "Open" or "Locked". A new door is "Closed". It has four methods, each taking nothing and returning `true` if it changed the state:

- `Open` works only on a closed door.

- `Close` works only on an open door.

- `Lock` works only on a closed door.

- `Unlock` works only on a locked door, and makes it closed.

A method that doesn't apply returns `false` and leaves the state unchanged.

```
Door d = new Door();
d.Lock();     // returns true, d.State is now "Locked"
d.Open();     // returns false, d.State is still "Locked"
d.Unlock();   // returns true, d.State is now "Closed"
d.Open();     // returns true, d.State is now "Open"
d.Lock();     // returns false, d.State is still "Open"
```

> Instructor note: drawing the state diagram first, one arrow per method, makes every guard obvious. Students who skip it usually let `Lock` work on an open door.

### 14.3-C Turnstile

Write a class `Turnstile` with these members:

- `State`, a read-only property holding "Locked" or "Unlocked". A new turnstile is "Locked".

- `Passes` and `Refunds`, read-only integer properties that start at 0.

- `Coin` takes nothing and returns nothing. It unlocks a locked turnstile, and on an unlocked one it adds 1 to `Refunds`.

- `Push` takes nothing and returns nothing. On an unlocked turnstile it adds 1 to `Passes` and locks it, and on a locked one it does nothing.

```
Turnstile t = new Turnstile();
t.Push();   // t.State is still "Locked"; Passes 0, Refunds 0
t.Coin();   // t.State is now "Unlocked"; Passes 0, Refunds 0
t.Coin();   // t.State is still "Unlocked"; Passes 0, Refunds 1
t.Push();   // t.State is now "Locked"; Passes 1, Refunds 1
```

> Instructor note: the four bullets are the four transitions of the classic automata example, so students can check their code against the spec line by line.

## 14.4 Signaling failure

### 14.4-A Withdraw that throws

Write a second version of 14.1-A's `BankAccount` whose `Withdraw` takes an integer `amount` and returns nothing. It subtracts `amount` from the balance.

The amount must be greater than 0 and no more than the balance.

```
BankAccount a = new BankAccount(100);
a.Withdraw(30);    // a.Balance is now 70
a.Withdraw(100);   // throws InvalidOperationException, a.Balance is still 70
a.Withdraw(0);     // throws ArgumentException, a.Balance is still 70
```

> Instructor note: the two exceptions mark two kinds of failure, an impossible request and a bad argument, and the examples are the only place students learn which is which. The follow-up question carries the value: when does a `bool` result suit better than an exception?

### 14.4-B TryParseTime

Write a static method `TryParseTime` that takes a string, `text`, and returns `true` or `false`. It also gives back an integer through an `out` parameter named `minutes`. If `text` has exactly the form "hh:mm", with hours from 00 to 23 and minutes from 00 to 59, it sets `minutes` to the number of minutes since midnight and returns `true`. Otherwise it sets `minutes` to 0 and returns `false`.

```
int m;
TryParseTime("09:30", out m);   // returns true, m is 570
TryParseTime("23:59", out m);   // returns true, m is 1439
TryParseTime("24:00", out m);   // returns false, m is 0
TryParseTime("9:30", out m);    // returns false, m is 0
```

> Instructor note: students write their own `TryParse` in the style of 13.2-C's. The plan checks the length and the colon, splits with `Substring`, calls `int.TryParse` on each part, and checks the ranges. Every failure path must assign `minutes`, because C# requires it. Hidden test: `"ab:cd"` -> false.

### 14.4-C IntStack.TryPop

Add a method `TryPop` to 15.5-A's `IntStack`. It returns `true` or `false`, and gives back an integer through an `out` parameter named `value`. On a non-empty stack it removes the top value, sets `value` to it, and returns `true`. On an empty stack it sets `value` to 0 and returns `false`. It never throws.

```
IntStack s = new IntStack();
int v;
s.TryPop(out v);   // returns false, v is 0
s.Push(4);
s.TryPop(out v);   // returns true, v is 4
s.IsEmpty();       // returns true
```

> Instructor note: the natural implementation checks `IsEmpty` and then calls `Pop`, so the two failure styles coexist in one class.

## 14.5 Two instances interact

### 14.5-A BankAccount.Transfer

Add a method `Transfer` to 14.1-A's `BankAccount`. It takes another `BankAccount`, `other`, and an integer `amount`, and returns `true` or `false`. It moves `amount` from this account to `other`. It returns `false` and changes nothing if `Withdraw` would refuse the amount, or if `other` is this same account.

You may assume `BankAccount` also has a `Deposit` method that adds a positive amount.

Structure: use this account's `Withdraw` and the other account's `Deposit`.

```
BankAccount a = new BankAccount(100);
BankAccount b = new BankAccount(20);
a.Transfer(b, 30);   // returns true, a.Balance is now 70, b.Balance is now 50
b.Transfer(a, 80);   // returns false, a.Balance is still 70, b.Balance is still 50
a.Transfer(a, 10);   // returns false, a.Balance is still 70
```

> Instructor note: the Structure line keeps the guard in one place. The self-transfer check is `other == this`, which is reference equality from 17.7 used on purpose.

### 14.5-B Point.DistanceTo and Midpoint

Write a class `Point` with these members:

- A constructor that takes two doubles, x and y.

- `X` and `Y`, read-only properties.

- `DistanceTo` takes another `Point` and returns the distance between the two points as a double.

- `Midpoint` takes another `Point` and returns a new `Point` halfway between them.

Both original points are left unchanged.

```
new Point(0, 0).DistanceTo(new Point(3, 4));           // returns 5.0
Point m = new Point(2, 4).Midpoint(new Point(4, 8));   // m.X is 3, m.Y is 6
Point n = new Point(1, 1).Midpoint(new Point(2, 2));   // n.X is 1.5, n.Y is 1.5
```

> Instructor note: `DistanceTo` can reuse 1.1-B's `Hypotenuse` with the two coordinate differences.

### 14.5-C Fraction.Plus

Add a method `Plus` to 14.2-A's `Fraction`. It takes another `Fraction` and returns a new `Fraction` holding the sum, in lowest terms. Both original fractions are left unchanged.

Structure: build the result with `Fraction`'s constructor, so it reduces the sum for you.

```
Fraction s = new Fraction(1, 2).Plus(new Fraction(1, 3));    // s.Num is 5, s.Den is 6
Fraction t = new Fraction(1, 4).Plus(new Fraction(1, 4));    // t.Num is 1, t.Den is 2
Fraction u = new Fraction(-1, 2).Plus(new Fraction(1, 2));   // u.Num is 0, u.Den is 1
```

> Instructor note: the method computes `Num * other.Den + other.Num * Den` over `Den * other.Den`. Reading `other`'s private fields inside the class is chapter 4.2's access rule doing useful work.

## 14.6 Encapsulation refactoring

### 14.6-A Counter

This class and this outside code are given:

```
class Counter { public int Count; }

c.Count++;
c.Count = 0;
Console.WriteLine(c.Count);
c.Count = -5;
```

Change `Counter` so `Count` is a read-only property backed by a private field, and add two methods that take nothing and return nothing: `Increment` adds 1, and `Reset` sets the count to 0. Then say which outside lines no longer compile, and rewrite each one that should still be possible.

> Instructor note: lines 1, 2 and 4 break. Lines 1 and 2 become `c.Increment()` and `c.Reset()`. Line 4 has no replacement, which is the point: the class no longer allows a negative count.

### 14.6-B Student grades

Write a class `Student` that keeps its grades private, with these members:

- `AddGrade` takes an integer and returns `true` if it added the grade. It adds only grades from 0 to 100, and returns `false` for anything else.

- `Average`, a read-only property holding the average of the grades as a double, including any fraction. With no grades, it's 0.0.

No member may give outside code a reference to the private grades array.

```
Student s = new Student();
// s.Average is 0.0
s.AddGrade(90);    // returns true
s.AddGrade(150);   // returns false
s.AddGrade(80);    // returns true
// s.Average is now 85.0
```

> Instructor note: the trap is adding a property that returns the private array, which lets callers write `s.Grades[0] = 999` because the array is shared. Returning a copy fixes it, and chapter 3.5's shared-array diagrams explain why. With arrays only, the class needs a capacity and a count, as in 14.1-B.

### 14.6-C Temperature

Write a class `Temperature` with these members:

- A constructor that takes a Celsius temperature as a double.

- `Celsius` and `Fahrenheit`, read-only properties.

- `SetCelsius` takes a double and returns nothing.

`Celsius` and `Fahrenheit` must always agree.

Structure: store only one temperature value. Compute the other.

```
Temperature t = new Temperature(100);
// t.Celsius is 100.0, t.Fahrenheit is 212.0
t.SetCelsius(0);   // t.Celsius is now 0.0, t.Fahrenheit is now 32.0
```

> Instructor note: two stored fields that must agree are an invariant waiting to break, and that's the general lesson.

## Composite programs

The leaves each composite combines, which the practice site reads to decide when a composite can appear in a set:

| Problem | Leaves |
| --- | --- |
| P1 GradeReport | 13.3 + 13.2 + 1.2a + 2.7 |
| P2 GuessingGame | 13.2 + 16.1 |
| P3 Atm | 13.4 + 14.1-A |
| P4 VendingMachine | 14.3 + 14.1 |
| P5 RosterFromInput | 13.3 + 14.1-B |
| P6 Untangle | 14.6 + 13.3 + 2.2-A |

### P1 GradeReport

Write a method `GradeReport` that takes no arguments and returns nothing. It repeatedly asks for a score from 0 to 100 and prints its letter: A for 90 and up, B for 80–89, C for 70–79, D for 60–69, and F below 60. Entering -1 ends the input. It then prints how many scores were entered and their average, or a message if there were none.

Structure: read each score with 13.2-A's `ReadIntInRange`, and put the letter rule in a helper method `LetterFor` that takes an integer and returns a string.

```
Score (-1 to finish): [85]
B
Score (-1 to finish): [105]
Must be between -1 and 100.
Score (-1 to finish): [62]
D
Score (-1 to finish): [-1]
Scores: 2, average: 73.5
```

```
Score (-1 to finish): [-1]
No scores
```

> Instructor note: reading with the range -1 to 100 makes the stop value a valid input, so it can't be validated away. The rejected 105 must not count. The average-with-fraction rule isn't stated here, which is this composite's one deliberate trap: 147 / 2 with ints prints 73.

### P2 GuessingGame

Write a method `Play` that takes an integer, `target`, and returns nothing. It repeatedly asks for a guess from 1 to 100. It answers "Too high" or "Too low" until the guess equals `target`, then reports how many guesses it took.

Structure: read each guess with 13.2-A's `ReadIntInRange`.

```
Play(37);   // runs this session:
Guess: [50]
Too high
Guess: [20]
Too low
Guess: [37]
Correct! Guesses: 3
```

> Instructor note: `Main` picks the target with `Random` and passes it in, which is what makes this transcript testable. Hidden transcript: `[0]` is rejected and not counted, so `Play(5)` with `[0]`, `[5]` reports "Guesses: 1".

### P3 Atm

Write a method `Atm` that takes no arguments and returns nothing. It runs a menu over one `BankAccount` from 14.1-A that starts at 0:

- "d" asks for an amount and deposits it.

- "w" asks for an amount and withdraws it, printing a message if the withdrawal is refused.

- "b" prints the balance.

- "q" ends the method.

- Anything else prints a message.

You may assume amounts are positive whole numbers.

```
Command: [d]
Amount: [50]
Command: [w]
Amount: [80]
Insufficient funds.
Command: [b]
Balance: 50
Command: [z]
Unknown command
Command: [q]
```

> Instructor note: the menu decides what to call and print, and the account decides what's allowed. Students most often blur that line by checking the balance in the menu.

### P4 VendingMachine

Write a class `VendingMachine` with these members:

- `Credit`, a read-only property holding the credit in cents. It starts at 0.

- `Insert` takes an integer number of cents and returns nothing. It adds to the credit.

- `Select` takes an integer price and returns `true` or `false`. If the credit covers the price, it subtracts the price and returns `true`. Otherwise it returns `false` and the credit doesn't change.

- `Refund` takes nothing, returns the credit, and resets it to 0.

```
VendingMachine m = new VendingMachine();
m.Insert(25);   // m.Credit is now 25
m.Select(50);   // returns false, m.Credit is still 25
m.Insert(25);   // m.Credit is now 50
m.Select(50);   // returns true, m.Credit is now 0
m.Insert(10);   // m.Credit is now 10
m.Refund();     // returns 10, m.Credit is now 0
```

> Instructor note: a failed selection keeps the credit, so the machine remembers more than which named state it's in. A P3-style menu over it is a natural extension.

### P5 RosterFromInput

Write a method `RosterFromInput` that takes no arguments and returns nothing. It reads names into a `Roster` with capacity 3 until the user enters an empty line, printing the reason whenever a name is rejected. It then prints the roster as a numbered list.

Structure: use 14.1-B's `Roster`. You may add members to it.

```
Name: [Ana]
Name: [Ben]
Name: [Ana]
Ana is already on the roster.
Name: [Cy]
Name: [Dee]
The roster is full.
Name: []
1. Ana
2. Ben
3. Cy
```

> Instructor note: `AddStudent` returns a bool, which can't say why it refused. Students have to add `Contains` and `IsFull`, or change the return type, which is a real design decision. The "you may add members" line is what makes that decision theirs.

### P6 Untangle

This program is given. It has one bug.

```
int max = 0;
string line = Console.ReadLine();
while (line != "0")
{
    int x = int.Parse(line);
    if (x > max) max = x;
    Console.WriteLine("Max so far: " + max);
    line = Console.ReadLine();
}
```

Move the decision into a pure method that takes the current state and the new value and returns the new maximum. Test that method with `Debug.Assert`, use the tests to find and fix the bug, and keep the loop as input and output only.

```
[-5]
Max so far: -5
[-2]
Max so far: -2
[0]
```

> Instructor note: the original prints "Max so far: 0" twice, which is 2.2-A's start-at-0 bug. The fix needs to know whether a value is the first one, so the pure method takes that as input, for example `UpdateMax(bool isFirst, int max, int x)`. Testing with negatives finds the bug in seconds, which makes the case for this tab's testing strategy.
