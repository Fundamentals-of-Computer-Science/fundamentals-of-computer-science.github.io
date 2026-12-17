import { test } from "node:test"
import assert from "node:assert/strict"
import {
  arrange,
  candidates,
  choose,
  colors,
  initial,
  matches,
  plateFor,
  plates,
  rotate,
  shuffle,
  togglePin,
  unlock,
  valid,
} from "./model.mjs"
import { contrast, theme, themeCSS } from "./theme.mjs"

test("the dictionary contains 159 colors and 348 unique pairs, trios and quartets", () => {
  assert.equal(new Set(colors.map((c) => c.hex)).size, 159)
  assert.equal(new Set(plates.map((p) => p.ids.join())).size, 348)
  assert.deepEqual(
    [2, 3, 4].map((n) => plates.filter((p) => p.ids.length === n).length),
    [120, 120, 108],
  )
  for (const [i, p] of plates.entries()) {
    assert.equal(p.no, i + 1)
    assert.equal(p.ids.length, new Set(p.ids).size)
    assert.ok(valid(unlock(p.ids)))
  }
})
test("a first pick filters every later pick through the same combination", () => {
  const pick = (s, name) =>
    choose(
      s,
      candidates(s).find((c) => colors[c.id].name === name),
    )
  const pink = pick(initial, "Grenadine Pink")
  assert.deepEqual(
    matches(pink).map((p) => p.no),
    [166, 193, 201, 230],
  )
  const yellow = pick(pink, "Naples Yellow")
  assert.deepEqual(
    candidates(yellow).map((o) => colors[o.id].name),
    ["Light Porcelain Green", "Deep Slate Green"],
  )
  const next = shuffle(yellow)
  assert.deepEqual(next.ids.slice(0, 2), initial.ids.slice(0, 2))
  assert.equal(plateFor(next.ids).no, 193)
  const complete = pick(next, "Deep Slate Green")
  assert.equal(complete.target, -1)
  assert.equal(shuffle(complete), complete)
  assert.deepEqual(candidates(complete), [])
  assert.equal(togglePin(complete, 1).target, 1)
  assert.deepEqual(matches(complete, 2), [])
})
test("every lock pattern retains pinned roles through suggestions, rotation, shuffling and resizing", () => {
  for (const { ids } of plates) {
    for (let mask = 0; mask < 2 ** ids.length; mask++) {
      const pins = ids.map((_, i) => Boolean(mask & (1 << i)))
      const s = { ids, pins, target: pins.indexOf(false) }
      const check = (next) => {
        assert.ok(valid(next))
        pins.forEach((p, i) => {
          if (p) {
            assert.equal(next.pins[i], true)
            assert.equal(next.ids[i], ids[i])
          }
        })
      }
      const options = candidates(s)
      const expected = colors.flatMap((c, id) =>
        !pins[ids.indexOf(id)] &&
        c.plates.some((no) => {
          const set = plates[no - 1].ids
          return (
            set.length === ids.length && pins.every((fixed, i) => !fixed || set.includes(ids[i]))
          )
        })
          ? [id]
          : [],
      )
      assert.deepEqual(
        options.map((o) => o.id),
        expected,
      )
      for (const choice of options) {
        const next = choose(s, choice)
        assert.equal(next.ids[s.target], choice.id)
        assert.equal(next.pins[s.target], true)
        check(next)
      }
      check(rotate(s))
      const random = shuffle(s, () => 0.72)
      check(random)
      if (matches(s).length > 1 || pins.filter((x) => !x).length > 1)
        assert.notDeepEqual(random.ids, s.ids)
      for (const n of [2, 3, 4]) check(arrange(s, matches(s, n)[0]))
    }
  }
})
test("theme shades keep role colors and readable syntax, including the darker subgoal", () => {
  for (const p of plates)
    for (let i = 0; i < p.ids.length; i++) {
      const ids = [...p.ids.slice(i), ...p.ids.slice(0, i)]
      for (const dark of [false, true]) {
        const v = theme(ids, dark)
        assert.equal(v["palette-accent"], colors[ids[0]].hex)
        assert.equal(v["palette-highlight"], colors[ids[1]].hex)
        if (ids.length > 2) assert.equal(v["palette-console"], colors[ids[2]].hex)
        assert.ok(contrast(v["goal-fill"], "#FFFFFF") > contrast(v.wash, "#FFFFFF"))
        for (const pair of [
          ["on-accent", "palette-accent"],
          ["on-console", "palette-console"],
          ["console-new", "palette-console"],
          ["text", "goal-fill"],
          ["lime", "goal-fill"],
          ["lime", "wash"],
          ["mute", "bg"],
          ...["tok-kw", "tok-name", "tok-call", "amber", "cyan"].flatMap((t) => [
            [t, "wash"],
            [t, "panel"],
          ]),
        ]) {
          assert.ok(contrast(v[pair[0]], v[pair[1]]) >= 4.5, p.no + " " + pair.join(" on "))
        }
      }
    }
  assert.match(themeCSS(initial.ids), /Combination 166/)
})
