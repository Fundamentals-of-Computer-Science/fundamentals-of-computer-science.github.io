import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { transform } from "lightningcss"
import {
  choices,
  closest,
  families,
  initialType,
  sets,
  shuffleType,
  typeCSS,
  typeMatches,
  typeSet,
  validType,
} from "./type.mjs"

test("the font collection covers every suggested role, with distinct licensed faces", () => {
  assert.equal(new Set(families.map((font) => font.name)).size, families.length)
  assert.equal(new Set(sets.map((set) => set.ids.join())).size, sets.length)
  for (const family of families) {
    assert.ok(family.credit)
    assert.ok(
      sets.some((set) => set.ids.includes(family.name)),
      family.name,
    )
    for (const file of Object.values(family.files)) {
      const bytes = readFileSync(new URL("fonts/" + file, import.meta.url))
      assert.equal(bytes.readUInt32BE(), 0x10000)
      assert.ok(bytes.includes(Buffer.from("Open Font License", "utf16le").swap16()), file)
    }
  }
  for (const set of sets) {
    assert.ok(validType({ ...initialType, ids: set.ids }))
    assert.equal(families.find((f) => f.name === set.ids[2]).kind, "mono")
    if (set.basis.startsWith("Published")) assert.match(set.url, /^https:/)
  }
})

test("guided choices always complete a full set while preserving locks", () => {
  for (const { ids } of sets)
    for (let mask = 0; mask < 8; mask++) {
      const state = { ...initialType, ids, pins: ids.map((_, i) => Boolean(mask & (1 << i))) }
      const possible = typeMatches(state)
      const check = (next) => {
        assert.ok(typeSet(next))
        state.pins.forEach((pin, i) => {
          if (pin) assert.equal(next[i], ids[i])
        })
      }
      const shuffled = shuffleType(state)
      check(shuffled)
      if (possible.length > 1) assert.notDeepEqual(shuffled, ids)
      for (let i = 0; i < 3; i++) {
        const available = choices(state, i)
        assert.equal(
          available.length,
          state.pins[i] ? 0 : new Set(possible.map((s) => s.ids[i])).size,
        )
        for (const item of available) {
          check(item.ids)
          assert.equal(item.ids[i], item.name)
        }
      }
    }
})

test("free mix accepts every role assignment, and guided mode respects incompatible locks", () => {
  const state = { ...initialType, guided: false }
  for (let target = 0; target < 3; target++) {
    assert.equal(choices(state, target).length, families.length)
    for (const option of choices(state, target)) {
      const expected = state.ids.slice()
      expected[target] = option.name
      assert.deepEqual(option.ids, expected)
    }
  }
  const locked = { ...state, ids: ["Lora", "Inter", "Bitter"], pins: [true, false, true] }
  const shuffled = shuffleType(locked)
  assert.equal(shuffled[2], "Bitter")
  assert.equal(shuffled[0], "Lora")
  assert.notEqual(shuffled[1], "Inter")
  assert.equal(closest(locked, typeMatches(locked)), null)
  assert.equal(validType({ ...locked, guided: true }), false)
  assert.equal(validType({ ...locked, ids: ["Unloaded face", "Inter", "Bitter"] }), false)
})

test("portable type variables, standalone mapping and FunCS CSS are separate", () => {
  const css = typeCSS(initialType.ids)
  const generic = typeCSS(initialType.ids, { funcs: false })
  const portable = typeCSS(initialType.ids, { portable: true })
  assert.match(css, /--bk-mono: var\(--type-code\)/)
  assert.match(generic, /font-family: var\(--type-heading\)/)
  assert.doesNotMatch(generic, /--bk-|x-example/)
  assert.doesNotMatch(portable, /font-family:|body \{/)
  for (const text of [css, generic, portable]) {
    assert.match(text, /--type-body: "DM Sans"/)
    assert.deepEqual(transform({ filename: "type.css", code: Buffer.from(text) }).warnings, [])
  }
})

test("the approved type sheet matches the guided FunCS default", () => {
  assert.ok(typeSet(initialType.ids))
  const css = readFileSync(new URL("../beta/type.css", import.meta.url), "utf8")
  const compact = (s) =>
    transform({ filename: "type.css", code: Buffer.from(s), minify: true }).code.toString()
  assert.equal(compact(css), compact(typeCSS(initialType.ids, { funcs: true })))
})
