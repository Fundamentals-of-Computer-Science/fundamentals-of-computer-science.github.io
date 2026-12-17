import test from "node:test"
import assert from "node:assert/strict"
import { mkdtempSync, writeFileSync, readFileSync, readdirSync, existsSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { frontMatter, courseFrom, courseWarnings, coverage, objectivesOf } from "./course.mjs"
import { readCatalog, moduleText, defaultCatalog } from "./course-sync.mjs"
import { readDraft, items, writeItems, reviewCount } from "./publish.mjs"
import { parseBank } from "./author.mjs"
import { course as bundled } from "./course-data.mjs"

const course = courseFrom([
  frontMatter('---\nid: "AGG"\nrecord: "lesson"\ntitle: "Which value survives the scan?"\n---\n'),
  frontMatter('---\nid: "accumulate.trace"\nrecord: "objective"\nlesson: "[[Which value survives the scan?]]"\nlevel: "trace"\nassessed: true\n---\n'),
  frontMatter('---\nid: "seed.define"\nrecord: "objective"\nlesson: "[[Which value survives the scan?]]"\nassessed: false\n---\n'),
  frontMatter('---\nnumber: 11\nrecord: "problem-kind"\nname: "Predict the output"\n---\n'),
])

test("catalog notes become Studio's lists, with lesson links resolved to lesson IDs", () => {
  assert.deepEqual(course.lessons, [{ id: "AGG", title: "Which value survives the scan?" }])
  assert.equal(course.objectives.find((o) => o.id === "accumulate.trace").lesson, "AGG")
  assert.equal(course.objectives.find((o) => o.id === "seed.define").assessed, false)
  assert.deepEqual(course.problemKinds, [{ id: "11", name: "Predict the output", status: "" }])
  assert.deepEqual(frontMatter("---\nrequires: [[[a.b]], [[c.d]]]\n---").requires, ["a.b", "c.d"])
})

test("the repository catalog syncs into course-data.mjs unchanged", { skip: !existsSync(defaultCatalog) }, () => {
  const fresh = readCatalog()
  assert.equal(moduleText(fresh), readFileSync(new URL("./course-data.mjs", import.meta.url), "utf8"))
  assert.equal(fresh.problemKinds.length, 51)
})

test("empty IDs are allowed; unknown IDs and objectives from another lesson are flagged", () => {
  const q = { parts: [{}] }
  assert.deepEqual(courseWarnings(q, course), [])
  assert.equal(courseWarnings({ ...q, lesson: "NOPE" }, course).length, 1)
  assert.equal(courseWarnings({ ...q, problemKind: "99" }, course).length, 1)
  assert.equal(courseWarnings({ ...q, objective: "x.y" }, course).length, 1)
  const other = courseFrom([...course.lessons.map((l) => ({ ...l, record: "lesson" })), { id: "B", record: "lesson" }])
  other.objectives = course.objectives
  assert.match(courseWarnings({ ...q, lesson: "B", objective: "accumulate.trace" }, other)[0], /belongs to AGG/)
})

test("two-part items name one objective per part, and only quiz items count toward the bar", () => {
  const two = { objective: "accumulate.trace", parts: [{ objective: "accumulate.trace" }, { objective: "seed.define" }] }
  assert.deepEqual(objectivesOf(two), ["accumulate.trace", "seed.define"])
  const deck = {
    pre: [{ lesson: "AGG", objective: "accumulate.trace", parts: [{}] }],
    quiz: [two, { objective: "accumulate.trace", parts: [{}] }],
  }
  assert.deepEqual(coverage(deck, course), [{ objective: "accumulate.trace", lesson: "AGG", quiz: 2, bar: 3 }])
  assert.deepEqual(coverage({ pre: [{ parts: [{}] }], quiz: [] }, course), [])
})

test("drafts keep their IDs, older drafts still open, and only reviewed questions become item notes", () => {
  const draft = readDraft(null)
  const q = draft.deck.quiz.find((x) => !reviewCount(x, draft.deck, bundled))
  q.lesson = "AGG"
  q.objective = "accumulate.trace"
  q.problemKind = "11"
  const saved = JSON.stringify({ version: 3, ...draft, deck: { ...draft.deck, catalog: draft.deck.sources, sources: undefined } })
  const reopened = parseBank(saved)
  assert.ok(Array.isArray(reopened.deck.sources) && !reopened.deck.catalog)
  const files = items(draft.deck, bundled)
  const note = files.get(q.id + ".md")
  assert.match(note, /^generated_by: "studio"$/m)
  assert.match(note, /^objective: "\[\[accumulate\.trace\]\]"$/m)
  const bad = draft.deck.quiz.find((x) => x !== q)
  bad.objective = "missing.objective"
  assert.ok(!items(draft.deck, bundled).has(bad.id + ".md"))

  const dir = mkdtempSync(join(tmpdir(), "items-"))
  writeFileSync(join(dir, q.id + ".md"), "---\nid: mine\n---\nHand-written.\n")
  const { written, kept } = writeItems(dir, files)
  assert.deepEqual(kept, [q.id + ".md"])
  assert.equal(written, files.size - 1)
  assert.equal(readdirSync(dir).length, files.size)
})
