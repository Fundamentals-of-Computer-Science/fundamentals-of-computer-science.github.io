---
title: "Method practice · Chapter 1 · Booleans and decisions"
draft: true
---

# Chapter 1 · Booleans and decisions

Use the methods, decisions, loops, and value-type structs from [Chapter 1](../../../ch1/index.md). Quoted commands and replies are case-sensitive. Where a problem supplies a method or a struct, assume it is already available to your code.

## Write a rule

### 1.01 — A light with two switches

<!-- practice-index: decide boolean -->

`static bool HallLight(bool upstairs, bool downstairs)`

The hall light is on when its two switches point in opposite directions. Each argument is true for a switch pointing up and false for one pointing down. Return whether the light is on.

```text
HallLight(false, false) -> false
HallLight(false, true) -> true
HallLight(true, false) -> true
HallLight(true, true) -> false
```

### 1.02 — Check the photo credit

<!-- practice-index: decide boolean -->

`static bool CreditIsComplete(bool includesPhoto, bool ownPhoto, bool hasCredit)`

An article that uses someone else's photo must include a credit. An article using the author's own photo can omit the credit. An article without a photo always passes this check. Return whether the article passes.

```text
CreditIsComplete(true, false, false) -> false
CreditIsComplete(true, false, true) -> true
CreditIsComplete(true, true, false) -> true
CreditIsComplete(false, false, false) -> true
```

### 1.03 — Two signatures are enough

<!-- practice-index: decide boolean -->

`static bool Approved(bool first, bool second, bool third)`

A proposal needs signatures from at least two of its three reviewers. Each argument tells you whether that reviewer signed. Return whether the proposal is approved.

```text
Approved(true, false, true) -> true
Approved(false, true, true) -> true
Approved(false, true, false) -> false
Approved(true, true, true) -> true
```

### 1.04 — Read the selected channel

<!-- practice-index: decide cases -->

`static bool SelectedReading(bool useSpare, bool mainReading, bool spareReading)`

A console can show one of two sensors. Return the spare sensor's reading when the console is switched to the spare, and the main sensor's reading otherwise. A reading of false is a valid reading.

```text
SelectedReading(false, true, false) -> true
SelectedReading(true, true, false) -> false
SelectedReading(true, false, true) -> true
SelectedReading(false, false, false) -> false
```

### 1.05 — Identify an unknown switch

<!-- practice-index: decide boolean cases -->

`static string IdentifySwitch(bool whenOff, bool whenOn)`

A switch has one input. You tested it with the input off and then on. The arguments give the two output readings in that order. Return `"on"` or `"off"` if the output is always on or always off, `"copy"` if the output follows the input, or `"invert"` if it reverses the input.

```text
IdentifySwitch(false, true) -> "copy"
IdentifySwitch(true, false) -> "invert"
IdentifySwitch(false, false) -> "off"
IdentifySwitch(true, true) -> "on"
```

## Decide what runs

### 1.06 — Show one printer message

<!-- practice-index: decide cases -->

`static string PrinterMessage(bool jammed, bool hasPaper, bool jobWaiting)`

The display has room for one message. A jam takes priority over everything and displays `"clear jam"`. Otherwise, an empty tray displays `"load paper"`, even with no job waiting. A printer with paper displays `"printing"` if a job is waiting and `"ready"` if none is waiting. Return the displayed message.

```text
PrinterMessage(true, false, true) -> "clear jam"
PrinterMessage(false, false, false) -> "load paper"
PrinterMessage(false, true, true) -> "printing"
PrinterMessage(false, true, false) -> "ready"
```

### 1.07 — Run the backup test only when needed

<!-- practice-index: decide short-circuit effects -->

`static bool CanTransmit(bool connected)`

A disconnected radio cannot transmit. On a connected radio, call the supplied parameterless method `PrimaryReady()`. If the primary is ready, the radio can transmit immediately. Otherwise call `BackupReady()` and use its result. Each test uses battery power. The examples show both the result and the calls your method must make, in order. Each probe's reply is fixed for that example.

```text
CanTransmit(false) -> false, calls []                                (both probes would say true)
CanTransmit(true)  -> true,  calls [PrimaryReady]                    (primary says true)
CanTransmit(true)  -> true,  calls [PrimaryReady, BackupReady]       (primary says false, backup says true)
CanTransmit(true)  -> false, calls [PrimaryReady, BackupReady]       (both say false)
```

### 1.08 — Read a usable answer

<!-- practice-index: find stream stopping -->

`static bool ReadAnswer()`

Read one line at a time with `Console.ReadLine()` until you see exactly `"yes"` or `"no"`. Return true for `"yes"` and false for `"no"`. Every input contains a valid answer. Stop reading as soon as you find it. Brackets show lines available to read, in order.

```text
ReadAnswer() input ["yes", "no"] -> true, unread ["no"]
ReadAnswer() input ["Yes", "", "no"] -> false, unread []
ReadAnswer() input ["later", "yes", "extra"] -> true, unread ["extra"]
```

### 1.09 — Replay the lamp commands

<!-- practice-index: simulate stream state stopping -->

`static bool ReplayLamp(bool startsLit)`

Read commands with `Console.ReadLine()`. The command `"flip"` reverses the lamp's current state, `"off"` turns it off even if already off, and `"done"` ends the sequence. Return whether the lamp is lit at that point. These are the only commands, and a `"done"` is guaranteed. Leave any later commands unread.

```text
ReplayLamp(true) input ["done"] -> true
ReplayLamp(false) input ["flip", "off", "flip", "done"] -> true
ReplayLamp(true) input ["off", "flip", "flip", "done", "flip"] -> false
```

### 1.10 — Wait for a confirmed reading

<!-- practice-index: find stream neighbors stopping -->

`static string ConfirmReading()`

A thermometer reports either `"warm"` or `"cold"` on each line. Return the first reading that occurs on two consecutive lines. Identical readings separated by another reading do not confirm each other. Use `Console.ReadLine()` and stop at the second line of the first matching pair. Every input contains such a pair.

```text
ConfirmReading() input ["cold", "cold", "warm"] -> "cold", unread ["warm"]
ConfirmReading() input ["cold", "warm", "cold", "warm", "warm"] -> "warm", unread []
ConfirmReading() input ["warm", "cold", "cold", "warm", "warm"] -> "cold", unread ["warm", "warm"]
```

### 1.11 — Does the order of commands matter?

<!-- practice-index: decide composition state -->

`static bool SameInEitherOrder(bool startsLit, string first, string second)`

Use the supplied method `bool Apply(bool lit, string command)`, which returns the lamp state after one command. Its commands are `"on"`, `"off"`, and `"flip"`. Starting from the given state each time, try the commands in both orders. Return whether both orders leave the lamp in the same state.

```text
SameInEitherOrder(false, "on", "off") -> false
SameInEitherOrder(false, "on", "on") -> true
SameInEitherOrder(true, "flip", "flip") -> true
SameInEitherOrder(true, "flip", "off") -> false
```

## Work with grouped values

In the examples below, `Name(a, b)` in an input or result shows a supplied struct's fields in the order given in its problem. The fields are public. This notation describes a value without requiring a constructor.

### 1.12 — Rotate the indicator lights

<!-- practice-index: build structs -->

`static Lamps RotateRight(Lamps before)`

The struct `Lamps` has three boolean fields in left-to-right order, `Left`, `Middle`, and `Right`. Return a new display in which the old left light occupies the middle, the old middle occupies the right, and the old right occupies the left. Each light keeps its original on/off value as it moves.

```text
RotateRight(Lamps(true, false, false)) -> Lamps(false, true, false)
RotateRight(Lamps(false, false, true)) -> Lamps(true, false, false)
RotateRight(Lamps(false, true, true)) -> Lamps(true, false, true)
```

### 1.13 — Advance a two-light counter

<!-- practice-index: simulate state structs -->

`static Counter Advance(Counter current)`

The struct `Counter` has two boolean fields, `High` and `Low`. Starting with both off, the display counts through four states in order: both off, low only, high only, both on. After both on, it starts over. Return the display one count after `current`.

```text
Advance(Counter(false, false)) -> Counter(false, true)
Advance(Counter(false, true)) -> Counter(true, false)
Advance(Counter(true, false)) -> Counter(true, true)
Advance(Counter(true, true)) -> Counter(false, false)
```

### 1.14 — Recover the missing votes

<!-- practice-index: build boolean structs -->

`static Votes RecoverVotes(bool firstYes, bool firstTwoAgree, bool lastTwoAgree)`

Three people voted yes or no. You have the first vote and two notes from the count. One note says whether the first and second voters agreed. The other says whether the second and third agreed. Return a `Votes` struct with boolean fields `FirstYes`, `SecondYes`, and `ThirdYes`, in that order. A false agreement flag means the two people voted differently.

```text
RecoverVotes(true, false, true) -> Votes(true, false, false)
RecoverVotes(true, false, false) -> Votes(true, false, true)
RecoverVotes(false, true, false) -> Votes(false, false, true)
RecoverVotes(false, true, true) -> Votes(false, false, false)
```

### 1.15 — Announce only what changed

<!-- practice-index: build structs effects comparison -->

`static void AnnounceChanges(Panel before, Panel after)`

A `Panel` has two boolean fields, `DoorOpen` and `LightOn`. Print one line for each field that changed, door first. Use `"opened"` or `"closed"` for the door and `"lit"` or `"dark"` for the light. Choose each word from the new state. The result below lists the lines printed by this void method.

```text
AnnounceChanges(Panel(false, true), Panel(true, false)) -> ["opened", "dark"]
AnnounceChanges(Panel(true, false), Panel(true, true)) -> ["lit"]
AnnounceChanges(Panel(true, true), Panel(false, true)) -> ["closed"]
AnnounceChanges(Panel(false, false), Panel(false, false)) -> []
```

### 1.16 — Decide what two uncertain readings can prove

<!-- practice-index: decide boolean structs -->

`static Possibilities BothOn(Possibilities left, Possibilities right)`

A sensor may have an uncertain reading. The struct `Possibilities` has boolean fields `CanBeOff` and `CanBeOn`. At least one field is true in each input. Any possible left reading can occur with any possible right reading. The lamp is on exactly when both sensors are on. Return which lamp states are possible.

```text
BothOn(Possibilities(false, true), Possibilities(false, true)) -> Possibilities(false, true)
BothOn(Possibilities(true, true), Possibilities(false, true)) -> Possibilities(true, true)
BothOn(Possibilities(true, true), Possibilities(true, false)) -> Possibilities(true, false)
BothOn(Possibilities(true, true), Possibilities(true, true)) -> Possibilities(true, true)
```

## Transfer problems

A theater company is rehearsing its show. Each problem describes a separate decision for the crew and can be solved on its own.

### 1.17 — Rebuild the running order

<!-- practice-index: order boolean cases -->

`static string RunningOrder(bool bellBeforeEntrance, bool entranceBeforeSong, bool songBeforeBell)`

Three cues happened once each, at different times. The stage manager has three notes comparing pairs of cues. When an argument is false, the first cue in its name happened *after* the second. Return the order of all three cues, earliest first, as lowercase names separated by single spaces. If no running order fits all three notes, return `"conflict"`.

```text
RunningOrder(true, true, false) -> "bell entrance song"
RunningOrder(false, true, true) -> "entrance song bell"
RunningOrder(true, false, true) -> "song bell entrance"
RunningOrder(true, true, true) -> "conflict"
RunningOrder(false, false, false) -> "conflict"
```

### 1.18 — Choose one pedal test

<!-- practice-index: find boolean enumerate structs -->

`static string PedalTest(Desk a, Desk b)`

Two diagrams describe the cue lamp differently. You have time to try one pedal setting. A pedal sends a signal only when it is connected **and** you press it. Each diagram is a supplied `Desk` struct with three public boolean fields, in order: `NeedsBoth`, `LeftConnected`, and `RightConnected`. When `NeedsBoth` is true, the lamp needs signals from both pedals. Otherwise, a signal from either pedal is enough.

Return a test for which the diagrams predict different lamp readings. The crew prefers to press the left pedal alone (`"left"`), then the right alone (`"right"`), then both (`"both"`), in that order of preference. Return `"same"` if no test can distinguish the diagrams.

```text
PedalTest(Desk(false, true, true), Desk(true, true, true)) -> "left"
PedalTest(Desk(false, true, false), Desk(false, true, true)) -> "right"
PedalTest(Desk(true, true, true), Desk(false, false, false)) -> "both"
PedalTest(Desk(true, true, false), Desk(false, false, false)) -> "same"
```

### 1.19 — Is there a usable sound take?

<!-- practice-index: decide stream state stopping -->

`static bool HasUsableTake()`

The sound editor needs a recording of the lead calling out and a reply coming later, with no noise anywhere in that take. Read one event per line using `Console.ReadLine()`. A `"roll"` starts a take and a `"cut"` finishes it. Inside a take, `"lead"`, `"reply"`, and `"noise"` mark sounds on the recording. There can be extra calls or replies. The final event `"wrap"` ends the session and discards any unfinished take. Takes never overlap, and every sound or cut occurs inside a take.

Return true as soon as a **finished** take qualifies. Return false at wrap if none did. Brackets show the input lines and any lines still unread after the call.

```text
HasUsableTake() input ["roll", "reply", "lead", "reply", "cut", "wrap"] -> true, unread ["wrap"]
HasUsableTake() input ["roll", "lead", "reply", "noise", "cut", "wrap"] -> false, unread []
HasUsableTake() input ["roll", "lead", "cut", "roll", "reply", "cut", "wrap"] -> false, unread []
HasUsableTake() input ["roll", "noise", "cut", "roll", "lead", "reply", "cut", "wrap"] -> true, unread ["wrap"]
HasUsableTake() input ["roll", "lead", "reply", "wrap"] -> false, unread []
```

### 1.20 — Which wings can the actor reach?

<!-- practice-index: simulate boolean composition structs -->

`static Wings ReachableWings(bool startsLeft, Passage first, Passage second)`

An actor must pass through two partitions on the way to the stage. There is a left lane and a right lane. At each partition the actor chooses one open passage. A straight passage keeps the actor in the same lane. A crossover lets the actor move diagonally from either lane to the opposite lane. The actor can change lanes only by taking a crossover.

A supplied `Passage` struct has three public boolean fields, in order: `LeftStraight`, `RightStraight`, and `Crossover`. True means open. The actor starts in exactly one lane, left if `startsLeft` is true and right otherwise. Return a `Wings` struct with public boolean fields `Left` and `Right`. Mark a wing true if **some** route through both partitions reaches it. Two different routes may reach different wings.

```text
ReachableWings(true, Passage(true, false, true), Passage(true, true, false)) -> Wings(true, true)
ReachableWings(true, Passage(false, false, true), Passage(false, false, true)) -> Wings(true, false)
ReachableWings(false, Passage(true, false, false), Passage(true, true, true)) -> Wings(false, false)
ReachableWings(true, Passage(true, false, true), Passage(false, true, false)) -> Wings(false, true)
```

[All practice problems](index.md)
