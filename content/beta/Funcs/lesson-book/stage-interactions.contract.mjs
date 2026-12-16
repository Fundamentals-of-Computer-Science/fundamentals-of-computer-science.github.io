import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import vm from "node:vm"
import { fileURLToPath } from "node:url"
import { transformSync } from "esbuild"
import * as Preact from "preact/compat"
import renderToString from "preact-render-to-string"

const here = path.dirname(fileURLToPath(import.meta.url))
const funcs = path.dirname(here)
const plain = (value) => JSON.parse(JSON.stringify(value))
const files = [
  "beta-release-state.js",
  "lesson-kit/concept-lesson-kit.jsx",
  "lesson-kit/flow-lesson-kit.jsx",
  "lesson-kit/flow-lesson-stages.jsx",
  "flow-ch1-1-boolean-values.jsx",
  "flow-ch0-1-program-tour.jsx",
  "lesson-book/fixture-adapter.js",
  "lesson-book/book-visualizers.jsx",
  "lesson-book/lesson-book.jsx",
]

function environment(React, state = {}, fixture = "CH1_BOOLEAN_VALUES_LESSON", viewport = {}) {
  const storage = new Map()
  const sandbox = {
    React,
    console,
    window: { scrollTo: () => {}, ...viewport },
    requestAnimationFrame: (fn) => fn(),
    matchMedia: () => ({ matches: false }),
    localStorage: {
      getItem: (key) => storage.get(key) || null,
      setItem: (key, value) => storage.set(key, value),
    },
  }
  const context = vm.createContext(sandbox)
  for (const file of files) {
    const filename = path.join(funcs, file)
    const source = fs.readFileSync(filename, "utf8")
    const executable = file.endsWith(".jsx")
      ? transformSync(source, { loader: "jsx", format: "iife", target: "es2020" }).code
      : source
    vm.runInContext(executable, context, { filename })
  }
  const api = sandbox.window
  // Inspect renderer behavior for draft fixtures without changing release data.
  // The dedicated release contracts still verify the real manifest gate.
  api.funcsBetaReleaseAllows = () => true
  const lesson = api[fixture]
  const model = api.lessonBookAdapt(lesson)
  api.LessonBookCode = ({ code, compact, viewportRows }) =>
    React.createElement(
      "pre",
      compact ? { "data-viewport-rows": viewportRows } : null,
      (Array.isArray(code) ? code : code?.lines || [])
        .map((line) => (typeof line === "string" ? line : line.text))
        .join("\n"),
    )
  api.LessonBookMemory = () => React.createElement("div", null, "memory")
  api.LessonBookEvaluation = () => React.createElement("div", null, "evaluation")
  storage.set("funcs.progress.v1", JSON.stringify({ lessons: { [lesson.id]: state } }))
  return { api, lesson, model }
}

function html(state, viewport, fixture = "CH1_BOOLEAN_VALUES_LESSON") {
  const env = environment(Preact, state, fixture, viewport)
  return renderToString(Preact.createElement(env.api.LessonBookSequence, { lesson: env.lesson }))
}

// Execute real event handlers while keeping the public sequence's hook state.
// Browser checks separately verify the responsive visibility and focus effects.
function interactive(state, fixture) {
  const hooks = []
  let cursor = 0
  const React = {
    Fragment: "fragment",
    createElement: (type, props, ...children) => ({ type, props: { ...props, children } }),
    useMemo: (fn) => fn(),
    useEffect: () => {},
    useLayoutEffect: () => {},
    useId: () => "example-test",
    useRef: (current) => ({ current }),
    useState: (initial) => {
      const slot = cursor++
      if (!(slot in hooks)) hooks[slot] = typeof initial === "function" ? initial() : initial
      return [
        hooks[slot],
        (update) => {
          hooks[slot] = typeof update === "function" ? update(hooks[slot]) : update
        },
      ]
    },
  }
  const env = environment(React, state, fixture)
  const expand = (node) => {
    if (Array.isArray(node)) return node.flatMap(expand)
    if (!node || typeof node !== "object") return []
    if (typeof node.type === "function") return expand(node.type(node.props))
    return [node, ...expand(node.props.children)]
  }
  const render = () => {
    cursor = 0
    return expand(env.api.LessonBookSequence({ lesson: env.lesson }))
  }
  return { ...env, render, state: () => plain(hooks[0]) }
}

const { lesson, model } = environment(Preact)
const textOf = (node) =>
  Array.isArray(node)
    ? node.map(textOf).join("")
    : node && typeof node === "object"
      ? textOf(node.props.children)
      : node == null
        ? ""
        : String(node)
const pageFor = (kind) => model.sequence.find((page) => page.kind === kind).id
const exampleIntro = html({ page: pageFor("fullExample") })
assert.ok(exampleIntro.includes(lesson.fullExample.header.purpose))
assert.ok(exampleIntro.includes(lesson.fullExample.header.instructions))
assert.ok(exampleIntro.includes(lesson.fullExample.header.programNote))
assert.ok(exampleIntro.includes('class="lb-example-purpose"'))
assert.ok(exampleIntro.includes("Program environment"))
assert.ok(exampleIntro.includes("Step through the program"))
const introStart = exampleIntro.indexOf('class="lb-example-intro"')
const environmentStart = exampleIntro.indexOf(
  'class="lb-example-section-heading lb-environment-heading"',
)
const programStart = exampleIntro.indexOf('class="lb-program"')
const coachesStart = exampleIntro.indexOf('class="lb-coaches"')
const stepsStart = exampleIntro.indexOf('class="lb-example-section-heading lb-steps-heading"')
assert.ok(
  introStart >= 0 &&
    introStart < environmentStart &&
    environmentStart < programStart &&
    programStart < coachesStart &&
    coachesStart < stepsStart,
  "Directions are attached to their sections in mobile reading order, outside the pinned pane.",
)
const purposeSection = exampleIntro.slice(introStart, environmentStart)
const environmentSection = exampleIntro.slice(environmentStart, programStart)
assert.ok(!purposeSection.includes(lesson.fullExample.header.instructions))
assert.ok(!purposeSection.includes(lesson.fullExample.header.programNote))
assert.ok(environmentSection.includes(lesson.fullExample.header.instructions))
assert.ok(environmentSection.includes(lesson.fullExample.header.programNote))
assert.ok(!exampleIntro.includes('class="lb-example-orientation"'))
assert.equal(
  exampleIntro.split(
    "Scroll through the steps, use Up/Down arrows, or use the highlighted step’s button.",
  ).length - 1,
  1,
  "The walkthrough heading owns the single desktop scroll/Run navigation cue.",
)
assert.equal(
  exampleIntro.split("Scroll the steps, or use the highlighted step’s button.").length - 1,
  1,
)
assert.ok(!exampleIntro.includes('class="lb-scroll-hint"'))
const purposeFallbackModel = environment(Preact, {}, "CH0_PROGRAM_TOUR_LESSON").model
const purposeFallbackIntro = html(
  { page: purposeFallbackModel.sequence.find((page) => page.kind === "fullExample").id },
  undefined,
  "CH0_PROGRAM_TOUR_LESSON",
)
assert.ok(
  purposeFallbackIntro.includes(
    purposeFallbackModel.example.header.purpose || purposeFallbackModel.learningTarget,
  ),
  "Example uses its authored purpose or the learning-target fallback.",
)
assert.ok(purposeFallbackIntro.includes(purposeFallbackModel.example.header.instructions))
assert.ok(purposeFallbackIntro.includes(purposeFallbackModel.example.header.programNote))
const escapedText = (text) =>
  renderToString(Preact.createElement("span", null, text)).slice("<span>".length, -"</span>".length)
const tour = purposeFallbackModel.example
const tourPage = purposeFallbackModel.sequence.find((page) => page.kind === "fullExample").id
for (const [step, event] of tour.events.entries()) {
  const markup = html({ page: tourPage, step }, undefined, "CH0_PROGRAM_TOUR_LESSON")
  const card = markup.split('class="lb-coach active"')[1].split("</article>")[0]
  const summary = card.split("</button>")[0]
  if (event.eventType !== "execution") {
    assert.ok(!summary.includes("lb-line-reading"))
    assert.ok(summary.includes(event.note))
    continue
  }
  const { translation, subgoalLabel } = event.line
  const reading = summary.match(/<span(?=[^>]*class="lb-line-reading")[^>]*id="([^"]+)"/)
  assert.ok(reading && summary.includes(`aria-describedby="${reading[1]}"`))
  const text = summary.replace(/<[^>]+>/g, "")
  assert.ok(text.includes(escapedText(`Translation${translation}Subgoal${subgoalLabel}`)))
  assert.ok(!summary.includes(escapedText(event.note)), "Keep run-specific evidence out of the translation.")
  assert.ok(card.includes(`class="lb-step-result">${escapedText(event.note)}</p>`))
}
assert.ok(!exampleIntro.includes("lb-line-reading"), "Existing note-only coaches stay intact.")
for (const [innerWidth, innerHeight, rows] of [
  [390, 800, 5],
  [1024, 900, 5],
  [1100, 700, 9],
  [1280, 720, 10],
  [1600, 900, 15],
  [1920, 1080, 18],
  [1600, 560, 5],
]) {
  assert.ok(
    html({ page: pageFor("fullExample") }, { innerWidth, innerHeight }).includes(
      `data-viewport-rows="${rows}"`,
    ),
    `Example source initializes to ${rows} rows at ${innerWidth} × ${innerHeight}.`,
  )
}
const evaluationStep = model.example.events.findIndex((event) => event.state?.evalDetail)
assert.ok(evaluationStep >= 0, "The Boolean example has authored evaluation detail.")
const evaluationClosed = html({ page: pageFor("fullExample"), step: evaluationStep })
assert.match(
  evaluationClosed,
  /<button(?=[^>]*class="lb-detail-toggle")(?=[^>]*aria-label="Show evaluation")(?=[^>]*aria-expanded="false")(?=[^>]*aria-describedby="[^"]+")[^>]*>/,
  "Evaluation has a named, described disclosure button.",
)
assert.ok(evaluationClosed.includes("Step through this expression"))
assert.ok(!evaluationClosed.includes('class="lb-eval"'), "Closed detail has no expanded panel.")
const evaluationOpen = html({
  page: pageFor("fullExample"),
  step: evaluationStep,
  evaluation: true,
})
assert.match(evaluationOpen, /aria-label="Hide evaluation" aria-expanded="true"/)
assert.ok(evaluationOpen.includes("Return to the program steps"))
const evaluationPhone = html(
  { page: pageFor("fullExample"), step: evaluationStep, evaluation: true },
  { innerWidth: 390, innerHeight: 844 },
)
assert.match(evaluationPhone, /<dialog[^>]*class="lb-evaluation-dialog"/)
assert.ok(evaluationPhone.includes("Program paused"))
assert.ok(evaluationPhone.includes("Return to program steps"))
assert.ok(
  !evaluationPhone.includes('class="lb-eval"'),
  "Phone evaluation uses one focused view, not a second inline copy.",
)
assert.match(evaluationOpen, /<div(?=[^>]*class="lb-eval")(?=[^>]*id="[^"]+")[^>]*>/)
assert.ok(
  evaluationOpen.indexOf('aria-label="Hide evaluation"') <
    evaluationOpen.indexOf(
      "<summary>Code explanations</summary>",
      evaluationOpen.indexOf('aria-label="Hide evaluation"'),
    ),
  "Evaluation precedes the source disclosure in the active coach.",
)
assert.deepEqual(
  Array.from(model.sequence, (page) => page.title),
  ["Example", "Pre-Quiz", "Lesson", "Quiz", "Exercises"],
  "Default page actions name the same five parts as the header.",
)
const checks = Object.fromEntries(
  model.checks.map((q, i) => [i, { value: q.correct, revealed: true }]),
)
const recall = {}
const revealAct = (index) =>
  model.acts[index].recall.cards.forEach((card, j) => {
    recall[`${index}:${card.id || j}`] = true
  })
revealAct(0)
let rendered = html({ page: pageFor("mainLesson"), checks, recall })
assert.ok(
  rendered.includes(model.acts[1].title),
  "The current act remains readable while recall is pending.",
)
assert.ok(
  !rendered.includes(model.acts[2].title),
  "The existing recall gate still holds the next act.",
)
assert.ok(rendered.includes("Reveal the remaining recall cards to continue."))
assert.ok(rendered.includes("0/2 revealed"), "Recall progress explains what remains.")
assert.ok(rendered.includes("Recall before continuing"))
assert.ok(rendered.includes("Say or write your answer before revealing each card."))
revealAct(1)
rendered = html({ page: pageFor("mainLesson"), checks, recall })
assert.ok(
  rendered.includes(model.acts[2].title),
  "Revealing the pending cards unlocks the next act.",
)
revealAct(2)
rendered = html({ page: pageFor("mainLesson"), checks, recall })
assert.ok(
  rendered.includes(`${model.sequence.find((page) => page.kind === "rigorousQuiz").title} →`),
  "The final completed recall exposes continuation.",
)

rendered = html({ page: pageFor("mainLesson") })
const firstReading = model.acts[0].reading
const adjacentTranslations = firstReading.filter(
  (block, i) =>
    block.type === "translation" &&
    firstReading[i - 1]?.type === "code" &&
    firstReading[i - 1].lines.includes(block.code),
)
assert.ok(
  adjacentTranslations.length > 0,
  "The real fixture exercises adjacent code and translation blocks.",
)
for (const translation of adjacentTranslations) {
  assert.equal(
    rendered.split(escapedText(translation.code)).length - 1,
    1,
    "Adjacent reading code appears once while its explanation remains visible.",
  )
  assert.ok(rendered.includes(escapedText(translation.text)))
}

const standaloneEnv = environment(Preact, { page: pageFor("mainLesson") })
const standaloneLesson = plain(standaloneEnv.lesson)
const standaloneCode = "bool standaloneTranslation = true;"
const standaloneTranslation = "Create a separate Boolean binding for this explanation."
standaloneLesson.mainLesson.acts[0].reading.unshift({
  type: "translation",
  code: standaloneCode,
  text: standaloneTranslation,
})
rendered = renderToString(
  Preact.createElement(standaloneEnv.api.LessonBookSequence, {
    lesson: standaloneLesson,
  }),
)
assert.equal(
  rendered.split(escapedText(standaloneCode)).length - 1,
  1,
  "A standalone translation keeps its source snippet.",
)
assert.ok(rendered.includes(standaloneTranslation))

const lineEnv = environment(Preact, { page: pageFor("rigorousQuiz") })
const lineLesson = plain(lineEnv.lesson)
const originalFixture = JSON.stringify(lineEnv.lesson)
const lineCode = plain(model.quiz[0].code)
const firstCodeLine = (Array.isArray(lineCode) ? lineCode : lineCode.lines)[0]
const firstSource = typeof firstCodeLine === "string" ? firstCodeLine : firstCodeLine.text
lineLesson.flow.rigorousQuiz.cards = [
  {
    id: "line-selection",
    kind: "line",
    q: "Select the first source line.",
    code: lineCode,
    correct: firstCodeLine.id || "line-1",
    why: "Execution starts at this source line.",
  },
]
rendered = renderToString(
  Preact.createElement(lineEnv.api.LessonBookSequence, { lesson: lineLesson }),
)
assert.equal(
  rendered.split(escapedText(firstSource)).length - 1,
  1,
  "A line-selection question shows one program, without a second generic code copy.",
)
assert.equal(
  JSON.stringify(lineEnv.lesson),
  originalFixture,
  "The cloned line question does not modify its fixture.",
)

const order = model.prequiz[0]
const wrongOrder = [...order.correct.slice(1), order.correct[0]]
const pre = { [order.id]: { value: wrongOrder } }
rendered = html({ page: pageFor("preQuiz"), pre })
assert.ok(
  !rendered.includes("Expected:"),
  "A guess receives no correct-order hints before it is locked.",
)
assert.ok(rendered.includes("Remove "), "Placed items explain how to edit the pending order.")
pre[order.id].revealed = true
rendered = html({ page: pageFor("preQuiz"), pre })
assert.equal((rendered.match(/Incorrect position/g) || []).length, order.correct.length)
assert.equal((rendered.match(/Expected:/g) || []).length, order.correct.length)
for (const id of order.correct) assert.ok(rendered.includes(order.items[id].label))
assert.ok(
  !rendered.includes('class="lb-options mono"'),
  "Locked ordering reviews omit the used bank.",
)

const quiz = Object.fromEntries(
  model.quiz.map((q) => [
    q.id,
    q.kind === "row"
      ? Object.fromEntries(q.cells.map((cell) => [cell.col, cell.correct]))
      : q.correct,
  ]),
)
rendered = html({ page: pageFor("rigorousQuiz"), quiz, quizIndex: model.quiz.length - 1 })
assert.ok(!rendered.includes("✓ Correct"), "Quiz feedback waits for whole-attempt submission.")
assert.ok(!rendered.includes("you can check immediately"))
assert.ok(rendered.includes("review the whole attempt"))
const consoleRow = model.quiz.at(-1)
for (const cell of consoleRow.cells) {
  const buttons = [...rendered.matchAll(/<button\b([^>]*)>/g)].map((match) => match[1])
  const selected = buttons.find((attributes) =>
    attributes.includes(`aria-label="${cell.col}: ${cell.correct}"`),
  )
  assert.ok(selected?.includes('aria-pressed="true"'), "Each selected console result is announced.")
}
assert.ok(rendered.includes(`Check answers · ${model.quiz.length}/${model.quiz.length}`))
rendered = html({ page: pageFor("rigorousQuiz"), quiz, graded: true })
assert.ok(rendered.includes(`${model.quiz.length} of ${model.quiz.length} correct`))
assert.ok(rendered.includes("✓ Correct"))

const attempt = interactive({
  page: pageFor("rigorousQuiz"),
  quiz,
  graded: true,
  quizIndex: model.quiz.length - 1,
  pre,
  checks,
  recall,
  step: 4,
  exercise: 2,
  done: true,
})
const retake = attempt
  .render()
  .find((node) => node.type === "button" && node.props.children.includes("Retake ↺"))
assert.ok(retake)
retake.props.onClick()
const after = attempt.state()
assert.equal(after.quizIndex, 0, "A retake starts at Question 1.")
assert.equal(after.graded, false)
assert.deepEqual(after.quiz, {})
for (const key of ["pre", "checks", "recall", "step", "exercise", "done"])
  assert.deepEqual(
    after[key],
    plain({ pre, checks, recall, step: 4, exercise: 2, done: true }[key]),
    `Retake preserves ${key} progress.`,
  )

const guess = interactive({
  page: pageFor("preQuiz"),
  pre: { [order.id]: { value: order.correct } },
})
let article = guess.render().find((node) => node.props.className === "lb-intro lb-prequiz")
let prevented = false
article.props.onKeyDown({
  key: "Enter",
  target: { closest: () => null },
  preventDefault: () => {
    prevented = true
  },
})
assert.ok(prevented)
assert.equal(guess.state().pre[order.id].revealed, true, "Enter locks the selected guess.")
article = guess.render().find((node) => node.props.className === "lb-intro lb-prequiz")
article.props.onKeyDown({ key: "Enter", target: { closest: () => null }, preventDefault: () => {} })
assert.equal(guess.state().preIndex, 1, "A subsequent Enter advances after feedback.")

rendered = html({ page: pageFor("exercises") })
for (const group of model.availableSyntax) {
  assert.ok(rendered.includes(escapedText(group.group)), "Exercise support retains syntax groups.")
  for (const item of group.items) {
    assert.ok(rendered.includes(escapedText(item.term)))
    assert.ok(rendered.includes(escapedText(item.note)))
  }
}
const mobile = rendered.slice(rendered.indexOf('class="lb-ex-mobile"'))
for (const exercise of model.exercises) {
  assert.ok(mobile.includes(exercise.title))
  assert.ok(
    mobile.includes(exercise.tag),
    "Closed exercise summaries retain authored guidance tags.",
  )
  assert.ok(
    !mobile.includes(`<h1>${exercise.title}</h1>`),
    "The mobile body does not repeat its summary heading.",
  )
}
assert.ok(mobile.includes(lesson.flow.exercises.problems[0].statement))

const navigation = interactive({}, "CH0_PROGRAM_TOUR_LESSON")
let nodes = navigation.render()
assert.ok(
  nodes.some((node) =>
    textOf(node).includes("The source highlight marks the step currently shown."),
  ),
)
nodes.find((node) => node.props.className === "lb-crumb").props.onClick()
nodes = navigation.render()
let root = nodes.find((node) => node.props.className === "lesson-book")
assert.equal(root.props.role, "dialog", "Opening the map gives the common root dialog semantics.")
assert.equal(root.props["aria-modal"], "true")
assert.equal(root.props["aria-labelledby"], "lb-map-title")
assert.equal(
  nodes.find((node) => node.props.className === "lb-parts").props.inert,
  "",
  "Lesson part navigation outside the map becomes inert.",
)
assert.equal(nodes.find((node) => node.props.className === "lb-crumb").props["aria-expanded"], true)
assert.equal(
  nodes.find((node) => node.props.className === "lb-mobile-part").props.disabled,
  true,
  "Mobile part selection cannot navigate behind open Contents.",
)
nodes.find((node) => node.props.className === "lb-map-close").props.onClick()
nodes = navigation.render()
root = nodes.find((node) => node.props.className === "lesson-book")
assert.equal(root.props.role, undefined)
assert.equal(root.props["aria-modal"], undefined)
assert.equal(nodes.find((node) => node.props.className === "lb-parts").props.inert, undefined)

assert.equal(navigation.model.sequence.length, 9)
assert.deepEqual(
  Array.from(navigation.model.sequence, (page) => page.id),
  Array.from(navigation.lesson.flow.sequence, (page) => page.id),
  "The Chapter 0 adapter retains every authored page in order.",
)
for (const [kind, label] of [
  ["fullExample", "Example"],
  ["preQuiz", "Pre-quiz"],
  ["mainLesson", "Lesson"],
  ["rigorousQuiz", "Quiz"],
  ["exercises", "Exercises"],
]) {
  nodes = navigation.render()
  const nav = nodes.find((node) => node.props.className === "lb-parts")
  const button = nav.props.children
    .flat()
    .find((node) => node.type === "button" && textOf(node) === label)
  button.props.onClick()
  const activity = navigation.model.sequence.find((page) => page.kind === kind)
  const first = navigation.model.sequence.find((page) => page.phaseId === activity.phaseId)
  assert.equal(
    navigation.state().page,
    first.id,
    `${label} starts at its first authored page, including guides.`,
  )
  const mobileNav = navigation.render().find((node) => node.props.className === "lb-mobile-part")
  assert.equal(mobileNav.props["aria-label"], "Current lesson part")
  assert.equal(mobileNav.props.disabled, false)
  mobileNav.props.onChange({ target: { value: kind } })
  assert.equal(navigation.state().page, first.id, "Mobile preserves the same phase-first entry.")
}

const c0 = navigation.model
const c0Prequiz = c0.sequence.find((page) => page.kind === "preQuiz")
const c0Guide = c0.sequence[c0.sequence.indexOf(c0Prequiz) - 1]
const boundary = interactive({ page: c0Prequiz.id }, "CH0_PROGRAM_TOUR_LESSON")
nodes = boundary.render()
nodes
  .find((node) => node.type === "button" && textOf(node) === `← ${c0Guide.title}`)
  .props.onClick()
assert.equal(
  boundary.state().page,
  c0Guide.id,
  "Question 1 can return to the authored Pre-quiz guide.",
)
nodes = boundary.render()
nodes
  .find((node) => node.type === "button" && textOf(node) === `${c0Prequiz.title} →`)
  .props.onClick()
assert.equal(
  boundary.state().page,
  c0Prequiz.id,
  "Guide continuation returns to the existing activity.",
)
console.log("Lesson-book stage interaction contracts passed.")
