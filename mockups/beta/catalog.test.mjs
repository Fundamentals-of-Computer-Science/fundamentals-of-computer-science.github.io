import { test } from "node:test"
import assert from "node:assert/strict"
import { runInNewContext } from "node:vm"
import { catalog, read, release, source } from "./catalog.mjs"

const { problems, course, taxonomy } = catalog()
const planner = new Function(read("../practice/schedule.js") + "; return practicePlanner")()
const legacy = (k) => JSON.parse(read("../../content/beta/practice/data/" + k + ".json"))
const live = problems.filter((p) => !p.removed)
const byId = new Map(live.map((p) => [p.id, p]))

test("Each active problem has one source stack, including alternate versions", () => {
  const ids = course.stacks.flatMap((s) => s.ids)
  assert.equal(byId.size, live.length)
  assert.deepEqual(ids.sort(), [...byId.keys()].sort())
  assert.equal(new Set(course.stacks.map((s) => s.id)).size, course.stacks.length)
  for (const stack of course.stacks) {
    assert.ok(stack.ids.length)
    for (const id of stack.ids) assert.equal(byId.get(id).stack, stack.id)
  }
})
test("The lesson and Workbench resolve the exact same authored exercises", () => {
  const window = {}
  runInNewContext(source("flow-ch0-1-program-tour.jsx"), { window })
  const xs = Object.values(window).find((x) => x?.flow?.exercises).flow.exercises.problems
  const stack = course.stacks.find((s) => s.id === "c0-1")
  assert.ok(stack)
  assert.equal(course.lessons[stack.id].flow.exercises.problems, undefined)
  assert.deepEqual(
    stack.ids.map((id) => structuredClone(byId.get(id).exercise)),
    structuredClone(xs),
  )
  assert.deepEqual(
    stack.ids,
    Array.from(xs, (x) => "exercise-c0-1-" + x.n),
  )
})
test("Both the chapter and the lesson release gates are required", () => {
  for (const [chapter, lesson, available] of [
    [false, true, false],
    [true, false, false],
    [true, true, true],
  ]) {
    const manifest = structuredClone(release)
    const ch = manifest.chapters.find((c) => c.id === "ch1")
    ch.releaseStatus = chapter ? "released" : "coming-soon"
    ch.lessons[0].releaseStatus = lesson ? "released" : "coming-soon"
    const bank = catalog(manifest)
    assert.equal(!!bank.course.lessons["c1-1"], available)
    assert.equal(
      bank.course.stacks.some((s) => s.id === "c1-1"),
      available,
    )
    assert.equal(
      bank.problems.some((p) => p.stack === "c1-1"),
      available,
    )
    assert.equal(bank.taxonomy.leafOrder.includes("lesson-c1-1"), available)
  }
})
test("Published method, topic and section indices and FC1 review data are preserved", () => {
  const original = legacy("problems")
  const tax = legacy("taxonomy")
  assert.deepEqual(
    problems.slice(0, original.length).map(({ stack, ...p }) => p),
    original,
  )
  for (const k of ["leafOrder", "sections"])
    assert.deepEqual(taxonomy[k].slice(0, tax[k].length), tax[k])
  const old = planner(tax, original)
  const state = { ...old.empty(), upTo: tax.sections.length - 1 }
  old.record(state, { idx: original.length - 1, rating: "OK" })
  const shared = planner(taxonomy, problems)
  assert.deepEqual(shared.decode(old.encode(state)), state)
})
test("Interleaving, alternate versions and follow-ups stay inside each stack", () => {
  const plan = planner(taxonomy, problems)
  for (const s of course.stacks) {
    const pool = s.ids.map((id) => byId.get(id))
    const all = plan.choose(pool, Infinity, plan.empty())
    assert.deepEqual(new Set(all.map((p) => p.base)), new Set(pool.map((p) => p.base)))
    assert.equal(all.length, new Set(pool.map((p) => p.base)).size)
    assert.ok(all.every((p) => p.stack === s.id))
    for (const rating of ["Hard", "Easy", "Not yet"]) {
      const next = plan.followup(all.slice(0, 1), 0, pool, { rating, why: 2 }, 0)
      if (next)
        assert.ok(
          [next.next, ...next.fillers].every((p) => p.stack === s.id && p.base !== all[0].base),
        )
    }
  }
})

// Exercise the link and persistence adapters without a DOM or local storage.
function siteFor(rows) {
  const window = { bank: { course, problems: rows } }
  runInNewContext(read("site.js"), {
    window,
    document: { addEventListener() {} },
    location: { protocol: "file:" },
    screen: "bank",
    atob,
    btoa,
    sizeOf: (list) => new Set(list.map((p) => p.base)).size,
  })
  return window.betaSite
}
test("Stable stack codes preserve explicit versions, membership and starting count after reindexing", () => {
  const sender = siteFor(problems)
  const reordered = problems
    .slice()
    .reverse()
    .map((p, index) => ({ ...p, index }))
  const receiver = siteFor(reordered)
  for (const stack of course.stacks) {
    const rows = stack.ids.map((id) => byId.get(id))
    const n = new Set(rows.map((p) => p.base)).size
    assert.equal(sender.stackCode(rows, n), "STACK." + stack.id)
    for (const link of ["STACK." + stack.id, "https://example.org/beta/#stack/" + stack.id]) {
      const [count, indices] = receiver.decodeStack(link)
      assert.equal(count, n)
      assert.deepEqual(
        Array.from(indices, (i) => reordered[i].id),
        stack.ids,
      )
    }
  }
  const picks = [live.find((p) => p.isVariant), live.find((p) => p.exercise)]
  const code = sender.stackCode(picks, 1)
  const [n, indices] = receiver.decodeStack("https://example.org/beta/#stack/" + code)
  assert.equal(n, 1)
  assert.deepEqual(
    Array.from(indices, (i) => reordered[i].id),
    picks.map((p) => p.id),
  )
  for (const invalid of [
    [1, ["unknown"]],
    [1, [picks[0].id, picks[0].id]],
    [2, [picks[0].id]],
    [0, []],
  ])
    assert.throws(() => receiver.decodeStack("STACK." + btoa(JSON.stringify(invalid))))
})
test("Local attempts follow problem IDs when a build changes positions", () => {
  const sender = siteFor(problems)
  const reordered = problems
    .slice()
    .reverse()
    .map((p, index) => ({ ...p, index }))
  const receiver = siteFor(reordered)
  const exercise = live.find((p) => p.exercise)
  const idx = reordered.find((p) => p.id === exercise.id).index
  const roundtrip = (key, data) =>
    structuredClone(
      receiver.readProgress(key, JSON.parse(JSON.stringify(sender.storeProgress(key, data)))),
    )
  const log = roundtrip("progress", [{ answers: [{ idx: exercise.index, rating: "OK" }] }])
  assert.equal(log[0].answers[0].idx, idx)
  assert.deepEqual(roundtrip("schedule", { seen: { [exercise.index]: { d: 20, r: 0 } } }), {
    seen: { [idx]: { d: 20, r: 0 } },
  })
})
