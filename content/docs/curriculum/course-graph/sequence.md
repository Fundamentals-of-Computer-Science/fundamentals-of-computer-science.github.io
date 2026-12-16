---
title: Proposed lesson sequence and dependencies
draft: true
---

# Lesson sequence

[Read the argument](README.md) · [Review the source data](plan.json)

Use the tables to review order and boundaries. The last column gives the direct requirements across the lesson’s objectives. Their exact levels, the optional recaps and the possible errors are visible in the interactive view. Each exit is a target for later authoring.

## 0 · Before you begin

### Read a program

Connect a prediction to observable evidence.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **RUN** · Follow one complete run | model | Identify the first divergence between a prediction and the run and state a precise correction | Start here |

## 1 · Booleans

### Store an answer and act on it

A student can explain what was stored and why one branch ran.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **BIND** · What did the assignment keep? | construct | Select and declare types for counts and measurements with stated bounds | RUN |
| **INPUT** · Turn an answer into a flag | construct | Capture a line once and store whether it matches a specified response | BIND |
| **IF** · Choose one response | construct | Write a two-way response to a stored decision | BIND |

### Combine and prioritize rules

Separate a truth value, the work used to produce it and the path taken.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **LOGIC** · Combine rules and predict skipped work | construct | Construct a rule for a specified set of true cases | BIND |
| **CASE** · Which rule wins? | plan | Implement a priority rule with nested or ordered decisions | IF, LOGIC |

### Name and check a rule

Give a Boolean decision a reusable interface and test it exhaustively.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **SCOPE** · Where can a name be used? | model | Distinguish out-of-scope access from a reachable unassigned read | IF |
| **CALL** · Give a rule a name | construct | Write and call a value-returning method with zero or more parameters | BIND, SCOPE |
| **EFFECT** · Return a value or perform an action? | construct | Write an action and use a separate query for its value | RUN, CALL |
| **PROVE** · Can any case break the rule? | testing | Construct a named operation from cases and a complete check of its input space | LOGIC, CASE, CALL |

### Make progress

Decide when to read again and when to stop.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **WHILE** · What makes the next check different? | construct | Write a pretested loop with an explicit source of progress | IF, SCOPE |
| **RETRY** · When is the next answer wanted? | plan | Write a terminating input protocol assuming a stopping response eventually arrives | INPUT, IF, LOGIC, WHILE |

### Represent a small system

Pass a record through decisions and produce a report.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **STRUCT** · Keep related flags together | construct | Define, initialize and copy a small status record | BIND, SCOPE |
| **DOOR** · From a conversation to a decision | composition | Compose an independent status program using a record, a rule and an action | INPUT, IF, LOGIC, CASE, CALL, EFFECT, STRUCT |

## 2 · Integers and doubles

### Represent quantities

Predict what arithmetic can preserve and what it loses.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **DIV** · Whole groups and leftovers | construct | Compute a split and reconstruction for a new unit conversion | BIND |
| **REAL** · When does a fraction disappear? | construct | Construct a fractional formula and an appropriate boundary test | BIND, LOGIC, DIV |

### Classify and validate

Distinguish input conversion, acceptance and classification.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **RANGE** · Turn a range into a result | construct | Write an integer classification using ordered ranges and a fallback | CASE, DIV |
| **PARSE** · Readable text, acceptable number? | plan | Write range validation for guaranteed parseable input and state its limit | RETRY, DIV |

### Loop forms

Spell one counted progression as a while loop and as a for loop.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **COUNT** · Which values does this loop visit? | construct | Write a bounded loop for a specified sequence in either direction | WHILE, DIV |
| **FOR** · Move the update into the header | construct | Rewrite a simple counted loop in either form preserving order and scope | SCOPE, COUNT |

### Collect or stop

Choose a contribution or a stopping witness over a range.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **TOTAL** · Turn a range into one answer | plan | Write a bounded accumulation with a conditional contribution | IF, DIV, COUNT |
| **SEEK** · Stop at the first witness | plan | Write a search preserving the first witness or an explicit missing result | IF, LOGIC, COUNT |

### Decompose a computation

Shrink data, reuse helpers and explain suspended work.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **DIGIT** · Use a digit, then discard it | plan | Write a digit reduction for an explicit nonnegative domain and zero policy | WHILE, DIV, TOTAL |
| **HELP** · Which work belongs in a helper? | composition | Design a numeric calculation around reusable helpers with deliberate result types | CALL, REAL, TOTAL |
| **RECUR** · What is waiting for a return? | model | Complete a recursive definition with a reachable base case and a smaller call | IF, CALL, DIV |
| **REDUCE** · One computation, loop or recursion? | plan | Write both forms for a new numeric recurrence with explicit bounds | TOTAL, RECUR |

### Model and report

Compose numeric transformations over records.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **MEASURE** · Make a value out of several numbers | composition | Design a conversion through a common unit and return a normalized record | BIND, CALL, STRUCT, DIV |
| **REPORT** · Separate input, calculation and reporting | composition | Design a complete report with calculations testable separately from its output | EFFECT, REAL, RANGE, PARSE, HELP, MEASURE |

## 3 · Arrays

### Locate and share storage

Identify a slot and all the names that can see its value.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **ARR** · Which slot does this name? | construct | Distinguish equal contents, shared identity and independent storage | BIND, DIV |
| **PARAM** · What can a caller see afterwards? | model | Write and call a small mutator with a precise preservation guarantee | CALL, EFFECT, ARR |

### Traverse and modify

Control bounds, then choose between changing the input and building a fresh result.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **VISIT** · Visit every slot once | plan | Write both traversals with a supplied action for each element | FOR, ARR |
| **WRITE** · Change values without losing one | plan | Write an in-place transformation and exchange two positions safely | DIV, ARR, PARAM, VISIT |
| **NEW** · Build a result without touching the source | plan | Write a length-preserving transform and reverse mapping with independent storage | CALL, DIV, ARR, PARAM, VISIT |

### Keep a result

Choose the state that survives a full scan and its empty-input policy.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **AGG** · Which value survives the scan? | plan | Write a whole-array reduction with the correct empty result | CALL, TOTAL, VISIT |
| **MEAN** · What is the denominator? | composition | Design a summary for a selected population with a stated no-match policy | REAL, AGG |
| **BEST** · Keep a value or its position? | plan | Write an extremum or best-index method for a specified domain and tie rule | IF, CALL, DIV, VISIT |

### Stop early

Decide when one element settles the answer and when every element must be checked.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **FIND** · First match or no match? | plan | Write an index search with an unambiguous missing result | CALL, SEEK, VISIT |
| **QUANT** · One witness or every element? | plan | Write dual checks with justified early exits and empty results | LOGIC, FIND |
| **PAIR** · Is the whole sequence in order? | plan | Write an order check that stops at the first violation | VISIT, QUANT |

### Build a separate result

Choose a size and map read positions to written positions.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **KEEP** · How big must the answer be? | plan | Write a stable filter with exact allocation and source preservation | NEW, AGG |

### Order and check

Defend a pass invariant and distinguish a defect from redundant work.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **SELECT** · Place the next minimum | plan | Implement selection sort with one final placement per pass | FOR, VISIT, WRITE, BEST |
| **INSERT** · Make room in a sorted prefix | plan | Implement insertion sort by preserving a key and shifting larger values | LOGIC, FOR, VISIT, WRITE |
| **AUDIT** · Can a passing example hide a bug? | testing | Design a compact test set and explain which plausible faults remain undetected | PARAM, KEEP |

### Use and build a traversal

Call a supplied traversal, then implement one that keeps the same contract.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **BEHAV** · Pass the operation itself | construct | Write a matching named behavior and lambda for a supplied consumer | CALL, EFFECT |
| **USE** · Choose a supplied traversal | composition | Compose a selection, transformation and reduction in a justified order | CALL, AGG, KEEP, BEHAV |
| **BUILD** · Factor behavior out of a loop | plan | Implement effect, mapping and filtering loops with explicit callback assumptions | PARAM, NEW, KEEP, BEHAV |

### Combine passes

Make the update an argument, then feed one pass’s result into the next.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **FOLD** · Make the update an argument | plan | Implement a fold and express two reductions as clients | CALL, AGG, BEHAV |
| **PIPE** · Which result feeds the next pass? | composition | Design a multi-pass report with a policy for empty intermediate results | EFFECT, AGG, MEAN, KEEP |

### Compute across records

Explain nested sharing and choose a record by a derived criterion.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **ROWS** · Which record did I change? | model | Build and update a record array without losing a change to a copy | STRUCT, ARR |
| **INSIDE** · What is shared inside a copy? | model | Explain which observations distinguish a shallow copy from independent nested data | STRUCT, ARR |
| **CRITERION** · Who decides what best means? | plan | Implement a reusable best-record traversal and supply independent criteria | BEST, BEHAV, ROWS |
| **NEST** · Compare groups by their contents | composition | Design a nested selection with explicit empty-group and tie behavior | MEAN, INSIDE, CRITERION |

## 4 · Classes and linked lists

### Protect a changing object

Assign responsibility to the receiver and control access.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **CLASS** · Make an object with an identity | construct | Define a class with a constructor that establishes its starting state | CALL, STRUCT, ARR |
| **THIS** · Which object receives this call? | model | Move an operation onto an appropriate receiver and preserve caller-visible behavior | EFFECT, CLASS |
| **HIDE** · Who is allowed to make a change? | construct | Define a protected field with a query and guarded update | CASE, THIS |

### Follow a chain

Traverse reachable nodes and expose a safe public query.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **NODE** · Where does the chain end? | model | Write an iterative chain summary that leaves all links intact | CALL, WHILE, DIV, ARR, CLASS |
| **WRAP** · Give the list a public boundary | composition | Design a small public list interface supporting display, counting and membership without exposing links | HIDE, NODE |
| **FAIL** · What if there is no maximum? | construct | Write a public extremum query with an explicit failure contract | BEST, WRAP |

### Edit a chain

Preserve every surviving link while changing the list.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **HEAD** · Change the first link | plan | Implement front edits including an explicit empty policy | NODE, WRAP |
| **SPLICE** · Edit through the predecessor | plan | Implement indexed edits and end operations retaining the unaffected links | IF, COUNT, NODE, HEAD |

### Compute on the remaining list

Connect recursive frames to shorter chains, then inspect alternate notation.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **REST** · Solve the same question on the tail | plan | Implement a recursive query over a suffix with a supplied wrapper | RECUR, NODE, WRAP |
| **SHORT** · How much can the notation hide? | style | Rewrite the public entry and private overload in equivalent concise form and defend a readability choice | CALL, RANGE, REST |

### Move array ideas to lists

Compose order-preserving transforms and accumulator-passing recursion.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **LCOPY** · Produce a list in encounter order | plan | Implement ForEach, Map and Filter with a supplied append operation and explicit source preservation | BEHAV, USE, NODE, WRAP |
| **LFOLD** · Carry an answer along a chain | plan | Write recursive and iterative folds that preserve combine order | FOLD, REST |
| **CHAIN** · Which list receives the next call? | composition | Design and justify a pipeline preserving order and the original list | USE, THIS, LCOPY, LFOLD |

### Abstract over data types

Separate the element type, equality policy and result type.

| Lesson | Type | What students can do at the end | Requires |
|---|---|---|---|
| **GEN** · Change the element type once | construct | Define a generic node and list with traversal and front insertion | CLASS, NODE, WRAP, HEAD |
| **EQUAL** · What counts as the same element? | model | Choose a witness separating identity from value equality for a stated element type | ARR, THIS, GEN |
| **SAME** · Keep the element type fixed | composition | Design a reusable query over a new element type with behavior supplied by the caller | BEHAV, LCOPY, GEN, EQUAL |
| **OUT** · Let the result have another type | construct | Implement type-changing Map and Fold with the correct storage and accumulator types | LCOPY, LFOLD, GEN |
| **INFER** · Read the types through a whole program | composition | Design a typed pipeline over a custom list and justify each change of representation | CHAIN, SAME, OUT |

## Open choices

### Give a rule a name before repeating it

A Boolean method has a finite input space. A student can check every input, then call that same rule inside a loop. Keeping the policy separate makes a stuck loop easier to diagnose.

Headers and call frames delay the first substantial conversation. WHILE and RETRY can both move ahead of CALL. Keep their acceptance conditions inline on that route.

**Decision test**  
If a student can explain the rule but loses track of the first read and recheck, move the retry loop earlier. If they duplicate inconsistent acceptance rules, keep CALL first.

### Keep structs in the Boolean chapter

A record of flags gives copying a visible purpose. A copy of a Door can change independently. That prediction becomes a useful point of comparison when a later copy shares an array.

A new declaration form lands before arithmetic. The first numeric lessons only require stored values, so STRUCT and DOOR could follow DIV instead.

**Decision test**  
Keep the early placement if students can distinguish changing a copied record from changing a shared object later. Move it if the vocabulary displaces practice with decisions.

### Move for into the chapter on numbers

Teach the second notation when the range is already familiar. Then the first array traversal can focus on why an access is safe. The current book introduces for in the section on array methods.

Two spellings can compete before students can reliably produce either. Delaying FOR until after VISIT means writing the first array loops with while and replacing the FOR edges into VISIT with COUNT edges.

**Decision test**  
Ask for the visited sequence before asking for indexing. If students still lose the final update during translation, keep a single loop notation for longer.

### Introduce recursion on numbers, then let it rest

A changing argument and a pending addition suffice to explain a call frame. Keep numeric recursion off the path into arrays. Bring back frames when Next makes the smaller problem visible.

The gap before REST is long. One alternative is to move RECUR and REDUCE directly before REST. The entire array chapter would still be available.

**Decision test**  
Can a student identify the pending operation and the smaller input in a new recursive call? A memorized factorial body gives weak evidence for keeping this early.

### Teach two sorts without making either a gate

Selection fixes one final position. Insertion preserves a sorted prefix that may still move. Both deserve a first explanation. Neither invariant is required to traverse a list or pass a function.

Two complete implementations consume practice time. A shorter route could require construction of one and a trace plus comparison of the other, losing one independent construction claim.

**Decision test**  
Before merging them, ask what remains true after each pass and which values may still move. If one explanation covers both without hiding the difference, pair them.

### Separate using a traversal from inventing it

First supply the traversal and ask the caller for the right behavior. Then require the implementation. Separate Fold because argument order and the seed create errors that a successful Map call cannot reveal.

Returning to the same methods can feel repetitive. An alternative pairs each client with its implementation immediately. The graph permits BUILD before USE.

**Decision test**  
Compare a successful client with a fresh implementation. Merge only if success transfers to placing the callback, allocating the result and preserving order.

### Try classes as soon as aliases make sense

The default order completes arrays first to keep the book familiar. The earliest useful detour is ARR → CLASS → THIS. A copied struct and a copied reference can be compared while the difference is fresh.

An early detour interrupts array traversal and introduces another kind of declaration. Returning after THIS preserves the later list sequence.

**Decision test**  
Compare the same field update on a copied struct and an aliased class. If students need a long recap of copies by Chapter 4, I would take the detour.

### Finish with two kinds of generality

Changing the element type leaves the traversal intact. Changing the result type changes storage or the accumulator. Give students a chance to succeed at one and struggle with the other.

The final unit carries substantial notation. Generic storage can move just after HEAD. Postpone generic equality, behavior and new result types until list operations are familiar.

**Decision test**  
Ask where each type comes from across two chained calls. If students cannot separate the element type from the result type, retain both milestones and shorten the final pipeline.

## Source decisions

These are proposed resolutions to the ten issues in the [older source review](../lesson-map/review.md). The book text is unchanged.

| Owner | Decision |
|---|---|
| LOGIC | Establish operator input and output types explicitly. CALL turns the idea into a header. |
| BEHAV | Use ordinary named methods for numeric records. Revisit the original delegates here. |
| FAIL | The public empty maximum throws. A helper base value is internal to a proven nonempty call. |
| CLASS | Keep Balance in integer units throughout. Use a deliberate conversion when a later result is double. |
| SPLICE | Accept insertion at 0 through Count and removal at 0 through Count minus one. Invalid indices leave the list unchanged. |
| SELECT | Separate a redundant comparison with the current candidate from an actual wrong ordering. |
| LFOLD | Analyze pending work separately from runtime stack use. |
| DIV | State the checked or unchecked context and distinguish constants from runtime arithmetic. |
| DIGIT | Set the zero policy and sign domain for digits. REDUCE owns the recurrence domain, BEST and MEAN the empty-input rules. |
| EQUAL | Specify null eligibility. Use an explicit comparison policy for nullable elements. |
