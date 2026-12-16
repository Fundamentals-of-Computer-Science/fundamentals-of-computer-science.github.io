import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { runInNewContext } from "node:vm"
import { transformSync } from "esbuild"
import * as React from "preact/compat"
import render from "preact-render-to-string"
import { catalog, source } from "../beta/catalog.mjs"
import { adapt } from "./preview.mjs"

const program = catalog().course.lessons["c0-1"].mainLesson.acts.flatMap((act) => act.code)
const data = (name) => readFileSync(new URL(name, import.meta.url), "utf8")
const { cityReadings, cityTokens } = runInNewContext(
  data("readings.js") + "\n;({ cityReadings, cityTokens })",
)
const { laterExamples, laterTokens } = runInNewContext(
  data("later.js") + "\n;({ laterExamples, laterTokens })",
)

const window = {}
const file = "lesson-book/book-visualizers.jsx"
runInNewContext(transformSync(adapt(file, source(file)), { loader: "jsx" }).code, { window, React })

function checkReading(row, tokens) {
  const html = render(React.createElement(window.LessonBookTranslation, { row, tokens }))
  const reading = html.replace(/<[^>]+>/g, "").trim()
  assert.ok(reading && row.subgoalLabel.trim(), row.text)
  assert.notEqual(reading, row.subgoalLabel)
  const parts = row.translationParts.filter((part) => part.token)
  if (!/^[{}]$/.test(row.text)) assert.ok(parts.length > 0, row.text)
  assert.equal(html.match(/class="lb-token-/g)?.length ?? 0, parts.length, row.text)
}

test("every lesson line has a spoken translation and a distinct purpose", () => {
  for (const text of program) {
    const row = cityReadings.get(text)
    assert.ok(row, text)
    checkReading(row, cityTokens)
  }
})

test("later chapters pair each logical line with its own reading, including the loop braces", () => {
  assert.equal(new Set(laterExamples.map((ex) => ex.chapter)).size, laterExamples.length)
  for (const { chapter, lines, initialLine = 1 } of laterExamples) {
    assert.ok(lines[initialLine - 1], chapter)
    lines.forEach((row, index) => {
      assert.equal(row.num, index + 1)
      checkReading(row, laterTokens)
    })
  }
})

test("adaptive keeps occasional continuations in the split and widens long statements", () => {
  const { needsFullWidth } = runInNewContext(
    transformSync(data("block.jsx"), { loader: "jsx" }).code + "\n;({ needsFullWidth })",
  )
  assert.equal(needsFullWidth([1]), false)
  assert.equal(needsFullWidth([2]), true)
  assert.equal(needsFullWidth([2, 1, 1, 1, 2, 1, 1]), false)
  assert.equal(needsFullWidth([2, 1, 1]), false)
  assert.equal(needsFullWidth([2, 2, 1]), true)
  assert.equal(needsFullWidth([1, 3, 1, 1]), true)
})

test("teaching moments use distinct chalk drawings on the same pixel sprite", () => {
  const { TeacherSprite } = runInNewContext(
    transformSync(data("teacher.jsx"), { loader: "jsx" }).code + "\n;({ TeacherSprite })",
    { React },
  )
  const boards = ["input", ...laterExamples.map((example) => example.board).filter(Boolean)]
  const sprites = boards.map((topic) => render(React.createElement(TeacherSprite, { topic })))
  assert.equal(new Set(sprites).size, 3)
})
