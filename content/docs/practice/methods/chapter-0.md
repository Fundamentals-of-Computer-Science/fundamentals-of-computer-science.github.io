---
title: "Method practice · Chapter 0 · Inputs and outputs"
draft: true
---

# Chapter 0 · Inputs and outputs

[Chapter 0](../../../ch0/index.md) describes a computation as a change from inputs to an output. These three warm-ups use the chapter's examples of adding numbers, changing text, and comparing numbers. The method headers are supplied. You can read the examples now and write the bodies when you reach methods in Chapter 1.

Read `MoveBy(10, -3) -> 7` as “starting at 10 and moving back 3 gives 7.” In C#, the first argument becomes the parameter named `position`, and the second becomes `change`. In the method body, write `return` followed by the expression for the answer and a semicolon.

### 0.01 — Move along a number line

<!-- practice-index: compute arithmetic -->

`static int MoveBy(int position, int change)`

Return the position reached after the given change. A positive change moves right, a negative change moves left, and zero leaves you in place. Positions can be negative. The result fits in an `int`.

```text
MoveBy(10, -3) -> 7
MoveBy(-2, 5) -> 3
MoveBy(-4, 0) -> -4
```

### 0.02 — Make a shelf label

<!-- practice-index: compute text -->

`static string ShelfLabel(string text)`

Return the text with each lowercase English letter changed to its uppercase form. Keep existing uppercase letters, spaces, and digits in place. The input contains only those characters and may be empty. C# supplies `text.ToUpperInvariant()` to produce the uppercase version.

```text
ShelfLabel("Row 4b") -> "ROW 4B"
ShelfLabel("  A2 ") -> "  A2 "
ShelfLabel("") -> ""
```

### 0.03 — Beat the record

<!-- practice-index: decide comparison -->

`static bool BeatsRecord(int attempt, int record)`

Higher scores are better. Return whether the attempt sets a new record. Tying the record leaves it in place. Both scores can be negative.

```text
BeatsRecord(9, 6) -> true
BeatsRecord(6, 6) -> false
BeatsRecord(-5, -2) -> false
BeatsRecord(-2, -5) -> true
```

[All practice problems](index.md)
