# From a problem to a lesson

This is the implementation guide for Questions in Palette Studio. It supersedes conflicting draft rules in the December reference boards. The boards show interaction ideas. The student preview is the executable reference.

## Start with the evidence

Write one sentence saying what the student must demonstrate. Choose one primary target and record supporting skills separately. Choose the operation (for example trace), the scale (expression through program), how much is supplied (recognition, constrained construction or unaided recall), and a difficulty estimate. A token bank supplies cues. An exercise that tests unaided recall must keep the answer and its components out of view.

Write a problem once. Specify its inputs, preconditions, output, side effects, exceptions and permitted variation. Store visible and held-back cases separately. Describe a required algorithm or helper independently from tools that are permitted, required or forbidden. When output cannot distinguish compliance, give a check students can perform by reading their work. A composite may challenge students to notice integer division. Its expected result must still be unambiguous.

A problem may have several named solutions. Each owns code, ordered subgoals, and its own before/after states. A run belongs to one implementation and one input. Record events in execution order with a source location, frame and iteration where appropriate. Two calls on the same line are different events. A reference points to an object identity. Distinguish an unassigned local, a null reference, a value, a declaration not yet reached and a name out of scope. A blank response is separate from all five. Before executing `int count = 0;` the declaration has not been reached. Afterward the value is 0.

Only behavioral tests may be shared across equivalent implementations automatically. Check the expected side effects as well as the return value. Rebuild implementation-specific traces, subgoals, keys and source selections whenever control flow changes. In a style experiment, keep the preference separate from subsequent comprehension questions.

## Derive and review

1. Select a problem and solution. Pick a recipe to turn the solution into one or more response parts. A problem-kind is a recipe, with no fixed limit of two parts. Use a mask for fading. Change only one source of difficulty at a time.
2. For header writing, choose derive. For early practice, supply the signature or show a partial header. Reveal the complete model after commitment. Include all required types, helpers and definitions when assigning an exercise on its own.
3. Choose a checker independently for each part. Output preserves case, spaces and newlines. Make “no output” and “no lines” deliberate answers. State numeric tolerances. Use precedence constraints for independent steps, or explicitly accept alternative orders. Specify whether evidence requires every cause, a sufficient witness or a particular execution. A minimum test suite must satisfy every target with the smallest possible number of tests.
4. State the input domain. A counterexample disproves a universal claim. A sample without one supports only “these inputs agree”. Exhaustive claims require the entire stated finite domain or independent justification. For growth, specify the starting size and the input family. For call outlines, use a tree only for trees. Shared callees and recursion require call edges or an explicitly bounded execution tree.
5. Check adjacent states, method names, prompts, options, other parts and earlier feedback for leaked answers. Try a plausible wrong response, a different valid one and every variant. Resolve stale keys after edits. Record why a cue is deliberate if retaining it.
6. In Explore, students see feedback while experimenting. In Practice, commit one item before feedback. In Check, commit the whole section together. A one-at-a-time choice locks the first commitment regardless of correctness. No correct-answer signal while skipping. Show held-back checks after the student reports testing, before self-rating. These are instructional reveals in a static site, not secret exam data.
7. Compare coverage by objective, assistance, stage and context. Count distinct problems when judging transfer. Repeat the primary skill in a fresh context. Separate exposure, observed correctness, confidence, self-rating and preference. A distractor records a possible explanation. Look for recurrence across different problems before attributing a misconception.

## Data ownership

Studio draft version 3 keeps reusable sources and placements in one portable JSON document. A source holds a contract, cases and named solutions. A question keeps a reviewed snapshot, source IDs and revision, editable presentation, response parts and policies. A changed source requires review of dependent snapshots. Keep placement and author metadata out of grading. Stable identities survive edits and moves. Duplicating a question creates new identities. Revisions distinguish content changes from new exercises. Attempts are local evidence, never part of a student export. Use named versions before large revisions.

Course planning notes can exist ahead of content. For authored questions, generate flat Markdown index notes and a Bases view from JSON. The view is optional and disposable. Change the source record in Studio. Keep long-form lesson prose in Markdown or the existing fixtures. Do not copy trace arrays into note properties. Practice Mode keeps its legacy IDs and a separate adapter for existing Markdown. The site consumes static files and executes no submitted C#.

## Release checklist

Run reference solutions against every published case outside the browser. Check exact transcripts, empty input, ties, mutation and failure paths. Review expected outputs independently. Check narrow screens and keyboard interaction. Verify the student view with the instructor controls hidden. A structural validator cannot certify semantic equivalence or detect every giveaway. The research proposals, tournament generator, alternative course paths and proposed diagram designs remain experiments.
