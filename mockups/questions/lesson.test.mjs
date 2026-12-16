import assert from "node:assert/strict"
import { test } from "node:test"
import { fileURLToPath } from "node:url"
import { runInNewContext } from "node:vm"
import { buildSync } from "esbuild"
import { JSDOM } from "jsdom"
import * as React from "preact/compat"
import render from "preact-render-to-string"
import { bank, formats } from "./bank.mjs"
import { answer, seed, variant } from "./model.mjs"

const lesson = buildSync({
  entryPoints: [fileURLToPath(new URL("lesson.jsx", import.meta.url))],
  bundle: true,
  write: false,
  format: "iife",
  globalName: "questions",
  external: ["preact/compat"],
}).outputFiles[0].text
const window = { LessonBookMemory: () => React.createElement("span", null, "Memory") }
const { QuestionPage } = runInNewContext(lesson + "\nquestions", {
  window,
  require(name) {
    assert.equal(name, "preact/compat")
    return React
  },
})

function page(item, stage, entry, finished = false, stamp = seed(JSON.stringify([item]))) {
  window.lessonQuestions = { [stage]: [item] }
  const key = stage === "pre" ? "qPre" : "qFull"
  const state = { [key]: { entries: [entry], finished, stamp } }
  return render(React.createElement(QuestionPage, { state, stage }))
}

test("the pre-quiz reveals a misconception only after the student locks in the guess", () => {
  const item = bank.pre[0]
  const before = page(item, "pre", { values: [0] })
  assert.match(before, /Lock in guess/)
  assert.doesNotMatch(before, /Value vs. length|q-feedback|Line 2 stores Ada/)
  const after = page(item, "pre", { values: [0], locked: true })
  assert.match(after, /Value vs. length/)
  assert.match(after, /Line 2 stores Ada/)
  assert.match(after, /Take another look/)
})

test("the entire starter catalog keeps models, held-back cases and feedback out of an open quiz", () => {
  for (const { name, example } of formats) {
    const item = variant(example)
    const entry = { values: item.parts.map(answer), rating: "Got it" }
    const before = page(example, "quiz", entry)
    assert.match(before, /Submit quiz/, name)
    assert.doesNotMatch(before, /q-feedback|q-mistake|Held-back cases|q-ratings|0 → 0/, name)
    assert.ok(!before.includes(item.why), name)
    const graded = page(example, "quiz", entry, true)
    assert.match(
      graded,
      item.parts.every((p) => p.ungraded || ["self", "task"].includes(p.kind))
        ? /Section complete/
        : /1 of 1 correct/,
      name,
    )
    assert.match(graded, /q-feedback/, name)
  }
})

test("card feedback policies override section defaults without revealing check answers", () => {
  const q = bank.pre[0]
  const entry = { values: q.parts.map(answer) }
  const practice = page({ ...q, mode: "practice" }, "quiz", entry)
  assert.match(practice, /Check answer/)
  assert.doesNotMatch(practice, /q-feedback/)
  const batch = page({ ...q, mode: "check" }, "pre", entry)
  assert.match(batch, /Submit quiz/)
  assert.doesNotMatch(batch, /q-feedback/)
  const explore = page({ ...q, mode: "explore" }, "quiz", entry)
  assert.match(explore, /Finish exploring/)
  assert.match(explore, /That works\./)
})

test("edits invalidate saved feedback before the new prompt appears", () => {
  const item = bank.quiz[0]
  const entry = { values: item.parts.map(answer) }
  const changed = { ...item, prompt: "A different question" }
  const html = page(changed, "quiz", entry, true, seed(JSON.stringify([item])))
  assert.match(html, /A different question/)
  assert.doesNotMatch(html, /q-feedback|1 of 1 correct/)
  assert.match(html, /0 of 1 answered/)
})

test("each order step owns one row, separate from the response wrapper", () => {
  const q = bank.pre.at(-1)
  const fragment = JSDOM.fragment(page(q, "pre", {}))
  const wrapper = fragment.querySelector('.q-part[data-kind="order"]')
  assert.ok(wrapper)
  assert.ok(!wrapper.classList.contains("q-order"))
  assert.equal(wrapper.querySelectorAll(".q-order").length, q.parts[0].words.length)
})

test("author keys reveal masks and edit controls only in Edit mode", () => {
  const q = formats.find((f) => f.kind === "solution").example
  try {
    window.questionDesigner = { stage: "pre" }
    const key = page(q, "pre", {})
    assert.match(key, /q-mask/)
    assert.match(key, /Answer key/)
    assert.match(key, /Edit in the sidebar/)
  } finally {
    delete window.questionDesigner
  }
  const student = page(q, "pre", {})
  assert.doesNotMatch(student, /q-mask|Answer key|Edit in the sidebar/)
  assert.match(student, /q-tiles/)
})

test("combined answers use meaningful feedback labels independent of column order", () => {
  const q = bank.quiz[0]
  const html = page(q, "quiz", { values: [2, [1, 4]] }, true)
  assert.match(html, /Correct choice/)
  assert.match(html, /Expected lines/)
  assert.doesNotMatch(html, /Part 2 ·/)
})
