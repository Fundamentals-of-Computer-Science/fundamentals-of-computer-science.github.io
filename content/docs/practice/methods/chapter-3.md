---
title: "Method practice · Chapter 3 · Arrays"
draft: true
---

# Chapter 3 · Arrays

Write each C# method for the [arrays chapter](../../../ch3/index.md). In the examples, `{4, 8}` is an array and `{}` is an empty array. Indices start at zero. Inputs and any nested arrays are non-null. You may assume counts, sums and intermediate integer calculations fit in an `int`. Unless an exercise asks you to change an input, preserve it. For a `void` method, the examples show the affected array or the actions observed after the call.

## Positions, copies and shared storage

### 3.01 — Read from the end

<!-- practice-index: find indexing -->

`static int FromEnd(int[] values, int offset)`

Return the value `offset` places back from the last element. An offset of zero means the last element itself. The array is nonempty and the offset is between zero and `values.Length - 1`, inclusive.

```text
FromEnd({12, 4, 9, 6}, 0) -> 6
FromEnd({12, 4, 9, 6}, 2) -> 4
FromEnd({7}, 0) -> 7
```

### 3.02 — Compare two shelves

<!-- practice-index: copy identity comparison -->

`static string CompareShelves(int[] first, int[] second)`

Return `"shared"` when the two parameters refer to the same array. For two separate arrays, return `"equal"` if the lengths and every corresponding value agree, or `"different"` otherwise. Each array literal in the examples creates a separate array.

```text
a = {6, 2}
CompareShelves(a, a) -> "shared"
CompareShelves({6, 2}, {6, 2}) -> "equal"
CompareShelves({6, 2}, {2, 6}) -> "different"
CompareShelves({6}, {6, 2}) -> "different"
```

### 3.03 — Reverse part of an array

<!-- practice-index: order two-pointers in-place -->

`static void ReverseSpan(int[] values, int start, int count)`

Reverse exactly `count` consecutive values beginning at `start`, in the caller's array. Leave the positions outside that span alone. The span fits inside the array. A span of length zero can start just past the last element.

```text
ReverseSpan({1, 2, 3, 4, 5}, 1, 3) -> {1, 4, 3, 2, 5}
ReverseSpan({1, 2, 3, 4}, 0, 4) -> {4, 3, 2, 1}
ReverseSpan({8, 9}, 2, 0) -> {8, 9}
```

### 3.04 — Assemble a replay

<!-- practice-index: build indexing -->

`static int[] Replay(int[] frames, int[] positions)`

A replay editor has a sequence of frame numbers and a list of positions to play. Return a new array containing the frame at each requested position, in request order. All positions are valid and may repeat.

```text
Replay({80, 10, 45}, {2, 0, 2}) -> {45, 80, 45}
Replay({80, 10, 45}, {1}) -> {10}
Replay({80, 10, 45}, {}) -> {}
```

## Searching and summarizing

### 3.05 — Find the next stop on a circular route

<!-- practice-index: find linear stopping remainder -->

`static int NextStop(int[] stops, int current, int target)`

A bus travels through a nonempty array of stop numbers, then repeats the route. Starting one position after the valid index `current`, return the first index containing `target`. The current position is eligible when the bus returns to it. Return `-1` if the route never visits that stop number.

```text
NextStop({8, 2, 8, 4}, 0, 8) -> 2
NextStop({8, 2, 8, 4}, 2, 8) -> 0
NextStop({5}, 0, 5) -> 0
NextStop({8, 2}, 1, 9) -> -1
```

### 3.06 — Locate the closest reading

<!-- practice-index: find best linear -->

`static int ClosestIndex(int[] readings, int target)`

Return the index of the reading with the smallest absolute difference from `target`. When two readings are equally close, return the earlier index. An empty array gives `-1`.

```text
ClosestIndex({12, 4, 8}, 6) -> 1
ClosestIndex({-8, -2, -4}, -5) -> 2
ClosestIndex({}, 10) -> -1
```

### 3.07 — Count broken records

<!-- practice-index: summarize best tally -->

`static int RecordBreaks(int[] scores)`

Scores arrive in time order. The first score sets the record. Count how many later scores strictly exceed every score before them. Tying the record earns no credit.

```text
RecordBreaks({4, 6, 6, 2, 7}) -> 2
RecordBreaks({-8, -9, -3, -7}) -> 1
RecordBreaks({12}) -> 0
RecordBreaks({}) -> 0
```

### 3.08 — Drop the highest and lowest scores

<!-- practice-index: summarize best accumulation -->

`static double TrimmedMean(int[] scores)`

Judges discard one occurrence of the lowest score and one occurrence of the highest. Return the arithmetic mean of the remaining scores as a `double`. The array contains at least three scores. Even if every score is equal, discard exactly two entries.

```text
TrimmedMean({10, 2, 2, 7}) -> 4.5
TrimmedMean({-8, -2, -5}) -> -5.0
TrimmedMean({6, 6, 6, 6}) -> 6.0
```

### 3.09 — Sum the prime numbers

<!-- practice-index: summarize divisibility accumulation -->

`static int SumPrimes(int[] values)`

Return the sum of all occurrences of prime numbers in the array. A prime is an integer greater than 1 whose only positive divisors are 1 and itself. A divisor divides a number with no remainder. Repeated primes count each time they occur.

```text
SumPrimes({1, 4, 6, 7, 13}) -> 20
SumPrimes({-3, 0, 1, 2, 2, 9}) -> 4
SumPrimes({25, 49, 121}) -> 0
SumPrimes({}) -> 0
```

### 3.10 — Find a balance point

<!-- practice-index: find accumulation linear -->

`static int FirstBalance(int[] weights)`

Return the first index where the sum of all values strictly to its left equals the sum of all values strictly to its right. The value at the index is excluded from both sums. An empty side has sum zero. Return `-1` when there is no such index.

```text
FirstBalance({1, 3, 5, 2, 2}) -> 2
FirstBalance({4, -2, 2}) -> 0
FirstBalance({0, 0, 0}) -> 0
FirstBalance({1, 2}) -> -1
```

### 3.11 — Measure the longest climb

<!-- practice-index: summarize runs best neighbors -->

`static int LongestClimb(int[] heights)`

Return the length, in readings, of the longest consecutive stretch in which each height is strictly greater than the preceding one. A single reading counts as a stretch of length one. An empty array has length zero.

```text
LongestClimb({1, 2, 2, 3, 5}) -> 3
LongestClimb({8, 6, 4}) -> 1
LongestClimb({3, 4, 5, 1}) -> 3
LongestClimb({}) -> 0
```

### 3.12 — Test a mirror strip

<!-- practice-index: decide two-pointers comparison -->

`static bool IsMirror(int[] strip)`

A strip is a mirror if reading its values in reverse gives exactly the original sequence. Return whether the strip is a mirror. Compare positions in the original array without allocating a reversed copy.

```text
IsMirror({-1, 4, 2, 4, -1}) -> true
IsMirror({1, 2, 3, 1}) -> false
IsMirror({7, 7}) -> true
IsMirror({}) -> true
```

### 3.13 — Find two tickets with a given total

<!-- practice-index: find two-pointers -->

`static bool HasPairTotal(int[] tickets, int total)`

Ticket values are sorted from smallest to largest, with ties allowed. Return whether two **different positions** have values that add to `total`. Use the existing order so the number of comparisons grows at most in proportion to the number of tickets.

```text
HasPairTotal({-3, 1, 2, 8}, 5) -> true
HasPairTotal({1, 3, 8}, 6) -> false
HasPairTotal({1, 3, 3, 8}, 6) -> true
HasPairTotal({}, 0) -> false
```

## Rearranging and building arrays

### 3.14 — Move empty slots to the back

<!-- practice-index: order in-place two-pointers -->

`static void PackNonzero(int[] slots)`

A zero represents an empty slot. Move all nonzero values to the front of the same array, preserving their relative order, and fill the remaining positions with zeros. Use no second array.

```text
PackNonzero({0, 5, 0, -2, 5}) -> {5, -2, 5, 0, 0}
PackNonzero({0, 0}) -> {0, 0}
PackNonzero({-4, 2}) -> {-4, 2}
```

### 3.15 — Tally each face of a die

<!-- practice-index: summarize histogram tally -->

`static int[] FaceCounts(int sides, int[] rolls)`

A die has faces numbered 1 through `sides`, where `sides` is positive. Every roll is a valid face. Return a new array in face-number order, with one count for each face. Include faces that were never rolled.

```text
FaceCounts(4, {4, 2, 4, 1}) -> {1, 1, 0, 2}
FaceCounts(3, {}) -> {0, 0, 0}
FaceCounts(1, {1, 1, 1}) -> {3}
```

### 3.16 — Unpack repeated values

<!-- practice-index: build nested -->

`static int[] ExpandRuns(int[] values, int[] counts)`

The two arrays have the same length. Entry `i` describes `counts[i]` consecutive copies of `values[i]`. Return a new array containing all the copies in the given order. Counts are nonnegative.

```text
ExpandRuns({7, 9, -2}, {2, 0, 3}) -> {7, 7, -2, -2, -2}
ExpandRuns({4, 4}, {1, 2}) -> {4, 4, 4}
ExpandRuns({}, {}) -> {}
```

### 3.17 — Copy a block that can overlap itself

<!-- practice-index: copy identity in-place indexing -->

`static void CopyBlock(int[] source, int from, int[] destination, int to, int count)`

Copy `count` consecutive values starting at `source[from]` to positions starting at `destination[to]`. Both spans fit. Every copied value must come from the state **before** the call, even when both parameters refer to the same array and the spans overlap. A count of zero changes nothing. Each example shows the destination afterward.

```text
a = {1, 2, 3, 4, 5}
CopyBlock(a, 0, a, 1, 4) -> {1, 1, 2, 3, 4}

b = {1, 2, 3, 4, 5}
CopyBlock(b, 1, b, 0, 4) -> {2, 3, 4, 5, 5}

CopyBlock({8, 7, 6}, 1, {0, 0, 0}, 0, 2) -> {7, 6, 0}
```

### 3.18 — Stop selection sort early

<!-- practice-index: order selection-sort in-place best -->

`static void SelectionPasses(int[] values, int passes)`

Perform exactly `passes` steps of selection sort in the caller's array. On step zero, swap the first smallest value in the whole array into position zero. On each subsequent step, apply the same rule to the portion starting one position farther right. Return control after the requested steps, even if the suffix is still unordered. The number of passes is between zero and the array length, inclusive.

```text
SelectionPasses({4, 1, 3, 1}, 1) -> {1, 4, 3, 1}
SelectionPasses({4, 1, 3, 1}, 2) -> {1, 1, 3, 4}
SelectionPasses({3, 1, 2}, 0) -> {3, 1, 2}
```

### 3.19 — Count insertion shifts

<!-- practice-index: summarize insertion-sort tally -->

`static int InsertionShifts(int[] arrivals)`

Cards arrive from left to right. To add each new card to a sorted row, move each earlier card with a strictly larger value one place to the right. Insert the new card after any existing equals. Return the total number of one-place moves made by earlier cards. Leave the original array in arrival order.

```text
InsertionShifts({4, 1, 3, 1}) -> 4
InsertionShifts({1, 1, 3}) -> 0
InsertionShifts({4, 3, 2, 1}) -> 6
```

### 3.20 — Merge two sorted deliveries

<!-- practice-index: order merge paired -->

`static int[] MergeSorted(int[] first, int[] second)`

Both deliveries list their values in ascending order, with ties allowed. Return a new ascending array containing every occurrence from both deliveries. Make one forward pass through each input.

```text
MergeSorted({1, 4, 4}, {2, 4, 7}) -> {1, 2, 4, 4, 4, 7}
MergeSorted({}, {-3, -1}) -> {-3, -1}
MergeSorted({8, 9}, {1}) -> {1, 8, 9}
```

### 3.21 — Pick the best consecutive block

<!-- practice-index: find window best accumulation -->

`static int BestBlock(int[] points, int width)`

Return the starting index of the consecutive block of exactly `width` entries with the greatest sum. If blocks tie, return the earliest start. The width is at least one and no greater than the array length. Compute the answer in one pass so that doubling the width does not double the work per position.

```text
BestBlock({3, -2, 7, 1, 4}, 2) -> 2
BestBlock({-5, -1, -1, -3}, 2) -> 1
BestBlock({1, 3, 1}, 2) -> 0
```

### 3.22 — Find a repeating signal

<!-- practice-index: find nested linear -->

`static int FirstPattern(int[] signal, int[] pattern)`

Return the first index at which the entire pattern appears consecutively in the signal. A failed partial match can overlap the start of the next match. Return zero for an empty pattern and `-1` when a nonempty pattern never appears.

```text
FirstPattern({1, 1, 1, 2}, {1, 1, 2}) -> 1
FirstPattern({2, 3}, {2, 3, 4}) -> -1
FirstPattern({9, 8}, {}) -> 0
```

## Passing behavior to an array method

### 3.23 — Mark flat-topped peaks

<!-- practice-index: find runs neighbors effects callbacks -->

`static void VisitPeaks(int[] heights, Action<int> mark)`

A peak is one or more consecutive equal readings with a lower reading immediately before the stretch and a lower reading immediately after it. A stretch touching either end cannot be a peak. For each peak from left to right, call `mark` once with the index of its first reading. In the examples, `Log` records each index it receives.

```text
VisitPeaks({1, 4, 4, 2, 5, 1}, Log) -> {1, 4}
VisitPeaks({5, 5, 1, 4, 4}, Log) -> {}
VisitPeaks({0, -1, -1, 2, 2, 3, 0}, Log) -> {5}
VisitPeaks({}, Log) -> {}
```

### 3.24 — Fold batches between dividers

<!-- practice-index: summarize fold callbacks stopping -->

`static int[] BatchResults(int[] tape, int divider, int seed, Func<int, int, int> combine)`

A divider ends one batch and starts the next. Return one result per batch, including empty batches before, between or after dividers. Start each batch at `seed`. For each value in it, call `combine` with the running result first and the value second. The divider itself never goes to `combine`. In the examples, `AppendDigit(a, b)` returns `10 * a + b`, and `Subtract(a, b)` returns `a - b`.

```text
BatchResults({3, 2, -1, 4, 0}, -1, 0, AppendDigit) -> {32, 40}
BatchResults({0, 0, 3, 2, 0}, 0, 10, Subtract) -> {10, 10, 5, 10}
BatchResults({}, -1, 7, Subtract) -> {7}
```

### 3.25 — Convert accepted readings

<!-- practice-index: build map-filter callbacks -->

`static int[] ConvertAccepted(int[] readings, Func<int, bool> accept, Func<int, int> convert)`

Test each original reading with `accept`. For each accepted reading, put its converted value into a new array, preserving the original order and duplicates. Both supplied functions return the same answer each time they receive the same input and have no side effects. In the examples, `Positive` means greater than zero, `Even` means divisible by two, and `MinusOne` subtracts one.

```text
ConvertAccepted({0, 1, -2, 4}, Positive, MinusOne) -> {0, 3}
ConvertAccepted({2, 2, 3, 0}, Even, MinusOne) -> {1, 1, -1}
ConvertAccepted({-3, 0}, Positive, MinusOne) -> {}
```

## Arrays of records and arrays inside records

### 3.26 — Bind each entry to its label

<!-- practice-index: build structs indexing paired -->

`static Entry[] MakeEntries(string[] labels, int[] amounts)`

The two arrays have the same length. Create one `Entry` struct per position, pairing its label and amount. Return the new array in the original order, even when labels repeat. The supplied struct has public fields `string Label` and `int Amount`. In the examples, `("lab", 2)` represents an entry with those fields.

```text
MakeEntries({"lab", "quiz", "lab"}, {3, 7, -1}) -> {("lab", 3), ("quiz", 7), ("lab", -1)}
MakeEntries({"solo"}, {0}) -> {("solo", 0)}
MakeEntries({}, {}) -> {}
```

### 3.27 — Award places in a tied race

<!-- practice-index: order runs structs in-place -->

`static void AwardPlaces(Finish[] finishers)`

Each `Finish` is a supplied struct with public `int` fields `Time` and `Place`, shown as `(time, place)`. Finishers are already listed fastest first, with equal times adjacent. Set each runner's place **in the caller's array** to one plus the number of runners with a strictly faster time. Replace any previous places. Preserve all times and the order of the finishers.

```text
AwardPlaces({(8, 0), (8, 0), (9, 0), (10, 0)}) -> {(8, 1), (8, 1), (9, 3), (10, 4)}
AwardPlaces({(4, 9), (7, 3), (7, 2)}) -> {(4, 1), (7, 2), (7, 2)}
AwardPlaces({}) -> {}
```

### 3.28 — Make an independent revision

<!-- practice-index: copy identity structs -->

`static Attempt Revised(Attempt original, int position, int replacement)`

An `Attempt` is a supplied struct with public fields `int Version` and `int[] Answers`, shown as `(version, answers)`. Return an attempt with version increased by one and just the answer at the valid index `position` replaced. Give the revision its own answer array even if the replacement equals the original value. Later changes to either attempt's answers must leave the other's answers intact.

```text
Revised((3, {8, 4, 1}), 1, 9) -> (4, {8, 9, 1})
Revised((0, {5}), 0, 5) -> (1, {5})
Revised((2, {0, 1}), 1, -4) -> (3, {0, -4})
```

For the first call, changing the revision’s first answer to 20 afterward must leave the original answers equal to `{8, 4, 1}`.

### 3.29 — Choose a team by its weakest event

<!-- practice-index: find nested best callbacks -->

`static int BestFloor(Team[] teams, Func<int, int> points)`

A `Team` is a supplied struct with public field `int[] Scores`, shown as `Team({...})`. Apply `points` to each event score. A team's **floor** is its smallest converted score. Return the index of the team with the highest floor. Skip teams with no events, return the earliest index on a tie, and return `-1` if no team has entered an event. In the examples, `Raw(x)` returns `x` and `Penalty(x)` returns `-x`.

```text
BestFloor({Team({1, 10}), Team({5, 5}), Team({5, 8})}, Raw) -> 1
BestFloor({Team({}), Team({1, 10}), Team({5, 5})}, Penalty) -> 2
BestFloor({Team({}), Team({})}, Raw) -> -1
```

### 3.30 — Total columns of uneven rows

<!-- practice-index: summarize nested accumulation -->

`static int[] ColumnTotals(int[][] rows)`

A jagged array is an array of arrays whose lengths may differ. Return a new array with one total for each column that exists anywhere. Column zero contains the first element of each nonempty row, column one the second element of each row long enough to have one, and so on. An absent entry contributes zero. If every row is empty, or there are no rows, return an empty array.

```text
ColumnTotals({{2, 3, 9}, {}, {4}, {1, -2}}) -> {7, 1, 9}
ColumnTotals({{}, {0, 0}, {}}) -> {0, 0}
ColumnTotals({{}, {}}) -> {}
ColumnTotals({}) -> {}
```

## Stretch problem

### 3.31 — Find the first departure you can catch

<!-- practice-index: find binary-search -->

`static int FirstDeparture(int[] minutes, int readyAt)`

Departures are listed in increasing order of minutes after midnight, with ties allowed. Return the first index whose departure time is at least `readyAt`. If no departure qualifies, return `-1`. Use the sorted order to cut the number of positions still under consideration at least in half with each check. When a checked departure qualifies, an earlier one might qualify too.

```text
FirstDeparture({480, 525, 525, 610}, 525) -> 1
FirstDeparture({480, 525, 525, 610}, 526) -> 3
FirstDeparture({480, 525}, 450) -> 0
FirstDeparture({480, 525}, 526) -> -1
FirstDeparture({}, 525) -> -1
```

## Transfer problems

A museum is moving exhibits into a new building and getting ready for opening day. Each problem describes one job at the museum. You can solve them in any order.

### 3.32 — Clear the crates for unloading

<!-- practice-index: decide callbacks short-circuit effects -->

`static bool ClearCrates(int[] crateIds, Func<int, bool> inspect)`

The unloading manifest has one line per exhibit. Several exhibits can travel in the same sealed crate, so the same positive crate ID may appear on several lines. A crate needs its seal inspected only once. Follow manifest order and call `inspect(id)` the first time a crate appears. A failed inspection stops the entire unloading operation immediately. Return whether the whole manifest clears. An empty manifest clears.

In the examples, `Except7` passes every crate except crate 7. Each example lists every call made to the inspector, in order.

```text
ClearCrates({8, 2, 8, 7, 4}, Except7) -> false, inspected {8, 2, 7}
ClearCrates({3, 5, 3, 5}, Except7) -> true, inspected {3, 5}
ClearCrates({7, 4}, Except7) -> false, inspected {7}
ClearCrates({}, Except7) -> true, inspected {}
```

### 3.33 — Put the crate trips on the dispatch board

<!-- practice-index: order stable-sort structs comparison arithmetic -->

`static int[] DispatchBoard(Trip[] requests)`

Each requested trip has a distinct crate ID, an arrival deadline in minutes after midnight, and a travel time in minutes. Dispatch wants the crate with the earliest **last possible departure** at the top. Two trips with the same last possible departure keep their original request order. Return a new array of crate IDs in board order. The supplied `Trip` struct has public `int` fields `Id`, `Deadline`, and `Travel`, shown as `(id, deadline, travel)`. All times satisfy `0 <= Travel <= Deadline <= 1440`.

```text
DispatchBoard({(8, 90, 10), (4, 100, 40), (2, 80, 20)}) -> {4, 2, 8}
DispatchBoard({(9, 80, 20), (1, 60, 0), (7, 70, 10)}) -> {9, 1, 7}
DispatchBoard({(3, 50, 0), (5, 50, 10)}) -> {5, 3}
DispatchBoard({}) -> {}
```

### 3.34 — Drive the case cart

<!-- practice-index: simulate state indexing in-place -->

`static int DriveCart(int[] aisle, int start, int[] moves)`

A motorized cart travels along a row of floor squares. In `aisle`, 0 means a clear square, 1 a movable display case, and 2 a fixed pillar. The cart starts on a clear square at index `start`. Each command requests a move of one square, left (−1) or right (+1). The cart can enter a clear square. It can also push **one** case one square in the same direction if the square beyond that case is clear. A pillar, the edge of the aisle, or a second case can block a move. When a move is blocked, everything stays in place for the next command.

Return the cart's final index and leave the cases in their final positions in the caller's array. The cart itself is never recorded in the array. Each example gives the returned index and the aisle after the call.

```text
DriveCart({0, 1, 0, 0}, 0, {1, 1, 1}) -> 2, {0, 0, 0, 1}
DriveCart({0, 1, 1, 0}, 0, {1, -1}) -> 0, {0, 1, 1, 0}
DriveCart({2, 1, 0, 0}, 2, {-1, 1}) -> 3, {2, 1, 0, 0}
DriveCart({0, 0, 0}, 0, {-1, 1}) -> 1, {0, 0, 0}
DriveCart({0}, 0, {}) -> 0, {0}
```

### 3.35 — Set a date for opening day

<!-- practice-index: simulate nested state stopping -->

`static int DaysToInstall(int[][] needs)`

Each exhibit takes one day to install. Exhibit numbers are the indices of `needs`. Row `needs[i]` lists the exhibits that must be finished **before the morning** when exhibit `i` can start. On day 1 nothing has been installed. There are enough crews to start every eligible exhibit each morning, and those exhibits finish that evening. Return the number of days until everything is installed, or −1 if the requirements make that impossible. A museum with no exhibits needs zero days. There are at most 30 exhibits, and every listed number is a valid exhibit index.

```text
DaysToInstall({{}, {0}, {0}, {1, 2}}) -> 3
DaysToInstall({{2}, {}, {1}}) -> 3
DaysToInstall({{1}, {0}, {}}) -> -1
DaysToInstall({{}, {}, {}}) -> 1
DaysToInstall({}) -> 0
```

### 3.36 — Rehang a wall from the installers' notes

<!-- practice-index: build indexing neighbors -->

`static int[] WallOrder(int panelCount, Joint[] notes)`

A mural consists of `panelCount` different panels numbered from 1 through `panelCount`. Before taking it down, an installer wrote one note for each seam. A note `(a, b)` says panel `a` was immediately to the left of panel `b`. The notes are now out of order. Return a new array giving all panel numbers from the left end of the mural to the right. There is at least one panel, and the notes describe exactly one complete row. The supplied `Joint` struct has public `int` fields `Left` and `Right`.

```text
WallOrder(5, {(1, 3), (4, 2), (3, 5), (2, 1)}) -> {4, 2, 1, 3, 5}
WallOrder(3, {(1, 2), (3, 1)}) -> {3, 1, 2}
WallOrder(2, {(2, 1)}) -> {2, 1}
WallOrder(1, {}) -> {1}
```

### 3.37 — Read the damaged mosaic rubbing

<!-- practice-index: build enumerate nested boolean -->

`static int[] ReadBand(int[] rubbing, int width)`

A decorative border is one row of tiles. Exactly `width` consecutive tiles were inked and all other tiles were blank. A paper impression of the row has worn through in places. Each entry of `rubbing` is 1 for known ink, 0 for known blank, or −1 for an unreadable tile. Return a new array describing everything a conservator can establish. Use 1 where every border consistent with the surviving marks has ink, 0 where every such border is blank, and −1 wherever either is possible. Width is between zero and the row length, inclusive. A width of zero means a completely blank border. At least one border fits the evidence.

```text
ReadBand({0, -1, 1, -1, -1}, 3) -> {0, -1, 1, 1, -1}
ReadBand({-1, -1, -1, -1}, 3) -> {-1, 1, 1, -1}
ReadBand({-1, 0, -1, 1}, 2) -> {0, 0, 1, 1}
ReadBand({-1, -1}, 0) -> {0, 0}
```

In the second example, neither end tile is certain. The two middle tiles must have been inked wherever the three-tile band began.

### 3.38 — Stock the tour headset desk

<!-- practice-index: summarize best accumulation structs -->

`static int HeadsetsNeeded(Tour[] bookings)`

Each tour group collects one headset per visitor at its start time. All headsets from the group are available for another group at its end time, including a group starting at that same minute. Return the smallest number of headsets that lets the desk honor every booking. Bookings may arrive in any order. The supplied `Tour` struct has public `int` fields `Start`, `End`, and `Visitors`, shown as `(start, end, visitors)`. Times are whole minutes in one day with `0 <= Start < End <= 1440`, and every group has at least one visitor.

```text
HeadsetsNeeded({(20, 30, 4), (10, 20, 5)}) -> 5
HeadsetsNeeded({(8, 12, 2), (5, 10, 7), (8, 9, 4)}) -> 13
HeadsetsNeeded({(1, 8, 3), (2, 4, 6), (4, 6, 5)}) -> 9
HeadsetsNeeded({}) -> 0
```

### 3.39 — Divide a print run among the galleries

<!-- practice-index: build division remainder best -->

`static int[] DividePrintRun(int copies, int[] weights)`

The museum has `copies` opening-day programs to distribute. A gallery with one quarter of the total weight is entitled to one quarter of the print run. The same rule applies to any fraction of the total weight. For example, weights 2 and 1 give the first gallery two thirds of the print run and the second gallery one third. Each gallery receives the whole-number part of its exact share. Award the remaining copies one per gallery, in order of largest fractional part first. An earlier gallery wins a tie. Return a new array of whole copies in original gallery order. There are 1 to 20 galleries, each weight is between 0 and 100, at least one weight is positive, and the print run is between 0 and 1,000 copies.

```text
DividePrintRun(7, {1, 2, 3}) -> {1, 2, 4}
DividePrintRun(2, {1, 1, 1}) -> {1, 1, 0}
DividePrintRun(3, {5, 4, 1}) -> {2, 1, 0}
DividePrintRun(8, {0, 1, 3}) -> {0, 2, 6}
DividePrintRun(0, {4, 1}) -> {0, 0}
```

### 3.40 — Reconcile the delivery slips

<!-- practice-index: build reconciliation histogram structs -->

`static CrateAdjustment[] DeliveryDifferences(int[] promised, int[] received)`

Each number on a delivery slip identifies a *type* of crate. Each occurrence represents one crate of that type. Return a new report listing every type whose delivered quantity differs from its promised quantity, in increasing order of type number. The supplied `CrateAdjustment` struct has public `int` fields `Type` and `Amount`, shown as `(type, amount)`. A positive amount tells the driver how many more crates to deliver. A negative amount tells the driver how many extras to take back. Type numbers range from 1 to 500.

```text
DeliveryDifferences({4, 4, 7}, {4, 7, 7}) -> {(4, 1), (7, -1)}
DeliveryDifferences({9, 2, 9}, {9, 9, 2}) -> {}
DeliveryDifferences({8, 3, 3}, {}) -> {(3, 2), (8, 1)}
DeliveryDifferences({}, {6, 2, 6}) -> {(2, -1), (6, -2)}
```

### 3.41 — Bring two catalog edits back together

<!-- practice-index: build reconciliation structs comparison -->

`static CatalogCard[] ReconcileCards(CatalogCard[] original, CatalogCard[] curator, CatalogCard[] guide)`

The curator and the audio guide editor each took a copy of the original catalog. A supplied `CatalogCard` has public `int` fields `Id`, `Gallery`, and `Track`, shown in that order. Each catalog contains exactly one card for every original ID, but the cards can appear in different orders. Gallery numbers and audio track numbers are positive.

Return a new catalog in the same order as the cards in `original`. Reconcile the gallery and the track independently. If just one editor changed a field, keep the change. If both chose the same value, keep it. If they chose different new values for the same field, write −1 in that field for the registrar to review. An untouched field keeps its original value.

```text
ReconcileCards({(8, 2, 10)}, {(8, 4, 10)}, {(8, 2, 12)}) -> {(8, 4, 12)}
ReconcileCards({(8, 2, 10)}, {(8, 5, 12)}, {(8, 6, 12)}) -> {(8, -1, 12)}
ReconcileCards({(9, 3, 8), (2, 5, 4)}, {(2, 5, 7), (9, 3, 8)}, {(9, 3, 8), (2, 5, 4)}) -> {(9, 3, 8), (2, 5, 7)}
ReconcileCards({}, {}, {}) -> {}
```

### 3.42 — Publish the days the gallery was closed

<!-- practice-index: build canonical-intervals structs comparison -->

`static Closure[] ClosurePeriods(Closure[] notices)`

The museum archive has closure notices from several departments, sometimes for the same days. A supplied `Closure` struct has public `int` fields `FirstDay` and `LastDay`. A notice `(4, 6)` covers days 4, 5, and 6. Return a new list of uninterrupted closure periods, earliest first. Every closed day must appear exactly once. A period ends only when the next day was open. Duplicate notices and the order they were filed have no effect.

There are at most 100 notices. Day numbers are between 1 and 1,000,000,000 inclusive, and every notice covers at least one day. A long period must be representable without storing a separate entry for each day.

```text
ClosurePeriods({(8, 9), (3, 6), (4, 5), (7, 7)}) -> {(3, 9)}
ClosurePeriods({(5, 5), (2, 3), (2, 3)}) -> {(2, 3), (5, 5)}
ClosurePeriods({(15, 16), (9, 11), (11, 15)}) -> {(9, 16)}
ClosurePeriods({(1, 1000000000), (2, 2)}) -> {(1, 1000000000)}
ClosurePeriods({}) -> {}
```

### 3.43 — Prepare the gallery's corrected access schedule

<!-- practice-index: build canonical-intervals runs structs -->

`static Notice[] AccessSchedule(Notice[] changes)`

A gallery is open to everyone by default. Staff can post a notice covering part of the day, then post a correction for all or part of that time. A supplied `Notice` has public fields `int Start`, `int End`, and `string Access`, shown in that order. Times are whole minutes with `0 <= Start < End <= 1440`. A notice applies from its start minute up to, but excluding, its end minute. Its access level is `"open"`, `"members"`, or `"closed"`.

The input is in posting order. For any minute, the last notice covering that minute controls admission. Return a new schedule listing only the periods with restricted access, in time order. Represent each uninterrupted period with the same restriction as one entry. An explicit reopening can split an earlier restriction.

```text
AccessSchedule({(10, 40, "members"), (20, 30, "closed")}) -> {(10, 20, "members"), (20, 30, "closed"), (30, 40, "members")}
AccessSchedule({(10, 40, "closed"), (12, 38, "open")}) -> {(10, 12, "closed"), (38, 40, "closed")}
AccessSchedule({(20, 30, "closed"), (10, 40, "members"), (40, 50, "members")}) -> {(10, 50, "members")}
AccessSchedule({(0, 1440, "members"), (0, 1440, "open")}) -> {}
AccessSchedule({}) -> {}
```

### 3.44 — Order trim for a tile mural

<!-- practice-index: summarize grid-neighbors tally -->

`static int TrimLength(bool[][] mural)`

The museum mounts square tiles on a rectangular board. Each tile has sides one unit long. A true entry means there is a tile at that position. A false entry means bare board. The installer needs trim on every tile edge that touches bare board or the outside of the board, including edges around holes. Return the total length of trim. The board has at most 100 rows and 100 columns. In the examples, 1 means true and 0 means false.

```text
TrimLength({{1, 1}, {1, 1}}) -> 8
TrimLength({{1, 1, 1, 1}}) -> 10
TrimLength({{1, 0}, {0, 1}}) -> 8
TrimLength({{1, 1, 1}, {1, 0, 1}, {1, 1, 1}}) -> 16
TrimLength({{0, 0}}) -> 0
TrimLength({}) -> 0
```

### 3.45 — Is the marked trail one continuous line?

<!-- practice-index: decide grid-neighbors neighbors -->

`static bool SingleTrail(bool[][] floor)`

A curator marks squares on a rectangular gallery floor to lay out a walking trail. Every shared edge between two marked squares is a connection. Touching at a corner gives no connection. The curator wants one open trail with two distinct ends. At either end a visitor has exactly one connected neighbor. At every other marked square there are exactly two. A visitor must be able to reach every marked square from either end without stepping off the trail.

Return whether the markings meet those conditions. A floor with fewer than two marked squares cannot qualify. The floor has at most 40 rows and 40 columns. In the examples, 1 marks a trail square and 0 marks an unmarked square.

```text
SingleTrail({{1, 1, 0}, {0, 1, 1}}) -> true
SingleTrail({{1, 0}, {0, 1}}) -> false
SingleTrail({{0, 1, 0}, {1, 1, 1}}) -> false
SingleTrail({{1, 1, 0, 1, 1}, {0, 0, 0, 1, 1}}) -> false
SingleTrail({{1, 1}}) -> true
SingleTrail({{1}}) -> false
```

On the fourth floor the short trail has two ends, but a visitor following it can never reach the four marked squares on the right.

### 3.46 — Program the label printer's carriage

<!-- practice-index: build action-plan indexing -->

`static RailRoute RailPlan(int last, int[] locked, int target)`

The museum's label printer has stops numbered 0 through `last`. Its carriage starts at 0. One button moves it forward exactly three stops. The other moves it back exactly two. A press is legal if the carriage lands on an unlocked stop on the rail. It may pass over locked stops. Stop 0 is unlocked, `last` is at most 18, and all stop numbers supplied are on the rail.

Return a shortest sequence of legal presses that ends at `target`. If several shortest routes work, prefer the one that presses forward at the first point where they differ. The supplied `RailRoute` struct has public fields `bool Possible` and `int[] Moves`, shown below as a pair. Use 3 for a forward press and −2 for a backward press. Return an empty moves array if the carriage is already at the target or if it cannot get there. The flag distinguishes those cases.

```text
RailPlan(5, {}, 1) -> (true, {3, -2})
RailPlan(5, {3}, 1) -> (false, {})
RailPlan(6, {}, 4) -> (true, {3, 3, -2})
RailPlan(6, {6}, 4) -> (true, {3, -2, 3})
RailPlan(5, {1, 2}, 3) -> (true, {3})
RailPlan(0, {}, 0) -> (true, {})
```

[All practice problems](index.md)
