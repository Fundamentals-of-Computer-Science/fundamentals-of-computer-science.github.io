# Questions in Palette Studio

Build the offline developer studio from the repository root. The Questions tab opens on the pre-quiz in Lesson 0.1.

```sh
npm run palette:studio -- --questions
open /tmp/FunCS-Palette-Studio.html
```

## Derive a question

Choose **Questions → Derive question**. Pick a problem, a named solution, and a recipe. The five recipes cover predicting a result, tracing an execution, fading a solution, finding an input and writing a method. After adding the result to a section you can edit the question or combine more parts. For a ready-made method exercise, choose **Practice bank** and search by name, plan or restriction. Imported exercises are independent copies. Include prerequisite descriptions when they help someone attempting the exercise in isolation.

**Problems & solutions** owns the reusable sources. Enter the method signature, contract, restrictions and supplied definitions. Add visible and held-back cases. Each implementation owns its ordered C# chunks and a trace of the first visible case. Record the frame or iteration when the same line runs twice. Use the preview to check line numbers. Studio does not run pasted code. Confirm expected values in your editor.

**Review & coverage** shows readiness, cues, distinct contexts and each input’s answer. Mark a deliberate cue and record why you kept it. The reason stays in Studio. Changing the question reopens review. A changed source blocks its linked questions until you rebuild or detach the reviewed copy. Rebuilding replaces the derived fields. Save a version before reapplying local edits. Editing a different implementation leaves the question valid.

**Question details** sets skill, supporting skills, difficulty, scale and feedback timing. Each response can override its skill and support. Explore gives immediate feedback, Practice locks one item, and Check reveals the batch after submission. Preferences and exploration are ungraded. Confidence is optional. Try isolates a question. Run section follows the student flow.

## File format and local tools

Studio v3 reads raw decks and v2 drafts. It saves the version, editing position, both section arrays and the problem sources (`sources`; drafts that call them `catalog` still open). Student HTML includes the reviewed questions and keys needed for offline feedback. Unused workshop sources, author overrides and attempt history stay out of the question payload. Practice Mode and its bank remain part of the offline book. Static keys are inspectable.

From the repository root, validate an exported draft and optionally generate a Bases index in a fresh folder. Substitute the actual path to the JSON.

```sh
node mockups/questions/publish.mjs FunCS-draft.json
node mockups/questions/publish.mjs FunCS-draft.json /tmp/FunCS-index
FUNCS_QUESTIONS=FunCS-draft.json node mockups/beta/build.mjs /tmp/FunCS-lesson.html
node mockups/questions/verify-pilots.mjs
```

Use `--starter` as input to index the built-in examples. Open **FunCS coverage.base** in the generated folder. Keep only one generated index in a vault. The index is one way. Change the draft through Studio and regenerate. Verification compiles only reviewed repository fixtures with .NET 9.

[author.mjs](author.mjs) checks draft shape. [sources.mjs](sources.mjs) handles problem sources and projections. [course.mjs](course.mjs) reads the course catalog. [policies.mjs](policies.mjs) defines comparison rules. [evidence.mjs](evidence.mjs) keeps up to 300 attempts in local browser storage under `funcs.question-evidence.v1`, including submitted responses, confidence, revision and possible error patterns. Studio test runs bypass that log.


## The course catalog

Lessons, objectives and problem-kinds live in `content/docs/catalog/`, the source of truth for the course plan. Studio offers them as pickers (Lesson, Objective, Problem-kind, and an objective per part on two-part items) from `course-data.mjs`. Refresh that file after editing the catalog:

```sh
node mockups/questions/course-sync.mjs
```

Publish with `--catalog` to check every question's IDs against the folder, report assessed objectives below three quiz items, and write one item note per reviewed question into `content/docs/catalog/items/`. Notes without `generated_by: studio` are never overwritten.

```sh
node mockups/questions/publish.mjs FunCS-draft.json --catalog content/docs/catalog
```

## Authoring goal

An instructor should be able to build a two-part question, try a wrong answer, revise the key and resume on another computer without reading the data format. A half-written item should never block editing a different one. Keep this path working when adding formats.

## Make a question

1. Select **Quiz → + New → Combine → Choice + evidence**. To write your own, choose **Start from scratch**. The first response starts as single choice. **Change response type** replaces just that response.
2. In **Edit**, the preview shows the answer key. Select the correct output and click the lines that prove it. Click a pencil next to the question, program or instructions to move to that field. Each wrong option needs a misconception. **Fix** opens the unfinished field.
3. **+ Add part** keeps your prompt and program. For a trace, enter a completed **State table**, then click cells in the preview to hide them. In **Solution anatomy** the same action works on goals, states and code. Check the selected lines again after changing source text.
4. **Try** lets you answer one item. **Feedback** shows the model. **Run section** starts at question one. In the pre-quiz, commit each guess before seeing feedback. In the quiz, submit all answers together.
5. **Change** replaces the whole question. Use the copy icon beside it to duplicate an item first. Open **Question bank** to reorder items or copy one between sections.

## Save and reuse

- Studio saves your position and incomplete drafts in this browser when local storage is available. Each new edit can be undone. History stays in the current session.
- **Question bank → Versions** keeps up to 12 named snapshots in the browser. Save one before a larger experiment. Loading a version is undoable.
- **Question bank → Save JSON** creates a portable draft with both sections and your editing position. Use **Open JSON** to restore it. Older question-bank JSON exports also work. Save JSON before moving or renaming the Studio HTML file or clearing browser storage.
- **Export → FunCS → HTML** downloads the student lesson with the selected theme once both sections are complete. The exported file contains the answers for offline grading. Use it for formative practice.

## How it works

- The design reference (problem kinds, P1 to P14 primitives, mockups, formats matrix) is in [content/docs/question-design](../../content/docs/question-design/README.md).
- [bank.mjs](bank.mjs) defines the four pre-quiz and five quiz items and 39 starters that follow the "FunCS interface primitives" canvas (updated Dec 15). The starters cover P1 through P14 and every agreed problem kind, including the evaluation step (5), the rule check (42), and eight kinds that reuse an existing control (11, 14, 25, 27, 29, 34, 35, 36). These kind configurations appear under **New**; **Add part** offers one starter per control. Level, plan, task, data shape and restriction are metadata.
- Each starter carries its problem-kind numbers and a status pill in the gallery: **Agreed**, **Proposed** (the memory diagram, which waits on the rework, and the program outline, kind 51), **Mockup only** (the style tournament, kind 48) or **Flagged for review** (the off-site task card).
- Trace uses one before/after state table. Each row is the state after its chunk, and the row above is the state before. Set **Row heading** to "after line" for one line per row (kind 8), leave it blank with a **Chunk** such as "Lines 4 to 10: the whole loop" for a loop or a method call (kind 9), or use "subgoal" for state per subgoal (kind 18). The program highlight accepts a line range for a chunk.
- Every prompt that asks about code shows the whole method: the version comparison, equivalence, counterexample and test-menu starters all use the full CountPassing.
- A **Compare programs** response can be an ungraded preference (kinds 47 and 48). A **Test menu** can list coverage targets instead of bugs (kind 45). **Code selection** can name the rule each selected line breaks, shown after submit (kind 42).
- [controls.jsx](controls.jsx) renders the response parts. [model.mjs](model.mjs) checks completeness and grading, validates author input and supplies feedback. Choice plus evidence requires both parts. The input picker and test menu read finite author-supplied tables. Student code never runs.
- Under **Input variants**, add strings and use `{{input}}` and `{{length}}` in the authored text. In Edit, cycle through the inputs and check each in Try or Feedback. The first student attempt uses the first input. A seeded retry rotates through alternatives and updates the key. Check that the code, options and explanation still make sense for each input.
- [lesson.jsx](lesson.jsx) uses the existing lesson navigation and progress store. Each pre-quiz guess unlocks its own explanation. The quiz allows revisiting answers until submission. Open descriptions and tasks completed in another editor require a self-rating after reveal.
- [editor.jsx](editor.jsx) lives in the FunCS developer build. [integrate.mjs](integrate.mjs) checks the prototype's integration points at build time and only switches the two quiz pages in Lesson 0.1. Other lesson fixtures retain their existing renderers.

## Regression checks

Test a long statement, an indented order question, a masked solution and a combined trace at desktop, tablet, narrow phone and landscape widths. Check that feedback stays hidden until submission and that the selected answer is still readable afterwards. Create an incomplete question, switch items, reload, then try a JSON round trip and an undo.

```sh
node --test mockups/questions/*.test.mjs mockups/palettes/*.test.mjs mockups/examples/preview.test.mjs mockups/beta/catalog.test.mjs mockups/practice/schedule.test.cjs
```
