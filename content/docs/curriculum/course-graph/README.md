---
title: A course plan to challenge
draft: true
---

# A course plan to challenge

**My bet is that the book should keep returning to three questions. What gets copied? What has to survive the next step? Which part of this solution can I give a name and reuse?** The existing chapters give students four increasingly demanding kinds of data on which to answer them. I would keep that organization, including the early structs and the generic ending.

[Read the full sequence and the eight decisions](sequence.md) · [Inspect the proposed objectives](plan.json) · [Compare the previous 39 groupings](../lesson-map/README.md)

This is a competing plan for steps 1 and 2 of the [authoring framework](../lesson-authoring/README.md). I would review the 27 units first. Inside them are 70 candidate lessons with 376 observable objectives. A unit is a useful stopping place in the book. A lesson is the smallest group of objectives I currently think deserves a separate explanation and independent check. A class meeting can cover part of a unit or several short lessons. None of the counts are quotas.

## Weaving applied (16 Dec 2026)

Version 2 of `plan.json` applies the decisions in the weaving review. A backup of version 1 sits outside the repo.

- **Three tight cycles became one lesson each,** because each idea is defined in terms of the other. NUM joined BIND (types and values), ALIAS joined ARR (arrays and references) and WALK joined NODE (null and the end of a chain). The guest objectives keep their order and are renumbered after the host's (NUM-1 is now BIND-7, ALIAS-1 is ARR-7, WALK-1 is NODE-5). Each merged lesson records what it absorbed under `woven`.
- **Two lessons moved.** PARAM now follows ARR, so *Visit every slot once* comes after *What can a caller see afterwards?*, and NEW sits beside WRITE in Traverse and modify.
- **Each unit is one five-part lesson page,** so three units split where one opening example cannot carry both halves: Control a range became Loop forms and Collect or stop, Summarize or search became Keep a result and Stop early, and Separate behavior from traversal became Use and build a traversal and Combine passes. USE no longer recaps PIPE-1, which now comes after it.
- `build.mjs` allows up to 12 objectives per lesson, since objective count sets quiz load, not lesson length.

The [woven objectives](sequence.md#woven-objectives) retain the original 339 IDs. Ten contrasts and two client/implementation pairs add 12 joint objectives. Four recurring ideas add 12 retrieval tasks. Thirteen new style objectives join the two in SHORT, giving 15 unscored opportunities across 14 acts.

The act that completes a comparison owns its joint objective. BUILD and FOLD supply the client contract for the joint task. USE-2 stays optional, so a route can teach implementation first. For a return, `from` names the earlier example and `cue` asks for retrieval on new data. If `from` is in `recap`, offer the earlier example after the attempt. Only `requires` affects scheduling. AGG asks students to rewrite the range sum independently. Each style task compares working alternatives, elicits a preference (47), checks a stated rule (42) and offers a restyle (49). Keep style out of mastery totals.

The [construct list](../lesson-authoring/construct-list.md) defines the IDs in `constructs`. The graph checks ownership and coverage. The [Keep a result spec](../lesson-authoring/keep-a-result.md) maps AGG, MEAN and BEST to the catalog and distinguishes what this page builds from what it assesses.

## The route I would teach

| Chapter | Units in reading order | What I would want to see before moving on | Lessons |
| --- | --- | --- | ---: |
| 0 · Before you begin | Read a program | Predict a run, locate the first disagreement and correct the explanation. Supply all syntax. | 1 |
| 1 · Booleans | Store an answer → combine rules → name and check a rule → repeat → model a small system | Build and test a named decision over a record. Explain why the caller’s copy survives an update. Write an interaction that terminates. | 13 |
| 2 · Integers and doubles | Represent quantities → classify and validate → loop forms → collect or stop → decompose → report | Choose a seed, bound, update and stopping argument. Explain integer and fractional results. Compose helpers over numeric records and trace a recursive return. | 14 |
| 3 · Arrays | Share storage → traverse and modify → keep a result → stop early → build results → sort and check → use and build a traversal → combine passes → combine records | Decide between a change to the input, a fresh collection and one answer. Implement a traversal, parameterize its behavior and explain sharing inside copied records. | 24 |
| 4 · Classes and linked lists | Protect state → follow a chain → edit links → recurse over a suffix → adapt traversals → abstract over types | Defend a list invariant through edits, then explain which parts of a generic pipeline depend on the element type and which depend on the result type. | 18 |

The default path visits every lesson. A dependency tells an author what they can assume when a path changes. The chapter exits above combine several independent achievements. Completing the last lesson alone would leave holes in that evidence.

## The first three arguments I would have

1. **Is the opening too long?** I would try a concrete decision before a full truth table. Then I would teach named methods and test all the cases of a Boolean function before repeating a conversation. If the first chapter feels slow, move WHILE and RETRY immediately after SCOPE, keeping the acceptance test inline. CALL and WHILE both need the same four earlier lessons when taken as whole lessons. Neither needs the other.
2. **Does the book spend too long away from objects?** The default keeps all the array work together. My strongest alternative takes CLASS and THIS immediately after ARR, then returns to VISIT. Students can compare a copied Boolean record, a shared array and two names for one class instance while all three are fresh. The price is interrupting indexing practice. Try the comparison before deciding to move the entire linked-list chapter.
3. **How many full lesson cycles can this book afford?** At the current 8–15 questions per quiz, 73 separate quizzes imply 584–1,095 items before exercises. I would keep the distinctions in the graph and test whether SCOPE can live inside IF, MEAN inside AGG, PAIR inside QUANT and SHORT inside REST. Objective count no longer sets lesson length (the check now allows up to 12), so these combinations are judged by whether one example can carry them. I would first protect independent work on copies, call frames, recursion, allocating a result, and rewiring a list.

## Four threads to follow

| Idea | First encounter | What changes later |
| --- | --- | --- |
| Assignment and identity | BIND → STRUCT | ARR, now taught with array references, changes what the copied value refers to. PARAM crosses a call boundary. INSIDE combines a copied record and a shared array. CLASS and NODE extend the same question to a graph of objects. |
| Preserving progress | WHILE → COUNT | VISIT adds an access that must be safe. KEEP introduces a second position. NODE, now taught with the chain walk, replaces an index with a reference. SPLICE asks which links must survive. |
| Accumulating a result | TOTAL → AGG | MEAN needs a denominator. FOLD lets a caller choose the update. LFOLD carries it through recursive calls. OUT allows a result type different from the element type. |
| Deciding correctness | PROVE | Exhausting Boolean cases is feasible. AUDIT uses counterexamples and distinguishes return values from side effects. FAIL, EQUAL and SPLICE require the contract to settle edge cases first. |

These threads are conceptual comparisons. The dependency view shows which skills are actually required. For example, INSERT now requires SELECT-3 because its final comparison asks which sorting invariant holds after a pass. Introducing `for` before VISIT is a much more consequential choice. Under this plan 26 later lessons depend on it directly or indirectly. Moving it later means rewriting the first traversal in terms of `while`.

## How to inspect a claim

In **Sequence**, pick a lesson or search for a skill. In **Dependencies**, choose a prerequisite ID to see the exact act that the later objective assumes. **Required path** collects the prerequisites in reading order. **Drop** shows the impact of omitting a whole lesson with no substitute. **Optional recall** can be skipped or briefly recapped. **Decisions** gives the cost of each recommendation and what would change my mind.

The graph distinguishes whole-lesson scheduling from partial mastery. A lesson edge exists if even one objective needs a skill in the other lesson. The path and impact counts assume the author schedules whole lessons. Someone who already has the cited skill can proceed without completing unrelated objectives. In particular, USE requires tracing selection and accumulation, while BUILD requires writing the underlying traversals. Both paths can start from the same source material.

## Coverage and limits

The source boundary is the [current book inventory](../current-book-outline.md), from the home page through Chapter 4. All 432 source segments from the [corrected ledger](../lesson-map/source-coverage.md) have exactly one primary destination. Mixed review sections also have secondary uses. The original 39 groupings and the shorter [beta release decision](../../adr/0001-compress-beta-core-path-around-primary-homes.md) stay intact. The current beta opening overlaps RUN, BIND, INPUT, IF and LOGIC. A future lesson split would need its own approval before changing those routes.

The source check establishes retention at the passage level. It does not certify individual problems, answer keys or learning outcomes. Adjacent labs, projects, the methods bank and the broader practice taxonomy remain places to look for later transfer work. Grids, simulations and a full text-processing course do not become new requirements just because the practice bank contains them. The ten source issues have [proposed resolutions](sequence.md#source-decisions).

Each objective inherits its object from its lesson. Its act, direction, scale, misconception and prerequisites are specific to that objective. The [review settings](review.json) supply provisional mastery criteria by direction and candidate evidence families by level. The examples of evidence are possibilities only. The pilot selects problem-kinds and specifies the support to fade. Timing and classroom validation remain open.

## Maintain this proposal

Edit `plan.json` for the sequence, objectives and source ownership. Edit `review.json` for the arguments, source decisions and suggested defaults. From the repository root, run the following commands to rebuild the readable sequence, check it and select the instructor view on the shared preview.

```sh
node content/docs/curriculum/course-graph/build.mjs --write
node content/docs/curriculum/course-graph/build.mjs --check
npm run preview:show -- graph
```

The build checks source hashes, contiguous coverage, references, level sequences, objective counts, unique identities and prerequisite order. The view is also available as a standalone file with embedded data and fonts.

```sh
node content/docs/curriculum/course-graph/build.mjs /tmp/FunCS-graph.html
```

