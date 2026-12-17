import { test } from "node:test"
import assert from "node:assert/strict"
import { formats, bank } from "./bank.mjs"
import { answer, correct, problem, variant } from "./model.mjs"
import {
  addPart,
  backup,
  blankChoice,
  clone,
  issue,
  issues,
  parseBank,
  setKey,
  updateProgram,
} from "./author.mjs"

const recipe = (kind) => formats.find((f) => f.kind === kind)
const fresh = (kind) => clone(recipe(kind).example)
test("legacy exports and versioned drafts reopen all starter formats, including unfinished items", () => {
  const restored = parseBank(JSON.stringify(bank))
  assert.deepEqual(restored, { stage: "pre", index: 0, deck: bank })
  const draft = {
    stage: "quiz",
    index: 1,
    deck: { pre: formats.map((f) => f.example), quiz: [fresh("proof"), blankChoice()] },
  }
  assert.deepEqual(parseBank(JSON.stringify(backup(draft))), draft)
  assert.deepEqual(
    issues(draft.deck).map((i) => [i.stage, i.index, i.target]),
    [["quiz", 1, "prompt"]],
  )
})
test("corrupt files never become the active draft", () => {
  for (const broken of ["", '{"/>":1}', '{"version":46}', '{"pre":[{}],"quiz":[]}'])
    assert.throws(() => parseBank(broken))
  for (const part of [
    { kind: "unknown", label: "test" },
    { ...fresh("table").parts[0], blanks: ["20.7"] },
    { ...fresh("choice").parts[0], answer: 8 },
  ]) {
    const q = { ...fresh("choice"), parts: [part] }
    assert.throws(() => parseBank(JSON.stringify({ pre: [q], quiz: bank.quiz })), /Pre-quiz 1/)
  }
})
test("selecting a new correct option identifies the exact missing misconception", () => {
  const q = fresh("proof")
  setKey(q, 0, 0)
  assert.equal(issue(q).target, 0)
  assert.equal(issue(q).tag, 2)
  q.parts[0].tags[2] = "Count vs. text"
  assert.equal(issue(q), undefined)
})
test("editing a program tracks unchanged lines, tokens and labels and drops stale keys", () => {
  const q = fresh("proof")
  updateProgram(q, "// Context\n" + q.code)
  assert.deepEqual(q.parts[1].answer, [3, 5])
  updateProgram(q, q.code.replace("color.Length", "color"))
  assert.deepEqual(q.parts[1].answer, [3])
  const token = fresh("token")
  updateProgram(token, "\n" + token.code)
  assert.deepEqual(token.parts[0].answer, ["2.2"])
  updateProgram(token, token.code.replace(".Length", ""))
  assert.match(issue(token).message, /Select the correct code/)
  const labelled = fresh("labels")
  updateProgram(labelled, "// New\n" + labelled.code)
  assert.deepEqual(labelled.parts[0].groups, [-1, 0, 1, 2, 2, 2])
})
test("the editor and rendered answer key agree on masks, ordering, input and selection", () => {
  for (const [kind, key] of [
    ["table", ["1.0"]],
    ["solution", ["1.before", "0.goal"]],
    ["lines", [3, 5]],
    ["token", ["1.0"]],
    ["multi", []],
    ["memory", [1]],
    ["input", 0],
    ["order", answer(fresh("order").parts[0])],
  ]) {
    const q = fresh(kind)
    setKey(q, 0, key)
    const p = q.parts[0]
    assert.equal(problem(q), "")
    assert.equal(correct(p, answer(p)), true)
    if (kind === "input") assert.equal(p.answer, "3")
    if (kind === "table" || kind === "solution")
      assert.deepEqual(new Set(Object.keys(answer(p))), new Set(key))
  }
})
test("adding a response cannot bring in undeclared input placeholders or select the wrong line", () => {
  const q = fresh("typed")
  const before = clone(q)
  addPart(q, recipe("choice"))
  addPart(q, recipe("lines"))
  assert.deepEqual(q.parts[0], before.parts[0])
  assert.equal(q.code, before.code)
  assert.equal(q.prompt, before.prompt)
  assert.deepEqual(q.parts[2].answer, [])
  assert.doesNotMatch(JSON.stringify(q), /{{input}}/)
  assert.equal(variant(recipe("choice").example).parts[0].options[0], "Ada")
})
test("an ambiguous trace, input table or memory key is caught before export", () => {
  for (const [kind, key] of [
    ["table", "columns"],
    ["input", "runs"],
    ["memory", "cells"],
  ]) {
    const q = fresh(kind)
    q.parts[0][key][1] = q.parts[0][key][0]
    assert.equal(issue(q).target, 0)
  }
})
test("chunk traces, ungraded picks and rule notes survive a JSON round trip and program edits", () => {
  const deck = { pre: [fresh("chunk"), fresh("prefer")], quiz: [fresh("rules"), fresh("coverage")] }
  assert.deepEqual(parseBank(JSON.stringify(backup({ deck, stage: "pre", index: 0 }))).deck, deck)
  const chunk = fresh("chunk")
  updateProgram(chunk, "// Header\n" + chunk.code)
  assert.deepEqual(chunk.focus, [5, 11])
  const rules = fresh("rules")
  updateProgram(rules, "// Header\n" + rules.code)
  assert.deepEqual(rules.parts[0].answer, [2, 4, 5, 6])
  assert.deepEqual(Object.keys(rules.parts[0].notes), ["2", "4", "5", "6"])
  assert.equal(problem(rules), "")
})
