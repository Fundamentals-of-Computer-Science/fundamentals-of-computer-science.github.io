import assert from "node:assert/strict"
import { test } from "node:test"
import { runInNewContext } from "node:vm"
import { transformSync } from "esbuild"
import * as React from "preact/compat"
import render from "preact-render-to-string"
import { catalog, source } from "../beta/catalog.mjs"
import { adapt, component } from "./preview.mjs"

const window = {}
const context = { window, React, parent: { icon: () => "" }, innerWidth: 1280 }
for (const file of [
  "lesson-kit/concept-lesson-kit.jsx",
  "lesson-kit/flow-lesson-kit.jsx",
  "lesson-kit/flow-lesson-stages.jsx",
  "lesson-book/fixture-adapter.js",
  "lesson-book/book-visualizers.jsx",
]) {
  runInNewContext(
    transformSync(adapt(file, source(file)), { loader: "jsx", format: "iife" }).code,
    context,
  )
}
runInNewContext(transformSync(component, { loader: "jsx" }).code, context)
const model = window.lessonBookAdapt(catalog().course.lessons["c0-1"])

for (const exampleLayout of ["focus", "inline"]) {
  test(exampleLayout + " pairs the selected source with one translation and one subgoal", () => {
    for (const [step, event] of model.example.events.entries()) {
      const html = render(
        React.createElement(window.ExamplePreview, { model, state: { step, exampleLayout } }),
      )
      const executing = event.eventType === "execution"
      assert.equal(html.split('class="x-reading"').length - 1, executing ? 1 : 0)
      assert.equal(html.includes('class="x-flow"'), executing && exampleLayout === "focus")
      if (!executing) continue

      const { line } = event
      const reading = html.split('class="x-reading"')[1]
      const active = html.match(/<div[^>]*class="lb-source-row [^"]*\bactive\b[^"]*"[^>]*>/)
      assert.ok(active?.[0].includes('data-source-row="' + line.id + '"'))
      assert.equal(html.includes('class="x-coach"'), exampleLayout === "focus")
      assert.ok(reading.includes("After line " + line.num))
      assert.ok(reading.includes("<p>" + line.subgoalLabel + "</p>"))
      assert.match(reading, /Direct translation.*class="lb-token-call".*Subgoal/s)
      const translation = reading.match(/<p>(.*?)<\/p>/s)[1]
      assert.equal(translation.replace(/<[^>]*>/g, "").replaceAll("&quot;", '"'), line.translation)
      assert.equal(reading.includes('class="x-eval"'), Boolean(event.state.evalDetail))
    }
  })
}
