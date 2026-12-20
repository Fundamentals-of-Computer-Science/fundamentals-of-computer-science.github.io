import { test } from "node:test"
import { buildSync } from "esbuild"
import { fileURLToPath } from "node:url"
import { runInNewContext } from "node:vm"
import problems from "../../content/beta/practice/data/problems.json" with { type: "json" }
import assert from "node:assert/strict"
import { load } from "js-yaml"
import { answer, correct, ready, attempt, problem } from "./model.mjs"
import { formats } from "./bank.mjs"
import { issues, issue, backup, start, parseBank, updateProgram } from "./author.mjs"
import {
  coverage,
  dependency,
  derive,
  duplicate,
  prepare,
  recipes,
  studentDeck,
  warnings,
} from "./sources.mjs"
import { evidence, recurring } from "./evidence.mjs"
import { notes, readDraft } from "./publish.mjs"
const fresh = (k) => structuredClone(formats.find((x) => x.kind === k).example)
test("all five recipes work on every trusted implementation, with no answer in the task specification", () => {
  const draft = prepare(start())
  for (const p of draft.deck.sources)
    for (const s of p.solutions)
      for (const k of Object.keys(recipes)) {
        const q = derive(p, s, k)
        assert.equal(issue(q), undefined, p.title + " " + k)
        for (const part of q.parts) assert.ok(correct(part, answer(part)), p.title + " " + k)
        if (k === "task") {
          assert.equal(q.parts[0].scaffold, "derive")
          assert.ok(!q.parts[0].spec.includes(p.signature))
        }
        draft.deck.quiz.push(q)
      }
  const saved = backup(prepare(draft))
  const reload = readDraft(JSON.stringify(saved))
  assert.deepEqual(backup(reload), saved)
  assert.equal(reload.deck.quiz.length, 30)
  assert.ok(!studentDeck(reload.deck).sources)
  assert.ok(!JSON.stringify(studentDeck(reload.deck)).includes('"override"'))
})
test("switching implementations changes the trace and invalidates only dependent snapshots", () => {
  const { deck } = prepare(start())
  const p = deck.sources[0]
  const [a, b] = p.solutions.map((s) => derive(p, s, "trace"))
  assert.notDeepEqual(a.parts[0].rows, b.parts[0].rows)
  deck.quiz.push(a, b)
  p.solutions[1].steps[0].code = "int count = 1;"
  assert.ok(!dependency(deck, a).stale)
  assert.ok(dependency(deck, b).stale)
  assert.equal(issues(deck).length, 1)
  assert.throws(() => readDraft(JSON.stringify(deck)), /changed solution/)
})
test("v2 data remains editable, identities survive reordering and copied items are new", () => {
  const v2 = backup(start())
  v2.version = 2
  const draft = prepare(parseBank(JSON.stringify(v2)))
  const item = draft.deck.quiz[0],
    copy = duplicate(item)
  const revision = item.rev,
    ids = item.parts[0].optionIds
  draft.deck.pre.push(copy)
  draft.deck.quiz.reverse()
  prepare(draft)
  assert.equal(item.rev, revision)
  assert.notEqual(item.id, copy.id)
  assert.notDeepEqual(copy.parts[0].optionIds, ids)
  item.prompt += " Extra"
  prepare(draft)
  assert.notEqual(item.rev, revision)
  assert.deepEqual(ids, item.parts[0].optionIds)
  draft.deck.sources[0].solutions[0].events[0].line = "invalid"
  assert.throws(() => parseBank(JSON.stringify(backup(draft))), /sources/)
})
test("the smallest test suite has exactly two valid solutions across all 32 responses", () => {
  const p = fresh("tests").parts[0]
  const sets = Array.from({ length: 32 }, (_, n) => [0, 1, 2, 3, 4].filter((i) => n & (1 << i)))
  assert.deepEqual(
    sets.filter((v) => correct(p, v)),
    [[1], [4]],
  )
  assert.equal(sets.filter((v) => correct({ ...p, minimum: false }, v)).length, 24)
})
test("literal console output, explicit empty answers and numeric tolerances", () => {
  const p = { kind: "typed", check: "output", answer: "A\nB " }
  assert.equal(correct(p, "a b"), false)
  assert.equal(correct(p, "A\r\nB "), true)
  assert.equal(correct({ ...p, check: "normalized" }, "a b"), true)
  assert.equal(correct({ ...p, answer: "", noOutput: true }, ""), true)
  assert.equal(ready(p, undefined), false)
  assert.equal(correct({ ...p, answer: "3", check: "number", tolerance: 0.01 }, "3.01"), true)
  assert.equal(correct({ ...p, answer: "3", check: "number", tolerance: 0.01 }, "3.02"), false)
  assert.equal(correct({ ...p, answer: "3", check: "number" }, "0x03"), false)
  const lines = { kind: "lines", label: "Pick violations", allowNone: true, answer: [] }
  assert.ok(correct(lines, []))
  assert.ok(!ready(lines, undefined))
  assert.equal(problem({ ...fresh("lines"), parts: [lines] }), "")
})
test("partial orders and alternate orders require a valid permutation", () => {
  const rows = (ids) => ids.map((id) => ({ id, depth: 0 }))
  const p = { kind: "order", words: ["First", "Independent", "Last"], precedence: "1<3, 2<3" }
  assert.ok(correct(p, rows([1, 0, 2])))
  assert.ok(!correct(p, rows([1, 2, 0])))
  assert.ok(!correct(p, rows([1, 1, 2])))
  assert.ok(correct({ ...p, precedence: "", alternatives: "2 1 3" }, rows([1, 0, 2])))
})
test("a state leak warns and a partial answer lost on edit blocks use", () => {
  const draft = prepare(start()),
    q = fresh("solution")
  q.parts[0].hidden = ["1.after"]
  assert.ok(warnings(q, draft.deck).length)
  const r = fresh("proof")
  updateProgram(r, r.code.replace("color.Length", "color"))
  assert.ok(r.parts[1].answer.length)
  assert.match(issue(r).message, /confirm/)
  const p = fresh("table").parts[0]
  p.rows[0][1] = "Unassigned"
  p.blanks = ["0.0"]
  assert.ok(!correct(p, { "0.0": "Null" }))
  assert.ok(!correct(p, { "0.0": "Out of scope" }))
})
test("preferences, self reports and exploration do not become mastery signals", () => {
  for (const k of ["prefer", "self", "task"]) {
    const q = fresh(k),
      entry = { values: q.parts.map(answer), rating: "Got it" }
    assert.equal(attempt(q, entry).scored, false)
    assert.equal(evidence(q, entry, "quiz", 0).parts[0].correct, undefined)
  }
  const q = fresh("choice"),
    entry = { values: [0], confidence: "Sure" }
  const a = evidence(q, entry, "quiz", 0),
    b = evidence({ ...q, code: "Different context" }, entry, "quiz", 1)
  assert.equal(recurring([a, a]).length, 0)
  assert.equal(recurring([a, b]).length, 1)
  assert.equal(evidence({ ...q, mode: "explore" }, entry, "quiz", 0).parts[0].correct, undefined)
})
test("Bases views and flat index notes are parseable YAML and exclude keys", () => {
  const { deck } = prepare(start())
  const files = notes(deck)
  assert.deepEqual(files, notes(readDraft().deck), "the same source must reproduce the index")
  assert.equal(load(files.get("FunCS coverage.base")).views.length, 2)
  for (const [name, doc] of files)
    if (name.endsWith(".md")) {
      const header = load(doc.split("---\n")[1])
      assert.ok(header.studio_id)
      assert.ok(!header.answer)
    }
  assert.ok(coverage(deck).some((r) => r.name === "String length" && r.quiz && r.pre))
})

test("every practice task can be saved, with incomplete checks blocking only publication", () => {
  const bundle = buildSync({
    entryPoints: [fileURLToPath(new URL("practice.jsx", import.meta.url))],
    bundle: true,
    write: false,
    format: "iife",
    globalName: "practice",
  }).outputFiles[0].text
  const { practiceCopy } = runInNewContext(bundle + "\npractice")
  const draft = start()
  for (const p of problems.filter((p) => !p.removed)) {
    const q = practiceCopy(p, true)
    assert.equal(q.target, p.primary || p.plans[0])
    assert.ok(!q.support.split(", ").includes(q.target))
    assert.equal(q.parts[0].cases, p.extraChecks || "")
    if (p.extraChecks) assert.equal(issue(q), undefined, p.id)
    else assert.match(issue(q).message, /held-back case/, p.id)
    if (p.requires?.length) assert.ok(q.context.trim(), p.id)
    draft.deck.quiz.push(q)
  }
  const saved = backup(prepare(draft))
  assert.deepEqual(
    backup(prepare(parseBank(JSON.stringify(saved)))),
    JSON.parse(JSON.stringify(saved)),
  )
})

test("cue rationale stays in the author file and applies to one revision", () => {
  const draft = prepare(start())
  const q = draft.deck.quiz[0]
  q.override = q.rev
  q.cueReason = "Compare the same expression in two contexts."
  prepare(draft)
  assert.equal(q.override, q.rev)
  assert.equal(studentDeck(draft.deck).quiz[0].cueReason, undefined)
  assert.equal(duplicate(q).cueReason, undefined)
  q.prompt += " Explain."
  prepare(draft)
  assert.notEqual(q.override, q.rev)
})
