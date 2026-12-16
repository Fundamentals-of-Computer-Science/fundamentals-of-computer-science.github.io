# Question-writing guidelines

> For implementation and new content follow [From a problem to a lesson](../../AUTHORING.md). This local edition includes updates to the reference snapshot.

## The guidelines in brief

The research agrees on one thing above all: a problem should test the programming skill it targets, and nothing about it should make that harder than it needs to be. Unnecessary wording, irrelevant story, missing definitions, and unresolved cases all add difficulty that isn't the skill. The 18 rules below come from computing-education studies, item-writing research, assessment-language research, and contest problem-setting guides. The sections after this one give the evidence for each.

Include:

1. A one-sentence statement of the task first, then the precise specification.
2. The method's name, plus a plain description of what it takes and returns, in course terms (an array of integers, a double, true or false), so that the description and the examples together fix every type. Students write the header themselves. State the exact output format, including separators and spacing, wherever output is compared exactly.
3. The input's preconditions: ranges, whether empty input can occur, and what the method may assume.
4. A definition for every term the solution depends on, in the problem itself, with no reliance on outside knowledge.
5. Two to four straightforward examples: one typical case, plus the edge cases the spec decides.
6. A decision for every case the spec would otherwise leave open (empty input, ties, several valid answers), or a plain statement that outputs may vary, plus the property every valid answer has.
7. A clear boundary on scope, so students don't invent requirements.

Avoid:

8. Unnecessary linguistic complexity: agentless passives, nested subordinate and conditional clauses, idioms, rare words, and long noun phrases. Technical terms stay.
9. Interesting but irrelevant detail. A cover story should be short, and every fact in it should either matter to the task or be clearly marked as setting.
10. Relying on context to make a problem easier. It mostly doesn't, and familiar settings can invite wrong assumptions.
11. Stereotyped or forced references in cover stories.
12. Outputs that can be guessed, such as a lone true/false example.
13. Mixing instructor notes into the student-facing text.

Process:

14. Aim each problem at one skill, and know which one.
15. Write a reference solution and run every example before release.
16. Review each problem for clarity, fairness, language load and correct answers, ideally by someone who didn't write it.
17. Collect students' wrong answers and turn the common misconceptions into new examples and wrong reference solutions.
18. Write every problem so an example can be worked by hand before coding. The hand-worked exercise itself belongs in the practice layer, not in the statement.

### Decisions from the branch 2 review

The first rewrite and your review of it raised questions the research doesn't settle. These are the answers, and they override the rules above where the two differ.

- Layout: every problem has a student statement followed by an instructor note in a quote block. The note holds which bug each example targets, plus the hidden tests.
- Traps: leaf problems decide every case in the statement, including empty input and fractional averages. A composite may leave one deliberate trap, such as integer division, undecided in the statement, as long as the instructor note names it.
- Predict-the-output: it isn't part of the problem statement. It's a separate practice type, and the calls drafted in the branch 2 rewrite are kept there as a seed.
- Examples: at most four visible examples. Any further edge cases go in the note as hidden tests.
- Headers: independent work hides the header. Guided work can show a partial or complete header. Writing it is part of what each problem assesses. The prose names the method and describes its inputs and output, and the examples settle the exact types: a result like `85.0` signals a double, and `true` or `false` a bool. Before release, check that a student could write the header from the statement alone.
- Errors (from the branch 15 review): write an error case as a precondition in the prose, such as "The list must not be empty." An example then shows the exception thrown when the precondition is broken, for instance `[].Last() -> throws InvalidOperationException`. The prose never names the exception type.
- Restrictions (branch 15): a required technique goes on its own line, after the "you may assume" lines, starting "Restriction:". Examples: "Restriction: use recursion, not a loop." or "Restriction: rearrange the existing nodes. Don't create new nodes or change any node's `Value`." Because the restriction is a separate line, the same problem can be reissued with a different tool (a `while` loop, a `for` loop, `foreach`, or recursion), which gives isomorph families for free. When a restriction can't be checked by output, the instructor note says how to check it.
- Classes (branch 15): a problem that asks for a class lists its members as bullets, one per method or constructor, each saying what it takes and returns. Preconditions follow the list, and the example is one call sequence on a single object.
- Mutation (branch 15, reworded later): every method that only reads its data says so, as "The original list is left unchanged." or "The original array is left unchanged." Every method that changes its data shows the result in its examples, using the in-place format below.
- Structure vs. Restriction (branches 13–14): a required helper method, class, or reuse of earlier work goes on a "Structure:" line, as in "Structure: put the range check in a helper method IsInRange that takes three integers and returns true or false." "Restriction:" is kept for tool rules (which loop, recursion, no new nodes). When both appear, Structure comes first.
- Console text (branches 13–14): the prose says what the program asks for and prints, and the transcript alone fixes the exact prompt and message strings. Prose never repeats them.
- New tools (branches 13–14): a problem uses only tools the book has already taught. When a problem needs one that isn't taught yet, the instructor note lists it as a prerequisite, and the gap goes to the book's to-do list. Problems don't teach tools.
- Count output (branches 13–14): output that reports a count uses a labeled form ("Scores: 2, highest: 95"), so no problem depends on plural logic unless plurals are the point.
- In-place examples (branches 3–5, applied to branch 15): a method that changes its data is shown as code with comments. Arrays are declared as real C#; a linked list's starting contents go in a comment (`// list is [1, 2, 3]`). The example calls the method and uses a comment for anything that isn't code, such as `// a is now {4, 3, 2, 1}` or `int n = CountShifts(a);   // n is 2`. Printing with `Console.WriteLine` or a display method plus a comment naming the output also works.
- Return-value examples (all rewritten tabs): a call is written as a statement with a comment, `Doubled({1, -2, 3});   // returns {2, -4, 6}`, and an error as `// throws InvalidOperationException`. The literal in the call (`{…}` for arrays, `[…]` for lists) stays as shorthand. This replaces the `F(...) -> result` arrow. Class examples use the same style, with the state change in the comment (a.Withdraw(30);   // returns true, a.Balance is now 70), and printed output goes in comments after a "// prints:" line. A method that reads input puts its call and result on the first line, with the console session below it.
- Several correct outputs (branches 3–5): the example's comment states the property instead of one answer, and it says "in any order", never "in some order", which could suggest one hidden right order. Example: `// a is now -1 and -5 in any order, followed by 3 and 4 in any order`.
- Types a problem needs (branches 3–5): either the student writes the type as part of the problem, with its members in a bulleted list, or the type is given and the examples build it with real C#. Choose by whether the type is part of the point, since creating types is a skill worth assessing. No made-up shorthand like `Team {3, 4}`.
- Algorithm restrictions (branches 3–5): "Restriction: use selection sort." is fine even when output can't show it. The instructor note says the restriction is checked by reading the code.
- Types, refined (branches 6, 7, 10, 11): the choice between "write the type" and "type given" is made per problem, never once for a whole section. A problem that gives a type shows it in a code block inside that problem, so each problem stands on its own. Mix the two across a section so students both read and create types. A later problem may reuse a type the student wrote earlier, through a Structure line.
- Long results (branches 6, 7, 10, 11): when a result has too many slots to list, store it and check it by element: `int[] c = LetterCounts("banana");` then `// c.Length is 26`, `// c[0] is 3, c[1] is 1, c['n' - 'a'] is 2`, `// every other slot is 0`.
- Efficiency (branches 6, 7, 10, 11): a required efficiency goes on a Restriction line, such as "Restriction: make one pass over each array, with no nested loops." The note says it's checked by reading.
- Approximate doubles (branches 6, 7, 10, 11): give the tolerance in the example's comment, `// returns 3.14159 (within 0.0001)`.
- Grids (branches 8, 9, 12, 16): every grid in an example is a real C# initializer, `bool[,]` included, laid out one row per line. Short integer grids may use the braces shorthand inside a call. A returned grid is shown in a comment in the same layout. No ASCII pictures.
- Prerequisites (branches 8, 9, 12, 16): untaught tools are listed once per branch in an instructor note at the branch's start. A problem's own note names only what goes beyond that list.
- Simulations (branches 8, 9, 12, 16): per-turn rules are written in prose, in the order they happen, with "first" and "then" carrying the order. No numbered step lists.
- Randomness (branches 8, 9, 12, 16): methods take a `Random` as a parameter, and examples check properties plus same-seed reproducibility, as in `// x and y hold the same values in the same order`.
- Function and generic parameters (branch 17): describe them in course terms, like any other type: "a function `combine` that takes two integers and returns an integer", or "works for an array of any element type". Students write the `Func<...>` and `<T>` parts of the header, and the lambdas in the examples settle the types.
- Required higher-order tools (branch 17): "Restriction: use `Map`, with no loop." The same problem can then be reissued as a loop.
- Generalizing given code (branch 17): show the given methods in full, then ask for the general method and for the originals rewritten as single calls to it. Hidden tests run the rewritten originals.
- Predict content inside a problem (branch 17): when a problem's original form was predict-the-output, the statement asks only for the code, and the prediction table moves to the instructor note as a seed for the predict practice type.
- Boundaries (branch 1): the four-example cap holds even for range problems. Visible examples go on the edges most likely to be misread, the rest are hidden tests, and the prose states every range exactly.
- Solve two ways (branch 1): a "write it twice" problem is one problem with one Restriction line. The second way is a reissue with a different Restriction, named in the note.
- Formulas (branch 1): words or C# operators only, never ×, −, superscripts or a bare π (say `Math.PI`).
- Piecewise definitions (branch 1): keep them in math style with C# operators, `fib(n) = fib(n - 1) + fib(n - 2)`, plus "Restriction: use recursion." when recursion is the point.

## Wording and language load

Language that the task doesn't need measures reading, not programming. Assessment research on English learners calls this construct-irrelevant variance, and it has a well-studied fix.

- Abedi's work finds that unnecessary linguistic complexity can lower the reliability and validity of results, and recommends linguistic modification: reducing or removing that complexity on purpose ([Abedi 2009](https://doi.org/10.15581/004.16.22433)).
- The features linked to item bias include idioms, low-frequency words, subordinate and conditional clauses, and the passive voice ([summary in NSF-funded review](https://par.nsf.gov/servlets/purl/10644290)). Nominalization, turning verbs into nouns, adds noun phrases and makes text harder ([a 2019 word-problem study](https://link.springer.com/article/10.1007%2Fs10339-019-00948-5)).
- In Abedi and Lord's study, math items were rewritten with simpler vocabulary and structure while the math terms stayed. Students preferred the revised versions ([Abedi & Lord 2001](https://typeset.io/pdf/the-language-factor-in-mathematics-tests-1o16uxplej.pdf)). Simplification seems to help all students, not only English learners ([Stansfield 2002](https://openpublishing.library.umass.edu/pare/article/1469/galley/1420/view)).
- Within computing, Craig et al. found that the help a familiar context gives is outweighed by other factors: the complexity of terminology, the length of the description, and whether examples are available. They recommend defining key terms carefully and keeping descriptions short and plain ([Craig et al. 2017, via Wilson](https://www.mail-archive.com/discuss@lists.software-carpentry.org/msg03558.html)).
- Contest guides say the same for a second-language audience: write concisely, because long specifications cause more disputes than short ones ([Verhoeff](https://olympiads.win.tue.nl/ioi/guides/guidelines.html)).

For our problems, this means: active voice with a subject ("Return the sum", not "The sum is to be returned"); one condition per sentence; course vocabulary used consistently; and no idioms.

## Context and cover stories

Cover stories don't reliably change how well students solve problems, they cost reading effort, and irrelevant details in them can hurt. Keep stories short and relevant, and keep the specification separate from them.

- An ITiCSE working group tested contextualization on Rainfall across institutions. Understanding a story, including what it implies (for example, that rainfall is never negative), adds cognitive load, especially for students reading in a second language ([Bouvier et al. 2016](https://rgu-repository.worktribe.com/OutputFile/299015)).
- Across the Rainfall and Satellite studies, contextualized and plain versions show little difference in performance ([review in a 2024 study of personalized exercises](https://arxiv.org/html/2407.11994v1)). Context may still help in specific ways: Leinonen et al. found it helped students avoid algebraic errors in math-heavy exercises, and Guzdial reported better course retention with contextualized materials ([same review](https://ar5iv.labs.arxiv.org/html/2407.11994)).
- The seductive-details effect is well established. A meta-analysis of 58 studies found that students who learned with interesting but irrelevant information scored lower ([Sundararajan & Adesope 2020](https://www.sciencedaily.com/releases/2020/03/200319103223.htm)). A newer meta-analysis of 50 studies found a small but significant negative effect ([EurekAlert summary](https://www.eurekalert.org/news-releases/1127304)). The authors stress that details relevant to the topic are still fine ([WSU](https://www.eurekalert.org/news-releases/504893)).
- A familiar setting can also backfire. In complex problem solving, a semantically familiar context invites many prior assumptions about how things relate ([Beckmann & Goode](https://durham-repository.worktribe.com/OutputFile/1451245)).
- Jiang and Ko found that stereotype-referencing contexts produced no gender gaps in tests passed, but subverting stereotypes made some readers take much longer to read the prompt ([Jiang et al.](https://faculty.washington.edu/ajko/papers/Jiang2027StereotypeAssessments.pdf)).
- Contest practice separates the two parts: an introduction that sets the premise and holds nothing needed to solve the problem, followed by the actual statement ([CALICO guide](https://calico.cs.berkeley.edu/files/calicoguide.pdf)).

For our problems: keep the one-line stories we have, state any fact the solution needs as part of the spec and not as world knowledge, and keep stories free of stereotypes. Stories are cheap to vary between isomorphs, which is their main value here.

## Specs and examples

Students most often fail by solving the wrong problem, so a spec should make the intended problem checkable before any code is written. Examples carry much of that load.

- Many novices misread the prompt, form the wrong model of the problem, and start coding without a design ([Prather et al., via the PCDIT paper](https://arxiv.org/pdf/2109.08896)). Making students solve a test case before coding was built into an assessment tool to target exactly that stage ([same source](https://arxiv.org/pdf/2109.08896)), and the follow-up measured the effect of reflecting on the statement before writing code ([Denny et al. 2019](https://bohrium.dp.tech/paper/arxiv/5decee71df1a9c0c4161be85)).
- Wrenn and Krishnamurthi start from the same failure: flawed comprehension leads to flawed code ([Wrenn & Krishnamurthi 2019](https://cs.brown.edu/~sk/Publications/Papers/Published/wk-examplar/)). Testing alone can't catch it, because a student who misreads the problem writes tests with the same misreading ([paper](https://world.cs.brown.edu/~sk/Publications/Papers/Published/wk-examplar/paper.pdf)).
- Their later study of help-forum questions found about as many questions about unspecified behavior (110) as about specified behavior (106). The unspecified cases were inputs with no defined output, such as the mean of an empty list, and outputs with several valid answers, such as tie order ([Wrenn & Krishnamurthi 2021](https://cs.brown.edu/~sk/Publications/Papers/Published/wk-examplar-unspecified/paper.pdf)). Some students invented requirements the spec never stated, such as case sensitivity, and the authors suggest making scope explicit and signalling when outputs may vary ([same](https://cs.brown.edu/~sk/Publications/Papers/Published/wk-examplar-unspecified/paper.pdf)).
- Craig et al. found some evidence that straightforward examples may help students more than a clearly written description ([via Wilson](https://www.mail-archive.com/discuss@lists.software-carpentry.org/msg03558.html)).
- Contest guidelines ask for the same things: a short informal description followed by a precise spec; an example input with its output; explicit limits, including whether empty input can occur; and a check that every extreme case is resolved and the correct output is unique ([Verhoeff](https://olympiads.win.tue.nl/ioi/guides/guidelines.html)). They also warn against outputs so limited, such as yes or no, that guessing can pass ([same](https://olympiads.win.tue.nl/ioi/guides/guidelines.html)).
- Instructors' own blind spots are real. Clustering students' wrong examples revealed misconceptions the staff hadn't anticipated, and in one case an undiscovered bug in a reference solution ([Prasad et al. 2022](https://cs.brown.edu/~sk/Publications/Papers/Published/pgnwk-making-hay-wheats/)).

For our problems: every edge case a note mentions should appear in the spec or an example; bool-returning problems need both outcomes in the examples; and problems with several valid outputs (5.2-C, 16.2) should state the property that defines a valid answer.

## Rules borrowed from item writing and contest setting

The item-writing literature is mostly about multiple-choice tests, but its content and review rules carry over to programming problems.

- Haladyna, Downing and Rodriguez reduced 43 earlier rules to 31 validated guidelines ([redalyc review](https://www.redalyc.org/journal/6137/613765677005/613765677005.pdf)). The first is that every item should target specific content and a single specific mental behavior, as planned in a test blueprint ([Haladyna 2002 summary](https://bookdown.org/stefanmosjos/manualesitems/_book/haladyna-2002.html)). Our taxonomy is that blueprint, and each leaf is one mental behavior.
- The evidence behind many of these rules is thin. More than half of the original guidelines had never been studied ([redalyc review](https://www.redalyc.org/journal/6137/613765677005/613765677005.pdf)), and the authors call item writing "still largely a creative act" ([via core.ac.uk](https://core.ac.uk/download/213079697.pdf)). Treat the rules as a review checklist, not as laws.
- Flaws are common even among experienced writers: in one nursing department, 46.2% of 2,770 exam questions broke at least one guideline ([HKU study](https://repository.hku.hk/bitstream/10722/54324/1/134913.pdf)). A review pass is worth doing.
- Each item should get several reviews: content classification, cognitive demand, guideline adherence, fairness, linguistic complexity and correctness of the answer key ([Haladyna & Rodriguez](https://www.taylorfrancis.com/books/9780203102961/chapters/10.4324/9780203102961-23)).
- Contest guides add the engineering checks: write a complete working solution, write an input validator, confirm that the examples and test data are valid, include normal and boundary tests, and check spelling ([Verhoeff](https://olympiads.win.tue.nl/ioi/guides/guidelines.html)). They also keep a separate summary of tricky issues and boundary cases for the judges ([same](https://olympiads.win.tue.nl/ioi/guides/guidelines.html)). That's the role our instructor notes play.

## How our problems measure up

The current problems already follow most of the rules: short specs, signatures given, few and targeted examples, edge cases decided, one-line stories. The biggest gap is structural. Each problem mixes text for students with notes for instructors, so the rewrite should split every problem into those two parts.

| Guideline | Current state | What the rewrite changes |
| --- | --- | --- |
| 1 Task first, then spec | Mostly done | Add a one-line task sentence where the spec opens with conditions (Rainfall, `PercentPassing`) |
| 2 Exact output format | Done for arrays and transcripts | State the tolerance wherever an example shows ≈ |
| 3 Preconditions | Mostly stated | Move preconditions now buried in notes into the spec |
| 4 Terms defined | Mostly done | Define the notation (`{}` arrays, `[]` lists, `[input]` in transcripts) once per tab for students |
| 5 Examples | Two to five per problem, chosen to catch bugs | Keep the bug-catching examples, cap at four visible ones, and move the rest to hidden tests |
| 6 Open cases decided | Mostly done | Audit ties and empty input in every select-best and search problem |
| 7 Scope | Implicit | Add "you may assume" lines where students might invent requirements |
| 8 Language load | Mostly plain | Split sentences that chain conditions, and replace ≤, ≠ and − with the C# forms students will type |
| 9–11 Stories | Short and neutral | Check that no fact the solution needs lives only in the story |
| 12 Guessable outputs | Some bool problems show only one outcome | Show both true and false |
| 13 Instructor notes | Mixed into the problem text | Split each problem into a student statement and an instructor note |
| 14 One skill | Tagged by leaf | Keep |
| 15 Reference solution | Not yet | Run every example before release |
| 16 Review | Self-reviewed only | Have someone else review one tab |
| 17 Misconceptions | Predicted, not collected | Add students' real wrong answers after the first semester |
| 18 Hand-worked example | Not asked for | Build predict-the-output as its own practice type |

## Rewrite checklist

Use this for each problem.

1. The first sentence says what to return or do.
2. The method is named, and the prose plus the examples fix every parameter and return type without showing the header. The output format is exact.
3. Every precondition and "you may assume" is in the spec, not the note.
4. Every term is defined in the problem, with no outside knowledge needed.
5. No sentence carries more than one condition. No agentless passives, idioms or rare words.
6. Any story is one or two sentences, and nothing the solution needs is only in the story.
7. There are two to four visible examples: one typical case, plus each edge case the spec decides.
8. Empty input, ties and multiple valid answers are each decided, or the valid-answer property is stated.
9. Bool problems show both outcomes.
10. The instructor note is separate, and it lists the bug each example targets and the hidden tests.
11. A reference solution passes every example and hidden test.
12. A leaf problem decides every case in the statement. A composite leaves at most one deliberate trap, and the note names it.

Additions from the branch 15 review:

- Each error case is a precondition in the prose, and an example shows the exception.
- Any required technique is on one "Restriction:" line.
- Any required helper or reuse is on one "Structure:" line, placed before any "Restriction:" line.
- Console problems: exact strings appear only in transcripts, and counts print in labeled form.
- Every tool the solution needs is taught before the problem; any that isn't is named as a prerequisite in the instructor note.
- In-place examples are real C#, with comments (or printed output plus a comment) for what changed.
- Multi-answer examples state the property with "in any order".
- Every type in the examples is either written by the student in this problem or given, and built with real C#.
- Each algorithm restriction that output can't reveal has a "check by reading" line in the note.
- Each problem that needs a type either has the student write it or gives it in a code block in that problem.
- Results too long to list are checked by element.
- Approximate doubles carry a "(within …)" tolerance.
- Every grid is a real C# initializer.
- Each branch with untaught tools opens with a prerequisite note.
- Random methods take the generator as a parameter, and examples include a same-seed check.
- Function parameters are described in prose, never as a `Func<...>` type.
- Problems built on given code show it in full, and ask for the originals to be rewritten too.
- Formulas use words or C# operators, with no math symbols.
- A "both ways" problem is written once, and its second way is a reissue noted for the instructor.
- A class problem lists its members as bullets.
- Every method says whether it changes its data.

## Sources

- Abedi, J. (2009). [Validity of assessments for English language learning students](https://doi.org/10.15581/004.16.22433)
- Abedi, J. & Lord, C. (2001). [The language factor in mathematics tests](https://typeset.io/pdf/the-language-factor-in-mathematics-tests-1o16uxplej.pdf)
- Beckmann, J. & Goode, N. (2014). [The benefit of being naïve and knowing it](https://durham-repository.worktribe.com/OutputFile/1451245)
- Bouvier, D. et al. (2016). [Novice programmers and the problem description effect](https://rgu-repository.worktribe.com/OutputFile/299015)
- CALICO. [Contest guide](https://calico.cs.berkeley.edu/files/calicoguide.pdf)
- Craig, M. et al. (2017). Familiar contexts and the difficulty of programming problems, [summarized by G. Wilson](https://www.mail-archive.com/discuss@lists.software-carpentry.org/msg03558.html)
- Denny, P. et al. (2019). [A closer look at metacognitive scaffolding](https://bohrium.dp.tech/paper/arxiv/5decee71df1a9c0c4161be85)
- [Evaluating contextually personalized programming exercises created with generative AI](https://arxiv.org/html/2407.11994v1) (2024)
- Haladyna, T., Downing, S. & Rodriguez, M. (2002). [Item-writing guidelines, summary](https://bookdown.org/stefanmosjos/manualesitems/_book/haladyna-2002.html); [review of their validation](https://www.redalyc.org/journal/6137/613765677005/613765677005.pdf)
- Haladyna, T. & Rodriguez, M. [Reviewing items](https://www.taylorfrancis.com/books/9780203102961/chapters/10.4324/9780203102961-23)
- [Item-writing flaws in nursing exams](https://repository.hku.hk/bitstream/10722/54324/1/134913.pdf) (HKU)
- Jiang, J., Ko, A. et al. [Effect of gender stereotypes in programming assessments](https://faculty.washington.edu/ajko/papers/Jiang2027StereotypeAssessments.pdf)
- [Linguistic bias in word problems](https://par.nsf.gov/servlets/purl/10644290) (NSF PAR)
- Prasad, S. et al. (2022). [Making hay from wheats](https://cs.brown.edu/~sk/Publications/Papers/Published/pgnwk-making-hay-wheats/)
- Prather, J. et al., summarized in [Steps before syntax (PCDIT)](https://arxiv.org/pdf/2109.08896)
- Stansfield, C. (2002). [Linguistic simplification](https://openpublishing.library.umass.edu/pare/article/1469/galley/1420/view)
- Sundararajan, N. & Adesope, O. (2020). [Seductive details meta-analysis](https://www.sciencedaily.com/releases/2020/03/200319103223.htm); [2025 meta-analysis](https://www.eurekalert.org/news-releases/1127304)
- Verhoeff, T. [Guidelines for producing a programming contest problem set](https://olympiads.win.tue.nl/ioi/guides/guidelines.html)
- [Word-problem linguistic features](https://link.springer.com/article/10.1007%2Fs10339-019-00948-5) (Cognitive Processing, 2019)
- Wrenn, J. & Krishnamurthi, S. (2019). [Executable examples](https://world.cs.brown.edu/~sk/Publications/Papers/Published/wk-examplar/paper.pdf); (2021) [Reading between the lines](https://cs.brown.edu/~sk/Publications/Papers/Published/wk-examplar-unspecified/paper.pdf)

## Recursive definitions

When a problem defines a value by a recurrence (Fibonacci, gcd, binomial coefficients), give the definition as a piecewise function in a LaTeX block, with one case per line and its condition beside it. Written as a chain of equations, it reads like the code itself and the student only retypes it; the piecewise form makes them turn each case into a base case or the recursive call. Write the math as math (mod, ≥, binomial brackets).

This rule is about how a recurrence is stated, not about which problems use recursion. Any problem whose plan can recurse (walking a linked list, an array by index, an integer by its digits) can ask for recursion with a `Restriction: use recursion.` line, and its statement stays in plain prose.
