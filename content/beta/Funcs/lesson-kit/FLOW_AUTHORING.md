# FunCS Flow Lesson Authoring

The data-authored flow remains the beta content format. A lesson is one
JSON-compatible JavaScript object. The active lesson-book baseline renders it
through `LessonBookSequence` and `lessonBookAdapt` without rewriting the
curriculum. Read `../lesson-book/BASELINE.md` for the current shell, Tool Map,
modes, assessment timing, and local persistence. These instructions supersede
the older chapter-strip and bottom Phase/Step presentation.

The default lesson has five parts: Example, Pre-Quiz, Lesson, Quiz, and
Exercises. An approved explicit sequence retains its authored Intro pages;
Chapter 0 keeps all nine pages in canonical order.

Start from `flow-lesson-template.jsx`. Use
`flow-ch0-1-program-tour.jsx` as the smallest complete beginner lesson and
`tb-ch1-branching.jsx` as the richer branching example.

## Canonical entry points

- `flow-lesson-kit.jsx`: shared question primitives and presentation helpers.
- `flow-lesson-stages.jsx`: the five canonical stage renderers, shared Intro
  renderer, sequence resolver, validator, and retained `FlowLessonSequence`.
- `../lesson-book/fixture-adapter.js`: adapts existing Flow and Concept data.
- `../lesson-book/lesson-book.jsx`: active `LessonBookSequence` renderer.
- `../lesson-book/book-visualizers.jsx`: shared `LessonBookCode` and
  `LessonBookMemory` source/memory overlays.
- `../lesson-book/evaluation-stepper.jsx`: active `LessonBookEvaluation` and
  `EvalStepper`, using the existing atomic evaluation helpers.
- `../lesson-book/visualizers.css`: scoped presentation for those overlays.
- `../lesson-book/theme.css` and `book.css`: active dark/light presentation.
- `flow-lesson.css`: retained presentation for historical flow wrappers.
- `flow-lesson-template.jsx`: empty JSON-compatible fixture skeleton.
- `../lesson-book/BASELINE.md` covers local preview and browser verification.

### Book navigation

The five-part header is the lesson hierarchy. Each part opens its phase's
first authored page, including a guide when present. Named Previous/Next page
actions retain all nine Chapter 0 pages in order. Mobile shows chapter/lesson
identity and counts the current part out of five; it does not need another
page rail.

The header crumb and M toggle the shared Tool Map for chapter and lesson
selection. The crumb remains operable while open; focus stays in the map and
header-crumb scope while the rest of the lesson is inert. Desktop filters
through matrix headers. Mobile uses one dropdown with new/inherited tool
groups and a colored current-part strip. Navigation reads the
manifest's ordered routes/title/tool metadata and existing Chapter 1 overview
titles/concepts. Extend that shared data rather than authoring a private
chapter directory. Fixtures remain curriculum authority. Availability comes only from
`beta-release-manifest.json`, and both chapter and lesson must be released.
The shared dialog owns Close, Escape, focus containment, background isolation,
and focus restoration. Keep chapter-local dialog behavior out of fixtures.

## Write a lesson in this order

1. State the target procedure and learner prerequisites.
2. Name two or three functional goals and reusable subgoals. Avoid labels that
   merely repeat syntax or interface actions.
3. Write `fullExample.code.lines`; give every executable row an `id`, `num`,
   `text`, `subgoal`, and plain-language `translation`.
4. Add `fullExample.code.goals`, `.subgoals`, and a `frame` that groups rows by
   instructional function.
5. Write `fullExample.states[]` and, when execution order matters,
   `fullExample.executionTrace[]`. State and console output must show the
   evidence produced by each executable step. Put the owning `goal` or
   `subgoal` id on executable trace rows, and make each `rowKey` name an
   authored `code.lines[].id`; do not add goal-only trace rows. The shared
   renderer inserts a goal transition at each execution boundary. When a state
   includes expression evaluation, author `evalDetail` with the mandatory
   vertical stepping rule below.
6. Write the three `mainLesson.acts[]`, one idea per act, then one local check
   per act in `flow.mainLesson.checks[]`. Build the explanation as an ordered
   `reading[]`: embed each definition in the paragraph where the prose first
   needs it, and place each displayed translation immediately after its
   source-code block. Add one or two post-check `recall.cards[]` for material
   already introduced.
7. Write a transfer program with the same procedure and different surface
   details.
8. Write pre-quiz details and rigorous-quiz cards using only the shared
   `choice`, `chips`, `order`, and `row` question shapes.
9. Write five open-ended exercises: warm-up, core work, repair, and transfer.
   Add a concise model answer and feedback when the lesson requires them.
10. Keep the standard five-page sequence unless the approved Chapter Map calls
    for Intro pages. When it does, author `flow.sequence[]` and `flow.intros{}`
    with data only.
11. Run `flowValidateLesson(lesson)` and fix every missing path before browser
    review.

## Translating one Example line

Give an executable row a `subgoalLabel` and a `translation` to show both in
its step card. Write the translation as instructions for doing what the C#
says. Follow it with a short subgoal naming the job that line accomplishes.
Keep the result of this particular run in `states[].desc`, available under
Code explanations. Keep `subgoal` as the existing frame group ID. Lines in one
group can have different jobs, such as showing a name and showing its length.

To match words to code colors, supply `translationParts` in English reading
order. Plain strings provide connecting words and spaces. Each object names an
exact source token. Include `text` to paraphrase it or omit `text` to print
the token verbatim. The same token can explain more than one phrase.

```js
subgoalLabel: 'Prompt the user for their name.',
translationParts: [
  { token: 'Console.Write', text: 'Display' }, ' the string ',
  { token: '"Type your name: "' }, ' to the ', { token: 'Console.Write', text: 'console' }, '.',
],
```

Derive the plain `translation` from these parts as in `CH0_PROGRAM_CODE` so
every view reads the same sentence. The shared renderer looks up colors from
the source tokens. Keep color names, markup, and callbacks out of the reading.
Rows without `subgoalLabel` keep the original step note.

## Evaluation stepping is a mandatory rule

`fullExample.header.purpose` is an optional plain string describing what the
example program does; when absent, the shared view uses `lesson.learningTarget`.
Example presents a compact title and that purpose; its mobile `h1` stays visible
with type clamped from 21px to 24px. Functional `h2` section headings use short
cyan/lime rules. “Program environment” carries the authored `header.programNote`
and all `header.instructions`, with “Watch Program State and Console as you step
through the program.” as the instructions fallback. It stays nonsticky above
the source as a direct sibling of the pinned source pane, retaining mobile
pinning and the current row budget. “Step through the program” starts the coach
section; desktop guidance says “Scroll through the steps, use Up/Down arrows, or
select Run.” At widths of 900px or less it says “Scroll the steps, or use the highlighted step’s button.”
Keyboard navigation remains available. Preserve all purpose/note/instruction
strings; fixtures add no private markup or handlers. Do not reintroduce detached
orientation cues, arrows, or a repeated first-coach scrolling hint.

The shared Example keeps compact source, memory, and console evidence; mobile
shows the latest authored console output. The companion stays pinned when
viewport space permits and returns to normal flow on short screens at any width.
Its memory chips wrap compactly without removing names, types, or values.
Each coach retains its own closed geometry and note typography across
selection states. Inactive tool regions reserve space while remaining
invisible, inert, and hidden from accessibility navigation. Only the active
coach's toolbar and disclosures are operative. Native scrolling selects the
coach nearest the unobstructed reading-area center and updates event/evidence
without realigning the page. A small center band keeps selection stable, and
another coach must be clearly nearer before selection switches;
expanded Source/evaluation bodies enter selection at that center and stay active
until their bottom passes the reading area's top beneath any pinned source.
Final visible controls remain operable; closed cards keep center selection and
hysteresis.
Explicit navigation centers cards in the same area, with taller cards aligned
at its top. Source/evaluation disclosures change
local state without a navigation jump. Actions from outgoing tools transfer
focus to the selected coach card. Changing events closes the previous Source
details; compact source-scroller arrows and modified shortcuts keep their
native behavior.
Unmodified Up/Down selects previous/next Example events relative to the current
active step, from neutral page/coach contexts and coach-selection, Previous, or
Run step buttons, clamping at the boundaries. Show/Hide evaluation is excluded.
Explicit navigation transfers focus from any focused coach descendant, including
a future coach-selection button, to the selected coach article.
Links, summaries, forms, source/details, evaluation, and the Tool Map retain
their own keys; modified or already-handled keys are ignored, and an open
evaluation suppresses outer navigation. Left/Right retain their existing
neutral-context behavior. Eligible Previous/Run controls expose matching
`aria-keyshortcuts`. The shared renderer owns these shortcuts; fixtures add no handlers.
Compact and annotated source wrap natively to available width using `pre-wrap`
and `overflow-wrap: anywhere`. Original logical line numbers stay intact, with a
2ch hanging continuation indent, aria-hidden SVG gutter arrows, and a brief wrap
legend. Keep authored text, tokens, IDs, and actions unchanged; all rows stay
mounted. `viewportRows` remains a physical capacity hint (default six), while
Example uses five below 1100px width or at heights of 600px or less, otherwise
`floor((height - 400) / 32)` clamped from five to 18. Max-height uses 32px desktop
or 28px stacked/mobile row units; fitting source uses natural height and longer
or wrapped source scrolls vertically only. Actual overflow controls guidance,
including one oversized statement. Budget sizing initializes before paint and
changes only on viewport resize, never active-event or memory changes.
One `ResizeObserver` per block observes inner code content for resize/font
changes; keep overflow/size measurement independent of active events. Fixtures
add no sizing data. Native smooth active alignment centers a fitting statement
and starts a taller-than-pane statement at its first visual line. Initial/reset/
restore, changed code/geometry, and reduced-motion alignment are instant; width
changes with unchanged geometry preserve manual source position.
Mounted rowless goal events with prior execution
context preserve manual source scrolling. Before execution and replay, with no
prior context, return to source start. On reload, Example derives the
nearest preceding executable row from its existing events and passes it as the
optional `LessonBookCode` `context` prop. It aligns source instantly without
creating an active-row highlight; no authored fixture field is added.
Readers can scroll source vertically; automatic source alignment moves only its own
viewport, never the page. Row identities remain stable, and the shared renderer
owns the motion without an animation library or fixture-specific timing.
Translations, token descriptions, source annotations, goals, and subgoals
remain authored data available from the coach. Other cards and executable
source rows in Code explanations remain selectable. Keep that shared placement
out of fixtures.

On an active event with `evalDetail`, one full-width outlined cyan Show evaluation/
Hide evaluation button occupies its own row after the step toolbar and before
Code explanations. Its helper says “Step through this expression” when closed and
“Return to the program steps” when open. The toggle remains outside `.lb-actions`
and excludes outer Up/Down navigation. Keep its concise Show/Hide evaluation
accessible name and associate the helper as its description. Opening/closing it
preserves the same event; Run controls stay hidden while open. Reserve this tool geometry when the
coach is inactive. Fixtures keep their existing `evalDetail` data.

Every `evalDetail` uses one spatial grammar: **evaluate upward, then simplify
across**.

- Opening the detail shows only the complete base expression at the bottom.
- Draw an evaluation bar over the selected term. Each **Evaluate** action
  reveals exactly one immediate result above the previous layer.
- For a completed output state, attach `evalDetail` when a deterministic
  `Console.WriteLine` argument becomes the displayed value. Variable reads,
  property accesses, and operator expressions are valid reduction targets;
  `state.console` still records the post-line evidence. Do not attach this
  detail to prompt-only `Console.Write` or input/storage `Console.ReadLine`
  states unless that transformation is itself the approved teaching target.
- If an upward result is still an expression, keep evaluating upward inside
  the same block.
- After the upward result is a value or cannot be evaluated further, the
  **Substitute** action reveals the strike, arrow, and next containing
  expression together.
- A future upward layer, arrow, or right-hand block never appears early.
- Authors order `blocks[]` and `levels[]`; the shared engine derives reveal
  timing. Do not author `showAt` or `lineShowAt`; shared validation rejects
  fixture-owned reveal timing.
- Use `layout: 'verticalStack'` and `blocks[]`. The horizontal `frames` payload
  is invalid and is rejected by both the shared validator and
  `flowValidateLesson`.
- Supply at least two blocks, at least one block with two or more levels, and
  `arrowAfter` on every non-final block. Every non-final block also needs
  exactly one `strike` target, which the engine reveals with the arrow and the
  next containing expression. The final block has neither an arrow nor a
  strike. Supply one `steps[]` caption for the opening base, every higher level,
  and every rightward substitution.
- When a recursive substitution must repeat several waiting context levels in
  the next block, set `baseLevelCount` on that block. It defaults to `1`; the
  opening block always has one base expression.

```js
evalDetail: {
  title: 'Create the branching value',
  sourceLine: 'bool isReady = answer == "yes";',
  steps: [
    { label: 'Start', note: 'Start with the complete declaration.' },
    { label: 'Read', note: 'Read the string value from answer.' },
    { label: 'Substitute', note: 'Substitute the string into the declaration.' },
    { label: 'Compare', note: 'Compare the two string values.' },
    { label: 'Substitute result', note: 'Substitute the Boolean result into the declaration.' },
  ],
  layout: 'verticalStack',
  blocks: [
    {
      levels: [
        {
          expression: 'bool isReady = answer == "yes"',
          evalSpan: [15, 21],
          label: 'var',
          strike: { span: [15, 21] },
        },
        { expression: '"yes"' },
      ],
      arrowAfter: {},
    },
    {
      levels: [
        {
          expression: 'bool isReady = "yes" == "yes"',
          evalSpan: [15, 29],
          label: '==',
          strike: { span: [15, 29] },
        },
        { expression: 'true' },
      ],
      arrowAfter: {},
    },
    {
      levels: [{ expression: 'bool isReady = true' }],
    },
  ],
}
```

The block array records evaluation structure, not source-row timing. The shared
engine converts the ordered structure above into five reveal states: base,
lookup result, substitution, comparison result, and final substitution.

The active book renders this payload with `LessonBookEvaluation` in
`../lesson-book/evaluation-stepper.jsx`. It reuses
`funcsBuildAtomicEvaluationDetail` and `funcsValidateStackedEvaluationDetail`;
fixtures keep the same blocks, spans, labels, and captions. The HTML stage uses
`ch` positions computed from all levels, book theme tokens, and progress ticks
grouped by block. Backticks in notes render as inline code. The primary control
names the next Evaluate/Substitute event and becomes Start over at completion;
its Back reverses one reduction event. Left/Right arrows operate only while
focus is inside the stepper and do not select coach cards. Phone sizing and
reduced-motion scrolling belong to the shared component. The old
`FuncsStackedEvaluationDetail` remains available to historical wrappers.

## Standard and extended sequences

When `flow.sequence` is absent, `FlowLessonSequence` renders the standard order:

1. `fullExample`
2. `preQuiz`
3. `mainLesson`
4. `rigorousQuiz`
5. `exercises`

The active adapter labels these default pages Example, Pre-Quiz, Lesson, Quiz,
and Exercises in both the header and Previous/Next destinations. An explicit
`flow.sequence` retains its authored page titles and order.

An extended sequence may add any number of `intro` pages. It must keep the
canonical stage order and include each canonical `blockType` exactly once.
Every page needs a unique `id` and one canonical `phaseId`. Pages in the same
Phase stay contiguous, and the five Phases remain in order. Each Intro
descriptor names a key from `flow.intros`. The canonical Phase ids are
`full-example`, `pre-quiz`, `main-lesson`, `post-reading-quiz`, and
`exercises`:

```js
flow: {
  sequence: [
    { id: 'intro-start', phaseId: 'full-example', blockType: 'intro', intro: 'start', title: 'How This Lesson Works' },
    { id: 'goal', phaseId: 'full-example', blockType: 'fullExample' },
    { id: 'intro-pre-quiz', phaseId: 'pre-quiz', blockType: 'intro', intro: 'preQuiz', title: 'Prepare for the Pre-Quiz' },
    { id: 'pre-quiz', phaseId: 'pre-quiz', blockType: 'preQuiz' },
    { id: 'main-lesson', phaseId: 'main-lesson', blockType: 'mainLesson' },
    { id: 'intro-rigorous-quiz', phaseId: 'post-reading-quiz', blockType: 'intro', intro: 'rigorousQuiz', title: 'Try a New Program' },
    { id: 'rigorous-quiz', phaseId: 'post-reading-quiz', blockType: 'rigorousQuiz' },
    { id: 'intro-exercises', phaseId: 'exercises', blockType: 'intro', intro: 'exercises', title: 'Practice Independently' },
    { id: 'exercises', phaseId: 'exercises', blockType: 'exercises' },
  ],
  intros: {
    start: {
      title: 'How you interact with a program',
      lede: 'Short opening copy.',
      sections: [
        { id: 'interface', title: 'Read the interface', body: ['One paragraph.'] },
      ],
      callout: { label: 'Remember', body: 'One focused note.' },
    },
  },
}
```

Intro sections support authored `body`, `cards`, `steps`, and `code` arrays.
They do not accept React elements, callbacks, or lesson-specific components.

## Required fixture surface

```js
const LESSON = {
  id: "",
  chapterId: "",
  title: "",
  kicker: "",
  learningTarget: "",
  chapterNav: { chapters: [] },
  chapterExamples: [],
  availableSyntax: [],
  fullExample: {
    header: { /* Optional plain-string purpose; instructions and programNote remain authored. */ },
    code: { layout: "frame", goals: {}, subgoals: {}, frame: [], lines: [], tokens: {} },
    states: [],
    executionTrace: [],
  },
  preQuiz: { title: "", prompt: "" },
  mainLesson: {
    title: "",
    label: "Main Lesson",
    intro: "",
    acts: [
      {
        n: 1,
        title: "",
        reading: [
          {
            type: "paragraph",
            text: "",
            definition: { lead: "A ", term: "", text: "is ..." },
            after: "",
          },
          { type: "code", lines: [] },
          { type: "translation", code: "", text: "" },
        ],
        recall: { cards: [{ id: "", prompt: "", answer: "" }] },
      },
    ],
  },
  rigorousQuiz: { title: "", prompt: "", transferCode: { lines: [] } },
  exercises: { title: "", label: "Exercises", intro: "" },
  flow: {
    // Optional: sequence: [], intros: {},
    goal: {},
    preQuiz: { categories: [], shuffled: [], details: {} },
    mainLesson: { checks: [] },
    rigorousQuiz: { cards: [] },
    exercises: { problems: [] },
  },
}
```

The fixture must not contain React elements, render callbacks, or
lesson-specific components. Arrays, object fields, call frames, Intro content,
and console values remain data rendered by the shared grammar.

## Main Lesson language support

New Main Lesson acts use `reading[]` to control the explanatory order. Each
entry is JSON-compatible and uses one of three block types:

- `{ type: 'paragraph', text, definition, after }` continues the explanation.
  When the paragraph introduces a term, add
  `definition: { lead, term, text }`. The renderer places `lead`, the bold
  `term`, and the definition text inside the same paragraph, followed by the
  optional `after` text. Keep the definition to one direct sentence. New
  lessons must not use a separate definition callout or standalone definition
  block.
- `{ type: 'code', lines }` displays the source form being discussed.
- `{ type: 'translation', code, text }` must immediately follow the code block
  containing `code`. The English reading remains a distinct callout. An exact
  source line already visible in that preceding block is displayed once;
  keep both authored fields in the fixture. Use another code block
  before another translation rather than collecting several readings into a
  summary box.

The older `body[]`, `definitions[]`, `code[]`, and `translations[]` fields
and the standalone `{ type: 'definition', term, definition }` reading block
remain rendering and validation fallbacks for existing lessons. Do not use
those forms for new Main Lesson authoring.

An act may also use:

- `recall.cards[]` renders one or two unscored flashcards after the act's
  attention check. Each card needs `id`, `prompt`, and `answer`.

The existing beta's check/recall gate policy remains in force during these UI
corrections. The learner answers the attention check before the recall cards
appear.
Retain every authored recall prompt and answer during adaptation. Recall is
not scored; the next act opens after the check and every recall reveal, and
correctness never blocks progress. Retain `recall.prompt` when authored and
show the revealed/total count. Pending guidance distinguishes an unanswered
check from remaining recall reveals. Reading navigation and
recall reveals are shared renderer behavior rather than custom fixture JSX.

Definitions and translations support the code-function subgoals; they do not
become subgoals themselves. Keep labels attached to observable code jobs, and
put definition or translation requests in prose, checks, recall cards, and
Exercises.

## Quiz implementation rules

- Make every quiz question self-contained. Include the source needed to answer
  it on the same page through `part1Code`, `contextCode`, or the transfer-code
  block; do not require recall of an earlier example's exact code. The shared
  question view presents each required reference once.
- Use bounded, immediately checkable `choice`, `chips`, `order`, or `row`
  answers. Put broader explanation and reflection in Main Lesson prose or
  Exercises instead of open quiz responses.
- Give each `row` cell its authored column name. The shared renderer groups its
  result, names every chip with the column/value, and exposes selected state
  through `aria-pressed`.
- Do not expose labels, ordinals, ordering, or styling that reveals the answer.
  Use `hideOrderOrdinals: true` when subgoal numbers would cue an order task,
  and distribute correct choice indices so the first option is not a default.
- Keep question evidence visually available. Reference and transfer code used
  to answer a quiz stays at full opacity throughout the quiz; never pass an
  empty `runKeys` set merely to make a code block noninteractive. Dimming or
  blurring is reserved for content that is intentionally gated and not needed
  to answer the current question. Locked/revealed answer choices remain at full
  opacity.
- Goals and subgoals describe observable jobs performed by the code. Learner
  directions such as trace, predict, remember, or explain belong in prose,
  prompts, and Exercises rather than code-frame labels.
- Quiz submission stays in the desktop aside. Mobile uses a fixed bottom bar:
  Next becomes Check answers on the final question and is enabled when all
  questions are answered. Retake clears the attempt and returns to Question 1.
  Ordering feedback names the affected positions and keeps the authored why.
  Locked ordering answers retain their chosen slots and position feedback while
  hiding the answer bank; the bank remains editable before locking.
  If an immediate check removes the focused bank button and focus falls back to
  the page body, feedback receives focus without scrolling. Explicit submit
  controls keep focus.
  A long mobile question rail scrolls within itself and keeps its selected
  question visible on selection or resize. New Quiz prompts describe checking
  the whole attempt; the shared view corrects the known legacy immediate-check
  sentence without changing existing fixture copy.

## Exercise presentation

The shared Exercises renderer preserves each authored problem and tag. Desktop
problem changes mount a fresh document with Model answer, Hints, and Available
syntax closed. Aside and Previous/Next actions focus the new problem heading and
scroll it below the header. Mobile retains its per-problem accordion presentation.

When `availableSyntax` is authored, every problem offers the shared Available
syntax disclosure with its groups, terms, and notes. Keep source metadata in the
fixture/adapter; source-author identifiers remain outside the student view.

## Validation and preview

Keep the existing static HTML loaders, release registry, shared chapter model,
concept/flow kits, and lesson fixture. Load the lesson-book adapter,
`book-visualizers.jsx`, `evaluation-stepper.jsx`, and renderer after their
dependencies, together with its theme/layout/visualizer styles. The evaluation
stepper loads after the concept kit and before `lesson-book.jsx`. Then render:

```jsx
<window.LessonBookSequence lesson={window.LESSON} />
```

The lesson book owns the browser viewport. Historical comparison wrappers
retain their existing presentation and do not become active dependencies.
The baseline does not introduce new routes, a YAML compiler, or sample lesson
content. Preserve existing edition links and direct Coming soon gates.

Give new standalone lesson HTML files their normalized, hyphenated public
filename, and use that exact filename in fixture and roadmap links. Cache-bust
a roadmap or shared navigation fixture when its destination data changes.

Validate the original Flow fixture before adaptation. For an explicit browser
check, evaluate:

```js
flowValidateLesson(CH0_PROGRAM_TOUR_LESSON)
// { valid: true, missing: [] }
```

Serve the `content/` directory over HTTP:

```bash
cd /Users/markholcomb/classes/FunCS/content
python3 -m http.server 8123
```

Then open an active page under `http://127.0.0.1:8123/beta/Funcs/`. Generated
Quartz output on a fresh origin is required for student-release evidence.
A temporary local review preview may load an unreleased existing fixture
through the same adapter and renderer while leaving release gates unchanged.
Record its URL in the implementation task. Omit forced `stage=example` when
checking reload/revisit persistence so the saved page can restore.

## Author review checklist

- The standard lesson renders five parts. Chapter 0 preserves all nine
  authored pages, including its four Intro pages.
- Extended sequences use only known `blockType` values, unique IDs, canonical
  `phaseId` values in Phase order, and shared data-authored Intro pages.
- The header identifies the lesson, current part, and mode in both viewports.
  Each part opens its phase's first page, including any Intro guide; named
  Previous/Next actions traverse Chapter 0's nine pages without a page rail.
- Example has a compact title and program purpose or learning-target fallback,
  with a visible mobile `h1`. Program environment keeps the authored note and
  directions above the source; Step through the program starts the coach section
  with desktop keyboard/Run guidance and concise mobile scroll/tap guidance.
  Functional headings use short rules outside the pinned pane, preserving source
  pinning and row budget without detached cues or a duplicate first-coach hint.
- The crumb and M toggle the Tool Map; the open crumb stays operable, Escape
  closes it, Tab stays in the map/header-crumb scope, and closing restores
  focus. Desktop has one matrix filter; mobile has one grouped dropdown and
  part-colored progress controls.
- Navigation and feedback stay readable in both themes. Controls have visible
  focus and at least 44px touch targets.
- Goal transitions appear immediately before the executable rows they own;
  `Run line` advances only an executable row, and a goal boundary uses
  `Continue to Goal X`.
- Goal-transition progress is distinct from the rows-run count. Back reverses
  the same visible events and preserves program evidence at goal boundaries.
- Every execution trace row resolves to an authored source row and a known
  goal relationship; the validator rejects missing or mistyped ownership.
- Code highlighting, memory state, and console output describe the same moment.
- Example has one operative stepping toolbar in the active coach, selectable
  cards, changed-value cues, and coach-owned source/evaluation details. Evidence
  stays compact; mobile console shows the latest output. Each coach's note
  typography and closed geometry stay stable across selection states; inactive
  tools reserve space while remaining inert/hidden. Native scroll updates
  evidence without realignment and keeps the central coach selected through
  small movements and expanded-tool reading. Explicit navigation and restore
  center cards in the unobstructed reading area, aligning taller cards at its top,
  and disclosures do not invoke navigation jumps. Short viewports let the
  companion return to normal flow at every width. Memory chips retain all names,
  types, and values while wrapping. Actions from outgoing tools focus the new
  coach card; changing events closes old Code explanations, and source-scroller
  arrows and modified shortcuts remain native.
- Up/Down works repeatedly from neutral page/coach contexts and coach
  select/Previous/Run buttons, transfers focus out of outgoing controls, and
  clamps at the first/last event. Local tools, form controls, modified keys,
  already-handled keys, and open evaluation cannot trigger outer navigation.
- Expanded Source/evaluation cards remain active through their final visible
  controls, including phone reduction actions, until their bottom leaves the
  reading area's top. Closed cards retain center selection and hysteresis.
- Compact and annotated source soft wrap without changing text, tokens, IDs, or
  actions. Logical numbers, 2ch continuation indents, aria-hidden gutter arrows,
  and the wrap legend explain continued visual lines. Source scrolls vertically
  only; actual overflow controls guidance, including one oversized statement.
- Compact source keeps stable rows and native smooth active alignment; a
  taller-than-pane statement starts at its first visual line. Initial/reset/
  restore, code/geometry changes, and reduced motion align instantly. Width
  changes with unchanged geometry preserve manual source position; rowless goals
  with prior context retain it,
  and Before execution/replay return to source start. Manual source scrolling
  remains available, and automatic
  source movement preserves the page position.
- Source capacity is five below 1100px width or at heights of 600px or less;
  otherwise it uses `floor((height - 400) / 32)`, clamped from five to 18 physical
  units. Max-height uses 32px desktop or 28px stacked/mobile units; fitting source
  uses natural height. `viewportRows` defaults to six. Budget sizing initializes
  before paint and changes only on viewport resize. One inner-content
  `ResizeObserver` per block handles resize/font geometry, with no active-event
  dependent overflow/size measurement.
- One full-width outlined cyan Show/Hide evaluation button sits after the step
  toolbar and before Code explanations, with the closed/open helper and reserved
  inactive geometry. It preserves the outer event, hides Run while open, and
  stays excluded from outer Up/Down navigation.
- Every `evalDetail` opens base-only, reveals one upward result per action, and
  uses a later action for each rightward substitution; no active lesson fixture
  contains a horizontal `frames` payload.
- Evaluation preserves fixed expression positions, grouped progress, themed
  values/strikes, inline-code notes, and action-specific Evaluate/Substitute/
  Start over controls. Focused arrows stay inside the stepper; arrows elsewhere
  do not alter it. Its Back and Start over affect only the reduction state.
- Pre-Quiz reveals feedback after a locked guess. Previous on Question 1
  returns to the preceding authored page; later questions use Previous question.
  Lesson checks grade immediately. Quiz collects all answers and reveals
  feedback only on submit.
  Desktop submit stays in the aside; mobile final Next becomes Check answers.
  Retake resets the attempt and selects Question 1; Exercises remain ungraded.
- Long mobile Quiz rails scroll locally and keep the selected question visible
  on selection/resize. Row-result groups and chip labels identify their column,
  selected chips expose pressed state, and locked/revealed answers remain fully
  legible. Quiz instructions describe whole-attempt grading.
- Ordering remove controls name the affected item and position; assessment
  results include position diagnostics, retain authored why, and are announced
  through a polite live region.
- Current and unavailable navigation states have accessible semantics.
- Quiz questions include their own required source, avoid ordinal and
  answer-position cues, and keep reference code at full opacity.
- Each lesson act retains its check and authored recall cards. Definitions
  remain inline and translations remain adjacent to their source. Recall keeps
  its authored prompt and revealed/total count; the gate hint names the pending
  check or recall action correctly.
- Quiz retains the transfer program, every authored question, and its answer
  shape. Question navigation does not reveal correctness before submission.
- Exercises are open-ended and do not introduce a new renderer.
- Exercises retain the authored `flow.exercises.completion` destination when
  one exists and the model-answer disclosure when approved content includes it.
  Their authored tags remain visible, with one problem heading on mobile.
- Changing desktop problems closes Model answer, Hints, and Available syntax;
  explicit navigation focuses the new heading below the header. Authored syntax
  groups/terms/notes remain available to every problem without source-author ids.
- Model answers and feedback diagnose the failed code subgoal when they are
  part of the approved content.
- Keyboard focus is visible and controls retain usable touch targets.
- Desktop and 390px views have no page-level horizontal overflow; non-code
  controls wrap. Shared source wraps vertically, and other code panels may own
  at most one contained horizontal scroller.
- The fixture and touched JSX files parse; the static route and Quartz build pass.
- Reload and revisit restore the current part, execution position, answers,
  recall reveals, and selected exercise. The Show evaluation/Hide evaluation
  disclosure state persists; source advance closes it, and internal reduction
  steps may restart when their renderer remounts.
- Release availability is unchanged and non-beta source hashes match their
  pre-migration state.

When the fixture contract, shared renderer, page sequence, or authoring workflow
changes, update this guide and the relevant sections of
`../lesson-book/BASELINE.md`.

## Co-authoring governance

Use the book sources and chapter plans in `content/docs/curriculum/lesson-map/`
to check chapter membership, coverage, and the proposed lesson sequence.
Confirm the lesson blueprint with the author before drafting student-facing
prose. Confirm the authored content before implementing the fixture.
Prototypes demonstrate renderer and visualizer capabilities. The author
decides the boundaries of each Concept Lesson.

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
