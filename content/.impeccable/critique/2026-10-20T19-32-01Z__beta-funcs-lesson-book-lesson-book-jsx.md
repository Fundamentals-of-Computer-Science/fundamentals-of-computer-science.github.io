---
target: Current beta desktop and mobile usability
total_score: 26
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 2
timestamp: 2026-10-20T19-32-01Z
slug: beta-funcs-lesson-book-lesson-book-jsx
---
Method: dual-agent (A: /root/design_audit_a · B: /root/design_audit_b), followed by a consolidated desktop/mobile browser review.

# Beta design review · 20 October 2026

The teaching model is strong, but the interface still makes learners manage too much navigation and screen space. The first patch should clarify boundaries and reclaim reading space. A visual redesign is unnecessary.

Reviewed a fresh build of current source: the beta entry, released Chapter 0 tutorial, and the local Boolean review lesson. Desktop evidence includes 1280 × 720; mobile evidence is 390 × 844. The Boolean review route uses a local output-only release override; its “Coming soon” lesson listing is not counted as a production defect. No application source, release manifest, or Primary page was changed by this review.

## Design principles

| Principle | Opinionated rule |
|---|---|
| Keep edition boundaries explicit | Every ordinary beta navigation link stays in beta. Leaving it requires a plainly labeled Primary-edition link. |
| Name the scope of navigation | Book contents, lesson parts, program steps, and expression-evaluation steps must have distinct labels and controls. Show the current lesson part by name on mobile. |
| State the purpose beside the activity | Explain what students should learn, what evidence to watch, and where to do their work at the relevant section. Avoid repeating general instructions everywhere. |
| Make the next action literal | Instructions must name the control actually available. A mode badge must not resemble the action the instructions tell learners to select. |
| Give evidence the space | Code, stored values, and console output take priority over padding, repeated titles, empty columns, and card decoration. Do not solve crowding by making evidence tiny. |
| Make movement predictable | Reading scroll, program stepping, source scrolling, and expression stepping must have clear boundaries. Keep the advertised scroll-to-step model, but prevent nested tool interactions from unexpectedly advancing it. |
| Give progress a precise meaning | Position, visited content, completed work, and unavailable content are different states. Avoid unexplained counts and 0/0 progress. |
| Reveal detail for a specific question | Evaluation explains how a value is computed; code explanations explain syntax/source roles; a model answer supports comparison. Give each a distinct name and purpose. |
| Preserve capability on small screens | Essential navigation remains discoverable. Wrap code with logical line identity preserved; use scrolling only where the content genuinely needs it. |

## Design specificity and strengths

This feels like a programming textbook: source, memory, console, goals, and expression reduction are appropriate to the subject. The most successful design choice is making program behavior inspectable. Keep that identity.

- The active source row, changed values, and explanation connect cause and effect.
- “Show evaluation / Step through this expression” is now a clear, distinct entry to deeper explanation.
- Wrong-answer feedback names the expected category and explains the mismatch; it supports recovery instead of only marking an answer wrong.

## Priority violations

### 1. [P1] The beta entry crosses into Primary through ordinary navigation

The beta home announces “Reading: Beta,” but its Explorer chapter links point to Primary routes such as `/ch0/` and `/ch1/`. The explicit edition switch therefore is not the only apparent way to change editions. The interactive lesson then replaces that navigation shell entirely.

**Fix:** scope the beta entry navigation to available beta lessons; make Primary an explicit exit. Keep this change local to the beta entry. Reduce the oversized entry framing so “Start Chapter 0” is visible sooner. Suggested workflow: Impeccable clarify/layout.

**Pass condition:** follow every ordinary beta-home chapter/lesson link and remain in beta; Primary is reached only through clearly labeled exits. Compare generated Primary output before merging a patch.

Evidence: screenshot 01.

### 2. [P1] Mobile tools waste width and require competing horizontal scrolls

At 390 pixels wide, visible quiz code rows have a 308-pixel grid split into `20px 228px 44px`. The final 44 pixels contain an empty span. Exercises also nest code inside padded cards: even `Console.WriteLine(___);` leaves its semicolon on another visual row. This is avoidable wrapping, not an unavoidable phone limitation.

The evaluation view has three independent horizontal scrollers: the original line (406 pixels of content in 234), the expression canvas (1525 in 280), and progress (346 in 282). A learner cannot see both operands together in the captured opening view. The pinned program environment simultaneously occupies roughly the upper third of the phone.

**Fix:** omit the action column when no action exists; reduce nested padding; retain the existing continuation markers. Fit evaluation progress to the available width, wrap its original-line context, and design the expression view around the active term and its operands. Bound any necessary canvas panning and keep the current reduction visible. Do not shrink all code to compensate. Suggested workflow: Impeccable adapt/layout.

**Pass condition:** at 390 pixels, the short exercise statement fits naturally, evaluation progress needs no sideways scroll, and the current operation plus its inputs can be understood without chasing separate scrollbars. Repeat at 320, 768, 1280, and 1440 pixels, including short heights and zoom.

Evidence: screenshots 09, 11, 12, 15. Source: `book-visualizers.jsx` source-row placeholder; `visualizers.css` source-row grids; `book.css` evaluation progress.

### 3. [P2] Mobile local navigation is hidden inside book navigation

Desktop names all five lesson parts. Mobile replaces them with passive `1 / 5` or `4 / 5` text. To choose a part, a learner opens the truncated lesson title’s “tool map,” finds the current lesson, and then finds Example / Pre-quiz / Lesson / Quiz / Exercises among chapter and tool-filter controls.

**Fix:** provide a named current-part selector such as “Example · 1/5.” Keep book contents separate and label its trigger “Contents.” Preserve the full five-part model and Chapter 0’s approved interleaved introductions. Replace unavailable-chapter 0/0-style progress with “Coming soon”; show completion only for available work. Suggested workflow: Impeccable clarify/adapt.

**Pass condition:** a phone user can identify and change the current part without opening the whole book map. Position is not presented as evidence of mastery.

Evidence: screenshots 10–12 and independent desktop map capture.

### 4. [P2] Instructions sometimes promise a different interaction

The example says “tap Run,” while the initial action says “Continue to Goal A”; the header also contains a static RUN badge. Exercises show blanks and a model answer but do not tell students where to write the program. The tutorial invites entering text through the console while the example uses an assumed “Ada” input.

**Fix:** align the first-step instruction with the actual action; keep goal transitions distinct from running source lines. Explain whether the example is a supplied trace and where input comes from. Add a concise exercise instruction such as “Complete this in your C# editor, then compare with the model answer.” Rename “Source details” around its actual explanatory purpose, and trim repeated context within it. Suggested workflow: Impeccable clarify/onboard.

**Pass condition:** a first-time reader can tell what is interactive, what each button changes, and where exercise work happens without experimentation.

Evidence: screenshots 03, 08, 09, 12.

### 5. [P2] Framing crowds out the evidence and answers

The desktop pre-quiz places the choices below the first 720-pixel viewport despite a three-line program. The mobile quiz’s source pushes options well below the opening screen; unnecessary wrapping amplifies it. Meanwhile mobile program-state labels and console text compute to 11 pixels. Instructional evidence is visually subordinate to the surrounding cards and spacing.

**Fix:** tighten prompt/source/answer spacing, reduce nested containers, and make state/output typography comfortably readable before adding decoration. Maintain meaningful grouping; not every concept needs a card. The reading view’s serif prose and the mode colors can remain. Suggested workflow: Impeccable distill/typeset.

**Pass condition:** the first meaningful answer interaction appears sooner on a normal laptop, and mobile values/output can be read without zooming merely to overcome an intentionally tiny style. Validate with actual learners; screenshots alone do not establish readability for everyone.

Evidence: screenshots 05, 11, 12.

## Flow coverage

| Step | View | Health |
|---|---|---|
| 1 | Beta entry | Needs boundary repair; Explorer links leave beta. |
| 2 | Tutorial introduction | Clear vocabulary, but over-framed and long. |
| 3 | Tutorial runnable example | Coherent program view; input and initial-action wording need alignment. |
| 4 | Boolean example | Strong source/state explanation; mobile evidence is cramped. |
| 5 | Pre-quiz and incorrect-answer feedback | Feedback is useful; choices arrive too late in the layout. |
| 6 | Reading lesson | Purpose and typography are sound; “Act” and recall gating deserve a later comprehension check. |
| 7 | Exercises | Desktop organization works; mobile wrapping and work-location guidance need repair. |
| 8 | Book map and lesson-part navigation | Desktop has recognizable parts; mobile mixes book and local navigation. |
| 9 | Mobile quiz | Question is clear; code takes excessive vertical space before answers. |
| 10 | Mobile evaluation | Entry is clear; expanded view has competing scroll regions. |

## Heuristic assessment

These are review judgments, not measured learner outcomes. Scores use 0–4; the consolidated score reflects the additional mobile findings.

| Heuristic | Score | Main observation |
|---|---:|---|
| Visible system status | 3 | Current program step is clear; mobile lesson-part identity is weak. |
| Match to learners’ expectations | 3 | Program terminology fits; practice location and Run wording are ambiguous. |
| User control and freedom | 3 | Direct stepping and part navigation exist; mobile access is indirect. |
| Consistency | 2 | Beta entry and lesson shells use different boundaries and navigation. |
| Error prevention | 3 | Submission guards exist; instruction/control mismatch invites mistakes. |
| Recognition over recall | 2 | Mobile part names are hidden; progress counts require interpretation. |
| Efficiency | 2 | Nested scrolling and wasted width slow inspection. |
| Minimalism | 2 | Empty action columns, nested cards, and oversized framing compete with content. |
| Error recovery | 3 | Concrete feedback explains wrong answers. |
| Help and documentation | 3 | Contextual guidance is useful, with some duplication and vague disclosure labels. |
| **Total** | **26/40** | **Workable foundation; focused usability patch warranted.** |

## Learners most affected

- **First-time learner:** may interpret RUN as the requested button, try to type into exercise blanks, or leave beta through the Explorer without realizing it.
- **Phone learner:** must open book navigation to change lesson part, then manage several scroll regions to inspect an expression.
- **Learner using magnification or with low vision:** small state/output text and a large pinned environment reduce usable reading space. Screen-reader behavior and zoom reflow need dedicated checks; no accessibility-conformance claim is made here.

## Secondary observations and limits

- Preserve the clear evaluation entry and factual wrong-answer feedback. Do not remove semantic feedback borders merely because a style detector flags them.
- The global unmodified M shortcut warrants an accessibility check for disabling/remapping and assistive-technology interaction. This is a code-observed risk, not a demonstrated screen-reader failure.
- State-change announcements need an assistive-technology pass; do not indiscriminately make the entire program state live.
- Inactive coach controls are inert/hidden, and responsive desktop/mobile trees coexist in the DOM. Their raw DOM counts are not evidence of visible clutter or focus bugs.
- The four deterministic warnings all concern `side-tab` styling in `book.css` (lines 261, 595, 713, 1024). Contextual callouts/feedback account for two; a neutral reading rule and a header bottom stripe are poor matches. None independently justifies a priority fix.
- This was a representative current-build review, not a complete course audit, screen-reader certification, performance profile, or learner study. No network failure or full assessment completion journey was tested.

## Recommended patch order

1. Repair beta entry boundaries and mobile part navigation.
2. Remove unused source-row columns and compact exercise/quiz framing.
3. Adapt the mobile evaluation layout and improve evidence typography.
4. Align action labels, trace/input guidance, and exercise instructions.
5. Recheck both themes, keyboard/focus, reduced motion, zoom, step retention, and release/public-surface contracts. Build and compare Primary output before merging.

The design question guiding that patch is: **Can a student explain where they are, what they are trying to learn, what each control changes, and what to do next—without learning a second interface vocabulary?**

## Current-run screenshot evidence

### 01 · Beta entry: Primary Explorer beside the Beta label.

![Beta entry: Primary Explorer beside the Beta label.](/Users/markholcomb/.codex/visualizations/2026/10/07/01a11745-2e71-74f0-8d5b-d928a2582120/beta-design-review-2026-10-20/screenshots/01-beta-home-desktop.png)

### 02 · Tutorial introduction: clear vocabulary, extensive card framing.

![Tutorial introduction: clear vocabulary, extensive card framing.](/Users/markholcomb/.codex/visualizations/2026/10/07/01a11745-2e71-74f0-8d5b-d928a2582120/beta-design-review-2026-10-20/screenshots/02-tutorial-desktop.png)

### 03 · Tutorial example: inspect initial action and assumed input.

![Tutorial example: inspect initial action and assumed input.](/Users/markholcomb/.codex/visualizations/2026/10/07/01a11745-2e71-74f0-8d5b-d928a2582120/beta-design-review-2026-10-20/screenshots/03-tutorial-example-desktop.png)

### 04 · Boolean example: purpose is attached to the relevant activity.

![Boolean example: purpose is attached to the relevant activity.](/Users/markholcomb/.codex/visualizations/2026/10/07/01a11745-2e71-74f0-8d5b-d928a2582120/beta-design-review-2026-10-20/screenshots/04-boolean-example-desktop.png)

### 05 · Pre-quiz: choices fall below the opening laptop viewport.

![Pre-quiz: choices fall below the opening laptop viewport.](/Users/markholcomb/.codex/visualizations/2026/10/07/01a11745-2e71-74f0-8d5b-d928a2582120/beta-design-review-2026-10-20/screenshots/05-prequiz-desktop.png)

### 06 · Incorrect-answer feedback explains the expected categories.

![Incorrect-answer feedback explains the expected categories.](/Users/markholcomb/.codex/visualizations/2026/10/07/01a11745-2e71-74f0-8d5b-d928a2582120/beta-design-review-2026-10-20/screenshots/06-prequiz-feedback-desktop.png)

### 07 · Reading lesson: good prose hierarchy; further recall-flow testing remains.

![Reading lesson: good prose hierarchy; further recall-flow testing remains.](/Users/markholcomb/.codex/visualizations/2026/10/07/01a11745-2e71-74f0-8d5b-d928a2582120/beta-design-review-2026-10-20/screenshots/07-lesson-desktop.png)

### 08 · Exercises: supplied code and model answer without a clear place-to-work instruction.

![Exercises: supplied code and model answer without a clear place-to-work instruction.](/Users/markholcomb/.codex/visualizations/2026/10/07/01a11745-2e71-74f0-8d5b-d928a2582120/beta-design-review-2026-10-20/screenshots/08-exercises-desktop.png)

### 09 · Mobile exercise: short statements wrap unnecessarily inside nested padding.

![Mobile exercise: short statements wrap unnecessarily inside nested padding.](/Users/markholcomb/.codex/visualizations/2026/10/07/01a11745-2e71-74f0-8d5b-d928a2582120/beta-design-review-2026-10-20/screenshots/09-exercises-mobile.png)

### 10 · Mobile map: local part navigation is embedded in book navigation. Coming soon on this review-only lesson is expected.

![Mobile map: local part navigation is embedded in book navigation. Coming soon on this review-only lesson is expected.](/Users/markholcomb/.codex/visualizations/2026/10/07/01a11745-2e71-74f0-8d5b-d928a2582120/beta-design-review-2026-10-20/screenshots/10-navigation-mobile.png)

### 11 · Mobile quiz: an empty 44px action column causes extra wrapping.

![Mobile quiz: an empty 44px action column causes extra wrapping.](/Users/markholcomb/.codex/visualizations/2026/10/07/01a11745-2e71-74f0-8d5b-d928a2582120/beta-design-review-2026-10-20/screenshots/11-quiz-mobile.png)

### 12 · Active mobile example: useful evaluation entry; small state and output text.

![Active mobile example: useful evaluation entry; small state and output text.](/Users/markholcomb/.codex/visualizations/2026/10/07/01a11745-2e71-74f0-8d5b-d928a2582120/beta-design-review-2026-10-20/screenshots/12-example-active-mobile.png)

### 13 · Evaluation opened: program environment stays pinned while the tool extends below.

![Evaluation opened: program environment stays pinned while the tool extends below.](/Users/markholcomb/.codex/visualizations/2026/10/07/01a11745-2e71-74f0-8d5b-d928a2582120/beta-design-review-2026-10-20/screenshots/13-evaluation-mobile.png)

### 14 · Evaluation controls: the progress strip also scrolls sideways.

![Evaluation controls: the progress strip also scrolls sideways.](/Users/markholcomb/.codex/visualizations/2026/10/07/01a11745-2e71-74f0-8d5b-d928a2582120/beta-design-review-2026-10-20/screenshots/14-evaluation-controls-mobile.png)

### 15 · Evaluation expression: independent source and canvas scrollbars obscure the complete operation.

![Evaluation expression: independent source and canvas scrollbars obscure the complete operation.](/Users/markholcomb/.codex/visualizations/2026/10/07/01a11745-2e71-74f0-8d5b-d928a2582120/beta-design-review-2026-10-20/screenshots/15-evaluation-expression-mobile.png)
