import { matches, cover, ordering, sameCell, policyError } from "./policies.mjs"
export const normalize = (v) =>
  String(v ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase()
export const lines = (code) => code.split("\n")
export const tokens = (text) =>
  text.match(/"(?:\\.|[^"\\])*"|[a-zA-Z_]\w*(?:\.\w+)*|\d+|\s+|==|!=|>=|<=|\+\+|&&|\|\||./g) || []
export const keyAt = (row, col) => row + "." + col
export const indexes = (a) => a.map((_, i) => i)
export function codeKeys(code, kind) {
  return lines(code).flatMap((line, i) =>
    kind === "lines"
      ? line.trim()
        ? [i + 1]
        : []
      : tokens(line).flatMap((word, j) => (word.trim() ? [keyAt(i + 1, j)] : [])),
  )
}
export const hasCode = (p) => ["lines", "token", "labels"].includes(p.kind)
export const changeSet = (items = [], key) =>
  items.includes(key) ? items.filter((x) => x !== key) : [...items, key]
export const seed = (text) =>
  Array.from(text).reduce((n, c) => Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261)
export function permute(list, round) {
  const result = indexes(list)
  let n = seed(JSON.stringify(list) + round)
  for (let i = result.length - 1; i > 0; i--) {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0
    const j = n % (i + 1)
    ;[result[j], result[i]] = [result[i], result[j]]
  }
  if (result.length > 1 && result.every((v, i) => v === i)) result.push(result.shift())
  return result
}
export function fields(solution) {
  const row = (obj, id) =>
    Object.entries(obj)
      .filter(([k]) => k !== "steps" && k !== "id")
      .map(([name, value]) => ({ key: id + "." + name, name, value }))
  return [...row(solution, "main"), ...solution.steps.flatMap((s, i) => row(s, i))]
}
export function fieldPart({ name, value }) {
  if (name === "code")
    return { kind: "tokens", words: tokens(value).filter((t) => t.trim()), extras: [] }
  return { kind: name === "goal" ? "self" : "typed", answer: value }
}
export const masked = (p) => fields(p.solution).filter((f) => p.hidden.includes(f.key))
export const isSelf = (p) =>
  ["self", "task"].includes(p.kind) ||
  (p.kind === "solution" && masked(p).some((f) => f.name === "goal"))
const setEqual = (a, b) => a.length === b.length && b.every((v) => a.includes(v))
export function ready(p, v) {
  if (v == null) return false
  if (p.stale) return false
  switch (p.kind) {
    case "typed":
      return p.check === "output" ? typeof v === "string" : !!normalize(v)
    case "self":
      return !!normalize(v)
    case "task":
      return v === true
    case "commit":
      return !!v.done
    case "lines":
    case "token":
      return v.length > 0 || (p.allowNone && Array.isArray(v))
    case "memory":
    case "tests":
      return v.length > 0
    case "table":
      return p.blanks.every((k) => normalize(v[k]))
    case "labels":
      return p.groups.every((g, i) => g < 0 || v[i] != null)
    case "order":
      return v.length === p.words.length
    case "tokens":
      return v.length > 0
    case "solution":
      return masked(p).every((f) => ready(fieldPart(f), v[f.key]))
    default:
      return true
  }
}
export function answer(p) {
  switch (p.kind) {
    case "order":
      return p.words.map((_, i) => ({ id: i, depth: p.nest ? p.depths[i] : 0 }))
    case "tokens":
      return indexes(p.words)
    case "commit":
      return { done: true, picks: [p.answer], index: p.answer }
    case "labels":
      return p.groups
    case "table":
      return Object.fromEntries(
        p.blanks.map((k) => {
          const [r, c] = k.split(".").map(Number)
          return [k, p.rows[r]?.[c + 1]]
        }),
      )
    case "input":
      return p.runs.findIndex((r) => matches(p, p.answer, r[1]))
    case "tests":
      return cover(p)
    case "solution":
      return Object.fromEntries(masked(p).map((f) => [f.key, answer(fieldPart(f))]))
    case "task":
      return true
    default:
      return p.answer
  }
}
export function correct(p, v) {
  if (!ready(p, v)) return false
  // An ungraded preference (kinds 47 and 48) accepts any pick.
  if (p.ungraded) return true
  const a = answer(p)
  switch (p.kind) {
    case "typed":
      return matches(p, a, v)
    case "self":
    case "task":
      return true
    case "order":
      return ordering(p, v)
    case "tokens": {
      const words = p.words.concat(p.extras)
      return v.length === a.length && v.every((id, i) => words[id] === p.words[i])
    }
    case "multi":
    case "memory":
    case "lines":
    case "token":
      return setEqual(v, a)
    case "commit":
      return v.picks.length === 1 && v.picks[0] === p.answer
    case "labels":
      return a.every((x, i) => x < 0 || v[i] === x)
    case "table":
      return p.blanks.every((k) => sameCell(a[k], v[k]))
    case "tests":
      return (
        (!p.minimum || v.length === a.length) &&
        p.bugs.every((_, j) => v.some((i) => p.tests[i]?.[j + 1]))
      )
    case "input":
      return p.runs[v] != null && matches(p, p.answer, p.runs[v][1])
    case "solution":
      return masked(p).every((f) => correct(fieldPart(f), v[f.key]))
    default:
      return a === v
  }
}
export function misconceptions(p, v) {
  if (!p.tags || p.ungraded) return []
  const a = answer(p)
  const selected = p.kind === "commit" ? v.picks : Array.isArray(v) ? v : [v]
  const missed = selected
    .filter((i) => p.tags?.[i] && !(Array.isArray(a) ? a.includes(i) : i === p.answer))
    .map((i) => p.tags[i])
  return [...new Set(missed)]
}
export function feedback(p, v, code) {
  const a = answer(p)
  switch (p.kind) {
    case "typed":
      return p.check === "output" ? (a === "" ? "No output" : JSON.stringify(a)) : a
    case "self":
      return a
    case "task":
      return p.cases
    case "choice":
    case "commit":
      return p.options[p.answer]
    case "multi":
      return a.map((i) => p.options[i]).join(" · ") || "None of these"
    case "lines":
      if (!a.length) return "No lines"
      return (a.length === 1 ? "Line " : "Lines ") + a.join(", ")
    case "token":
      if (!a.length) return "No tokens"
      return a
        .map((k) => {
          const [i, j] = k.split(".")
          return tokens(lines(code)[i - 1])[j] + " (line " + i + ")"
        })
        .join(", ")
    case "compare":
      return p.ungraded
        ? "No right answer. You picked " + String.fromCharCode(65 + v) + "."
        : "Program " + String.fromCharCode(65 + a)
    case "memory":
      return a.map((i) => p.cells[i][0]).join(", ")
    case "order":
      return p.words.map((s, i) => "  ".repeat(p.nest ? p.depths[i] : 0) + s).join("\n")
    case "tokens":
      return p.words.join(" ")
    case "labels":
      return a
        .map((g, i) => (g >= 0 ? i + 1 + " · " + p.options[g] : ""))
        .filter(Boolean)
        .join("\n")
    case "table":
      return p.blanks
        .map((k) => {
          const [i, j] = k.split(".")
          const row = p.step === "after line" ? "After line " + p.rows[i][0] : p.rows[i][0]
          return row + " · " + p.columns[j] + " = " + a[k]
        })
        .join("\n")
    case "input":
      return p.runs[v].join(" → ") + ". Target " + p.answer + "."
    case "solution":
      return masked(p)
        .map((f) => {
          const section = f.key.split(".")[0]
          return (
            (section === "main" ? "Goal" : "Subgoal " + (Number(section) + 1)) +
            (f.name === "goal" ? "" : " · " + f.name) +
            " — " +
            f.value
          )
        })
        .join("\n")
    case "tests":
      return (
        (p.minimum ? "Minimum " + a.length + " · You chose " + v.length + "\n" : "") +
        p.bugs
          .map((b, i) => {
            const hit = v.some((t) => p.tests[t][i + 1])
            return (
              b +
              " · " +
              (p.coverage ? (hit ? "covered" : "not covered") : hit ? "caught" : "missed")
            )
          })
          .join("\n")
      )
  }
}
export function attempt(item, entry = {}) {
  const values = entry?.values || []
  const complete = item.parts.every((p, i) => ready(p, values[i]))
  const self = item.parts.some(isSelf)
  const result =
    complete &&
    item.parts.every((p, i) => correct(p, values[i])) &&
    (!self || entry.rating === "Got it")
  const graded = item.parts.filter((p) => !isSelf(p) && !p.ungraded)
  return {
    complete,
    self,
    result,
    scored: graded.length > 0,
    objective: complete && graded.every((p) => correct(p, values[item.parts.indexOf(p)])),
  }
}

export function problem(q) {
  if (!q.inputs?.length && /{{(input|length)}}/.test(JSON.stringify(q)))
    return "Add an input variant or remove the placeholders."
  if (q.inputs?.some((s) => !s.trim())) return "Fill in every input variant."
  if (
    q.inputs?.some((_, i) =>
      variant(q, i).parts.some((p) => p.options && new Set(p.options).size !== p.options.length),
    )
  )
    return "A variant produces duplicate choices."
  if (!q.prompt.trim()) return "Write the question prompt."
  if (!q.parts.length) return "Add a response."
  for (const p of q.parts) {
    if (p.stale && !(hasCode(p) && !p.answer?.length && p.kind !== "labels")) return policyError(p)
    if (p.kind === "typed" && p.answer === "" && !p.noOutput) return "Fill in the answer key."
    if (hasCode(p) && !q.code.trim()) return "Add code for the selection."
    if (p.options?.some((s) => !s.trim())) return "Fill in every option."
    if (p.options && new Set(p.options.map((s) => s.trim())).size !== p.options.length)
      return "Use distinct options."
    if (p.words?.some((s) => !s.trim()) || p.extras?.some((s) => !s.trim()))
      return "Fill in every item."
    if (p.kind === "labels" && !p.groups.some((i) => i >= 0)) return "Label at least one line."
    if (p.kind === "input" && new Set(p.runs.map((row) => row[0])).size !== p.runs.length)
      return "Give each input a single output."
    if (p.kind === "input" && p.runs.flat().some((s) => !s.trim()))
      return "Fill in the input and output of each run."
    if (
      p.kind === "task" &&
      ((p.scaffold === "partial" && !p.partial?.trim()) ||
        (["partial", "provided"].includes(p.scaffold) && !p.signature?.trim()))
    )
      return "Complete the method header."
    if (p.kind === "task" && !p.spec.trim()) return "Write the method specification."
    if (p.kind === "task" && !p.examples.trim()) return "Add a visible example."
    if (p.kind === "task" && !p.cases.trim())
      return "Add a held-back case or a check for the student to perform."
    if (p.kind === "memory" && new Set(p.cells.map((row) => row[0])).size !== p.cells.length)
      return "Use a different variable name for each binding."
    if (p.kind === "memory" && p.cells.flat().some((s) => !s.trim()))
      return "Complete each memory binding."
    if (p.kind === "tests" && (p.tests.some((r) => !r[0].trim()) || p.bugs.some((s) => !s.trim())))
      return "Name each test and bug."
    if (p.kind === "table" && new Set(p.columns).size !== p.columns.length)
      return "Give each column a different name."
    if (p.kind === "table" && [...p.columns, ...p.rows.flat()].some((s) => !s.trim()))
      return "Complete the trace before masking cells."
    if (p.kind === "solution" && fields(p.solution).some((f) => !f.value.trim()))
      return "Complete the solution before masking fields."
    if (p.kind === "lines" || p.kind === "token") {
      if (
        (!p.answer.length && !p.allowNone) ||
        p.answer.some((x) => !codeKeys(q.code, p.kind).includes(x))
      )
        return "Select the correct code."
    }
    if (
      p.kind === "labels" &&
      (p.groups.length !== lines(q.code).length || p.groups.some((i) => i >= p.options.length))
    )
      return "Assign each line a label."
    if (
      p.kind === "order" &&
      p.nest &&
      p.depths.some((d, i) => !Number.isInteger(d) || d < 0 || d > (i ? p.depths[i - 1] + 1 : 0))
    )
      return "Indent one level at a time, starting at zero."
    if (p.kind === "input" && answer(p) < 0)
      return "Include at least one input that produces the target."
    if (p.kind === "tests" && !correct(p, answer(p)))
      return "Each bug needs a test that catches it."
    if (p.kind === "table" && (!p.blanks.length || !ready(p, answer(p))))
      return "Hide at least one filled table cell."
    if (p.kind === "solution" && p.hidden.some((k) => !fields(p.solution).some((f) => f.key === k)))
      return "Remove an unknown masked field."
    if (p.kind === "solution" && (!masked(p).length || !ready(p, answer(p))))
      return "Hide at least one complete solution field."
    const issue = policyError(p)
    if (issue) return issue
    if (!ready(p, answer(p))) return "Fill in the answer key."
  }
  if (q.inputs?.length)
    for (let n = 0; n < q.inputs.length; n++) {
      const copy = variant(q, n)
      delete copy.inputs
      const issue = problem(copy)
      if (issue) return "Input " + (n + 1) + " · " + issue
    }
  return ""
}
export function missingTags(q) {
  return q.parts.some(
    (p) =>
      !p.ungraded &&
      p.tags?.some(
        (s, i) => !(p.kind === "multi" ? p.answer.includes(i) : p.answer === i) && !s.trim(),
      ),
  )
}

// The first run uses the author's first input. Subsequent runs rotate through
// the others in seeded order. String substitution never evaluates an expression.
export function variant(item, round = 0) {
  const inputs = item.inputs
  if (!inputs?.length) return item
  const index = round % inputs.length
  const value =
    inputs[index ? 1 + permute(inputs.slice(1), Math.floor(round / inputs.length))[index - 1] : 0]
  return JSON.parse(JSON.stringify(item), (_, s) =>
    typeof s === "string"
      ? s.replace(/{{(input|length)}}/g, (_, key) =>
          key === "input" ? value : String(value.length),
        )
      : s,
  )
}
