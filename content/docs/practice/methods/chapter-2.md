---
title: "Method practice · Chapter 2 · Integers and doubles"
draft: true
---

# Chapter 2 · Integers and doubles

Each exercise asks for a C# method. For problems that return a `double`, an answer within 0.000001 of the expected value is accepted. [Read Chapter 2](../../../ch2/index.md).

## Arithmetic and measurement

### 2.01 — Crates for a shipment

<!-- practice-index: compute division -->

`static int CratesNeeded(int bottles, int capacity)`

Return the fewest crates that can hold all the bottles. A partly filled crate counts as one crate. There are 0 to 1,000,000 bottles, and a crate holds 1 to 1,000 bottles.

```text
CratesNeeded(18, 6) -> 3
CratesNeeded(19, 6) -> 4
CratesNeeded(2, 6) -> 1
CratesNeeded(0, 6) -> 0
```

### 2.02 — Average lap time

<!-- practice-index: compute arithmetic division -->

`static double SecondsPerLap(int minutes, int seconds, int laps)`

A timer shows whole minutes plus extra seconds for an entire race. Return the average time per lap in seconds, keeping the fractional part. Minutes range from 0 to 1,000, seconds from 0 to 59, and the runner finishes at least one lap.

```text
SecondsPerLap(1, 3, 2) -> 31.5
SecondsPerLap(0, 7, 4) -> 1.75
SecondsPerLap(2, 0, 4) -> 30.0
```

### 2.03 — Round a signed reading

<!-- practice-index: compute division cases -->

`static int RoundReading(double reading)`

Return the nearest integer to a reading between −10,000 and 10,000 inclusive. When two integers are equally close, choose the one farther from zero.

```text
RoundReading(2.5) -> 3
RoundReading(-2.5) -> -3
RoundReading(-2.25) -> -2
RoundReading(0.49) -> 0
```

### 2.04 — Calibrate a scale

<!-- practice-index: decide arithmetic comparison -->

`static bool WithinTolerance(double measured, double target, double tolerance)`

Return whether the measured value is within the allowed distance of the target in either direction, including the endpoints. All inputs are multiples of 0.25 between −1,000 and 1,000, and the tolerance is nonnegative.

```text
WithinTolerance(10.5, 10.0, 0.5) -> true
WithinTolerance(9.25, 10.0, 0.5) -> false
WithinTolerance(-2.5, -2.0, 0.5) -> true
WithinTolerance(3.0, 3.0, 0.0) -> true
```

### 2.05 — Turn a numbered dial

<!-- practice-index: compute remainder -->

`static int DialAfterTurn(int start, int steps, int marks)`

The marks on a circular dial are numbered from 0 to `marks - 1`. Positive steps move toward larger numbers and wrap from the last mark to 0. Negative steps move the other way. Return the final mark. The dial has 1 to 1,000 marks, the starting mark is valid, and the turn is at most 1,000,000 steps in either direction.

```text
DialAfterTurn(8, 5, 10) -> 3
DialAfterTurn(1, -3, 10) -> 8
DialAfterTurn(4, -20, 10) -> 4
DialAfterTurn(0, 17, 1) -> 0
```

## Choosing among numeric cases

### 2.06 — Length of a month

<!-- practice-index: decide cases -->

`static int DaysInMonth(int month, bool leapYear)`

Return the number of days in the specified month. Months 4, 6, 9, and 11 have 30 days. Month 2 has 29 days in a leap year and 28 otherwise. All other months from 1 through 12 have 31 days. Return 0 for an invalid month number.

```text
DaysInMonth(2, true) -> 29
DaysInMonth(2, false) -> 28
DaysInMonth(11, true) -> 30
DaysInMonth(12, false) -> 31
DaysInMonth(0, false) -> 0
```

### 2.07 — Price a tiered water bill

<!-- practice-index: compute arithmetic cases -->

`static int WaterBill(int units)`

Return the entire bill in cents. The first 10 units cost 3 cents each, the next 20 cost 5 cents each, and each unit beyond 30 costs 8 cents. A higher price applies only to units in that tier. Usage ranges from 0 to 100,000 units.

```text
WaterBill(0) -> 0
WaterBill(10) -> 30
WaterBill(11) -> 35
WaterBill(30) -> 130
WaterBill(32) -> 146
```

### 2.08 — Accept a bid

<!-- practice-index: simulate parse cases state -->

`static int StandingBid(int current, string entry)`

Return the standing bid after one bidder acts. The entry is either the exact word `"pass"` or a string of decimal digits representing a bid. A numeric bid replaces the current bid only when it raises the price by at least 5. All prices are between 0 and 1,000,000 inclusive. You may use `int.Parse` on numeric entries.

```text
StandingBid(40, "pass") -> 40
StandingBid(40, "44") -> 40
StandingBid(40, "45") -> 45
StandingBid(2, "009") -> 9
```

### 2.09 — Will the sum fit?

<!-- practice-index: decide arithmetic cases -->

`static bool SumFits(int a, int b)`

Return whether the mathematical sum of two C# `int` values lies between −2,147,483,648 and 2,147,483,647 inclusive. Use only `int` arithmetic and comparisons. Every calculation your method actually performs must fit in an `int`, even when the answer is false.

```text
SumFits(2147483640, 7) -> true
SumFits(2147483640, 8) -> false
SumFits(-2147483648, -1) -> false
SumFits(-2147483648, 2147483647) -> true
```

## Counting, searching, and updating state

### 2.10 — Hear just one bell

<!-- practice-index: summarize divisibility tally boolean -->

`static int SoloBellMinutes(int minutes, int firstPeriod, int secondPeriod)`

Starting at minute 1, each bell rings at every positive multiple of its own period. Count minutes up to and including `minutes` when exactly one bell rings. A minute when both ring contributes zero. There are 0 to 10,000 minutes, and both periods are positive.

```text
SoloBellMinutes(6, 2, 3) -> 3
SoloBellMinutes(5, 1, 1) -> 0
SoloBellMinutes(0, 2, 3) -> 0
SoloBellMinutes(3, 3, 5) -> 1
```

### 2.11 — Count relay lineups

<!-- practice-index: summarize arithmetic accumulation -->

`static int RelayLineups(int runners, int legs)`

Return the number of ways to assign a different runner to each leg of a relay. Order matters. With three runners, putting Ava first and Max second is different from putting Max first and Ava second. There is one way to assign nobody to zero legs. Both inputs range from 0 through 10.

```text
RelayLineups(4, 2) -> 12
RelayLineups(4, 4) -> 24
RelayLineups(2, 3) -> 0
RelayLineups(0, 0) -> 1
```

### 2.12 — Pack exactly the order

<!-- practice-index: find enumerate best divisibility -->

`static int FewestPacks(int items)`

Supplies come in sealed packs of 5 or 8. Return the fewest packs that contain exactly the requested number of items, or −1 if no combination works. An order can request 0 to 10,000 items.

```text
FewestPacks(40) -> 5
FewestPacks(20) -> 4
FewestPacks(13) -> 2
FewestPacks(7) -> -1
FewestPacks(0) -> 0
```

### 2.13 — A snail reaches the rim

<!-- practice-index: simulate state stopping -->

`static int DaysToRim(int height, int climb, int slide)`

A snail starts at the bottom of a well. Each day it climbs `climb` units. If it reaches or passes the rim that day, it escapes immediately. Otherwise, it slides down `slide` units at night, stopping at the bottom if necessary. Return the day it escapes, starting at day 1, or −1 if it never escapes. Height and climb are 1 to 10,000. The nightly slide is 0 to 10,000.

```text
DaysToRim(10, 4, 1) -> 3
DaysToRim(4, 4, 7) -> 1
DaysToRim(5, 4, 4) -> -1
DaysToRim(9, 2, 0) -> 5
```

### 2.14 — Exchange empty bottles

<!-- practice-index: simulate state division -->

`static int ExtraDrinks(int empties, int exchangeRate)`

A shop trades `exchangeRate` empty bottles for one full bottle. Drinking it gives you one empty bottle that can be traded again. Return how many drinks you can obtain, starting with the given empties and making as many trades as possible. You start with 0 to 100,000 empties. The rate is between 2 and 100.

```text
ExtraDrinks(10, 3) -> 4
ExtraDrinks(3, 3) -> 1
ExtraDrinks(2, 3) -> 0
ExtraDrinks(7, 2) -> 6
```

## Working with decimal digits

For the next four problems, use integer arithmetic to process the digits. Treat 0 as a one-digit number. The inputs have no leading zeros.

### 2.15 — Read a digit from the left

<!-- practice-index: find digits -->

`static int DigitFromLeft(int number, int position)`

Return the digit at the given position, counting from 1 at the left. Return −1 if the position is outside the number. The number ranges from 0 to 999,999,999. The position can be any `int`.

```text
DigitFromLeft(80304, 3) -> 3
DigitFromLeft(80304, 2) -> 0
DigitFromLeft(0, 1) -> 0
DigitFromLeft(52, 3) -> -1
DigitFromLeft(52, 0) -> -1
```

### 2.16 — Check a staircase number

<!-- practice-index: decide digits neighbors -->

`static bool IncreasingDigits(int number)`

Return whether each digit is strictly larger than the digit immediately to its left. A single digit qualifies. The input can be any nonnegative `int`.

```text
IncreasingDigits(1358) -> true
IncreasingDigits(1338) -> false
IncreasingDigits(198) -> false
IncreasingDigits(0) -> true
```

### 2.17 — Make a parcel check digit

<!-- practice-index: compute digits accumulation remainder -->

`static int ParcelCheckDigit(int code)`

A label adds one digit to help detect typing mistakes. Starting with the rightmost digit of the original code and moving left, give the digits weights of 3, 1, 3, 1, and so on. Multiply each digit by its weight and add the products. Return the digit from 0 through 9 that makes this sum a multiple of 10 when added to it. The code can be any nonnegative `int`.

```text
ParcelCheckDigit(123) -> 6
ParcelCheckDigit(3210) -> 0
ParcelCheckDigit(10) -> 9
ParcelCheckDigit(0) -> 0
```

### 2.18 — Count digit-sum rounds

<!-- practice-index: simulate digits composition stopping -->

`static int DigitSumRounds(int number)`

Replace the number with the sum of its digits until a single digit remains. Return how many replacements you made. For example, 99 becomes 18 and then 9. Write and call a helper that computes one digit sum. The input can be any nonnegative `int`.

```text
DigitSumRounds(99) -> 2
DigitSumRounds(1000) -> 1
DigitSumRounds(199) -> 3
DigitSumRounds(0) -> 0
```

## Recursion

### 2.19 — Cut equal square tiles

<!-- practice-index: compute recursion divisibility -->

`static int LargestTile(int width, int height)`

A rectangular panel must be cut into identical square tiles with whole-number side lengths, with no waste. Return the largest possible tile side. Use a recursive method. You may use the fact that when the longer side exceeds the shorter one, removing a strip of squares with the shorter side length leaves the same possible common tile sizes. Width and height range from 1 to 1,000.

```text
LargestTile(12, 18) -> 6
LargestTile(7, 5) -> 1
LargestTile(9, 9) -> 9
LargestTile(4, 20) -> 4
```

### 2.20 — Count ways up the stairs

<!-- practice-index: summarize recursion tally -->

`static int StairRoutes(int steps)`

On each move you may climb one or two steps. Return how many different sequences of moves land you exactly at the top. For three steps the sequences are 1-1-1, 1-2, and 2-1. There is one empty sequence for a staircase of zero steps. Use recursion. The number of steps ranges from 0 through 20.

```text
StairRoutes(0) -> 1
StairRoutes(1) -> 1
StairRoutes(3) -> 3
StairRoutes(5) -> 8
```

## Computing with structs

The structs in each exercise are supplied. In the examples, `Point(2, 3)` denotes a struct value with the listed fields in the order given.

### 2.21 — Minutes shared by two bookings

<!-- practice-index: compute arithmetic structs -->

`static int SharedMinutes(Booking a, Booking b)`

A `Booking` has public `int` fields `Start` and `End`, in minutes after midnight. It uses the room from the start time up to, but excluding, the end time. Return how many minutes the two bookings occupy the room together. Each booking satisfies `0 <= Start <= End <= 1440`.

```text
SharedMinutes(Booking(60, 100), Booking(80, 120)) -> 20
SharedMinutes(Booking(80, 90), Booking(60, 100)) -> 10
SharedMinutes(Booking(60, 80), Booking(80, 90)) -> 0
SharedMinutes(Booking(10, 20), Booking(30, 40)) -> 0
```

### 2.22 — Rotate a point about the origin

<!-- practice-index: compute arithmetic structs -->

`static Point QuarterTurn(Point p, bool clockwise)`

A `Point` has public `int` fields `X` and `Y`. Positive X points right and positive Y points up. Return the point reached by rotating `p` one quarter-turn about the origin in the specified direction. In a clockwise turn, right becomes down and up becomes right. In a counterclockwise turn, right becomes up and up becomes left. Each coordinate ranges from −1,000 to 1,000.

```text
QuarterTurn(Point(3, 1), true) -> Point(1, -3)
QuarterTurn(Point(3, 1), false) -> Point(-1, 3)
QuarterTurn(Point(-2, 0), true) -> Point(0, 2)
QuarterTurn(Point(0, 0), false) -> Point(0, 0)
```

### 2.23 — Add two sums of old British money

<!-- practice-index: compute division remainder structs -->

`static Purse AddPurses(Purse a, Purse b)`

A `Purse` has public `int` fields `Pounds`, `Shillings`, and `Pence`. In this currency, 12 pence make one shilling and 20 shillings make one pound. Return the combined amount, exchanging every 12 pence for a shilling and every 20 shillings for a pound. Each input contains 0 to 10,000 pounds, 0 to 19 shillings, and 0 to 11 pence.

```text
AddPurses(Purse(1, 2, 3), Purse(2, 7, 4)) -> Purse(3, 9, 7)
AddPurses(Purse(0, 5, 8), Purse(0, 2, 7)) -> Purse(0, 8, 3)
AddPurses(Purse(1, 19, 11), Purse(0, 0, 1)) -> Purse(2, 0, 0)
AddPurses(Purse(2, 18, 5), Purse(0, 4, 1)) -> Purse(3, 2, 6)
```

### 2.24 — Distance to a rectangle

<!-- practice-index: compute arithmetic cases structs -->

`static double DistanceToBox(Point p, Box box)`

A `Point` has public `int` fields `X` and `Y`. A `Box` has public `int` fields `Left`, `Bottom`, `Right`, and `Top`, in that order. Its edges are horizontal and vertical. Return the shortest straight-line distance from the point to any part of the filled box. The distance is zero inside or on an edge. For horizontal and vertical distances `dx` and `dy`, use `Math.Sqrt(dx * dx + dy * dy)` to compute the straight-line distance. The supplied `Math.Sqrt` method returns the square root. All coordinates range from −1,000 to 1,000, with `Left < Right` and `Bottom < Top`.

```text
DistanceToBox(Point(2, 1), Box(0, 0, 4, 3)) -> 0.0
DistanceToBox(Point(4, 2), Box(0, 0, 4, 3)) -> 0.0
DistanceToBox(Point(-2, 1), Box(0, 0, 4, 3)) -> 2.0
DistanceToBox(Point(7, 7), Box(0, 0, 4, 3)) -> 5.0
```

### 2.25 — Combine two sets of readings

<!-- practice-index: summarize accumulation structs -->

`static Sample CombineSamples(Sample a, Sample b)`

A `Sample` has public fields `int Count` and `double Mean`. The mean is the sum of the readings divided by their count. An empty sample has count 0 and mean 0.0. Return one sample describing all the readings from both inputs together. Each count ranges from 0 to 10,000 and each input mean from −1,000 to 1,000. Compare the returned count exactly and its mean within 0.000001.

```text
CombineSamples(Sample(2, 10.0), Sample(6, 30.0)) -> Sample(8, 25.0)
CombineSamples(Sample(1, -4.0), Sample(1, 2.0)) -> Sample(2, -1.0)
CombineSamples(Sample(0, 0.0), Sample(3, 7.5)) -> Sample(3, 7.5)
CombineSamples(Sample(0, 0.0), Sample(0, 0.0)) -> Sample(0, 0.0)
```

## Transfer problems

A neighborhood print shop is preparing for a book fair. Each job below can be solved independently.

### 2.26 — Fit a photograph on a cover

<!-- practice-index: compute arithmetic division cases -->

`static double VisibleFraction(int photoWidth, int photoHeight, int coverWidth, int coverHeight)`

The designer centers a photograph on the cover without rotating it. She can enlarge or shrink it, but its width and height must change by the same factor. She uses the smallest size that covers the whole cover, then trims away whatever hangs past the edges. Return the fraction of the original photograph's area that still appears on the cover. All dimensions are in millimeters, from 1 through 1,000.

```text
VisibleFraction(4, 3, 8, 6) -> 1.0
VisibleFraction(8, 4, 3, 3) -> 0.5
VisibleFraction(3, 4, 6, 4) -> 0.5
VisibleFraction(5, 4, 4, 4) -> 0.8
```

### 2.27 — Quote a pickup time

<!-- practice-index: simulate state arithmetic -->

`static int PosterOrderSeconds(int posters, int printSeconds, int trimSeconds)`

Each poster needs time on two machines, first the printer and then the trimmer. Each machine works on one poster at a time. The printer starts at time zero, and each machine starts its next poster as soon as it can. A printed poster can wait for trimming while the printer works on another poster. Moving a poster takes no time. Return the number of seconds until the entire order is ready. There are 0 to 10,000 posters, and each machine takes 1 to 1,000 seconds per poster.

```text
PosterOrderSeconds(1, 3, 8) -> 11
PosterOrderSeconds(4, 3, 8) -> 35
PosterOrderSeconds(4, 8, 3) -> 35
PosterOrderSeconds(3, 5, 5) -> 20
PosterOrderSeconds(0, 7, 2) -> 0
```

### 2.28 — Read an upside-down ticket

<!-- practice-index: compute digits cases -->

`static int TurnedNumber(int number, int width)`

A ticket number fills exactly `width` spaces, with zeros printed on the left as needed. In the shop's block type, 0, 1, and 8 still read as themselves after a half turn. A 6 becomes a 9 and a 9 becomes a 6. Every other digit becomes unreadable. Turn the **whole ticket** upside down and return the number now visible, or −1 if any digit is unreadable. Leading zeros in the result have no numeric value. The width is 1 to 8 and the nonnegative number fits that width.

```text
TurnedNumber(6, 1) -> 9
TurnedNumber(61, 3) -> 190
TurnedNumber(10, 2) -> 1
TurnedNumber(609, 3) -> 609
TurnedNumber(120, 3) -> -1
TurnedNumber(0, 4) -> 0
```

### 2.29 — Find the page beside it on the press

<!-- practice-index: find division arithmetic -->

`static int BookletMate(int pages, int page)`

The shop makes a booklet by nesting sheets folded in half, then stapling through the fold. Each sheet has two page positions on the front and two on the back. Number the finished booklet in reading order, starting at 1 on the front cover. Use the fewest sheets that hold all the numbered pages. Any extra positions are blank pages at the end in reading order.

For example, in an eight-page booklet, the outer sheet has 8 beside 1 on one side and 2 beside 7 on the other. The inner sheet has 6 beside 3 on one side and 4 beside 5 on the other. Return the other page printed on the **same side of the same unfolded sheet** as `page`. Return 0 if that position is blank. There are 1 to 10,000 numbered pages and `page` is one of them.

```text
BookletMate(8, 2) -> 7
BookletMate(6, 6) -> 3
BookletMate(9, 4) -> 9
BookletMate(9, 1) -> 0
BookletMate(1, 1) -> 0
```

### 2.30 — Reconstruct a smudged print report

<!-- practice-index: summarize enumerate division tally -->

`static int PossiblePrintRuns(int spoiled, int shownPercent, int limit)`

A print report gives the number of spoiled sheets and the percentage of all sheets that were spoiled. The percentage on the report is rounded to the nearest whole percent, with an exact half rounded up. The total number of sheets is smudged. You know the press ran at least one sheet and at most `limit` sheets. Return how many different totals agree with both surviving figures. The limit is 1 to 10,000, `spoiled` is between 0 and the limit, and the displayed percentage is between 0 and 100 inclusive.

```text
PossiblePrintRuns(3, 6, 60) -> 8
PossiblePrintRuns(1, 13, 8) -> 1
PossiblePrintRuns(1, 12, 8) -> 0
PossiblePrintRuns(0, 0, 4) -> 4
PossiblePrintRuns(2, 100, 10) -> 1
```

### 2.31 — Stack covers without smearing them

<!-- practice-index: compute best arithmetic -->

`static int SpacerSheets(int red, int blue, int gold)`

The shop stacks freshly printed covers in a single pile. Two covers of the same color smear if they touch. The worker may put the covers in any order and may slip a blank sheet between any two covers. Each blank sheet separates just the two covers on either side of it. Return the fewest blank sheets needed to stack all the covers. Each color count ranges from 0 through 1,000.

```text
SpacerSheets(3, 2, 0) -> 0
SpacerSheets(4, 1, 1) -> 1
SpacerSheets(1, 1, 5) -> 2
SpacerSheets(0, 6, 0) -> 5
SpacerSheets(0, 0, 0) -> 0
```

[All practice problems](index.md)
