import colors from "./wada.json" with { type: "json" }

export { colors }
export const roles = ["Accent", "Highlight", "Console", "Page"]
export const plates = []
for (const [id, color] of colors.entries()) {
  for (const no of color.plates) {
    const entry = (plates[no - 1] ??= { no, ids: [] })
    entry.ids.push(id)
  }
}

export const initial = { ids: [...plates[165].ids], pins: [false, false, false], target: 0 }
export function plateFor(ids) {
  return plates.find((p) => p.ids.length === ids.length && p.ids.every((id) => ids.includes(id)))
}
export function valid(s) {
  return (
    Array.isArray(s?.ids) &&
    !!plateFor(s.ids) &&
    Array.isArray(s.pins) &&
    s.pins.length === s.ids.length &&
    s.pins.every((x) => typeof x === "boolean") &&
    Number.isInteger(s.target) &&
    (s.pins.every(Boolean)
      ? s.target === -1
      : s.target >= 0 && s.target < s.ids.length && !s.pins[s.target])
  )
}

// A single plate has to contain the whole selection, even if every pair would work separately.
export function matches(s, size = s.ids.length) {
  if (s.pins.slice(size).some(Boolean)) return []
  const fixed = s.ids.filter((_, i) => s.pins[i])
  return plates.filter((p) => p.ids.length === size && fixed.every((id) => p.ids.includes(id)))
}
export function candidates(s) {
  const options = new Map()
  for (const p of matches(s)) {
    for (const id of p.ids) {
      if (s.pins[s.ids.indexOf(id)]) continue
      if (!options.has(id)) options.set(id, [])
      options.get(id).push(p)
    }
  }
  return [...options].map(([id, sets]) => ({ id, sets })).sort((a, b) => a.id - b.id)
}
function nextOpen(pins, start) {
  for (let n = 0; n < pins.length; n++) {
    const i = (start + n) % pins.length
    if (!pins[i]) return i
  }
  return -1
}
export function togglePin(s, i) {
  const pins = s.pins.map((x, k) => (k === i ? !x : x))
  return { ...s, pins, target: pins[i] ? nextOpen(pins, s.target) : i }
}
export const unlock = (ids) => ({ ids, pins: ids.map(() => false), target: 0 })

// Keep pinned roles in position. Preserve existing suggestions when a swatch is picked.
export function arrange(s, plate, chosen) {
  if (!plate) return s
  const pins = plate.ids.map((_, i) => !!s.pins[i])
  const ids = pins.map((pin, i) => (pin ? s.ids[i] : null))
  if (chosen !== undefined) {
    ids[s.target] = chosen
    pins[s.target] = true
  }
  const remaining = new Set(plate.ids.filter((id) => !ids.includes(id)))
  for (let i = 0; i < ids.length; i++) {
    if (ids[i] == null && remaining.delete(s.ids[i])) ids[i] = s.ids[i]
  }
  const fill = [...remaining]
  return {
    ids: ids.map((id) => id ?? fill.shift()),
    pins,
    target: nextOpen(pins, chosen === undefined ? Math.max(0, s.target) : s.target + 1),
  }
}
export function choose(s, option) {
  const same = option.sets.find((p) => p.ids.every((id) => s.ids.includes(id)))
  return arrange(s, same ?? option.sets[0], option.id)
}
export function rotate(s) {
  const free = s.ids.filter((_, i) => !s.pins[i])
  if (free.length < 2) return s
  free.push(free.shift())
  return { ...s, ids: s.ids.map((id, i) => (s.pins[i] ? id : free.shift())) }
}
export function shuffle(s, random = Math.random) {
  const alternatives = matches(s).filter((p) => !p.ids.every((id) => s.ids.includes(id)))
  if (!alternatives.length) return rotate(s)
  const plate = alternatives[Math.floor(random() * alternatives.length)]
  const free = plate.ids.filter((id) => !s.pins[s.ids.indexOf(id)])
  return {
    ...s,
    ids: s.ids.map((id, i) =>
      s.pins[i] ? id : free.splice(Math.floor(random() * free.length), 1)[0],
    ),
  }
}
