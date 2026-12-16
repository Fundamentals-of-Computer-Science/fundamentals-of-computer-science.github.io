---
draft: true
---

# Beta lesson-book baseline

The lesson book adopts the supplied design inside the existing live beta.
Existing beta fixtures supply the curriculum; the handoff supplies the visual
and interaction reference. Primary pages and the stable site's implementation
stay unchanged.

## Runtime and entry points

Active standalone pages keep their existing `/beta/Funcs/...html` URLs and
static loaders. Render the loaded lesson with:

```jsx
<window.LessonBookSequence lesson={window.LESSON} />
```

The shared baseline files are:

- `lesson-book.jsx`: `window.LessonBookSequence` and the common page renderers.
- `fixture-adapter.js`: `lessonBookAdapt(lesson)` converts existing Flow and
  Concept fixtures into the shared view data.
- `theme.css`: the supplied dark/light design tokens.
- `book.css`: responsive layout scoped to the lesson book.
- `book-visualizers.jsx`: `LessonBookCode` and `LessonBookMemory` for source
  annotations, translations, goals, and structured memory.
- `evaluation-stepper.jsx`: `LessonBookEvaluation` and `EvalStepper` for the
  active book's expression reductions.
- `visualizers.css`: scoped presentation for those shared visualizer overlays.

Keep the existing concept/flow kits loaded for fixture validation, goals,
source rows, memory, console, and atomic evaluation helpers. Load
`evaluation-stepper.jsx` after the concept kit and before `lesson-book.jsx`.
The kits' old page shells and `FuncsStackedEvaluationDetail` remain historical
compatibility APIs.

The migration does not install the handoff's YAML source tree, compiler,
`/learn/` routing, or sample chapter map. New lesson content continues to use
the existing fixture contract and approved chapter plans.

## Navigation and modes

The header is the lesson's five-part navigation hierarchy. It keeps the
chapter/lesson identity visible on desktop and mobile, shows the current mode
and part, and distinguishes past, current, and future parts. Mobile names the current part and its position in a native selector. The crumb includes the desktop M shortcut hint.

The header crumb and M toggle the shared Tool Map for Book, Chapter, and
Lesson navigation; M is inactive during text entry and Escape closes the map.
The crumb remains operable while the map is open. Focus stays within the open
map and its header crumb; the rest of the lesson is inert. Closing restores
focus to the crumb. The map also has a visible Close action.

Desktop uses clickable matrix headers as its single tool filter. Mobile uses
one dropdown grouped into tools new in the chapter and tools inherited from
earlier chapters. Inherited desktop columns come first and use dim labels
with an explanatory legend. Mobile explains its tool chips. The current
lesson's mobile part strip uses the header's part colors and progress states.
Changing chapters clears the filter.

The manifest supplies chapter/lesson order, routes, availability, and optional
title/tool navigation metadata. Chapter 1
titles/concepts also come from `CH1_BETA_CHAPTER_OVERVIEW`; current fixture
identity supplies its lesson title. Tool reuse comes from this ordered
metadata, with the `Console.` prefix removed for matching. Fixtures remain
curriculum authority, and the manifest alone authorizes navigation.

Header part controls navigate within the current lesson:

| Part      | Mode     | Work                                                           |
| --------- | -------- | -------------------------------------------------------------- |
| Example   | Run      | Trace the program with code, memory, console, and coach cards  |
| Pre-Quiz  | Check    | Lock a guess and inspect immediate feedback                    |
| Lesson    | Read     | Read the authored acts, answer checks, and reveal recall cards |
| Quiz      | Check    | Answer the transfer questions, then grade the whole attempt    |
| Exercises | Practice | Work on the authored programming problems outside the book     |

Chapter 0 keeps its nine-page `flow.sequence`, including all four Intro pages,
in canonical order. Each header part opens its phase's first authored page,
including a guide when present. Named Previous/Next page actions traverse the
sequence within that hierarchy; there is no permanent nine-page rail.
Standard Chapter 1+ lessons keep the five-part default unless an approved
chapter plan changes it.
Default pages use Example, Pre-Quiz, Lesson, Quiz, and Exercises consistently in
the header and Previous/Next destination labels. An explicit `flow.sequence`
retains its authored page titles and order, including Chapter 0's nine pages.

The old persistent chapter strip, bottom Phase/Step controls, and All stages
disclosure are superseded for active entry pages. Historical wrappers and
comparison pages remain repository-only records.

## Content and interaction

Adapt the existing lesson's identity, goals, stable row ids, trace order,
translations, memory snapshots, console output, and evaluation details.
Revisited rows and goal boundaries must describe the same evidence as their
source fixture. Run line controls execute source events; goal transitions
remain distinct from executed rows.

Example opens with a compact title and optional plain-string
`fullExample.header.purpose` (falling back to `lesson.learningTarget`). Its `h1`
stays visible on mobile, with type clamped from 21px to 24px. Directions attach to
their sections through functional `h2` headings with short cyan/lime rules.
“Program environment” carries the authored `header.programNote` and every
`header.instructions` direction, or “Watch Program State and Console as you step
through the program.” when instructions are absent. This nonsticky heading is a
direct child of `.lb-stepper`; the sticky source pane stays its direct sibling
and retains the current viewport row budget. On desktop the grid uses
`min-content 1fr` rows: environment in row 1/column 1, source in row 2/column 1,
and coaches in column 2 spanning both rows. “Step through the program” comes
first inside `.lb-coaches`, with a 28px coach top gap. Desktop directions say
“Scroll through the steps, use Up/Down arrows, or use the highlighted step’s button.” At widths of 900px
or less, they say “Scroll the steps, or use the highlighted step’s button.” Keyboard navigation still works.
Both section headings remain outside the pinned source pane, so mobile retains
source pinning. Preserve all authored purpose, note, and directions without a
detached orientation strip, downward arrows, or repeated first-coach hint.

Example keeps a compact source, memory, and console companion. At widths of
900px or less, the companion stacks above the coaches. At any width, a viewport
600px high or less returns it to normal flow. Memory chips wrap compactly at
every width while retaining each name, type, and value. On mobile the console
shows the latest authored output. Each coach retains its own closed geometry and
note typography across selection states. Inactive tool regions reserve space
while remaining invisible, inert, and hidden from accessibility navigation.
The active coach owns the single operative Back/Run toolbar, changed-value cues,
and source-detail/evaluation disclosures.
Other coach cards and executable source rows in Code explanations are selectable
steps. Keep source annotations, translations, token descriptions, goals, and subgoals
available in the coach without expanding the compact companion. Announce step
changes once.

When an execution row has both `translation` and `subgoalLabel`, the step
shows Translation followed by Subgoal. The active card shares the source
highlight, and its subgoal uses the same outline as the selected source row.
`LessonBookTranslation` in `book-visualizers.jsx` renders optional
`translationParts` using the row's source tokens in both the card and Code
explanations. Plain strings remain readable without color. The article and
its selection button reference the reading as their accessible description.
The run-specific state note remains in Code explanations. Orientation,
goal boundaries and rows without a line subgoal keep the original note.
Chapter 0 uses this presentation on all five source lines and keeps its
three frame groups and original execution order.

Compact and annotated source use native soft wrapping (`pre-wrap` and
`overflow-wrap: anywhere`) at the available width. Keep the original logical
line number, a 2ch hanging continuation indent, aria-hidden SVG continuation
arrows in the gutter, and a brief wrap legend. Text, tokens, row IDs, and actions
remain authored and unchanged; every logical row stays mounted.

`viewportRows` is a physical capacity hint, defaulting to six. Example capacity
is five below 1100px width or at heights of 600px or less; otherwise use
`floor((height - 400) / 32)`, clamped from five to 18. This sets max-height in
32px desktop or 28px stacked/mobile row units. Fitting source uses its natural
height; longer or wrapped source scrolls only vertically. Actual overflow, even
from one oversized statement, determines scroll guidance. Initialize the budget
before paint and update it only on viewport resize, never active-event or memory
changes. One `ResizeObserver` per block observes inner code content for resize
and font changes; keep overflow and size measurement independent of active events.

Active source-row changes use native smooth alignment, centering the statement
where it fits and scroll bounds permit; a statement taller than the pane starts
at its first visual line. Initial/restored views, reset, changed code or geometry,
and reduced motion align instantly. Width changes that leave geometry unchanged
preserve manual source position.
Mounted rowless goal events with prior execution context preserve manual source
scrolling. Before execution and replay, with no prior context, return to source
start. On reload, the optional
`LessonBookCode` `context` prop aligns instantly to the nearest preceding
executable row without marking that row active. Example derives this context
from its existing events; the authored fixture contract stays unchanged.
Readers can scroll source vertically themselves; automatic source alignment never moves
the page or uses `scrollIntoView`. Keep row identities stable and use native
scrolling without an animation library.

Native scrolling selects the coach nearest the center of the unobstructed
reading area, below the header and any stacked sticky companion. A small center
band retains the current coach through minor movements; another coach must be
clearly nearer before selection switches. An expanded Source or evaluation body
enters selection at that center, then stays active until its bottom passes the
reading area's top beneath any pinned source. Its final controls remain operable
while visible, even after the summary scrolls away. Closed cards keep their
center-based selection and hysteresis. Scroll and resize update selection once per
animation frame without snapping or realigning the page. If leaving an expanded
detail removes content above the newly reached card, preserve that card's
viewport position.

Explicit navigation and restoration center a card that fits the same reading
area; taller cards align with its top. Actions from an outgoing tool transfer
focus to the selected coach card. Selecting another event closes the previous
Code explanations, including when native scrolling changes the event. Unmodified
Up/Down arrows select the previous/next Example event relative to the current
active step, from a neutral page or coach article and from coach-selection,
Previous, or Run step buttons. The Show/Hide evaluation toggle remains excluded.
Explicit navigation transfers focus from any focused coach descendant, including
a future coach-selection button, to the selected coach article; navigation clamps
at the first/last event. Links, summaries, forms, source/details, evaluation,
and the Tool Map retain their own keys. Modifiers and already-handled keys are
ignored, and an open evaluation suppresses outer arrow navigation. Left/Right
retain their existing neutral-context behavior. Eligible Previous/Run controls
expose matching `aria-keyshortcuts`. Source/evaluation disclosures change local state
without invoking that
jump. A fresh Example at step zero keeps its introductory viewport; restoring
a later step aligns its coach. Active tools use a 140ms opacity reveal that is
disabled under reduced motion.

Use the existing reduction/controlFlow/memory visualizer grammar. The coach's
Show evaluation/Hide evaluation button appears only on active events with
authored `evalDetail`. It occupies its own full-width outlined cyan row directly
after the step toolbar and before Code explanations, with “Step through this
expression” when closed and “Return to the program steps” when open. Keep one
toggle with a concise Show/Hide evaluation accessible name and the helper as its
description; reserve its tool geometry when inactive. It remains outside
`.lb-actions`, so Up/Down on the toggle never changes the outer step. Opening or
closing it preserves the same event and opens/closes `LessonBookEvaluation`:
base first, one upward result per action, then substitution across on a later
action. It consumes the existing `evalDetail` payload through
`funcsBuildAtomicEvaluationDetail` and `funcsValidateStackedEvaluationDetail`.
Opening it suppresses the outer Run controls; the coach's Back remains
available. Hiding the detail preserves the same program evidence, and changing
the source event closes it. The persisted state records whether the disclosure
is open; its internal reduction steps may restart on remount.

The stepper uses book theme tokens and a contained HTML stage measured in `ch`
units. It computes positions from all levels before revealing them, keeping
expressions fixed as results appear. Progress ticks are grouped by block. Its
primary action names the next event: Evaluate upward, Substitute across, or
Start over; its own Back reverses one reduction event. Backticks in authored
step notes render as inline code. Left/Right arrows act only while focus is
inside the stepper and stay within it. Mobile uses the supplied phone sizing;
stage scrolling honors reduced motion.

Lesson prose uses ordered `reading[]` when authored. Definitions remain in
their explanatory paragraphs, translations immediately follow the source
they explain, and recall cards remain after the act's check. Older grouped
readings stay supported for existing fixtures. The serif applies to reading
prose; Instrument Sans and JetBrains Mono supply the UI and code faces.
If a translation repeats a source line already visible in the immediately
preceding code block, display that source once and keep the English reading.
The fixture's source and translation data stay intact.
The existing beta's check/recall gate remains part of the authored contract;
these presentation corrections do not change its policy. The next act becomes
available after the current check is answered and all authored recall answers
are revealed; correctness does not gate reading.
Keep the act's authored recall prompt and show the revealed/total card count.
A pending hint names the remaining check or recall action accurately.

Pre-Quiz feedback appears after locking a guess. Its Previous action returns
to the preceding authored page on Question 1 and to the preceding question
thereafter. Lesson checks grade immediately. Quiz feedback appears only when
the complete attempt is submitted. Desktop keeps submit in the quiz aside.
Mobile keeps a long question rail inside its own horizontal scroller and brings
the selected question into view on selection or resize. Mobile uses a fixed bottom
bar whose Next action becomes Check answers on the final question, enabled
when all questions are answered. Retake clears the attempt and returns to
Question 1. Ordering feedback identifies the affected positions while
retaining authored explanations. Locked ordering answers retain their chosen
slots and position feedback while the answer bank is hidden. If an immediate
check removes the focused bank button and focus falls back to the page body,
focus moves to feedback without scrolling. Explicit submit controls keep focus.
Row-answer cells name their column/result,
each chip names its cell/value and exposes selected state, and locked/revealed
answers stay at full opacity. Shared directions correct two exact legacy
interface clauses in Intro card bodies and the Quiz prompt only: checking the
whole attempt, and running the line named on the button while the source
highlight marks the step currently shown. Fixtures and authored page order stay
intact. Question counts, act counts, and problem counts come from
the fixture rather than the sample. Each question presents its required source once.

Exercises remain ungraded, retain authored tags and model/feedback disclosures,
and show one mobile problem heading. Desktop problem changes start with Model
answer, Hints, and Available syntax closed. Aside and Previous/Next actions focus
the new problem heading and scroll it below the header. When authored syntax is
available, each problem offers the shared Available syntax disclosure with its
groups, terms, and notes; source-author identifiers remain outside the student
view.

## Local state and release

`funcs.progress.v1` stores a lesson record keyed by its fixture id. Restore the
current page id, example position, Pre-Quiz answers/reveals, Lesson checks and
recall reveals, Quiz answers/grading, exercise selection, and the selected
evaluation disclosure state. Replay and Retake are intentional reset actions.
`funcs.theme` stores the theme choice; default to the system preference.
Storage failures must leave the lesson usable.

`beta-release-manifest.json` remains the only author of availability. Both a
chapter and its lesson must be released before the Tool Map enables a route.
Direct unreleased routes retain the inert Coming soon gate. Baseline adoption
does not publish lessons or change the Primary/Beta edition bridge.

## Preview and review

From the content directory, run `python3 -m http.server 8123` and open an
existing `/beta/Funcs/` entry over HTTP. Use another free port if needed.
To review an unreleased fixture, a temporary local preview can load that existing
fixture through the shared adapter and renderer. Record that review surface;
keep the release manifest and direct-route gates unchanged. For reload/revisit
persistence checks, omit a forced `stage=example` query so saved page state can
restore.
For student release evidence, generate/check the existing release artifacts
and review the generated Quartz site on a fresh origin.

Review at 1600x900 and 390x800 in dark and light themes. Include intermediate
widths and short landscape viewports. Check modal keyboard
behavior, part selection, retained Chapter 0 Intro pages, source/evidence
agreement, vertical evaluation, instant versus submitted assessment feedback,
recall/model disclosures, reload/revisit, and direct unreleased gates. Confirm
the crumb toggles the open map, each part starts at its first authored page,
and all nine Chapter 0 pages remain reachable through named page actions.
Check the single filter per viewport, coach-only stepping controls, truthful
Lesson gate hints, mobile final-question submit, Retake's Question 1 reset,
ordering position feedback, exercise tags, and the single mobile heading.
Check Example's compact title, visible mobile `h1`, and authored purpose or
learning-target fallback. Program environment retains the note and every
authored direction above the sticky source pane. Step through the program starts
the coach section, with desktop scroll/Up/Down/Run guidance and concise mobile
scroll/tap guidance. Section headings use short rules without detached cues or a
duplicate first-coach hint; source pinning and its row budget remain intact.
Check long mobile question rails and selected-question visibility, labeled row
chip groups/pressed state, and full-opacity locked feedback. Switch desktop
problems after opening each disclosure: the new heading receives focus and its
Model answer, Hints, and Available syntax start closed. Confirm authored syntax
groups/terms/notes remain available without source-author identifiers.
Compare each coach's note typography and closed geometry before and after
activation. Check inactive tool isolation, native scrolling without page
realignment, center-based selection and restore, expanded-tool retention,
disclosure toggles without navigation
jumps, focus transfer from outgoing tools, native source-scroller keys, and the
short-viewport companion's return to normal flow at desktop and stacked widths.
On phones, advance an expanded evaluation through its final controls: the card
must stay active while its bottom remains in the unobstructed reading area.
Confirm Code explanations follows the same retention and closed cards still select
by their centers.
Check the physical row budget at 1100px width and 600px height boundaries and
natural height when source fits. Include long statements, long tokens, a single
oversized statement, and annotated source at narrow widths: original numbers,
continuation indents/arrows, and wrap guidance remain readable without horizontal
source scrolling. Actual overflow determines guidance. Event and memory changes
must not resize or remeasure the source budget. Check that rows remain mounted
while forward/back actions smoothly align fitting statements and start tall
statements at their first visual line. Test instant initial/reset/restore,
code/geometry/font-change and reduced-motion alignment. Check that width changes
with unchanged geometry preserve manual source position, rowless goals with prior
context retain it, and Before execution/replay return to source start. Manual
source scrolling stays contained and automatic
source movement preserves the page position.
Test repeated Up/Down navigation from neutral page/coach contexts and coach
select/Previous/Run buttons, including focus transfer and first/last boundaries.
Confirm local source/details/evaluation/Tool Map keys, form controls, modified
keys, and already-handled events do not change the outer Example event.
Check evaluation's grouped progress, fixed expression positions, action labels,
inline-code notes, and focus-scoped arrows. Verify its dedicated full-width
outlined cyan toggle after the toolbar, closed/open helper, concise accessible
name and description, single-control ownership, and stable inactive tool geometry.
Confirm toggling preserves the outer event and the toggle's Up/Down keys cannot
navigate it. An arrow used inside the stepper
must not select another coach card, and arrows outside it must not reduce an
expression. The stepper's Back and Start over change only the reduction state.
Confirm visible focus, 44px control targets, reduced-motion behavior, no
horizontal page overflow, and no application console errors. Shared source wraps
vertically; other code panels may own a contained horizontal scroller.

When baseline or fixture contracts change, update this guide,
`lesson-kit/FLOW_AUTHORING.md`, and scoped
`beta/Funcs/AGENTS.md`. These current instructions supersede older beta shell
instructions while retaining the existing static hosting and release rules.
This guide is authoring material. Its `draft: true` frontmatter uses the
existing Quartz draft filter to keep it out of the published book and indexes.


## Usability patch · October 2026

The header crumb is visibly labeled Contents. Mobile uses a native Current lesson
part selector, disabled while Contents is open, with phase-first navigation and
Chapter 0 guides preserved. The redundant mobile mode badge is hidden. Counts in
Contents describe completed available lessons; unavailable chapters say Coming soon.

Rows reserve an explanation-button column only when there is a button. Exercise
inner padding and assessment spacing are compact; mobile state/output use 13px
text. Evaluation source context and grouped progress wrap, preserving 44px
controls. The approved mobile evaluation direction is B: a dedicated modal view
at widths up to 760px. It uses the original all-level evaluation diagram: values stack above their
terms, then substitution strikes the term and carries its value across into a
new expression column. Earlier columns, aligned term bars, and substitution
arrows remain visible in the diagram. Do not replace it with a current-block
list or wrap its spatial expression rows. The diagram may pan horizontally on
narrow screens; source context and controls still wrap. Program navigation pauses. Return or Escape closes
it, restores the selected program step, and returns focus to Show evaluation.
Keyboard focus stays inside the dialog. Desktop retains inline evaluation and its
existing expression canvas. Resizing switches presentations without advancing
the program. This changes presentation only, not fixture evaluation semantics.

Directions name the highlighted step’s button; goal transitions remain distinct
from Run line actions. Exercises direct learners to their C# editor and describe
the work as ungraded. Chapter 0 identifies the supplied Ada trace explicitly.
Beta-home shell styles apply only while beta-home content is present; Primary
navigation and the explicit edition switch keep their original behavior.


## Startup and responsive follow-up · October 30

Active HTML entries declare JSX as `text/funcs-jsx` and defer
`lesson-book/startup.js`. It fetches module sources concurrently, rejects empty
or unsuccessful responses, compiles with Babel React/env, and executes in document
order. The final inline mount names its renderer, fixture and shared tools in
`data-requires`. Do not also auto-run these modules as `text/babel`.
A transient download gets one retry with a 10-second timeout per attempt.
Persistent download, compilation or execution failures show Try again instead of
mounting an undefined component. Retry retains successful modules and saved work.
The static HTML/JSX architecture and availability gates are unchanged.

Contents uses the existing compact chapter/filter/lesson layout through 1000px.
The header and dedicated evaluation retain their 760px breakpoint. Compact
Contents starts below the 72px desktop header above 760px and the 52px phone
header at/below 760px. Keep filter state and focus isolation through resizing.

Ordinary source does not reserve an unused scrollbar gutter; the bounded compact
source viewport keeps its stable gutter. A small inline group keeps terminal punctuation with the preceding source
token; oversized tokens still wrap inside that group. Critical module exports
are checked with `data-exports` before a module is retained for retry. Strict
punctuation line breaking applies within oversized token groups. Preserve
exact authored text, whitespace, tokens/descriptions, logical line numbers and
actions. Do not apply this wrapping to the spatial evaluation diagram.

Run `startup.contract.mjs` alongside the affected lesson-book/release contracts.
Browser verification includes empty/failed module recovery, persistent failure
and Try again, 768px and 1000/1001px Contents, 390/320px wrapping, both themes,
and generated Primary preservation. The precise earlier network trigger remains
unidentified; the matching missing-module startup failure is now reproduced and
covered, rather than assumed fixed from cold-load passes.
