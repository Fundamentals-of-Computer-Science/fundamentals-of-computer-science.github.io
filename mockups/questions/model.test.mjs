import { test } from "node:test"
import assert from "node:assert/strict"
import { bank, formats } from "./bank.mjs"
import {
  answer,
  attempt,
  codeKeys,
  correct,
  feedback,
  fields,
  misconceptions,
  missingTags,
  permute,
  problem,
  ready,
  variant,
} from "./model.mjs"
const starter = (kind) => structuredClone(formats.find((f) => f.kind === kind).example)
const control = (kind) => starter(kind).parts[0]

test("the starter catalog covers all fourteen primitives and each answer key grades correctly", () => {
  const ids = new Set(formats.flatMap((f) => f.id.split(" + ")))
  for (let i = 1; i <= 14; i++) assert.ok(ids.has("P" + i))
  for (const item of [...bank.pre, ...bank.quiz, ...formats.map((f) => f.example)]) {
    assert.equal(problem(item), "", item.prompt)
    assert.equal(missingTags(item), false)
    const q = variant(item)
    assert.equal(attempt(q).complete, false)
    assert.equal(attempt(q, null).complete, false)
    const values = q.parts.map(answer)
    assert.equal(attempt(q, { values, rating: "Got it" }).result, true, item.prompt)
    q.parts.forEach((part, i) => assert.ok(feedback(part, values[i], q.code).length > 0, part.kind))
  }
})
test("choice plus evidence requires both parts and compares lines as an unordered set", () => {
  const q = starter("proof")
  assert.equal(attempt(q, { values: [2] }).complete, false)
  assert.equal(attempt(q, { values: [null, [2, 4]] }).complete, false)
  assert.equal(attempt(q, { values: [2, [4, 2]] }).result, true)
  for (const values of [
    [0, [2, 4]],
    [2, [2]],
    [2, [2, 4, 3]],
  ])
    assert.equal(attempt(q, { values }).result, false)
  assert.deepEqual(misconceptions(q.parts[0], 0), ["Text vs. length"])
  assert.equal(feedback(q.parts[0], 0, q.code), "4")
  q.parts[0].tags[0] = ""
  assert.ok(missingTags(q))
})
test("explicit none differs from unanswered, and a later correct commit cannot erase an earlier mistake", () => {
  const multi = control("multi")
  multi.answer = []
  assert.equal(correct(multi, undefined), false)
  assert.equal(correct(multi, []), true)
  assert.equal(correct(multi, [0]), false)
  const p = control("commit")
  assert.equal(ready(p, { done: false, picks: [0] }), false)
  assert.equal(correct(p, { done: true, picks: [0, p.answer] }), false)
  assert.deepEqual(misconceptions(p, { picks: [0, p.answer] }), ["Prompt vs. input"])
})
test("seeded retries change the input, feedback and answer together without mutating the key", () => {
  const item = bank.pre[0]
  const run = item.inputs.map((_, round) => variant(item, round))
  assert.deepEqual(new Set(run.map((q) => q.parts[0].options[0])), new Set(item.inputs))
  for (const [i, q] of run.entries()) {
    const [text, len] = q.parts[0].options
    assert.equal(text.length, Number(len))
    assert.ok(q.why.includes(text) && q.why.includes(len))
    assert.deepEqual(variant(item, i), q)
  }
  assert.ok(item.context.includes("{{input}}"))
  assert.match(problem({ ...item, inputs: ["four"] }), /duplicate/)
  assert.match(problem({ ...item, inputs: [] }), /input/)
})
test("table masks and solution masks validate exactly the fields the student sees", () => {
  const table = control("table")
  table.blanks = ["0.0", "2.1"]
  const v = answer(table)
  assert.deepEqual(v, { "0.0": "Not yet declared", 2.1: "0" })
  assert.equal(ready(table, { 2.1: "0" }), false)
  assert.equal(correct(table, { ...v, "0.0": "Null" }), false)
  assert.equal(correct(table, { ...v, "0.0": "  NOT yet  declared " }), true)
  const q = starter("solution"),
    p = q.parts[0]
  for (const { key, name } of fields(p.solution)) {
    p.hidden = [key]
    assert.deepEqual(Object.keys(answer(p)), [key])
    assert.equal(problem(q), "")
    const attemptResult = attempt(q, { values: [answer(p)] })
    assert.equal(attemptResult.self, name === "goal")
    assert.equal(attemptResult.result, name !== "goal")
  }
  p.hidden = []
  assert.match(problem(q), /Hide/)
})
test("token identity includes the line and position, and ordering checks nesting and text", () => {
  const q = starter("token")
  assert.ok(codeKeys(q.code, "token").includes("1.2"))
  assert.equal(feedback(q.parts[0], [], q.code), "name.Length (line 1)")
  q.code = "int"
  assert.match(problem(q), /code/)
  const p = control("order")
  const rows = answer(p)
  rows[2].depth = 0
  assert.equal(correct(p, rows), false)
  assert.equal(correct(p, answer(p).reverse()), false)
  assert.deepEqual(permute(p.words, 2), permute(p.words, 2))
  assert.equal(correct(control("tokens"), [0]), false)
})
test("precomputed input and test checks require the target or complete coverage", () => {
  const p = control("input")
  assert.equal(correct(p, 0), false)
  assert.equal(correct(p, 1), true)
  p.runs.push(["An", "2"])
  assert.equal(correct(p, p.runs.length - 1), true)
  const tests = starter("tests")
  assert.equal(correct(tests.parts[0], [0]), false)
  assert.equal(correct(tests.parts[0], [1, 0]), false)
  assert.equal(correct(tests.parts[0], [4]), true)
  assert.equal(correct({ ...tests.parts[0], minimum: false }, [1, 0]), true)
  // Drop every test on the boundary, so nothing catches the > bug.
  tests.parts[0].tests = tests.parts[0].tests.filter((t) => !t[2])
  assert.match(problem(tests), /test/)
})
test("self-check parts require both a committed response and a rating", () => {
  for (const kind of ["self", "task"]) {
    const q = starter(kind),
      values = q.parts.map(answer)
    assert.equal(attempt(q, { values }).result, false)
    assert.equal(attempt(q, { values, rating: "Hard" }).result, false)
    assert.equal(attempt(q, { values, rating: "Got it" }).result, true)
  }
})
test("the catalog carries a status for every starter, and only the memory diagram, tournament and outline are not agreed", () => {
  const open = formats.filter((f) => f.status !== "agreed").map((f) => [f.kind, f.status])
  assert.deepEqual(open, [
    ["memory", "proposed"],
    ["task", "flagged"],
    ["tournament", "mockup"],
    ["outline", "proposed"],
  ])
  for (const n of [5, 8, 9, 11, 14, 18, 25, 27, 29, 34, 35, 36, 38, 39, 40, 42, 45, 47, 48, 51])
    assert.ok(
      formats.some((f) => f.kinds.includes(n)),
      "kind " + n,
    )
})
test("every starter about CountPassing shows the whole method", () => {
  for (const kind of [
    "table",
    "chunk",
    "subgoals",
    "counter",
    "tests",
    "slips",
    "coverage",
    "step",
  ])
    assert.match(starter(kind).code, /^static int CountPassing\(int\[\] scores, int pass\)/m, kind)
})
test("ungraded preferences accept any pick and name no misconception", () => {
  const q = starter("prefer"),
    p = q.parts[0]
  assert.equal(missingTags(q), false)
  for (const pick of [0, 1]) {
    assert.equal(correct(p, pick), true)
    assert.deepEqual(misconceptions(p, pick), [])
    assert.match(feedback(p, pick), /No right answer/)
  }
})
test("coverage menus and rule checks report in their own words", () => {
  const cover = control("coverage")
  assert.equal(correct(cover, [1]), false)
  assert.equal(correct(cover, [0, 2]), true)
  assert.match(feedback(cover, [0, 2]), /line 6 false · covered/)
  const rules = control("rules")
  assert.equal(correct(rules, [1, 3, 5]), false)
  assert.equal(correct(rules, [5, 4, 3, 1]), true)
})
