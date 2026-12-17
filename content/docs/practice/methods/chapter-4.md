---
title: "Method practice · Chapter 4 · Classes and linked lists"
draft: true
---

# Chapter 4 · Classes and linked lists

Work from the [Chapter 4 lessons](../../../ch4/index.md). Some problems ask you to add a public method to a supplied class. The object before the dot in an example is the receiver of that call.

## Objects and their state

### 4.01 — Move a copy of a point

<!-- practice-index: copy identity arithmetic -->

`static Point Translated(Point p, int dx, int dy)`

A `Point` is a class with public integer fields `X` and `Y` and a constructor `Point(int x, int y)`. Return a new point displaced by `dx` horizontally and `dy` vertically. The caller must be able to change either point afterward without moving the other. Assume both sums fit in an `int`.

```text
Translated((2, 5), 3, -1) -> new (5, 4)
Translated((-4, 0), 4, 0) -> new (0, 0)
Translated((2, 5), 0, 0) -> new (2, 5)
```

### 4.02 — Use an editor's single undo

<!-- practice-index: edit state encapsulation -->

`public bool Undo()`

Add this method to an `Editor` with private fields `string current`, `string saved`, and `bool canUndo`. The read-only properties `Text` and `CanUndo` expose `current` and `canUndo`. When an undo is available, restore the saved text, use up the undo, and return `true`. Otherwise keep the current text and return `false`. The saved text can be empty or identical to the current text. Each starting editor is written as `Editor(current, saved, canUndo)`. Two calls on the same line use the same editor.

```text
Editor("blue", "red", true).Undo() then Undo() -> [true, false], Text = "red", CanUndo = false
Editor("a", "", true).Undo() -> true, Text = "", CanUndo = false
Editor("ink", "ink", true).Undo() -> true, Text = "ink", CanUndo = false
Editor("new", "old", false).Undo() -> false, Text = "new", CanUndo = false
```

### 4.03 — Share counters between two trays

<!-- practice-index: edit identity encapsulation arithmetic -->

`public int ShareWith(Tray other)`

A `Tray` has a private integer field `count` and a read-only property `Count`. Both trays start with nonnegative counts. If this tray has more counters, transfer as many to `other` as possible while keeping at least as many here as there. Counters are indivisible. Return the number transferred. If the two references name the same tray, it keeps its counters. Letters identify the trays in each example.

```text
A(9).ShareWith(B(2)) -> 3, A = 6, B = 5
A(4).ShareWith(B(4)) -> 0, A = 4, B = 4
A(1).ShareWith(B(6)) -> 0, A = 1, B = 6
A(5).ShareWith(A) -> 0, A = 5
```

## Following and building links

For the integer-chain problems, the supplied class `Node` has public fields `int Value` and `Node? Next`. `new Node(value)` creates a node whose `Next` is `null`. The question mark means the reference may be `null`. A *head* is a reference to the first node. `[4, 7]` describes two nodes in order and `[]` is a null head. Chains end at `null` unless a problem explicitly shows a cycle. All listed chains are small enough for recursion and all counts fit in an `int`.

In identity examples, `A:4` names a particular node holding 4. A bare `A` names that same object wherever it appears in the example. A label without a supplied value means its value does not matter. Each `new:v` in a result is a separately allocated node holding `v`. The method may change the input only when the prompt requests it.

### 4.04 — Give a chain a two-node prefix

<!-- practice-index: copy identity links -->

`static Node PrependPair(int first, int second, Node? tail)`

Return a head with `first` followed by `second`, followed by the supplied chain. Allocate the two prefix nodes and share the entire supplied tail. A caller holding the old tail must still see the same nodes and links.

```text
PrependPair(3, 7, [A:9, B:2]) -> [new:3, new:7, A, B]
PrependPair(4, 4, []) -> [new:4, new:4]
PrependPair(5, 5, [A:5]) -> [new:5, new:5, A]
```

### 4.05 — Count the links to a bookmark

<!-- practice-index: find identity linear links -->

`static int HopsTo(Node? head, Node target)`

A bookmark is a reference to a specific node. Return the number of `Next` links from `head` to `target`, or `-1` if the target is absent. Two nodes can hold the same value.

```text
HopsTo([A:8, B:8, C:3], B) -> 1
HopsTo([A:8, B:8], A) -> 0
HopsTo([A:8, B:8], C:8) -> -1
HopsTo([], A:4) -> -1
```

### 4.06 — Read the end of a chain

<!-- practice-index: find linear stopping links -->

`static int LastValue(Node? head)`

Return the value in the last node. An empty chain has no last value, so throw `InvalidOperationException` for that input. Every integer, including zero and negative values, is a valid node value.

```text
LastValue([9, 3, -2]) -> -2
LastValue([0]) -> 0
LastValue([]) -> throws InvalidOperationException
```

### 4.07 — Follow exactly as many links as the ticket allows

<!-- practice-index: find links stopping -->

`static Node? Follow(Node? start, int hops)`

Return the node reached after exactly `hops` moves from `start`. A move follows one `Next` link. On reaching `null`, stay there for any remaining moves. The ticket allows zero or more moves, and the route can circle back. In these examples `A -> B -> A` describes links between the named nodes, with the first node as the starting point.

```text
Follow(A -> B -> C -> null, 0) -> A
Follow(A -> B -> C -> null, 3) -> null
Follow(A -> B -> A, 5) -> B
Follow(null, 2) -> null
```

### 4.08 — Insert an echo after every marker

<!-- practice-index: edit links in-place -->

`static Node? InsertEchoes(Node? head, int marker)`

Insert one new node immediately after each original node holding `marker`. Give the new node the same value. Return the head and preserve the order and identity of every original node. An inserted echo does not itself get an echo.

```text
InsertEchoes([A:2, B:2, C:1], 2) -> [A, new:2, B, new:2, C]
InsertEchoes([A:3, B:4], 4) -> [A, B, new:4]
InsertEchoes([A:1], 2) -> [A]
InsertEchoes([], 2) -> []
```

## Operating on a list with a private head

For 4.09–4.14, add the method to `IntChain`, a class that stores its list in a private `Node? head` field. Its parameterless constructor makes an empty wrapper. `L[A, B]` means wrapper `L` starts with nodes `A` and `B`. Different input wrappers own disjoint chains unless they are the same wrapper. Reuse the existing nodes and preserve their values in each problem.

### 4.09 — Take the front node with you

<!-- practice-index: edit links encapsulation -->

`public Node? TakeFront()`

Remove and return the head node. Its `Next` must be `null` when the caller receives it. An empty wrapper returns `null`.

```text
L[A, B, C].TakeFront() -> [A], L = [B, C]
L[A].TakeFront() -> [A], L = []
L[].TakeFront() -> null, L = []
```

### 4.10 — Fit a loose node into a gap

<!-- practice-index: edit links encapsulation -->

`public bool FitAt(int index, Node loose)`

Insert `loose` so its new zero-based index is `index`. The node starts outside the chain with `Next` equal to `null`. Index zero inserts at the front and the old length inserts at the end. Return `true` on success. For a negative index or one beyond the old length, return `false` and leave both the chain and the loose node as they were.

```text
L[A, B].FitAt(1, X) -> true, L = [A, X, B]
L[A].FitAt(1, X) -> true, L = [A, X]
L[].FitAt(0, X) -> true, L = [X]
L[A].FitAt(-1, X) -> false, L = [A]
L[A].FitAt(2, X) -> false, L = [A]
```

### 4.11 — Cut off a suffix

<!-- practice-index: edit links encapsulation identity -->

`public IntChain SplitAfter(int keep)`

Keep the first `keep` nodes in this wrapper and return a new wrapper owning all later nodes in order. The caller supplies `keep` between zero and the old length, inclusive. After the split, the wrappers must share no nodes.

```text
L[A, B, C].SplitAfter(1) -> [B, C], L = [A]
L[A, B].SplitAfter(0) -> [A, B], L = []
L[A, B].SplitAfter(2) -> [], L = [A, B]
L[].SplitAfter(0) -> [], L = []
```

### 4.12 — Bring the last node to the front

<!-- practice-index: order links in-place -->

`public void BringLastForward()`

Move the final node to the head and keep the others in their original order. An empty or one-node list stays as it is. The examples show the wrapper after the call.

```text
L[A, B, C].BringLastForward() -> L = [C, A, B]
L[A, B].BringLastForward() -> L = [B, A]
L[A].BringLastForward() -> L = [A]
L[].BringLastForward() -> L = []
```

### 4.13 — Join two owners' chains

<!-- practice-index: edit links identity encapsulation -->

`public void JoinFrom(IntChain donor)`

Move the donor's entire chain to the end of this wrapper, leaving the donor empty. When `donor` is the receiver itself, leave it alone. The examples show the wrappers after the call.

```text
L[A, B].JoinFrom(D[C, E]) -> L = [A, B, C, E], D = []
L[].JoinFrom(D[A]) -> L = [A], D = []
L[B].JoinFrom(D[]) -> L = [B], D = []
L[A, B].JoinFrom(L) -> L = [A, B]
```

### 4.14 — Reverse every link

<!-- practice-index: order links in-place -->

`public void ReverseLinks()`

Reverse the chain in this wrapper by changing `Next` links. Use a loop and a fixed number of local references, regardless of the chain length. The former head becomes the tail. The examples show the wrapper after the call.

```text
L[A:7, B:7, C:2].ReverseLinks() -> L = [C, B, A]
L[A].ReverseLinks() -> L = [A]
L[].ReverseLinks() -> L = []
```

## Editing a chain and processing it recursively

### 4.15 — Close the gap between two markers

<!-- practice-index: edit links linear -->

`static Node? CloseGap(Node? head, int open, int close)`

Find the first node holding `open` and the first later node holding `close`. Bypass all nodes strictly between this pair. Preserve the two markers, and leave every link except the opening marker's `Next` as it was. If either marker is missing or the markers are already neighbors, the chain stays as it is. The marker values may be equal. Return the head.

```text
CloseGap([A:0, B:4, C:4, D:9, E:9], 0, 9) -> [A, D, E]
CloseGap([A:9, B:0, C:3], 0, 9) -> [A, B, C]
CloseGap([A:4, B:7, C:4], 4, 4) -> [A, C]
CloseGap([A:0, B:9], 0, 9) -> [A, B]
```

### 4.16 — Replace a value while sharing the untouched tail

<!-- practice-index: copy identity links -->

`static Node WithReplacement(Node head, int index, int value)`

Return a version of the chain in which the node at the given zero-based index holds `value`. The index is valid. If its value is already correct, return the original head. Otherwise, copy the nodes from the head through that position and share the original nodes strictly after it. The original chain must still be usable with all its original values and links.

```text
WithReplacement([A:4, B:8, C:2], 1, 9) -> [new:4, new:9, C]
WithReplacement([A:4, B:8], 0, 1) -> [new:1, B]
WithReplacement([A:4, B:8], 1, 8) -> [A, B]
WithReplacement([A:4], 0, 7) -> [new:7]
```

### 4.17 — Carry the highest reading back to each station

<!-- practice-index: summarize recursion best in-place -->

`static void MarkHighWater(Node? head)`

At each node, store the largest original value from that node through the tail, inclusive. Use recursion, visit each node once, and preserve every link. The examples show the chain's values after the call.

```text
MarkHighWater([4, 1, 6, 2]) -> [6, 6, 6, 2]
MarkHighWater([-3, -8, -5]) -> [-3, -5, -5]
MarkHighWater([7]) -> [7]
MarkHighWater([]) -> []
```

### 4.18 — Call the stops on a round trip

<!-- practice-index: build recursion callbacks effects -->

`static void VisitRoundTrip(Node? head, Action<int> announce)`

Announce the values from the head to the last node, then announce each stop on the way back. Announce the turning node only once. Use recursion and no extra collection. `Log` is a supplied callback that records one value per call. The output shows its calls in order.

```text
VisitRoundTrip([2, 5, 8], Log) -> [2, 5, 8, 5, 2]
VisitRoundTrip([4, 4], Log) -> [4, 4, 4]
VisitRoundTrip([9], Log) -> [9]
VisitRoundTrip([], Log) -> []
```

### 4.19 — Move selected nodes to the back

<!-- practice-index: order links callbacks in-place -->

`static Node? MoveMatchesBack(Node? head, Func<int, bool> move)`

Return a head that puts all nodes for which `move` returns `false` first, followed by those for which it returns `true`. Each group must retain its original order. Rewire the original nodes, retaining their values. Call the supplied function exactly once per original node, from front to back. `IsEven` tests divisibility by two.

```text
MoveMatchesBack([A:2, B:7, C:4, D:1], IsEven) -> [B, D, A, C]
MoveMatchesBack([A:2, B:4], IsEven) -> [A, B]
MoveMatchesBack([A:3, B:5], IsEven) -> [A, B]
MoveMatchesBack([], IsEven) -> []
```

## Generic elements, callbacks, and shared tails

For the node problems in this section, use `Node<T>`, the generic version of `Node`. It has public fields `T Value` and `Node<T>? Next`. `new Node<T>(value)` creates a node whose `Next` is `null`. Examples use the same chain notation for any element type. Callback functions in these problems leave the input chains alone.

### 4.20 — Find where two routes join

<!-- practice-index: find identity links generic -->

`static Node<T>? FirstShared<T>(Node<T>? left, Node<T>? right)`

Two heads may lead to a common tail. Return the first node reached by both routes, or `null` when their chains have no node in common. Compare node identities. Even an entire sequence of matching values can belong to separate nodes. Leave both routes intact.

```text
FirstShared([A:4, C:6, D:8], [B:4, E:3, C, D]) -> C
FirstShared([A:4, B:8], [C:4, D:8]) -> null
FirstShared([A, B], [A, B]) -> A
FirstShared([], [A]) -> null
```

### 4.21 — Keep the representative of each run

<!-- practice-index: order runs links generic callbacks -->

`static Node<T>? CollapseRuns<T>(Node<T>? head, Func<T, T, bool> same)`

A *run* is a maximal consecutive group of equivalent values. The caller supplies `same`, an equivalence test. Keep the first original node of each run, linking the representatives in order. Return the new head. `SameParity` groups integers whose remainders are both zero or both nonzero when divided by two. `SameText` tests exact text equality.

```text
CollapseRuns([A:2, B:4, C:7, D:9, E:2], SameParity) -> [A, C, E]
CollapseRuns([A:"go", B:"go", C:"Go"], SameText) -> [A, C]
CollapseRuns([A:2], SameParity) -> [A]
CollapseRuns([], SameParity) -> []
```

### 4.22 — Pair values from two chains

<!-- practice-index: build generic callbacks paired -->

`static Node<V>? PairWith<T, U, V>(Node<T>? left, Node<U>? right, Func<T, U, V> combine)`

Create a fresh chain from corresponding pairs. For each pair, call `combine(leftValue, rightValue)` once and store its result. Stop as soon as either input runs out. Preserve both inputs. `Label(n, word)` joins `word`, one space, and the decimal form of `n`. `Greater(a, b)` tests whether `a` exceeds `b`.

```text
PairWith([3, 5, 7], ["row", "seat"], Label) -> ["row 3", "seat 5"]
PairWith([2, 3], [2, 1, 4], Greater) -> [false, true]
PairWith([], ["seat"], Label) -> []
```

### 4.23 — Build nested layers around a center

<!-- practice-index: build recursion fold generic callbacks -->

`static U Enclose<T, U>(Node<T>? layers, U center, Func<T, U, U> wrap)`

The chain lists the layers of a package from outermost to innermost. Start with `center` and use `wrap(layer, contents)` to enclose the contents in each layer. Return the finished package. Use recursion and call the supplied function once per node, working from the innermost layer out. An empty chain leaves the center as it is.

In the examples, `Frame(tag, text)` puts the text between the opening and closing tags named by `tag`. For instance, `Frame("i", "Hi")` gives `"<i>Hi</i>"`. A numeric wrapper `Fit(minimum, width)` returns the larger of `minimum` and `width + 2`.

```text
Enclose(["b", "i"], "Hi", Frame) -> "<b><i>Hi</i></b>"
Enclose([10, 2], 3, Fit) -> 10
Enclose([], "plain", Frame) -> "plain"
```

### 4.24 — Build the dispatch line on a shipping label

<!-- practice-index: build map-filter fold composition callbacks -->

`static string DispatchLine(LinkedList<Parcel> parcels)`

A `Parcel` has a nonempty string property `Code` and a boolean property `Ready`. Return the codes of ready parcels in list order, separated by a single comma. Keep repeated codes. Use these public methods on the course's `LinkedList<T>`. Here `Parcel(code, ready)` is written `(code, ready)`.

- `LinkedList<T> Filter(Func<T, bool> keep)` returns the elements that pass the test, in order.
- `LinkedList<U> Map<U>(Func<T, U> transform)` transforms each element, in order.
- `U Fold<U>(U seed, Func<U, T, U> combine)` starts with `seed` and calls `combine(accumulator, element)` from left to right.

```text
DispatchLine([("B2", true), ("A9", false), ("B2", true)]) -> "B2,B2"
DispatchLine([("A9", false), ("K1", true)]) -> "K1"
DispatchLine([("A9", false)]) -> ""
DispatchLine([]) -> ""
```

### 4.25 — Weave two chains

<!-- practice-index: order links paired generic -->

`static Node<T>? Weave<T>(Node<T>? left, Node<T>? right)`

Build one chain by taking one node from `left`, then one from `right`, alternating while both have nodes. Attach the unused portion of the longer chain in its original order. The inputs share no nodes. Return the head of the combined chain, using the original nodes and values and allocating no new nodes.

```text
Weave([A, B], [X, Y, Z]) -> [A, X, B, Y, Z]
Weave([A, B, C], [X]) -> [A, X, B, C]
Weave([], [X, Y]) -> [X, Y]
Weave([], []) -> []
```

## Transfer problems

These problems follow a theater company from rehearsal to opening night. Each supplies its own types and can be solved independently.

### 4.26 — Can the cast share one headset?

<!-- practice-index: decide identity nested comparison -->

`static bool OneHeadset(Appearance? first)`

A stage manager has one wireless headset. An `Appearance` has public fields `Actor Performer`, `int Start`, `int End`, and `Appearance? Next`. The chain lists appearances in any order and ends at `null`. Each appearance needs the headset from its start minute up to its end minute, when the performer releases it. Times satisfy `0 <= Start < End <= 1440`.

The same performer can wear the headset for overlapping appearances. Switching between two different performers takes one full minute when neither needs it. Return whether one headset can cover the whole schedule. Letters in the examples identify performer objects. The same letter always names the same person. Each pair gives the start and end.

```text
OneHeadset([A(4,6), B(0,3)]) -> true
OneHeadset([A(0,3), B(3,5)]) -> false
OneHeadset([A(0,8), A(3,4)]) -> true
OneHeadset([A(0,8), A(2,4), B(6,7)]) -> false
OneHeadset([]) -> true
```

### 4.27 — Find a usable prop before the scene starts

<!-- practice-index: find identity links stopping -->

`static Prop? ChooseProp(Prop? requested)`

Each physical prop is an instance of the class `Prop`, with public fields `bool Ready` and `Prop? Substitute`. If the requested prop is ready, the stagehand takes it. If it is unavailable, its tag names the next prop to try. Tags can send a stagehand back to a prop already tried. The stockroom contains finitely many props, and their readiness stays fixed during the search.

Return the first ready object the stagehand can reach, or `null` if none can be found. Leave the props as they are. The arrows show substitute tags. Each letter identifies a physical prop, and yes or no gives its readiness.

```text
ChooseProp(A) with A(no) → B(yes) → C(yes) → null -> B
ChooseProp(A) with A(no) → B(no) → A -> null
ChooseProp(A) with A(yes) → A -> A
ChooseProp(A) with A(no) → null -> null
ChooseProp(null) -> null
```

### 4.28 — When can the curtain fall?

<!-- practice-index: simulate state best links -->

`static int CurtainTime(Cue? first)`

A *cue* starts a light, sound, or movement effect. A cue has public fields `string StartRule`, `int Duration`, and `Cue? Next`. The chain gives script order and ends at `null`. The first cue starts at second zero. Each later cue has one of three start rules:

- `"with"` starts at the same instant as the preceding cue.
- `"after"` starts when the preceding cue ends.
- `"clear"` starts when every earlier cue has ended.

The curtain can fall when every effect has ended. Return that time in seconds, or zero for an empty script. Durations are nonnegative, and the sum of all durations fits in an `int`. In the examples, `after(3)` is a three-second cue with the start rule `"after"`.

```text
CurtainTime([clear(10), with(2), after(3)]) -> 10
CurtainTime([clear(10), with(2), after(3), clear(1)]) -> 11
CurtainTime([clear(2), after(4), with(5)]) -> 7
CurtainTime([clear(0), after(0)]) -> 0
CurtainTime([]) -> 0
```

### 4.29 — Make a lighting preset for rehearsal

<!-- practice-index: copy identity nested -->

`static Dimmer[] RehearsalPreset(Dimmer[] live)`

Each position on a lighting desk controls a dimmer. Several positions can control the same physical dimmer. A `Dimmer` is a class with a public mutable integer field `Level`. Its constructor `Dimmer(int level)` creates a dimmer at that level.

Return a new desk with the same positions and starting levels. A change made at any rehearsal position must reach exactly the other rehearsal positions that share its live dimmer. Every live dimmer must keep its own level when someone changes the rehearsal desk, and vice versa. All input positions contain dimmers. In the examples, uppercase letters name live objects, lowercase letters name fresh rehearsal objects, and the number after a letter gives its level.

```text
RehearsalPreset([A:40, B:70, A]) -> [a:40, b:70, a]
RehearsalPreset([A:40, B:40]) -> [a:40, b:40]
RehearsalPreset([A:0, A, A]) -> [a:0, a, a]
RehearsalPreset([]) -> []
```

### 4.30 — Cut a page from the prompt book

<!-- practice-index: edit identity links encapsulation -->

`public bool Cut(Page target)`

A *prompt book* lists stage instructions in script order. Add this method to `PromptBook`, which has a private `Page? first` field. A `Page` has public fields `Page? Next` and `Page? Jump`. The `Next` chain ends at `null`. A jump can point to any page in the book, including its own page, or be `null`.

Cut the target page if it belongs to this book. Keep the other page objects in script order. Any surviving jump that led to the cut page must now lead to the page that originally followed it, or to `null` if it was last. Keep every other surviving jump. Detach the cut page by clearing both of its links. Return whether a page was cut. If the target is absent, leave all pages as they were. In the examples, the brackets give script order, `A(C)` means page A jumps to page C, and `A(-)` means A has no jump. The result shows the book after the call.

```text
Book[A(B), B(C), C(B), D(A)].Cut(B) -> true, [A(C), C(C), D(A)]
Book[A(C), B(A), C(C)].Cut(A) -> true, [B(B), C(C)]
Book[A(C), B(C), C(A)].Cut(C) -> true, [A(-), B(-)]
Book[A(-), B(A)].Cut(X) -> false, [A(-), B(A)]
Book[A(A)].Cut(A) -> true, []
```

### 4.31 — Cast the matinee

<!-- practice-index: build enumerate identity links -->

`static Actor[]? CastMatinee(Role? first)`

For a matinee, every role needs a different performer. Each `Role` has public fields `Actor FirstChoice`, `Actor? Understudy`, and `Role? Next`. An understudy is an alternate who can play that role. The chain lists at most eight roles, highest priority first, and ends at `null`.

Return a new array containing one eligible performer per role in script order. Use the original performer objects. If several complete casts are possible, compare them at the first role where they differ. Prefer the cast that gives that role its first choice, even if more later roles need understudies. If no complete cast exists, return `null`. An empty show has a complete, empty cast. Leave the roles as given. In the examples, `A/B` offers A first and B as understudy, `A/-` offers only A, and the same letter names the same actor throughout.

```text
CastMatinee([A/B, A/-]) -> [B, A]
CastMatinee([A/B, C/D]) -> [A, C]
CastMatinee([A/B, A/C, C/D]) -> [A, C, D]
CastMatinee([A/-, A/B, B/-]) -> null
CastMatinee([]) -> []
```

In the first example, A is eligible for the first role but is the only person who can take the second. The complete cast gives the first role to B.

### 4.32 — Flag the first bad stage direction

<!-- practice-index: find nested-instructions stopping -->

`static int FirstBadDirection(Direction? first)`

A theater script contains four possible directions, `"open scene"`, `"close scene"`, `"open blackout"`, and `"close blackout"`. The supplied class `Direction` has public fields `string Text` and `Direction? Next`. The chain is in script order and ends at `null`. A section may open inside any other section, including another section of its own kind. A close must match the most recently opened section that is still open.

Return the zero-based position of the first close that breaks the rule. If every close matches but a section is still open at the end, return the number of directions in the script. Return −1 for a complete, valid script. Brackets show the chain's direction texts, in order.

```text
FirstBadDirection(["open scene", "open blackout", "close scene", "close blackout"]) -> 2
FirstBadDirection(["open scene", "open blackout", "close blackout"]) -> 3
FirstBadDirection(["close blackout", "open blackout"]) -> 0
FirstBadDirection(["open scene", "open scene", "close scene", "close scene"]) -> -1
FirstBadDirection([]) -> -1
```

### 4.33 — Which sound plays on that beat?

<!-- practice-index: find nested-instructions arithmetic -->

`static string SoundAt(Part[] score, int beat)`

A sound score lists parts in performance order. A sound part plays its named sound for one beat. A repeat part performs all its enclosed parts in order the specified number of times. Those parts can include further repeats. A zero-repeat part uses no beats, and neither does an empty group.

The supplied class `Part` has public fields `string Sound`, `int Times`, and `Part[] Children`. A sound part has a nonempty `Sound`, written as a quoted name in the examples. For a repeat part, `Sound` is the empty string and `R(n, [...])` shows its `Times` and `Children`. Use only the fields relevant to the kind of part. Repeat counts range from 0 to 8. A score has at most four levels of repeats, no circular references, and at most 1,000 sounding beats in a complete performance.

Return the name heard on the requested beat, counting from 1, or `""` if the beat falls outside the performance.

```text
SoundAt([R(2, ["knock", R(2, ["bell"])]), "clap"], 4) -> "knock"
SoundAt([R(2, ["knock", R(2, ["bell"])]), "clap"], 7) -> "clap"
SoundAt([R(3, []), R(0, ["gong"]), "flute"], 1) -> "flute"
SoundAt([R(2, ["gong", "bell"])], 5) -> ""
SoundAt(["bell"], 0) -> ""
SoundAt([], 1) -> ""
```

### 4.34 — Send scenery wagons onstage in cue order

<!-- practice-index: build action-plan identity links -->

`static string[]? SceneMoves(Wagon? arriving, Wagon[] cueOrder)`

Scenery wagons arrive backstage in single file. Between the arrival lane and the stage is a holding track with one entrance, which is also its exit. The crew can make either of two moves:

- `"park"` moves the next arriving wagon onto the holding track, just inside the entrance.
- `"send"` moves the wagon nearest that entrance onto the stage. A wagon sent onstage never returns.

Every wagon must pass through the holding track. Its capacity is unlimited. Return a sequence of moves that sends the wagons onstage in exactly `cueOrder`, or `null` if that order is impossible. An empty show needs an empty sequence of moves.

The supplied class `Wagon` has a public `Wagon? Next` field. The arrival chain ends at `null`, and `cueOrder` names each arriving wagon exactly once. Preserve the input links and array. Letters identify physical wagons. In the examples, the first bracketed list gives their arrival order and the second gives their required stage order.

```text
SceneMoves([A, B, C], [B, A, C]) -> ["park", "park", "send", "send", "park", "send"]
SceneMoves([A, B, C], [C, B, A]) -> ["park", "park", "park", "send", "send", "send"]
SceneMoves([A, B, C], [C, A, B]) -> null
SceneMoves([A, B], [A, B]) -> ["park", "send", "park", "send"]
SceneMoves([], []) -> []
```

In the third call, sending C first leaves B at the entrance and A behind it. The crew cannot send A next.

[All practice problems](index.md)
