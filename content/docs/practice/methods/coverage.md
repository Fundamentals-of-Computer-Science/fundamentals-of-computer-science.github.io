---
title: "Practice bank coverage and gaps"
draft: true
---

# Practice bank coverage and gaps

The bank contains **134 problems**, including **34 transfer problems** that put familiar tools to work in unfamiliar situations. Finding a match or choosing the best has the most primary assignments (23), followed by constructing or emitting a result (21). The table breaks every family down by chapter. [Family table](by-family.md) · [Transfer problems](transfer.md)

## Five modeling families added after the first 124 problems

Each row identifies a case that requires more than the closest earlier exercise. The two new problems in each row share a modeling question and ask students to do different work with the answer. These groups are indexed alongside techniques, so the nine primary-family totals still count each problem once. [Browse the five groups](by-technique.md#modeling-problems)

| Modeling question | What the closest earlier problem leaves open | Two ways to practice it |
| --- | --- | --- |
| **How do independent records agree or disagree?** | 3.15 tallies a single collection. A delivery can contain every expected crate type and still have too many of one and too few of another. | Report the signed difference for each crate type. Then reconcile two editors’ changes against an original catalog, where two edits to the same card can both be valid. [Delivery slips](chapter-3.md#340--reconcile-the-delivery-slips) · [Catalog edits](chapter-3.md#341--bring-two-catalog-edits-back-together) |
| **Which periods describe the final coverage?** | 2.21 measures overlap and 3.38 finds peak demand. Neither result tells a caller when *every* uninterrupted period starts and ends. | Combine unordered closure notices, including a notice that bridges two others. Then resolve later corrections that can split an earlier restriction or erase it altogether. [Closure periods](chapter-3.md#342--publish-the-days-the-gallery-was-closed) · [Corrected schedule](chapter-3.md#343--prepare-the-gallerys-corrected-access-schedule) |
| **What does sharing an edge imply?** | 3.30 totals columns. Rearranging marked cells can preserve those totals while changing a shape's boundary or disconnecting a route. | Count exposed sides, including the edges of a hole. Then judge whether a marked floor forms one open trail: a separate loop can pass every local neighbor-count check and still invalidate the trail. [Mural trim](chapter-3.md#344--order-trim-for-a-tile-mural) · [Walking trail](chapter-3.md#345--is-the-marked-trail-one-continuous-line) |
| **What belongs inside which instruction?** | 1.19 has one active take. 4.23 wraps a center in a chain of layers. A script can open the same kind of section twice, close one, and continue inside the other. | Locate the first close that violates nesting. Then interpret a valid score whose repeated groups contain both sounds and other repeated groups. [Stage directions](chapter-4.md#432--flag-the-first-bad-stage-direction) · [Sound score](chapter-4.md#433--which-sound-plays-on-that-beat) |
| **Which legal actions will produce the requested outcome?** | 3.34 drives a cart using supplied commands. 4.31 chooses a feasible cast. Here the method must return instructions that can actually be performed in order. | Plan a shortest carriage route, including ties and unreachable targets. Then produce wagon moves when only the most recently parked wagon can leave the holding track. [Printer carriage](chapter-3.md#346--program-the-label-printers-carriage) · [Scenery wagons](chapter-4.md#434--send-scenery-wagons-onstage-in-cue-order) |

## What changed in the three priority areas

| Area | Earlier practice | What the transfer problem adds |
| --- | --- | --- |
| Whole-collection decisions and early exit | Students checked mirrored pairs, looked for a qualifying pair, and filtered readings. | A museum manifest lists exhibits, but the inspector checks physical crates. A repeated crate needs no second inspection, and one broken seal stops unloading. A correct result includes which crates the inspector actually checked. [Clear the crates](chapter-3.md#332--clear-the-crates-for-unloading) |
| Sorting records with tied keys | Students performed selection-sort passes, counted insertion shifts, merged sorted inputs, and ranked finishers already in order. | The dispatch board takes unordered trips. Two different combinations of travel time and arrival deadline can imply the same last departure. The board must respect request order when that happens. [Dispatch board](chapter-3.md#333--put-the-crate-trips-on-the-dispatch-board) |
| Simulation with an array | The original six simulation problems all fell in Chapters 1 and 2. | Moving a case changes which later cart moves can succeed. The installation schedule adds a different time rule: exhibits finished this evening can unlock work only tomorrow morning. [Case cart](chapter-3.md#334--drive-the-case-cart) · [Opening day](chapter-3.md#335--set-a-date-for-opening-day) |

The array chapter now has one problem specifically about inspecting distinct items until failure and one about ordering records by a derived key while preserving ties. The array simulations offer two different ways to reason about change over time. Binary search still has a single stretch problem. [Array problem-solving lesson](../../../ch3/ch3-3.md) · [Binary search practice](by-technique.md#binary-search)

## What students have to model

| Setting | Tools students have already studied | An inference the situation leaves to them |
| --- | --- | --- |
| Rehearsal | Boolean expressions, methods, and structs | Two cue-desk diagrams can show different connections yet predict the same result for every pedal setting. A test must distinguish their predictions. [Pedal test](chapter-1.md#118--choose-one-pedal-test) |
| Print shop | Integer arithmetic, numeric comparisons, and bounded loops | A rounded percentage can fit multiple run sizes. Even a surviving count and percentage together can fail to identify a unique total. [Smudged print report](chapter-2.md#230--reconstruct-a-smudged-print-report) |
| Museum move | Arrays, traversal, and decisions | A blank spot on a damaged rubbing may be certain ink, certain blank, or genuinely undecidable from the surviving marks. [Damaged mosaic](chapter-3.md#337--read-the-damaged-mosaic-rubbing) |
| Theater production | Classes, reference identity, arrays, and linked structures | An independent rehearsal desk must reproduce the connections among controls. Two dimmers at the same level can still be different objects. [Rehearsal preset](chapter-4.md#429--make-a-lighting-preset-for-rehearsal) |

## How the index works

**Chapter** tells students when the necessary tools are available. **Family** captures the main job the caller needs done. **Technique** identifies a reusable procedure or constraint that makes the problem worth finding again. Every prompt has one family and can have several technique tags. Family counts add to 134. Technique counts overlap.

For example, `SumPrimes` belongs to *Count or summarize*. The caller wants one total across the input. It also appears under *Divisibility* and *Running totals and products*. `HasPairTotal` returns a boolean, but the student must locate a pair, so it belongs to *Find a match or choose the best*. These choices let someone looking for search practice find problems with different return types. [Sum the prime numbers](chapter-3.md#309--sum-the-prime-numbers) · [Find two tickets with a given total](chapter-3.md#313--find-two-tickets-with-a-given-total)

I used three existing classifications to choose the level of detail:

- **CodingBat** groups exercises by familiar entry points such as logic and arrays, and also by recursion and functional operations. The book's chapter index already provides the familiar entry points. The technique index carries the cross-chapter ones. [CodingBat Java practice](https://codingbat.com/java)
- **Astrachan and Wallingford's *Loop Patterns*** distinguishes searching, processing every item, and keeping an extreme value. Those distinctions explain why a circular stop search, a prime sum, and a closest-reading search deserve different routes through an array bank. [Loop Patterns](https://www.cs.uni.edu/~wallingf/patterns/loops.html)
- **The USACO Guide** uses simulation as a broad topic and gives techniques such as two pointers and binary search their own modules. This bank uses that difference in scale to separate a problem's main job from an approach a student can practice. The course determines which topics count as gaps. [Bronze topics](https://usaco.guide/bronze) · [Silver topics](https://usaco.guide/silver)

The nine families are editorial assignments for this bank. A tag marks focused practice called for by the prompt or a central course-level approach. For example, *Required recursion* covers the five prompts that explicitly require it. A recursive solution is possible for many other prompts. The counts describe opportunities to practice. They give no measure of student mastery or of how many exercises a class needs.

## Adding the next problem

Put one hidden classification comment after the numbered problem heading. For `SumPrimes` it reads `<!-- practice-index: summarize divisibility accumulation -->`. The first entry is the primary family. The remaining entries are technique tags. Choose the family from the caller's intended outcome, then add the techniques someone might deliberately seek when choosing this exercise. The [index builder](build-index.mjs) lists the accepted names.

From the book's `content/` directory, run `node docs/practice/methods/build-index.mjs` to regenerate the navigation pages. A numbered problem under a chapter’s `## Transfer problems` heading also appears on the transfer page. Add `--check` to verify the saved pages. The builder reports missing classifications, unknown names, and duplicate problem IDs. Revisit the coverage notes when additions change the counts or the kinds of practice available.

[Programming methods practice bank](index.md)
