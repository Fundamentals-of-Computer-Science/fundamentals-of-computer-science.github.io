// A text answer is literal unless the author explicitly relaxes the comparison.
const literal = (s) => String(s).replace(/\r\n?/g, "\n")
const decimal = (s) =>
  /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?$/.test(String(s).trim()) && Number.isFinite(+s)
export function matches(p, a, v) {
  if (p.check === "normalized") {
    const fold = (s) => literal(s).toLowerCase().trim().replace(/\s+/g, " ")
    return fold(v) === fold(a)
  }
  if (p.check === "number")
    return (
      decimal(a) &&
      decimal(v) &&
      Math.abs(+a - +v) <=
        (p.tolerance ?? 0) +
          Number.EPSILON * Math.max(Math.abs(+a), Math.abs(+v)) * (p.tolerance > 0 ? 1 : 0)
    )
  return literal(v) === literal(a)
}
export const states = ["Value", "Not yet declared", "Unassigned", "Null", "Out of scope"]
export function sameCell(a, v) {
  if (states.slice(1).includes(a))
    return String(v).trim().replace(/\s+/g, " ").toLowerCase() === a.toLowerCase()
  return literal(a) === literal(v)
}
// Dynamic programming over covered targets. Keep one witness per subset.
// Studio bounds the number of targets when asking for the minimum.
export function cover(p) {
  const useful = p.tests.flatMap((t, i) => (t.slice(1).some(Boolean) ? [i] : []))
  if (!p.minimum || p.bugs.length > 16) return useful
  const best = new Map([[0, []]])
  for (const i of useful) {
    const mask = p.tests[i].slice(1).reduce((bits, b, j) => bits | (b ? 1 << j : 0), 0)
    for (const [bits, path] of best) {
      const key = bits | mask
      if (!best.has(key) || best.get(key).length > path.length + 1) best.set(key, [...path, i])
    }
  }
  return best.get((1 << p.bugs.length) - 1) || []
}
export function ordering(p, v) {
  if (
    new Set(v.map((r) => r.id)).size !== p.words.length ||
    v.some((r) => !Number.isInteger(r.id) || r.id < 0 || r.id >= p.words.length)
  )
    return false
  const ids = v.map((r) => r.id + 1)
  if (p.precedence?.trim())
    return (
      v.every((r) => r.depth === 0) &&
      p.precedence.split(",").every((edge) => {
        const [a, b] = edge.split("<").map(Number)
        return ids.indexOf(a) < ids.indexOf(b)
      })
    )
  if (
    !p.nest &&
    p.alternatives?.trim() &&
    v.every((r) => r.depth === 0) &&
    p.alternatives
      .trim()
      .split(/\n/)
      .some((row) => row.trim().split(/\s+/).map(Number).join() === ids.join())
  )
    return true
  return v.every((r, i) => p.words[r.id] === p.words[i] && r.depth === (p.nest ? p.depths[i] : 0))
}
export function policyError(p) {
  if (p.kind === "typed") {
    if (p.check != null && !["literal", "normalized", "number", "output"].includes(p.check))
      return "Choose a grading policy."
    if (
      p.check === "number" &&
      (!decimal(p.answer) || !Number.isFinite(p.tolerance ?? 0) || (p.tolerance ?? 0) < 0)
    )
      return "Enter a numeric answer and nonnegative tolerance."
    if (p.noOutput && (p.answer !== "" || p.check !== "output"))
      return "Clear the answer for no output."
  }
  if (p.kind === "order") {
    if (p.nest && (p.alternatives?.trim() || p.precedence?.trim()))
      return "Clear alternate orders before nesting."
    if (p.precedence?.trim() && p.alternatives?.trim())
      return "Use either alternate orders or precedence."
    if (
      p.precedence?.trim() &&
      p.precedence.split(",").some((s) => {
        const [a, b] = s.split("<").map(Number)
        return !/^\s*\d+\s*<\s*\d+\s*$/.test(s) || a < 1 || a >= b || b > p.words.length
      })
    )
      return "Use forward pairs from your model order, such as 1<3, 2<3."
    if (
      p.alternatives?.trim() &&
      p.alternatives
        .trim()
        .split(/\n/)
        .some((s) => {
          const row = s.trim().split(/\s+/).map(Number)
          return (
            row.length !== p.words.length ||
            new Set(row).size !== row.length ||
            row.some((i) => !Number.isInteger(i) || i < 1 || i > row.length)
          )
        })
    )
      return "List each step number once per alternative."
  }
  if (p.kind === "tests" && p.minimum && p.bugs.length > 16)
    return "Use at most 16 targets for minimum coverage."
  if (p.kind === "tests" && new Set(p.tests.map((t) => t[0].trim())).size !== p.tests.length)
    return "Give each test a distinct name."
  if (p.kind === "input" && p.domain === "exhaustive" && !p.domainNote?.trim())
    return "Describe the complete finite domain."
  if (p.stale) return "Check the key after the source edit and confirm it."
  return ""
}
export const modeOf = (q, stage) => q.mode || (stage === "pre" ? "practice" : "check")
export const assistance = (p) =>
  p.assistance ||
  (["choice", "commit", "compare", "multi", "input", "memory", "lines", "token", "tests"].includes(
    p.kind,
  )
    ? "Recognition"
    : ["self", "typed", "task", "table"].includes(p.kind)
      ? "Unaided"
      : "Constrained")

export const labelFor = (q) => q.target || q.tags?.Plan || "Unassigned"
export const revision = (x) => {
  const text = JSON.stringify(x)
  let hash = 2166136261
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619)
  return (hash >>> 0).toString(36)
}
