---
title: Weaving the v1 course plan into connected lessons
draft: true
---

# Weaving the v1 course plan into connected lessons

Snapshot exported 16 Dec 2026 from the live doc: https://claude.ai/artifact/83GWNt2wJFqWuSwFH3rpy2 . When the two disagree, the live doc wins. Companion to the [lesson authoring framework](README.md).

## Summary

Four ways to weave the v1 plan's 73 lessons together all pass its dependency graph, and a fifth rule sits under them: ideas that can only be defined in terms of each other become one lesson. I'd combine them. Merge three tightly bound pairs (types and values, arrays and references, null links and the end of a chain). Make each unit one five-part lesson page, with its lessons as acts, and split a unit only where its one opening example can’t carry its ideas, not because it has many objectives. Add one "return" objective each time a procedure moves to a new data type. Style runs through fourteen existing lessons rather than waiting for lessons of its own.

| Option | What it weaves | Strengthens | Costs | Verdict |
| --- | --- | --- | --- | --- |
| A. Contrast clusters | Two or three ideas that share a mistake or a decision, taught in one lesson | Discrimination: knowing which idea applies | None force a move; one dependent lesson follows its page | Use for 8 to 10 clusters |
| B. One procedure across data types | The same plan on a range, an array, a chain and in recursion | Transfer, and seeing the plan apart from its data | One extra objective per return; editorial work on paired examples | Use on 4 threads |
| C. Use it, then build it | Calling a supplied tool and implementing it, in one lesson | Abstraction, and a reason to build the tool | Longer lessons in the behaviour-passing and list units | Use for 2 pairs |
| D. Units as lessons | All lessons in a unit share one example, pre-quiz, quiz and exercise set | Fewer, richer cycles: 24 to 28 quizzes instead of 73 | A unit that needs two guided examples splits | Use as the frame |

Plan file read: `content/docs/curriculum/course-graph/plan.json`, version 1, 15 Dec 2026. The tight-cycle merges, the two moves and the unit splits are now applied in version 2 of that file (16 Dec 2026): 70 lessons in 27 units, with the same 339 objectives. The [updated sequence](../course-graph/sequence.md) now includes 12 joint decisions, 12 returns and 15 style objectives across 14 acts. Two style objectives already belonged to SHORT. The [pilot](keep-a-result.md) uses the resulting order. Counts below describe the original review.

## How each weave was judged

A weave is worth making only if it adds a joint objective that neither lesson has on its own. The test is a question students can answer only by holding both ideas at once. Each candidate was also checked against the plan's lesson graph:

1. **No cycle, and every intermediate included.** Merging lessons must not create a loop. Any lesson that needs one member and is needed by another sits on a path between them, so it must be woven into the merged lesson too. None of the merges below has such a lesson; the one candidate that did (identity and equality) is set aside in the tight-cycle section.

a. Anytime something is a tightly bound cycle. It actually becomes one distinct lesson. An easy example is it’s hard to differentiate between defining types and values because of value as a piece of data that has one type and a type is a defining class of values and as such those definitions are tied together, and when we teach one definition, we should teach the other and further the lesson that teaches them should be one.

2. **Distance in the order does not count against a weave.** The order is ours to change. The merged lesson goes at the earliest point after every prerequisite of both members. The real cost is any lesson that needs a member but sat before that point: it moves after the merged lesson. Each table lists those moves.

a. Right now, I don’t think distance necessarily matters for a couple of reasons one we are describing the sequence as is so we don’t need to consider if we have to jump way ahead in our lessons as long as we don’t have many dependencies missed now we do have to be careful that we end this new woven lesson that we include any intermediate dependencies that exist between lesson a and the woven together lesson B so if there are any dependencies in between them, they must be included to be able to weave those two together

3. **Examples, not objectives, set the length.** A lesson’s text is as long as the guided examples it needs. Several objectives can share one program, the way a memory model, initialization and scope all show in a few lines. The objective count still matters for the quiz and exercises, because each objective needs its own evidence, so the tables keep it as a quiz-load figure.

a. A number of objectives should not always necessarily correlate to a longer lesson easy examples are that if my goal is for students to understand a general memory model, a how a value type works variable updating initialization versus instantiation, and then scope of a variable that can be like seven learning objectives, but to teach those it’s really only one code example therefore, some learning objectives take little space in a lesson. This does not mean that I would ideally have all those in one example I’m just saying they can all be exemplified in one set of code.

4. **Shared trap.** The members' traps in `plan.json` point at the same wrong idea, or the same decision.

## Tight cycles: ideas defined together become one lesson

Some pairs of ideas can only be defined in terms of each other. A value is a piece of data with exactly one type, and a type is the set of values it allows, so teaching one definition without the other leaves a hole. These pairs become one lesson before any other weave is considered. The test is that each idea’s definition uses the other’s name.

| Bound pair | Lessons merged | Each defined by the other | Where the lesson goes | What moves | Objectives (quiz load) |
| --- | --- | --- | --- | --- | --- |
| Types and values | *What did the assignment keep?* and *What can this number represent?* | A type is the set of values a variable may hold; a value belongs to one type (bool, then int and double) | Right after *Follow one complete run* | Nothing | 10 |
| Arrays and references | *Which slot does this name?* and *Two variables, how many arrays?* | An array variable holds a reference; allocation is what makes a new array to refer to | Where *Which slot does this name?* is now | Nothing | 9 |
| Null and the end of a chain | *Where does the chain end?* and *Advance without losing the head* | A node is reachable if a walk from the head arrives at it; a walk ends when the next link is null | Where *Where does the chain end?* is now | Nothing | 9 |

Two more pairs pass the definition test but should not merge:

- **Identity and equality** (*Two variables, how many arrays?* and *What counts as the same element?*). Eight lessons sit on the path between them, from *Make an object with an identity* to *Change the element type once*, and all eight would have to be woven in. *Two variables, how many arrays?* already asks students to tell equal contents from shared identity, so the later lesson returns to that definition instead (the Copy or share thread in option B).
- **Value copy and identity** (*Keep related flags together* and *Make an object with an identity*). Nothing sits on the path, but merging would pull three composition lessons (*From a conversation to a decision*, *Make a value out of several numbers*, *Separate input, calculation and reporting*) after the arrays unit. A return objective on *Make an object with an identity* gets most of the benefit for none of the moves.

One pair is worth a second look: *Where can a name be used?* and *Give a rule a name*. A parameter is a name whose scope is the method body, which is close to a co-definition. *Give a rule a name* is already in the Return or display cluster, so merging would make one three-lesson page.

The types and values merge also gives the language and math strands their first definitions. That lesson is where “type”, “value” and “well-formed” get boxed definitions that every later lesson uses.

## Option A: contrast clusters

This weave pairs ideas that students confuse with each other, so each is learned by how it differs from the other. It gives the strongest lessons of the four options. The table lists the clusters where the plan’s own traps point at one wrong idea.

| Cluster | Lessons | The shared mistake or decision | Joint objective (new) | Objectives (quiz load) | Moves or weaves in |
| --- | --- | --- | --- | --- | --- |
| Which seed? | *Which value survives the scan?* and *Keep a value or its position?* | “The first item is a universal seed” against “zero belongs to every input” | Given a reduction, choose its seed (identity, first element, or none) and give the input that breaks the wrong one | 10 | *What is the denominator?* follows the page |
| When can I stop? | *First match or no match?*, *One witness or every element?* and *Is the whole sequence in order?* | Early exit: “first mismatch proves absence”, “one passing element proves all” | Given a claim, say whether one witness settles it, every element must be checked, or each pair must be | 15 | None |
| Return or display? | *Give a rule a name* and *Return a value or perform an action?* | “Returned text appears automatically”; “computing a value displays it” | Classify helpers by what a caller can use, and rewrite a display helper as a query plus an action | 12 | None |
| Whole or fraction? | *Whole groups and leftovers* and *When does a fraction disappear?* | “A late cast restores a fraction” | Predict where a fraction is lost, then move the cast to the earliest operation that keeps it | 12 | None |
| Change it or copy it? | *Change values without losing one* and *Build a result without touching the source*, with *What can a caller see afterwards?* recapped | “A new array satisfies a mutation contract”; “equal output proves independence” | For a spec, choose in-place change, a fresh result or one answer, and show the caller-visible difference | 10 | None; *Build a result without touching the source* moves up six places |
| Two names, one array | *Two variables, how many arrays?* and *What can a caller see afterwards?* | “A parameter aliases the caller variable” | Trace one array through an alias and through a call, and say which rebinding the caller sees | 7 | None |
| Copied record, shared inside | *Which record did I change?* and *What is shared inside a copy?* | “Extracting an element aliases its fields” against “a value copy duplicates the entire object graph” | Predict which of two writes survives: one to a copied record’s field, one through its array | 7 | None |
| Collect all or stop at first? | *Turn a range into one answer* and *Stop at the first witness* | “Leaving the loop proves success”; “skipping a contribution skips progress” | Given a numeric question, choose accumulate or search and justify where the loop may end | 10 | None |
| Two sorting invariants | *Place the next minimum* and *Make room in a sorted prefix* | “One pass sorts the entire suffix” against “the prefix already contains the final minima” | Given a half-sorted array, say which sort produced it and what is final | 10 | None |
| First match wins | *Combine rules and predict skipped work* and *Which rule wins?* | “All matching branches run” | Rewrite a priority rule as one compound condition and as ordered branches, and give an input that separates them | 11 | None |

No cluster has a lesson on the path between its members, so none needs an intermediate lesson woven in. Two only look far apart. *Change values without losing one* and *Build a result without touching the source* are six lessons apart, but none of the six needs either of them, so *Build a result without touching the source* can move up beside its partner; the chapter 3 exit asks exactly this question. *Two variables, how many arrays?* and *What can a caller see afterwards?* are split by *Visit every slot once*, which neither needs, so it simply follows the page.

Three candidates were rejected as weaker. *Which values does this loop visit?* with *Move the update into the header* is a style choice between two spellings, so it moves to the style strand. *Change the first link* with *Edit through the predecessor*, and *What is waiting for a return?* with *One computation, loop or recursion?*, are each a simple case and its general case, not two ideas mistaken for each other. Keep each pair in one unit, but as a sequence rather than a contrast.

## Option B: one procedure across data types

The plan’s threads already name procedures that return on new data. This weave makes each return explicit. The new lesson’s guided example opens with the earlier solution beside the new one, with the same subgoals and a different traversal. Each return adds one joint objective: re-express the earlier solution in the new representation and name what changed.

| Thread | Returns, in order | The joint objective on each return |
| --- | --- | --- |
| Accumulate | *Turn a range into one answer* (a range) → *Which value survives the scan?* (an array) → *Advance without losing the head* (a chain) → *Solve the same question on the tail* (recursion on the rest) → *Carry an answer along a chain* (an accumulator argument) | Rewrite the previous sum over the new data, keeping seed, contribution and result, and name the one subgoal that changed (how the next item is reached) |
| Search for a witness | *Stop at the first witness* (a range) → *First match or no match?* (an array) → membership in *Give the list a public boundary* (a chain) | Keep the found and exhausted exits identical while the cursor changes from a number to an index to a reference |
| Keep the best | *Keep a value or its position?* (an array) → *Who decides what best means?* (a supplied comparison) → *What if there is no maximum?* (no answer on an empty list) | Same scan, but who decides what best means moves from the loop to the caller, and empty input moves from a seed to a thrown error |
| Copy or share | *What did the assignment keep?* → *Keep related flags together* → *Two variables, how many arrays?* → *What is shared inside a copy?* → *Make an object with an identity* | Predict, for the same pair of assignments, what a later change shows through the other name, for each type of value |

This is the reverse of option A. A contrasts two ideas on the same data. B holds one idea fixed and varies the data, which variation theory calls generalization. The two work together: a return lesson can reuse the earlier lesson’s quiz item as an interleaved item, now on new data.

It costs one extra objective per return, about 12 in all, plus the editorial work of writing paired examples. Most of the prerequisite edges already exist. Three would be new: *Advance without losing the head* on *Which value survives the scan?*, *Give the list a public boundary* on *First match or no match?*, and *Two variables, how many arrays?* on *Keep related flags together*. They can be soft edges, recapped in the pre-quiz, because the new lesson does not need the earlier one to be taught.

## Option C: use it, then build it

The plan separates calling a supplied tool (*Choose a supplied traversal*, and the clients in *Produce a list in encounter order*) from implementing it (*Factor behavior out of a loop*, *Make the update an argument*). Its review rightly says the two need separate evidence. Taught in one lesson, using first gives building a reason. The student has already relied on Map’s contract and now has to keep it.

| Pair | Lessons | Joint objective (new) | Objectives (quiz load) | Moves or weaves in |
| --- | --- | --- | --- | --- |
| Map, Filter and ForEach | *Choose a supplied traversal* and *Factor behavior out of a loop* | Given a client call and an implementation, predict the client’s result and find the line of the implementation that would break the client’s assumption | 8 | None |
| Fold | *Pass the operation itself* and *Make the update an argument* | Write the combiner for a supplied fold, then implement the fold and show that the same combiner gives the same answer | 11 | None; the two lessons between them need neither on the path |

The two evidence claims stay separate as objectives, so the review’s concern holds: a student can meet the using objectives without the building ones. Only the lesson page is shared.

The pattern also fits list behaviours in chapter 4. *Produce a list in encounter order* implements ForEach, Map and Filter over a chain. Its guided example can open on a client call written in *Choose a supplied traversal*, unchanged, now running on a list.

## Option D: units as lessons, lessons as acts

This weave changes the unit of the five-part cycle rather than any single lesson. Each of the 24 units becomes one lesson page: one guided example, one pre-quiz, its lessons as acts with their mini checks, one quiz and one exercise set. The plan’s lessons keep their objectives and edges, so the graph and the evidence claims don’t change.

It fits the beta, whose pages already hold three acts, and the units average three lessons. It also answers the plan’s own quiz-load question. 24 quizzes at about 12 items each is roughly 290 items, against 584 to 1,095 for 73 quizzes.

Every page opens with one full guided example, and its lesson text can use as many further examples as make sense; there is no limit. So a unit splits only where one opening program cannot carry its ideas. The units range from 3 to 28 objectives, but size alone is not the reason to split. Three units hold two plans that compete with each other, which one opening program can’t show, and each splits along an option A or C line. A fourth may not need to:

| Unit | Objectives (quiz load) | Why one example is not enough | Split into |
| --- | --- | --- | --- |
| Summarize or search | 28 | A full scan and an early exit are different programs; one cannot show both endings | Keep a result: *Which value survives the scan?*, *Keep a value or its position?*, *What is the denominator?* Stop early: *First match or no match?*, *One witness or every element?*, *Is the whole sequence in order?* |
| Control a range | 22 | Loop spelling and loop purpose need different programs: one counted loop written two ways, then a total against a search | Loop forms: *Which values does this loop visit?*, *Move the update into the header*. Collect or stop: *Turn a range into one answer*, *Stop at the first witness* |
| Separate behavior from traversal | 22 | Using a supplied traversal and building one start from different code (a client call, then a loop to factor) | Pass a behaviour: *Which result feeds the next pass?*, *Pass the operation itself*, *Choose a supplied traversal*. Build the tool: *Factor behavior out of a loop*, *Make the update an argument* |
| Abstract over data types | 21 | Probably is enough: one generic list program can show a fixed element type and a Map that changes it | Keep as one page unless *Read the types through a whole program* needs its own program; if so, Same type and Another type as before |

That gives 27 pages, or 28 if Abstract over data types splits. Three more units sit at 18 objectives: Store an answer and act on it, Name and check a rule, and Follow a chain. Each can be one page, since one program carries it; the cost is a long quiz. Store an answer and act on it grows to 22 with the types and values merge, so its recognize and translate rungs should stay in the mini checks and out of the quiz.

The cost is the guided example. One program has to carry three lessons’ ideas, which is easy for a contrast cluster and hard for a unit that is only a sequence. Where no single example fits, the unit can open with two short examples instead.

## Weaving style through the lessons

The plan has 2 Style objectives out of 339, both in *How much can the notation hide?* Style doesn’t need lessons of its own to get started. Fourteen lessons already contain a real choice between equivalent forms. Each can take one Style objective and a short style note as its last act. Its checks are a preference question (problem-kind 47) and a rule check (problem-kind 42), and one exercise asks for a restyle.

| Lesson | The style choice | A rule to check |
| --- | --- | --- |
| *Give a rule a name* | Method names as verbs, variables as nouns; PascalCase against camelCase | Every method name starts with a verb |
| *Return a value or perform an action?* | One method that computes and prints, against a query plus an action | A query never writes to the console |
| *Which rule wins?* | Nested branches against ordered branches against one compound guard | No branch tests a case an earlier branch already settled |
| *Turn a range into a result* | An `if` chain against a switch expression | A mapping from value to value uses a switch expression |
| *Which values does this loop visit?* and *Move the update into the header* | `while` against `for` for a counted loop | A loop with a counter declared only for the loop uses `for` |
| *Stop at the first witness*, *First match or no match?* and *One witness or every element?* | Early return against a flag with a single exit | A search returns as soon as its answer is known |
| *Visit every slot once* | An index loop against `foreach` | A loop that never uses the index uses `foreach` |
| *Pass the operation itself* | A named method against a lambda | A behaviour used once and under one line is a lambda |
| *Who is allowed to make a change?* | A property against getter and setter methods | No public field |
| *Choose a supplied traversal* | A loop against a method pipeline | Each pass in a pipeline has one job |
| *How much can the notation hide?* | Block bodies against expression bodies | Unchanged: the plan’s existing Style objectives |

These choices are also the axes the style tournament needs: naming, branch form, loop form, exit style, behaviour form and pipeline form. A tournament placed after chapter 3 can draw on six axes students have already met, which gives 64 variants of one program.

Style objectives don’t count toward mastery. Style is about experimenting, not proficiency, so its measure is being **well traveled**: having tried each form on each style axis and said which one you’d choose and why. The site has no accounts or saved state yet, so for now “well traveled” is shown to students as a checklist of the axes they’ve met, not as a score.

## Recommended mix and what to try first

Use D as the frame, A to decide how units split and which lessons share a page, B on the four threads, and style as a strand. C applies in the Separate behavior from traversal unit only.

1. **Tight cycles first:** types and values, arrays and references, and null and the end of a chain each become one lesson. **Frame:** one five-part page per unit, 27 or 28 pages, split only where one opening example can’t carry the unit. The lesson text uses as many examples as it needs.
2. **Inside each page:** where its lessons form a contrast cluster, the guided example shows both ideas and the page carries the joint objective. Where they only form a sequence, the acts run in order with no joint objective.
3. **On each return:** the guided example opens with the earlier solution beside the new one, and one quiz item from the earlier lesson comes back on the new data.
4. **Separate behavior from traversal:** split it as *Pass the operation itself*, *Choose a supplied traversal* and *Factor behavior out of a loop* on one page, then *Make the update an argument* with *Which result feeds the next pass?*, so using and building share a page. That replaces the split in option D’s table.
5. **Style:** one Style objective in each of the fourteen lessons above, and the tournament after chapter 3.
6. **Moves:** *Build a result without touching the source* up beside *Change values without losing one*, and *Visit every slot once* after *What can a caller see afterwards?*. Neither move leaves an intermediate dependency to weave in.

The added cost is about 10 joint objectives, 12 return objectives and 14 style objectives, which is 36 on top of 339. The savings come from quizzing 28 pages instead of 73 lessons.

**Pilot:** the “Keep a result” page (*Which value survives the scan?*, *Keep a value or its position?* and *What is the denominator?*). It has a contrast cluster (which seed?) and a return on the accumulate thread, from *Turn a range into one answer*. It is also the lesson the framework already works through. One page tests every part of the mix except style and option C. Add the early-return style note to its sibling page, “Stop early”, to cover style too.

### Tracking clusters by their instances

Clusters are not named in the plan. Each instance a page uses is recorded instead, so the book can be searched for everything it has taught about one idea. A cluster is then just the set of instances that share a concept and include a contrast.

Each instance is an Example record in the course database. It names the concept, the case, the answer, whether it is a standard case or the contrast, the problem-kind, the tools and constructs it uses, and the lesson it appears in. For the seed choice:

| Concept | Case | Seed | Why | Role |
| --- | --- | --- | --- | --- |
| Choosing a seed | Sum of the values | 0 | The identity value for addition | Standard |
| Choosing a seed | Product of the values | 1 | The identity value for multiplication | Standard |
| Choosing a seed | Smallest value | The first element | Works for any element type, but needs a non-empty list | Contrast |
| Choosing a seed | Smallest value | `int.MaxValue` | The identity value for keeping the smaller of two ints, so it works on an empty list but gives a misleading answer there | Contrast |

The last two rows make the contrast more than “min is different”: `int.MaxValue` is the identity value for min, so the identity rule still holds, while the first element trades that rule for a precondition. A search for “Choosing a seed” then returns these four instances, which lessons use them, and where the fold and filter exercises reuse them.
