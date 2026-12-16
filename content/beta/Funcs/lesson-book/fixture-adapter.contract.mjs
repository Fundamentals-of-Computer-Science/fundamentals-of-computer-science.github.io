import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import vm from "node:vm"
import { fileURLToPath } from "node:url"
import { transformSync } from "esbuild"

const here = path.dirname(fileURLToPath(import.meta.url))
const funcs = path.dirname(here)
const sandbox = { console, window: {} }
const context = vm.createContext(sandbox)
const plain = (value) => (value === undefined ? undefined : JSON.parse(JSON.stringify(value)))

function load(relativePath) {
  const filename = path.join(funcs, relativePath)
  const source =
    fs.readFileSync(filename, "utf8") +
    (relativePath === "lesson-kit/concept-lesson-kit.jsx"
      ? "\nObject.assign(window, { funcsBuildFullExampleSteps, funcsFullExampleStateForStep });"
      : "")
  const executable = relativePath.endsWith(".jsx")
    ? transformSync(source, { loader: "jsx", format: "iife", target: "es2020" }).code
    : source
  vm.runInContext(executable, context, { filename })
}

;[
  "beta-release-state.js",
  "lesson-kit/concept-lesson-kit.jsx",
  "lesson-kit/flow-lesson-kit.jsx",
  "lesson-kit/flow-lesson-stages.jsx",
  "tb-ch1-sequence.jsx",
  "tb-ch1-2-sequence.jsx",
  "tb-ch1-v1-sequence.jsx",
  "tb-ch2-sequence.jsx",
  "flow-ch0-1-program-tour.jsx",
  "flow-ch1-1-boolean-values.jsx",
  "flow-ch1-2-simple-decisions.jsx",
  "flow-ch1-3-truth-tables-compound-evaluation.jsx",
  "lesson-book/fixture-adapter.js",
].forEach(load)

const api = sandbox.window
const canonical = [
  api.CH0_PROGRAM_TOUR_LESSON,
  api.CH1_BOOLEAN_VALUES_LESSON,
  api.CH1_SIMPLE_DECISIONS_LESSON,
  api.CH1_COMPOUND_BOOLEAN_LESSON,
]
assert.ok(canonical.every(Boolean), "All canonical fixture exports must be loaded.")
for (const lesson of canonical) {
  const before = JSON.stringify(lesson)
  const model = api.lessonBookAdapt(lesson)
  assert.equal(
    JSON.stringify(lesson),
    before,
    `${lesson.id}: adapting must not modify authored content.`,
  )
  assert.strictEqual(model.source, lesson)
  assert.equal(model.title, lesson.title)
  assert.strictEqual(model.acts, lesson.mainLesson.acts)
  assert.strictEqual(model.exercises, lesson.flow.exercises.problems)
  assert.strictEqual(model.example.code, lesson.fullExample.code)
  assert.strictEqual(
    model.example.header,
    lesson.fullExample.header,
    "Authored purpose, instructions and program notes remain available to the shared intro.",
  )
  const authoredEvents = api.flowGoalSteps(lesson.fullExample)
  assert.deepEqual(
    plain(
      model.example.events.map(({ id, eventType, rowKey, stateIndex, goal }) => ({
        id,
        eventType,
        rowKey,
        stateIndex,
        goal,
      })),
    ),
    plain(
      authoredEvents.map(({ id, eventType, rowKey, stateIndex, goal }) => ({
        id,
        eventType,
        rowKey,
        stateIndex,
        goal,
      })),
    ),
    `${lesson.id}: presentation must use the authored execution order and goal boundaries.`,
  )
  model.example.events.forEach((event, index) => {
    assert.deepEqual(
      plain(event.state),
      plain(api.flowGoalStepState(lesson.fullExample, authoredEvents[index])),
    )
  })
  assert.equal(model.prequiz[0].kind, "order")
  assert.equal(model.prequiz[0].q, lesson.flow.preQuiz.part1Prompt)
  assert.deepEqual(
    plain(model.prequiz[0].correct),
    plain(lesson.flow.preQuiz.categories.map((category) => category.id)),
  )
  for (const category of lesson.flow.preQuiz.categories) {
    const question = model.prequiz.find((item) => item.category?.id === category.id)
    const authored = lesson.flow.preQuiz.details[category.id]
    assert.ok(question)
    assert.equal(question.q, authored.q)
    assert.deepEqual(plain(question.correct), plain(authored.correct))
    assert.equal(question.why, authored.why)
    if (authored.contextCode) assert.strictEqual(question.code, authored.contextCode)
  }
  assert.deepEqual(
    plain(model.quiz.map((question) => question.id)),
    plain(lesson.flow.rigorousQuiz.cards.map((question) => question.id)),
  )
  assert.deepEqual(
    plain(model.quiz.map((question) => question.kind)),
    plain(lesson.flow.rigorousQuiz.cards.map((question) => api.flowQuestionKind(question))),
  )
  for (const question of model.quiz) {
    const authored = lesson.flow.rigorousQuiz.cards.find((item) => item.id === question.id)
    assert.equal(question.q, authored.q)
    assert.deepEqual(plain(question.correct), plain(authored.correct))
  }
  assert.equal(new Set(model.prequiz.map((question) => question.id)).size, model.prequiz.length)
  assert.equal(new Set(model.quiz.map((question) => question.id)).size, model.quiz.length)
}

const chapterZero = api.lessonBookAdapt(canonical[0])
assert.equal(chapterZero.lessonId, "c0-1")
assert.equal(chapterZero.sequence.length, 9)
assert.deepEqual(
  plain(chapterZero.sequence.map((step) => step.id)),
  plain(canonical[0].flow.sequence.map((step) => step.id)),
)
assert.deepEqual(plain(chapterZero.sequence.map((step) => step.kind)), [
  "intro",
  "fullExample",
  "intro",
  "preQuiz",
  "mainLesson",
  "intro",
  "rigorousQuiz",
  "intro",
  "exercises",
])
assert.deepEqual(plain(chapterZero.sequence.map((step) => step.mode)), [
  "run",
  "run",
  "check",
  "check",
  "read",
  "check",
  "check",
  "practice",
  "practice",
])
assert.strictEqual(chapterZero.sequence[0].data, canonical[0].flow.intros.start)
for (const lesson of canonical.slice(1))
  assert.equal(api.lessonBookAdapt(lesson).sequence.length, 5)

const concepts = [
  ...Object.values(api.FUNCS_LESSON_FIXTURES),
  ...Object.values(api.FUNCS_CH2_LESSON_FIXTURES),
]
assert.ok(concepts.length >= 10, "Retained concept fixtures should exercise legacy shapes.")
for (const lesson of concepts) {
  const before = JSON.stringify(lesson)
  const model = api.lessonBookAdapt(lesson)
  assert.equal(JSON.stringify(lesson), before)
  assert.equal(model.sequence.length, 5)
  assert.strictEqual(model.acts, lesson.mainLesson.acts)
  assert.strictEqual(model.exercises, lesson.exercises.items)
  assert.equal(model.prequiz.length, lesson.preQuiz.prompts.length)
  model.prequiz.forEach((question, index) => {
    const prompt = lesson.preQuiz.prompts[index]
    assert.equal(question.q, prompt.prompt)
    assert.equal(question.correct, lesson.preQuiz.answers[prompt.slot])
    assert.equal(question.kind, "chips")
  })
  const executable = api.funcsBuildFullExampleSteps(lesson.fullExample)
  assert.deepEqual(
    plain(model.example.events.map((event) => event.rowKey)),
    plain(executable.map((event) => event.rowKey)),
  )
  executable.forEach((event, index) =>
    assert.deepEqual(
      plain(model.example.events[index].state),
      plain(api.funcsFullExampleStateForStep(lesson.fullExample, event)),
    ),
  )
  const requiredAnswers = (lesson.rigorousQuiz.stateRows || []).reduce(
    (count, row) =>
      count +
      (lesson.rigorousQuiz.columns || Object.keys(row).filter((key) => key !== "after")).length,
    0,
  )
  const adaptedAnswers = model.quiz
    .filter((question) => question.kind === "row")
    .reduce((count, question) => count + question.cells.length, 0)
  assert.equal(
    adaptedAnswers,
    requiredAnswers,
    `${lesson.id}: all authored state-table cells must survive.`,
  )
  assert.equal(new Set(model.quiz.map((question) => question.id)).size, model.quiz.length)
}

// The adapter also runs without either legacy renderer loaded.
const minimalContext = vm.createContext({ window: {} })
vm.runInContext(fs.readFileSync(path.join(here, "fixture-adapter.js"), "utf8"), minimalContext)
const isolated = minimalContext.window.lessonBookAdapt(canonical[0])
assert.deepEqual(
  plain(isolated.sequence.map((step) => step.id)),
  plain(chapterZero.sequence.map((step) => step.id)),
)
assert.equal(
  isolated.example.events.filter((event) => event.eventType === "execution").length,
  canonical[0].fullExample.executionTrace.length,
)
assert.equal(isolated.prequiz[0].kind, "order")
assert.throws(() => minimalContext.window.lessonBookAdapt(null), /fixture is required/)

// The concept renderer's private step helpers are not runtime exports. Its
// fallback must still retain repeated loop rows, nested rows, and row states.
const buildConceptSteps = api.funcsBuildFullExampleSteps
const conceptStateForStep = api.funcsFullExampleStateForStep
delete api.funcsBuildFullExampleSteps
delete api.funcsFullExampleStateForStep
for (const lesson of concepts) {
  const expected = buildConceptSteps(lesson.fullExample)
  const model = api.lessonBookAdapt(lesson)
  assert.deepEqual(
    plain(model.example.events.map((event) => event.rowKey)),
    plain(expected.map((event) => event.rowKey)),
  )
  expected.forEach((event, index) =>
    assert.deepEqual(
      plain(model.example.events[index].state),
      plain(conceptStateForStep(lesson.fullExample, event)),
    ),
  )
}

console.log(
  `Lesson-book fixture adapter passed for ${canonical.length} canonical and ${concepts.length} retained concept lessons.`,
)
