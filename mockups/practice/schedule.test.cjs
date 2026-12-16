// Run with node --test mockups/practice/schedule.test.cjs.
// PRACTICE_SOURCE can point to a copy from the deployed revision.
const { test } = require("node:test")
const assert = require("node:assert/strict")
const { readFileSync } = require("node:fs")
const { join } = require("node:path")
const dir = join(__dirname, "../../content/beta/practice")
const bank = Object.fromEntries(
  ["taxonomy", "problems", "tools", "signatures"].map((k) => [
    k,
    require(join(dir, "data", k + ".json")),
  ]),
)
const P = bank.problems.filter((p) => !p.removed)
const planner = new Function(
  readFileSync(join(__dirname, "schedule.js"), "utf8") + ";return practicePlanner",
)()(bank.taxonomy, bank.problems)
// Exercise the real view model without mounting its template or writing to storage.
const source = readFileSync(process.env.PRACTICE_SOURCE || join(dir, "practice.js"), "utf8")
const Practice = new Function(
  "View",
  "window",
  source.split("async function loadBank")[0].replace(/^import .*$/m, "") + ";return Practice",
)(
  class {
    setState(patch) {
      Object.assign(this.state, patch)
    }
  },
  {
    location: { hash: "" },
    localStorage: { getItem: () => null, setItem() {} },
    addEventListener() {},
  },
)
Practice.bank = bank
const day = planner.today()
const indices = (problems) => problems.map((p) => p.index)
const all = Object.fromEntries(bank.taxonomy.leafOrder.map((c) => [c, true]))
function launch(state, n, sel = all, combine = true) {
  const app = new Practice()
  Object.assign(app.state, structuredClone(state), { count: n, sel, combine, review: true })
  app.renderVals().start()
  return app
}
test("the published order is preserved across scopes, histories and counts", () => {
  const log = planner.empty()
  for (const [i, p] of P.entries()) {
    if (i % 4 === 1)
      planner.record(
        log,
        { idx: p.index, rating: ["Easy", "OK", "Hard", "Not yet"][(i % 7) % 4], why: i % 3 },
        day - (i % 15),
      )
  }
  const codes = bank.taxonomy.leafOrder
  for (const state of [planner.empty(), log]) {
    for (const sel of [
      all,
      Practice.data().coveredSet(12),
      { [codes[0]]: true },
      Object.fromEntries(codes.filter((_, i) => i % 3 === 1).map((c) => [c, true])),
    ]) {
      for (const combine of [true, false])
        for (const n of [1, 2, 4, 7, 15, 16]) {
          const candidates = P.filter(
            (p) => p.plans.every((c) => sel[c]) && (combine || p.kind !== "composite"),
          )
          const chosen = planner.choose(candidates.reverse(), n >= 16 ? Infinity : n, state)
          assert.deepEqual(indices(chosen), launch(state, n, sel, combine).state.frozen || [])
          assert.equal(new Set(chosen.map((p) => p.base)).size, chosen.length)
        }
    }
  }
})
test("ratings, adaptive additions, spacing and FC1 codes match the published model", () => {
  for (const n of [1, 2, 5, 16])
    for (const rating of ["Easy", "OK", "Hard", "Not yet"])
      for (const reason of [0, 1, 2, 3]) {
        const state = planner.empty()
        const app = launch(state, n)
        const session = planner.choose(P, n === 16 ? Infinity : n, state)
        const answer = { idx: session[0].index, rating }
        const v = app.renderVals()
        if (rating === "Easy") v.rateEasy()
        else if (rating === "OK") v.rateOk()
        else {
          answer.why = reason
          if (rating === "Hard") v.rateHard()
          else v.notYet()
          app.renderVals().whys[reason].pick()
        }
        planner.record(state, answer)
        const extra = planner.followup(session, 0, P, answer, 0)
        if (extra) {
          session.push(...extra.fillers)
          session.splice(extra.at, 0, extra.next)
        }
        assert.deepEqual(indices(session), app.state.frozen)
        assert.deepEqual(state.prog, app.state.prog)
        assert.deepEqual(state.seen, app.state.seen)
        const data = { ...state, upTo: 12 }
        const code = planner.encode(data)
        assert.equal(code, Practice.data().encode(data))
        assert.deepEqual(planner.decode(code), data)
        assert.equal(planner.decode(code.slice(0, -3)), null)
      }
})
test("a topic advances only once per day and returns after its interval", () => {
  const state = planner.empty(),
    p = P[0],
    code = p.plans[0]
  const easy = { idx: p.index, rating: "Easy" }
  planner.record(state, easy, 10)
  planner.record(state, easy, 10)
  assert.equal(state.prog[code].b, 2)
  assert.equal(planner.status(state.prog, code, 12), "later")
  assert.equal(planner.status(state.prog, code, 13), "ready")
  planner.record(state, easy, 13)
  assert.equal(state.prog[code].b, 4)
  planner.record(state, { idx: p.index, rating: "Not yet", why: 2 }, 14)
  assert.deepEqual(state.prog[code], { b: 0, d: 14, f: 4 })
})
test("explicit pools, including version choices, constrain every adaptive addition", () => {
  const pool = P.filter((p, j) => j % 2 === 0 && j < 190)
  const queue = planner.choose(pool, 1, planner.empty())
  let added = 0
  for (let i = 0; i < queue.length; i++) {
    const extra = planner.followup(queue, i, pool, { rating: "Hard", why: 2 }, added)
    if (!extra) continue
    added++
    queue.push(...extra.fillers)
    queue.splice(extra.at, 0, extra.next)
  }
  assert.equal(added, 4)
  assert.equal(new Set(queue.map((p) => p.base)).size, queue.length)
  assert.ok(queue.every((p) => pool.includes(p)))
  assert.equal(planner.followup(queue, 0, queue, { rating: "Easy" }, 0), null)
})

test("an appended 81st plan cannot absorb the first tool from a v1 link", () => {
  const original = Practice.data()
  const v1 = original.encodeSet({ 1.1: true }, 4, false, { if: true })
  const extended = structuredClone(bank)
  extended.taxonomy.leafOrder.push("added")
  Practice.bank = extended
  Practice._d = null
  try {
    const updated = Practice.data()
    assert.deepEqual(updated.decodeSet(v1), original.decodeSet(v1))
    const v2 = updated.encodeSet({ 1.1: true, added: true }, 3, true, { if: true })
    assert.deepEqual(updated.decodeSet(v2), {
      sel: { 1.1: true, added: true },
      count: 3,
      combine: true,
      tools: { if: true },
    })
    assert.equal(updated.decodeSet(v2.slice(0, -2)), null)
  } finally {
    Practice.bank = bank
    Practice._d = original
  }
})
test("composites record exposure without advancing every supporting plan", () => {
  const p = P.find((p) => p.id === "P1"),
    state = planner.empty()
  planner.record(state, { idx: p.index, rating: "Easy" }, day)
  assert.deepEqual(Object.keys(state.prog), [p.plans[0]])
  assert.ok(state.seen[p.index])
})
test("mutation checks survive compilation and loops cannot match loop-free tasks", () => {
  const app = new Practice()
  Object.assign(app.state, { sel: all, tools: { for: true }, count: 16, combine: true })
  app.renderVals().start()
  for (const id of ["17.2-C", "17.4-A", "17.4-C"]) {
    const p = P.find((p) => p.id === id)
    assert.ok(p.forbid.includes("for"))
    assert.ok(!app.state.frozen.includes(p.index))
  }
  for (const id of ["3.1-A", "N3"])
    assert.match(P.find((p) => p.id === id).extraChecks, /input stays/)
})
