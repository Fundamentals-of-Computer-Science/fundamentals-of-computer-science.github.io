---
title: Construct list
draft: true
---

# Construct list

Use the **ID** as the object of a tool objective and in an example’s `tools` list. A construct is something a student can read, evaluate or use in C#. A [plan leaf](../../question-design/background/solution-shape-tree/00-overview.md) describes how to solve a family of problems. For instance, `add-assign` translates one operation, while 2.1 Accumulate explains why a total lives across iterations. A feature pairs a particular template and its translation with one tool. A term, definition or guarantee has its own ledger entry.

**Act** names the [course act](../course-graph/sequence.md) responsible for explaining the form. Earlier examples can supply it with a gloss. **Core** means the act teaches it. **Given** means an author supplies the form, its contract and any assumptions each time it is needed. Only an objective’s `requires` creates a prerequisite. For example, RUN may print a result before EFFECT asks anyone to write a reporting method.

Read `T` and `U` as type slots, `x` and `y` as names or expressions, `…` as space for code. Substitute concrete names and types in a lesson. Translations describe the operation on valid inputs. State boundary behavior separately. The three categories below match the catalog’s Tool record. IDs are stable across renamings. Add a row and review its act before using a new ID. The graph build checks this table against the plan.

## Syntax

| ID | Act | Use | Form | Read it like… |
|---|---|---|---|---|
| bool | BIND | Core | `bool`, `true`, `false` | A truth value has one of these two values. |
| int | BIND | Core | `int`, `42` | Represent a signed whole number in the 32-bit range. |
| double | BIND | Core | `double`, `2.5` | Represent a number in binary floating point. |
| variable | BIND | Core | `T x = e;` | Declare x of type T and store the value of e in it. |
| assign | BIND | Core | `x = e;` | Evaluate e and replace the value in x. |
| string | INPUT | Core | `string`, `"hi"` | Represent a sequence of text as a string. |
| equality | INPUT | Core | `x == y`, `x != y` | Test equality or inequality using the operands’ types. For two strings compare their contents. |
| if | IF | Core | `if (p) { … }` | Run the block when p is true. |
| else | IF | Core | `if (p) { … } else { … }` | Choose the first block if p is true and the other block otherwise. |
| not | LOGIC | Core | `!p` | Reverse a truth value. |
| and | LOGIC | Core | `p && q` | If p is false, yield false. Otherwise evaluate q. |
| or | LOGIC | Core | `p \|\| q` | If p is true, yield true. Otherwise evaluate q. |
| branch-chain | CASE | Core | `if (p) … else if (q) …` | Test q only when p is false. |
| block | SCOPE | Core | `{ … }` | Group statements in a local scope. |
| method | CALL | Core | `static T F(U x) { … }` | Define a method F with parameter x of type U and result type T. |
| call | CALL | Core | `F(e)` | Evaluate the argument and invoke F with its value. |
| return | CALL | Core | `return e;` | Evaluate e, finish this call and give its value to the caller. |
| void | EFFECT | Core | `static void F() { … }` | Define F with no return value. |
| exit | EFFECT | Core | `return;` | Finish this call without a value. |
| concatenate | EFFECT | Core | `"Total " + x` | Join the label and the text representation of x. |
| while | WHILE | Core | `while (p) { … }` | Test p before each pass and stop when it is false. |
| struct | STRUCT | Core | `struct S { … }` | Define a value type S with these members. |
| field | STRUCT | Core | `public T X;`, `s.X` | Declare a public field X of type T, or access X on s. |
| initialize | STRUCT | Core | `new S { X = e }` | Construct S and set X to the value of e. |
| arithmetic | DIV | Core | `+`, `-`, `*`, `-x` | Add, subtract, multiply or negate numbers. |
| integer-division | DIV | Core | `n / d`, `n % d` | For integer operands, take the quotient truncated toward zero or the corresponding remainder. |
| comparison | DIV | Core | `<`, `<=`, `>`, `>=` | Test the indicated order between two numbers. |
| grouping | DIV | Core | `(e)` | Use the value of the grouped expression as one operand. |
| cast | REAL | Core | `(double)n`, `(int)x` | Convert the operand to the named type. A finite in-range double truncates toward zero on conversion to int. |
| real-division | REAL | Core | `x / y` | With a double operand and an int or double partner, use floating-point division. |
| switch-expression | RANGE | Core | `x switch { < 0 => a, _ => b }` | Evaluate x once and use the result expression of the first matching arm. |
| increment | COUNT | Core | `i++;`, `i--;` | Increase or decrease i by one as a statement. |
| add-assign | COUNT | Core | `x += y;` | For int locals, add y to x and store the result in x. |
| compound-update | COUNT | Core | `x -= y;`, `x *= y;` | Subtract y from x or multiply x by y and store the result in x. |
| for | FOR | Core | `for (init; p; step) { … }` | Initialize once, test before each pass and run the step after each completed pass. |
| array | ARR | Core | `T[] a = new T[n];` | Allocate n slots with default values and store the reference in a. |
| array-initializer | ARR | Core | `int[] a = { 2, 4 };` | Allocate an array initialized with these values in order. |
| index | ARR | Core | `a[i]` | Access the slot at zero-based position i. |
| foreach | VISIT | Given | `foreach (T x in a) { … }` | Run the body once per element in array order with x bound to that element. |
| lambda | BEHAV | Core | `x => e` | Supply a function that evaluates e with its argument as x when called. |
| class | CLASS | Core | `class C { … }` | Define a reference type C with these members. |
| constructor | CLASS | Core | `public C(T x) { … }`, `new C(e)` | Define how to initialize C, or create a fresh instance with the given argument. |
| instance | THIS | Core | `c.F(x)`, `this.X` | Call F with c as receiver, or access X on the current receiver. |
| access | HIDE | Core | `private`, `public` | Restrict access to the containing type or allow access wherever the type is accessible. |
| property | HIDE | Core | `public T X { get; private set; }` | Expose a readable property and restrict who can set it. |
| nullable | NODE | Core | `Node?`, `null` | Allow a missing reference and denote that absence. |
| throw | FAIL | Core | `throw new InvalidOperationException();` | End normal execution here by raising an exception. |
| expression-body | SHORT | Core | `T F() => e;` | Define F to return the value of e when called. |
| null-pattern | SHORT | Core | `n is null`, `n is not null` | Test for absence or presence of a reference. |
| generic-type | GEN | Core | `class Node<T>`, `Node<int>` | Define a type with parameter T or select int for that parameter. |
| generic-method | OUT | Core | `List<U> Map<U>(Func<T,U> f)` | Introduce a method type parameter U for the result element type. |

## Library

| ID | Act | Use | Form | Read it like… |
|---|---|---|---|---|
| write | INPUT | Core | `Console.Write(x);` | Display x without appending a newline. |
| read-line | INPUT | Core | `Console.ReadLine()` | Read the next line without its terminator. At end of input the result is null. Supply a line in early examples. |
| write-line | EFFECT | Core | `Console.WriteLine(x);` | Display x and append a newline. |
| string-length | INPUT | Given | `s.Length` | Read the number of UTF-16 code units in s. |
| numeric-bounds | BIND | Given | `int.MinValue`, `int.MaxValue`, `double.MinValue`, `double.MaxValue` | Read the smallest or largest finite value of that type. |
| sqrt | REAL | Given | `Math.Sqrt(x)` | Compute a floating-point square root of a nonnegative number. |
| pi | REAL | Given | `Math.PI` | Use the double approximation of π. |
| parse-int | PARSE | Core | `int.Parse(s)` | Convert text representing an in-range integer. Invalid or out-of-range input can throw. |
| array-length | ARR | Core | `a.Length` | Read the number of slots in a. |
| math-max | BEST | Given | `Math.Max(x, y)` | Return the larger of the two integers. |
| action | BEHAV | Core | `Action<T>` | Represent a callable taking T and returning no value. |
| func | BEHAV | Core | `Func<T,U>` | Represent a callable taking T and returning U. |
| case-conversion | BEHAV | Given | `s.ToUpper()`, `s.ToLower()` | Return a case-converted string under the current culture. |
| compare-text | CRITERION | Given | `string.Compare(s, t)` | Read the sign of the comparison result under the specified ordering convention. |
| equals | EQUAL | Given | `x.Equals(y)` | Ask a non-null receiver whether y is equal under its equality rule. |
| to-string | INFER | Given | `x.ToString()` | Ask a non-null receiver for its text representation. |

## Model

| ID | Act | Use | Form | Read it like… |
|---|---|---|---|---|
| execution | RUN | Core | input → steps → output | Follow statements in execution order, tracking state and observations. |
| failure | RUN | Core | rejected code, failing run, wrong result | Distinguish failure to compile from a run that stops early or produces a wrong answer. |
| value-copy | BIND | Core | `y = x;` | Copy the current value. Later rebinding x leaves y alone. |
| definite-assignment | SCOPE | Core | `T x;` | A local must have been assigned on every path that reaches a read of it. |
| call-frame | CALL | Core | `F(x)` | Each invocation has its own parameters and locals and resumes the caller on return. |
| effect | EFFECT | Core | output versus result | A printed line is visible outside the call. A returned value is available to the calling expression. |
| field-copy | STRUCT | Core | `b = a;` for structs | Copy the value of each field, including any reference value. |
| promotion | REAL | Core | `int + double` | Convert the int operand to double before this operation. |
| precision | REAL | Core | `0.1 + 0.2` | The represented operands and result may be rounded. |
| recursion | RECUR | Core | `F(n - 1)` inside F | Start a separate invocation. The caller retains its pending work. |
| reference | ARR | Core | `b = a;` for arrays | Copy a reference. Both names now reach the same slots. |
| parameter-copy | PARAM | Core | `F(a)` | An ordinary parameter receives a copy of the argument’s value, possibly a shared reference. |
| callback | BEHAV | Core | `F(g)` | Pass the behavior g as a value. The receiving method decides when to invoke it. |
| object-identity | CLASS | Core | `new C()` twice | Two constructions create distinct objects even when their fields agree. |
| reachability | NODE | Core | `node.Next` | Follow a link from a node. The chain ends where the next reference is absent. |
| overload | SHORT | Core | `F(x)`, `F(x,y)` | Select an applicable method using the name and argument list at compile time. |
| type-argument | GEN | Core | `Node<T>` | Use the chosen type consistently wherever T occurs in this constructed type. |
| type-inference | INFER | Core | `Map(f)` | Infer method type arguments from the arguments when the compiler can do so. |

## Scope checks

- `array-length` and `string-length` share a spelling and have different receiver contracts. Use the receiver to decide.
- `Map`, `Filter`, `ForEach`, `Fold` and the custom linked list are student-defined methods and data structures. Record their plans plus the constructs in the implementation. The same rule applies to classifying a seed, a search, a best position or a sort.
- A new spelling of a familiar feature can reuse its ID when the translation and contract still fit. A new contract earns a separate row. A named variable in a particular example never creates a tool.
- The [current outline](../current-book-outline.md#supporting-language-and-library-coverage) leaves standard collections and LINQ as closing connections. Recovery with `try`/`catch`, standalone character work and additional text algorithms are outside this list.
