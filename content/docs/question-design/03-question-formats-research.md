# Question formats from other fields for FunCS

Dec 15, 2026 · @Mark Holcomb

None of the 37 formats found here needs a new primitive. They fit P1 to P13 as they stand, plus two small modifiers that any primitive could take: a confidence-rated submit, and a timer or hide step. 23 of the formats are new to FunCS, 7 extend a planned problem-kind, and 7 are already covered, including the one-at-a-time format in P1b.

## Summary

Five ideas are worth adopting first, in this order:

1. **Confidence-rated submit.** Certainty-based marking puts three submit buttons (unsure, fairly sure, sure) on P1, P2 and P10, scored so that honest confidence pays. Pair it with a calibration report, and send confident errors back as seeded variants later, since those are the errors most worth correcting and most likely to return.
2. **Script concordance for debugging.** "You suspect X; you learn Y; X becomes less or more likely." Scored against a small expert panel, it grades judgement where no single answer is right, which is what the diagnosis ladder (problem-kind 41) needs.
3. **Contrast drills and timed judgements.** From language learning: many quick items on one C# contrast (`=` and `==`, `<` and `<=`, integer division), and speed rounds of "compiles or not". Untimed items check the rule; timed ones check it has become automatic.
4. **Reasoning over all inputs.** From math: always, sometimes or never; and "give three inputs of different kinds". Both reuse the input picker (P10) and train the case thinking behind the held-back cases rule.
5. **Find the wrong step.** An erroneous worked example as a trace table with one wrong cell, built from a tagged misconception.

Three new problem-kinds come out of this: **modify one token** (PRIMM's Modify step), **read the compiler error**, and **glance and rebuild**. The table at the end lists every format with its status and the primitives it would use.

## Confidence calibration formats

The strongest idea for FunCS is a confidence rating attached to the answer itself, scored so that honest confidence pays. The P1 mockups already have the one-at-a-time format, which the testing literature calls discrete-option multiple choice. The rest below are new.

**Certainty-based marking (CBM).** Developed by Tony Gardner-Medwin at UCL. The student answers, then picks a certainty level. In the Moodle version, C1 scores +1 or 0, C2 scores +2 or −2, and C3 scores +3 or −6; "no idea" scores 0. The scheme makes C1 the best bet below about 67% confidence, C2 between 67% and 80%, and C3 above 80%, so exaggerating certainty lowers the expected mark ([Moodle docs](https://docs.moodle.org/35/en/Using_certainty-based_marking), [UCL LAPT](https://www.ucl.ac.uk/lapt/)).

- *FunCS use:* replace the single Submit button on P1, P2 and P10 with three: "Submit, unsure", "Submit, fairly sure", "Submit, sure". Because practice is ungraded, the points are a calibration signal, not a grade. Show the student their hit rate at each level over time.

**Confidence tier and four-tier diagnostics.** Science education uses two-, three- and four-tier items: an answer, how sure you are, the reason (picked from a list), and how sure you are of the reason. Crossing the tiers separates a misconception (wrong and sure) from a gap (wrong and unsure), a lucky guess (right and unsure) and a right answer for the wrong reason. Eedi collected a five-emoji confidence rating after each four-option maths question; across 7,302 students and about 220,000 answers, students were fairly well calibrated, and confidence said more about the student than the item ([Educational Studies in Mathematics, 2021](https://link.springer.com/article/10.1007/s10649-021-10084-7)).

- *FunCS use:* problem-kinds 24 and 46 already pair a choice with evidence lines. A reason tier is the cheaper sibling: pick the output, then pick why from a list whose options are the misconception tags you already author.

**Discrete-option multiple choice (DOMC). Already covered** by P1b C and D. Two findings worth adopting: the item is scored wrong if any distractor is committed or the key is skipped, and later key positions make items harder, so balance where the key falls. Real systems sometimes show one more option after the key, so a student can't infer that the sequence ended because they were right ([Bolt et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6906389)).

**Answer until correct.** The IF-AT scratch card lets students keep choosing until they find the key; one scheme awards 5, 3 and 1 points for a first, second and third try ([Persky and Pollack 2008](https://pmc.ncbi.nlm.nih.gov/articles/PMC2576422)). Students liked it, and exam scores stayed about the same.

- *FunCS use:* fits chapter checkpoints better than review. Each wrong pick shows its misconception note, then the student tries again. It keeps "commit before feedback" because feedback follows each commit.

**Elimination testing.** Coombs's method asks students to cross out every option they know is wrong, earning a point per distractor and losing heavily for crossing out the key. It gives credit for partial knowledge that single-answer scoring hides ([Coombs procedure in classroom tests](https://experts.azregents.edu/en/publications/use-of-the-coombs-elimination-procedure-in-classroom-tests/)).

- *FunCS use:* "Cross out every output this code cannot print." It differs from select-all because the student reasons about what is impossible, which is how good tracers prune.

**Probability allocation.** The student spreads 100 points, or four chips, across the options, and a proper scoring rule (log or Brier) rewards putting weight where the truth is. It is the most informative confidence format and the slowest to answer.

- *FunCS use:* occasional "bet" items on Pick the output, good for showing students the cost of overconfidence.

**Hypercorrection: a scheduling rule, not a format.** Errors made with high confidence are corrected more readily than low-confidence errors, but they are also more likely to come back after a delay if the correction fades ([overview](<https://en.wikipedia.org/wiki/Hypercorrection_(psychology)>), [Butler, Fazio and Marsh 2011](https://pubmed.ncbi.nlm.nih.gov/21989771/)).

- *FunCS use:* once confidence is captured, give confident errors the fuller explanation, and queue a seeded variant of them for a later session.

## Programming education formats

The FunCS list already covers most of what computing education research uses: Parsons, tracing, explain-the-purpose, faded examples, counterexamples and test design. The gaps are small formats that sit around those, such as predict-then-run, modify, glance-and-rebuild and compiler-error reading.

**Parsons with paired distractors. Partly covered** (P9 orders lines but has no distractors). Denny, Luxton-Reilly and Simon used six pairs of statements, where the student picks one from each pair and loses marks for the wrong one. Hou, Ericson and Wang found Parsons scaffolding helped students with low self-efficacy during practice, but post-tests showed no difference ([overview](https://en.wikipedia.org/wiki/Parsons_problem)).

- *FunCS use:* pair each line with its misconception twin, such as `i < scores.Length` beside `i <= scores.Length`, and `>=` beside `>`. The pair carries the misconception tag, so feedback works as in P1.

**Explain in plain English. Covered** as problem-kind 13. Research codes free answers with the SOLO taxonomy: relational answers state the purpose (the forest), multistructural ones narrate line by line (the trees) ([Clear et al. 2008](https://opus.lib.uts.edu.au/bitstream/10453/12626/1/2008001537.pdf)). Your distractor design (a narration, a vague label, an edge-case near miss) already encodes this.

**Predict, then run (PRIMM). Partly covered.** PRIMM runs Predict, Run, Investigate, Modify, Make; students commit a prediction before they see the code run ([Raspberry Pi Foundation summary](https://static.raspberrypi.org/files/curriculum/quickreads/11-Pedagogy_Summary_PRIMM_V4_2023.pdf)). Problem-kinds 7 and 11 cover Predict. Run and Modify have no problem-kind yet.

- *FunCS use (Run):* after a prediction, show the precomputed run beside it with the first line where they differ highlighted.
- *FunCS use (Modify), new problem-kind:* "Change one token so CountPassing counts failing scores." The student clicks a token in P5 and picks a replacement from a dropdown; precomputed runs of each allowed edit check it.

**Vote, discuss, revote (peer instruction). New for a book.** In class, students vote on a concept question, discuss with neighbours, and vote again ([Zingaro and Porter, ICER 2011](https://danielzingaro.com/icer11.pdf)).

- *FunCS use:* answer, then read two short student explanations (one right, one built on the item's main misconception), then answer again. The change between votes is a cheap signal of shaky knowledge.

**Glance and rebuild. New.** Experts recall meaningful code far better than novices, and the gap shrinks on scrambled code, because experts read in chunks ([McKeithen et al. 1981](https://deepblue.lib.umich.edu/items/1d548813-cc8c-4d00-bc3b-ef1cbd11ed0d/full)). The same idea runs through chess recall studies.

- *FunCS use:* show a method for 15 seconds, hide it, and have the student rebuild it with P9 or P4. A plan-shaped method should be easy to rebuild, so this tests whether the plans have become chunks.

**Read the compiler error. New problem-kind.** Given a C# error message and code, click the token the compiler is complaining about, then pick the fix. It uses P5 and P1, and teaches a skill novices find hard.

**Seeded variants and mastery. Covered** by "seeded retries". PrairieLearn generates a fresh random variant per attempt and is the best large reference for item generators ([PrairieLearn homework](https://www.prairielearn.com/catalog/assessments/homework)).

## Language learning formats

Language teaching treats code reading as a fluency problem, and FunCS can borrow that. Its two best ideas are timed judgements, which test whether recognition has become automatic, and drills on minimal contrasts, which train the eye on the one token that matters.

**Timed grammaticality judgement. Partly covered** (problem-kind 1 has "which of these compiles?" untimed). Ellis found timed judgements group with implicit knowledge (oral imitation, narration) and untimed ones with explicit, rule-based knowledge ([Ellis 2005, SSLA](https://www.cambridge.org/core/product/0708428E45AEA716C06E47ED37785D4E)).

- *FunCS use:* a speed round. One line at a time, "compiles" or "doesn't", a few seconds each. Untimed items check the rule; timed rounds check that the student no longer needs it. Follow a wrong "compiles" with a P5 click on the offending token.

**Minimal pairs with high variability. Partly covered** (problem-kind 39 compares two versions). Pronunciation training contrasts two sounds that differ in one feature, across many speakers and words, so the learner tunes to the feature and not to one example ([review](https://pmc.ncbi.nlm.nih.gov/articles/PMC5452958)).

- *FunCS use:* contrast drills on C#'s classic pairs: `=` and `==`, `<` and `<=`, `i++` and `++i` in an expression, `/` on `int` and on `double`, `==` on strings and on other objects. Each item shows two snippets that differ in one token; the student says "same result" or "different", then picks an input that shows the difference (P10). Vary the surrounding code a lot so the contrast is what generalizes.

**C-test. New.** A reduced-redundancy test: in a short passage, the second half of every second word is deleted, and the learner restores it ([Georgetown research brief](https://aelrc.georgetown.edu/?p=1329)). It measures how well a reader predicts text from context.

- *FunCS use:* blank the second half of every second identifier or keyword in a method, such as `for (int i = 0; i < sco___.Len___; i++)`. Fluent readers fill it fast because they know the plan. It reuses the faded-solution mask, with a rhythmic mask instead of a chosen one.

**Dictogloss. New.** The teacher reads a short text twice at normal speed, students jot key words, then rebuild the text in groups ([overview](https://en.wikipedia.org/wiki/Dictogloss)). It forces attention to form, not word-for-word copying.

- *FunCS use:* play a narrated walkthrough of a method (goal, subgoals, code), let the student take notes in subgoal form, then rebuild the code with P9. This pairs with glance-and-rebuild, but tests the ladder (goal to subgoals to code) instead of visual chunks.

**Key word transformation. New at line scale.** Cambridge exams give a sentence and a required word, and the learner rewrites the sentence so it means the same.

- *FunCS use:* "Rewrite this `for` loop using `foreach`" or "Rewrite this `if` using `&&`" with a token bank (P4). It is problem-kind 22's restriction idea at a size that can be checked automatically.

**Recognition to production ladder. Covered.** Duolingo-style apps move from tapping pairs, to a word bank, to typing. FunCS already fades from bank to free text, and token banks work both ways.

**Self-rated spaced review. Covered.** Anki's Again, Hard, Good and Easy ratings feed a scheduler (FSRS) that predicts when a card will be forgotten ([Anki manual](https://docs.ankiweb.net/deck-options.html?highlight=fsrs)). The practice site's Got it, Hard and Not yet is the same signal; an open question is whether it should drive scheduling the same way.

## Math education formats

Math education offers the richest set of new formats for FunCS. Most are cheap to build on primitives you already have, because they change the question, not the control.

**Erroneous worked examples. Partly covered** (problem-kind 41 diagnoses failing code). Here the student gets a worked solution with one wrong step, finds it and fixes it. McLaren's group found erroneous decimal examples led to better learning than problem solving on a delayed test ([AdaptErrEx project](https://www.cs.cmu.edu/~bmclaren/projects/AdaptErrEx/teachers/index.html)).

- *FunCS use:* a filled trace table (P6) with one wrong cell, labelled as another student's work. Click the first wrong cell, then correct it. The wrong cell comes from a tagged misconception, so feedback names it.

**Diagnostic questions. Covered**, plus confidence. Eedi's four-option questions put one misconception behind each wrong answer, as your P1 rule already requires ([Eedi on diagnostic questions](https://medium.com/eedi/what-is-a-diagnostic-question-13bb85c64062)). Add the confidence rating from the first section.

**Always, sometimes or never. New.** A statement, and the student judges whether it is always true, sometimes true or never true, then gives a case.

- *FunCS use:* "The loop body runs at least once." Always, sometimes or never? If sometimes, pick an input where it doesn't (P10). It tests reasoning across all inputs, which single-input tracing misses.

**Example generation. New** (problem-kind 23 asks for one input). Watson and Mason ask learners for an example, then another, then one nobody else would think of, which pushes them to the edges of their example space ([Watson and Mason](https://www.taylorfrancis.com/chapters/mono/10.4324/9781410613714-9/pedagogical-tools-developing-example-spaces-anne-watson-john-mason)).

- *FunCS use:* "Give three inputs where CountPassing returns 0, each different in kind." Check each with precomputed runs, then show which input classes (empty, all below, boundary) they covered. This trains the test-case thinking behind the held-back cases rule.

**Goal-free problems. New variant of P6.** Sweller found that removing a specific goal ("find everything you can" instead of "find x") lowers load for novices and improves learning ([Barton's summary of cognitive load research](https://www.mrbartonmaths.com/research/load.html)).

- *FunCS use:* instead of "what is `count` at the end?", show the state table and say "fill in every cell you can work out." Useful early, before the student can hold a full trace.

**Which one doesn't belong. New.** Four items, and each can be argued as the odd one out for a different reason ([routine overview](https://www.mtholyoke.edu/news/news-stories/how-number-talk-which-one-doesnt-belong)).

- *FunCS use:* four short methods: one uses `while`, one returns early, one is wrong at the boundary, one is an instance method. The student picks one and picks the reason, and every reason is accepted if it matches. It builds the vocabulary for comparing code, and suits P11 with a reason list.

**Estimate, then count. New step.** A quick estimate before the exact answer builds a sense of scale.

- *FunCS use:* on problem-kinds 10 and 36, ask for a rough count first (a few, about n, about n squared), then the exact count.

**Card sort across representations. Partly covered** (P1 matching). Malcolm Swan's sorts ask students to match several views of one idea, such as an equation, a graph, a table and words.

- *FunCS use:* match code, its trace table, its plain-English purpose and its memory diagram. Four columns of cards make the ladder's layers explicit.

**Open-middle puzzles. New.** Fill boxes with digits 1 to 9, each used once, to make the largest or smallest result. Many answers work; the best one takes reasoning.

- *FunCS use:* "Order these five scores so a method that counts new best scores returns the largest number, then the smallest." Order matters here, unlike in CountPassing, so the student has to reason about the running best. It uses P4 and precomputed runs, and the reasoning is about the code's behaviour, not syntax.

**Interleaving. Covered** by problem-kind 27 (problem shape). Mixed practice, where the student must first identify the problem type, beats blocked practice in math. Treat it as a sequencing rule for review sessions.

## Formats from other fields

Medicine has the most to lend, because its tests are built around reasoning under uncertainty, which is what debugging is. Puzzles and games add rule induction and adaptive difficulty.

**Script concordance test (medicine). New.** Each item says: if you were thinking of this hypothesis, and then you found this new information, the hypothesis becomes much less likely (−2) through much more likely (+2). Answers are scored against a panel of experts: an answer earns the share of panellists who chose it, relative to the most popular answer, so partial credit follows expert disagreement ([Fournier, Demeester and Charlin 2008](https://pmc.ncbi.nlm.nih.gov/articles/PMC2427021/)).

- *FunCS use:* debugging hypotheses. "You suspect the loop bound is wrong. You learn the method fails only on an empty array. Your suspicion becomes…" on a −2 to +2 scale. The panel can be you plus a few experienced C# programmers. It is the only format here that grades judgement where there is no single right answer, which fits problem-kind 41's diagnosis ladder.

**Extended matching items (medicine). Partly covered** (P1 matching). One theme, a long shared option list (at least eight), and several short scenarios that each take one best answer from the list ([overview](https://en.wikipedia.org/wiki/Extended_matching_items)). The long list makes guessing by elimination impractical.

- *FunCS use:* a fixed list of ten or so bug categories (off-by-one, integer division, wrong comparison, aliasing, unassigned out parameter…) and five buggy snippets, each matched to its category. The same list can be reused all through the book, which also reinforces the misconception vocabulary.

**Rule induction from examples (Bongard problems, Zendo). New.** Six pictures that follow a hidden rule sit beside six that don't, and the solver states the rule.

- *FunCS use:* "These four loops always terminate; these four don't. Which rule separates them?" Pick the rule from a list, then classify two new loops. It works for compile or not, static or instance, and same object or copy. Students discover the rule before the book states it.

**Rank the options (situational judgement tests). New.** Used in medical and job selection: rank four responses to a situation from best to worst.

- *FunCS use:* rank four fixes for a bug, from the one that fixes the cause to the one that patches a symptom. It reuses P9's ordering and can be scored by distance from the model ranking.

**Rated puzzles (chess). New as a scheduling idea.** Chess puzzle sites rate both puzzles and players with an Elo-style system, so each solve updates both and the next puzzle is chosen near the player's level.

- *FunCS use:* once enough students practise, item ratings come for free from attempts, and the practice site can pick the next item near each student's level instead of by fixed order.

**Calibration scoring (forecasting). Covered** by the confidence section. Forecasting tournaments score probability answers with the Brier score and show calibration curves; the same chart would work as a student's confidence report.

## Formats at a glance

Of 37 formats, 23 are new to FunCS, 7 extend something already planned, and 7 are covered. Status means against the current problem-kinds list and the P1 to P13 mockups.

| Format | Field | Status | FunCS use | Primitives |
| --- | --- | --- | --- | --- |
| Certainty-based marking | Testing | New | Submit buttons for unsure, fairly sure, sure | P1, P2, P10 |
| Confidence and reason tiers | Science, math | New | Pick the output, then why, from the misconception tags | P1 |
| Discrete-option choice | Testing | Covered | P1b C and D; balance where the key falls | P1 |
| Answer until correct | Testing | New | Chapter checkpoints: retry after each misconception note | P1 |
| Elimination | Testing | New | Cross out every output the code cannot print | P1 |
| Probability allocation | Testing | New | Bet chips across possible outputs | P1 |
| Requeue confident errors | Memory research | New | Fuller feedback, then a seeded variant later | Scheduling |
| Paired-distractor Parsons | Programming | Partly covered | Each line beside its misconception twin | P9 |
| Explain in plain English | Programming | Covered | Problem-kind 13 with SOLO-style distractors | P1 |
| Predict, then run | Programming | Partly covered | Prediction beside the precomputed run, first difference marked | P2, P6 |
| Modify one token | Programming | New | Change one token to meet a new spec | P5, P1 |
| Vote, read, revote | Programming | New | Re-answer after two student explanations | P1 |
| Glance and rebuild | Programming | New | See a method 15 seconds, rebuild it | P9, P4 |
| Read the compiler error | Programming | New | Click the token an error message points at, pick the fix | P5, P1 |
| Seeded variants | Programming | Covered | Already a rule | Any |
| Timed compile judgement | Language | Partly covered | Speed round: compiles or not | P1 |
| Minimal-pair drills | Language | Partly covered | = vs ==, < vs <=, int vs double division | P11, P10 |
| C-test | Language | New | Blank the second half of every second identifier | P13, P2 |
| Dictogloss | Language | New | Narrated walkthrough, notes, then rebuild | P9 |
| Key word transformation | Language | New | Rewrite a line using foreach or && | P4 |
| Recognition to production | Language | Covered | Bank to free-text fading | P4, P2 |
| Self-rated spaced review | Language | Covered | Got it, Hard, Not yet; could drive scheduling | P14 |
| Erroneous worked example | Math | Partly covered | Trace table with one wrong cell to find and fix | P6 |
| Diagnostic questions | Math | Covered | Misconception per distractor, plus confidence | P1 |
| Always, sometimes, never | Math | New | Judge a claim over all inputs, then give a case | P1, P10 |
| Example generation | Math | New | Three inputs that differ in kind | P10 |
| Goal-free problem | Math | New | Fill every state cell you can work out | P6 |
| Which one doesn't belong | Math | New | Pick the odd method out and the reason | P11, P1 |
| Estimate, then count | Math | New | Rough count before the exact count | P1, P2 |
| Card sort across views | Math | Partly covered | Match code, trace, purpose and diagram | P1 |
| Open-middle puzzle | Math | New | Order inputs to maximize a result | P9 |
| Interleaving | Math | Covered | Mixed review with problem-kind 27 first | Scheduling |
| Script concordance | Medicine | New | Rate how evidence shifts a bug hypothesis | P1 |
| Extended matching | Medicine | Partly covered | One bug-category list for many snippets | P1 |
| Rule induction | Puzzles | New | Find the rule separating two sets of snippets | P1 |
| Rank the options | Job selection tests | New | Rank four bug fixes best to worst | P9 |
| Rated puzzles | Chess | New | Elo-style ratings pick the next item | Scheduling |

## Sources

- [Using certainty-based marking, Moodle docs](https://docs.moodle.org/35/en/Using_certainty-based_marking) and [UCL home of certainty-based marking](https://www.ucl.ac.uk/lapt/)
- [Students' confidence when answering diagnostic questions online, Educational Studies in Mathematics, 2021](https://link.springer.com/article/10.1007/s10649-021-10084-7)
- [Bolt et al. 2019, A psychometric model for discrete-option multiple-choice items](https://pmc.ncbi.nlm.nih.gov/articles/PMC6906389)
- [Persky and Pollack 2008, Answer-until-correct examinations](https://pmc.ncbi.nlm.nih.gov/articles/PMC2576422)
- [Use of the Coombs elimination procedure in classroom tests](https://experts.azregents.edu/en/publications/use-of-the-coombs-elimination-procedure-in-classroom-tests/)
- [Hypercorrection (psychology)](<https://en.wikipedia.org/wiki/Hypercorrection_(psychology)>) and [Butler, Fazio and Marsh 2011](https://pubmed.ncbi.nlm.nih.gov/21989771/)
- [Parsons problem](https://en.wikipedia.org/wiki/Parsons_problem)
- [Clear et al. 2008, Classifying novice programmer exam responses using SOLO](https://opus.lib.uts.edu.au/bitstream/10453/12626/1/2008001537.pdf)
- [PRIMM pedagogy summary, Raspberry Pi Foundation](https://static.raspberrypi.org/files/curriculum/quickreads/11-Pedagogy_Summary_PRIMM_V4_2023.pdf)
- [Zingaro and Porter, peer instruction in computing, ICER 2011](https://danielzingaro.com/icer11.pdf)
- [McKeithen et al. 1981, Knowledge organization and skill differences in computer programmers](https://deepblue.lib.umich.edu/items/1d548813-cc8c-4d00-bc3b-ef1cbd11ed0d/full)
- [PrairieLearn homework assessments](https://www.prairielearn.com/catalog/assessments/homework)
- [Ellis 2005, Measuring implicit and explicit knowledge of a second language](https://www.cambridge.org/core/product/0708428E45AEA716C06E47ED37785D4E)
- [High-variability phonetic training review](https://pmc.ncbi.nlm.nih.gov/articles/PMC5452958)
- [C-test research brief, Georgetown](https://aelrc.georgetown.edu/?p=1329)
- [Dictogloss](https://en.wikipedia.org/wiki/Dictogloss)
- [Anki deck options and FSRS](https://docs.ankiweb.net/deck-options.html?highlight=fsrs)
- [AdaptErrEx erroneous examples project](https://www.cs.cmu.edu/~bmclaren/projects/AdaptErrEx/teachers/index.html)
- [What is a diagnostic question? Eedi](https://medium.com/eedi/what-is-a-diagnostic-question-13bb85c64062)
- [Watson and Mason, Pedagogical tools for developing example spaces](https://www.taylorfrancis.com/chapters/mono/10.4324/9781410613714-9/pedagogical-tools-developing-example-spaces-anne-watson-john-mason)
- [Cognitive load theory research summary, Craig Barton](https://www.mrbartonmaths.com/research/load.html)
- [How to number talk: Which one doesn't belong?](https://www.mtholyoke.edu/news/news-stories/how-number-talk-which-one-doesnt-belong)
- [Fournier, Demeester and Charlin 2008, Script concordance tests: guidelines for construction](https://pmc.ncbi.nlm.nih.gov/articles/PMC2427021/)
- [Extended matching items](https://en.wikipedia.org/wiki/Extended_matching_items)
