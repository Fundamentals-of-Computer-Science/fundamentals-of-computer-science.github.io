import { dependency, validSources, recipes } from "./sources.mjs"
import { bank } from "./bank.mjs"
import { problem, lines, hasCode, variant, fields } from "./model.mjs"

export const names = { pre: "Pre-quiz", quiz: "Quiz" }
export const stages = Object.keys(names)
export const draftKey = "funcs.question-studio.v3"
export const previousKey = "funcs.question-studio.v2"
export const legacyKey = "funcs.question-studio.v1"
export const clone = (x) => JSON.parse(JSON.stringify(x))
export const start = () => ({ deck: clone(bank), stage: "pre", index: 0 })
export const fileVersion = 3
export const backup = ({ deck, stage, index }) => ({ version: fileVersion, stage, index, deck })

// An unfinished question must round-trip, including empty strings and masks.
// Check shape here, and keep readiness for student use in problem().
const strings = (v) => Array.isArray(v) && v.every((s) => typeof s === "string")
const refs = (v, n) => Array.isArray(v) && v.every((i) => Number.isInteger(i) && i >= 0 && i < n)
const optional = (v, type) => v == null || typeof v === type
function shape(p) {
  if (!p || typeof p.label !== "string") return false
  if (
    ![
      "id",
      "objective",
      "check",
      "domain",
      "domainNote",
      "skill",
      "assistance",
      "scaffold",
      "signature",
      "partial",
      "alternatives",
      "precedence",
    ].every((k) => optional(p[k], "string")) ||
    !["minimum", "allowNone", "noOutput", "stale"].every((k) => optional(p[k], "boolean"))
  )
    return false
  if (
    [p.optionIds, p.eventIds].some(
      (ids) =>
        ids != null && (!strings(ids) || ids.some((id) => !id) || new Set(ids).size !== ids.length),
    )
  )
    return false
  if (!optional(p.ungraded, "boolean") || !optional(p.coverage, "boolean")) return false
  switch (p.kind) {
    case "choice":
    case "multi":
    case "compare":
    case "commit":
      return (
        strings(p.options) &&
        p.options.length >= 2 &&
        strings(p.tags) &&
        p.options.length === p.tags.length &&
        refs(p.kind === "multi" ? p.answer : [p.answer], p.options.length)
      )
    case "typed":
    case "self":
      return typeof p.answer === "string"
    case "lines":
      return (
        Array.isArray(p.answer) &&
        p.answer.every(Number.isInteger) &&
        (p.notes == null || strings(Object.values(p.notes)))
      )
    case "token":
      return strings(p.answer)
    case "table":
      return (
        optional(p.step, "string") &&
        optional(p.chunk, "string") &&
        strings(p.columns) &&
        p.columns.length &&
        Array.isArray(p.rows) &&
        p.rows.length &&
        p.rows.every((r) => strings(r) && r.length === p.columns.length + 1) &&
        strings(p.blanks) &&
        p.blanks.every(
          (k) =>
            /^\d+\.\d+$/.test(k) &&
            k.split(".")[0] < p.rows.length &&
            k.split(".")[1] < p.columns.length,
        )
      )
    case "labels":
      return (
        strings(p.options) &&
        p.options.length &&
        Array.isArray(p.groups) &&
        p.groups.every((g) => Number.isInteger(g) && g >= -1 && g < p.options.length)
      )
    case "tokens":
      return strings(p.words) && p.words.length >= 2 && strings(p.extras)
    case "order":
      return (
        strings(p.words) &&
        p.words.length >= 2 &&
        typeof p.nest === "boolean" &&
        Array.isArray(p.depths) &&
        p.words.length === p.depths.length &&
        p.depths.every(Number.isFinite)
      )
    case "memory":
      return (
        Array.isArray(p.cells) &&
        p.cells.length &&
        p.cells.every((r) => strings(r) && r.length === 3) &&
        refs(p.answer, p.cells.length)
      )
    case "input":
      return (
        Array.isArray(p.runs) &&
        p.runs.length &&
        p.runs.every((r) => strings(r) && r.length === 2) &&
        typeof p.answer === "string"
      )
    case "tests":
      return (
        strings(p.bugs) &&
        p.bugs.length &&
        Array.isArray(p.tests) &&
        p.tests.length &&
        p.tests.every(
          (r) =>
            Array.isArray(r) &&
            r.length === p.bugs.length + 1 &&
            typeof r[0] === "string" &&
            r.slice(1).every((x) => typeof x === "boolean"),
        )
      )
    case "task":
      return strings([p.spec, p.examples, p.cases])
    case "solution": {
      const s = p.solution
      return (
        s &&
        strings([s.goal, s.before, s.after]) &&
        Array.isArray(s.steps) &&
        s.steps.length &&
        s.steps.every((r) => r && strings([r.goal, r.before, r.after, r.code])) &&
        fields(s).every((f) => typeof f.value === "string") &&
        strings(p.hidden)
      )
    }
    default:
      return false
  }
}
function validQuestion(q) {
  return (
    q &&
    (!q.source ||
      (q.source.problem && q.source.solution && Object.hasOwn(recipes, q.source.recipe))) &&
    (!q.practice || strings([q.practice.id, q.practice.rev])) &&
    (!q.mode || ["explore", "practice", "check"].includes(q.mode)) &&
    [
      "id",
      "placementId",
      "target",
      "lesson",
      "objective",
      "problemKind",
      "scale",
      "difficulty",
      "support",
      "cueReason",
      "override",
    ].every((k) => optional(q[k], "string")) &&
    strings([q.prompt, q.context, q.code, q.why, q.level]) &&
    (!q.inputs || strings(q.inputs)) &&
    (!q.tags || strings(Object.values(q.tags))) &&
    Array.isArray(q.parts) &&
    q.parts.length > 0 &&
    q.parts.every(shape)
  )
}
export function parseBank(raw) {
  let parsed
  try {
    parsed = JSON.parse(raw)
  } catch {
    throw Error("Choose a JSON file saved by Questions.")
  }
  if (parsed?.version != null && ![2, fileVersion].includes(parsed.version))
    throw Error("This file needs a different version of Questions.")
  const deck = parsed?.deck ?? parsed
  // Drafts saved before 16 Dec 2026 call the problem sources "catalog".
  if (deck && deck.sources === undefined && deck.catalog !== undefined) deck.sources = deck.catalog
  if (deck?.sources !== undefined && !validSources(deck.sources))
    throw Error("Check the problem sources, solutions, cases and trace events.")
  for (const stage of stages) {
    if (!Array.isArray(deck?.[stage]) || !deck[stage].length)
      throw Error("Include both pre-quiz and quiz questions.")
    for (const [index, q] of deck[stage].entries()) {
      try {
        if (validQuestion(q)) {
          if (parsed.version === 2) {
            for (const p of q.parts) {
              if (p.kind === "tests" && /fewest|minimum/i.test(q.prompt)) p.minimum = true
              if (p.kind === "typed" && /output|display|print/i.test(q.prompt + " " + p.label))
                p.check = "output"
              if (p.kind === "task" && p.spec === "int CountPassing(int[] scores, int pass)") {
                p.signature = p.spec
                p.scaffold = "provided"
                p.spec = "Count scores at or above the passing mark."
              }
            }
          }
          problem(q)
          continue
        }
      } catch {}
      throw Error(
        names[stage] + " " + (index + 1) + " has an unsupported response or missing field.",
      )
    }
  }
  const stage = parsed.stage === "quiz" ? "quiz" : "pre"
  const index = refs([parsed.index], deck[stage].length) ? parsed.index : 0
  return {
    stage,
    index,
    deck: { pre: deck.pre, quiz: deck.quiz, ...(deck.sources ? { sources: deck.sources } : {}) },
  }
}

export function issue(q) {
  const reason = problem(q)
  if (reason) {
    if (!q.prompt.trim()) return { message: "Write the question.", target: "prompt" }
    if (
      reason.includes("input variant") ||
      reason.includes("placeholder") ||
      reason.includes("variant produces")
    )
      return { message: reason, target: "inputs" }
    if (!q.code.trim() && q.parts.some(hasCode))
      return { message: "Add the program.", target: "code" }
    const at = q.parts.findIndex((p) => problem({ ...q, parts: [p] }))
    return { message: reason, target: Math.max(at, 0) }
  }
  for (const [i, p] of q.parts.entries()) {
    if (p.ungraded) continue
    const missing = p.tags?.findIndex(
      (s, n) => !(p.kind === "multi" ? p.answer.includes(n) : p.answer === n) && !s.trim(),
    )
    if (missing >= 0)
      return {
        message: "Explain distractor " + String.fromCharCode(65 + missing) + ".",
        target: i,
        tag: missing,
      }
  }
}
export function issues(deck) {
  return stages.flatMap((stage) =>
    deck[stage].flatMap((q, index) => {
      const info =
        issue(q) ||
        (dependency(deck, q).stale
          ? { target: "source", message: "Review the changed solution." }
          : undefined)
      return info ? [{ ...info, stage, index }] : []
    }),
  )
}

// Preserve keyed lines through insertions. Never silently grade a different
// instruction as correct when the selected source has been edited or removed.
export function updateProgram(q, code) {
  const before = lines(q.code),
    after = lines(code)
  const newRows = new Map(),
    used = new Set()
  function match(i, j) {
    if (j >= 0 && !used.has(j) && before[i] === after[j]) {
      newRows.set(i, j)
      used.add(j)
    }
  }
  let first = 0
  while (first < Math.min(before.length, after.length) && before[first] === after[first]) {
    match(first, first)
    first++
  }
  for (
    let i = before.length - 1, j = after.length - 1;
    i >= first && j >= first && before[i] === after[j];
    i--, j--
  )
    match(i, j)
  before.forEach((s, i) => {
    if (
      !newRows.has(i) &&
      before.indexOf(s) === before.lastIndexOf(s) &&
      after.indexOf(s) === after.lastIndexOf(s)
    )
      match(i, after.indexOf(s))
  })
  q.code = code
  const moved = (n) => (newRows.get(n - 1) ?? -1) + 1
  if (Array.isArray(q.focus)) {
    const range = q.focus.map(moved)
    q.focus = range.every(Boolean) ? range : 0
  } else if (q.focus) q.focus = moved(q.focus)
  for (const part of q.parts) {
    if (part.kind === "labels") {
      if (part.groups.some((g, i) => g >= 0 && !newRows.has(i))) part.stale = true
      const next = after.map(() => -1)
      newRows.forEach((j, i) => (next[j] = part.groups[i] ?? -1))
      part.groups = next
    } else if (hasCode(part)) {
      if (part.notes)
        part.notes = Object.fromEntries(
          Object.entries(part.notes).flatMap(([line, note]) => {
            const row = newRows.get(Number(line) - 1)
            return row == null ? [] : [[row + 1, note]]
          }),
        )
      const original = part.answer.length
      part.answer = part.answer.flatMap((k) => {
        const [line, col] = String(k).split(".")
        const row = newRows.get(Number(line) - 1)
        return row == null ? [] : [col == null ? row + 1 : row + 1 + "." + col]
      })
      if (original !== part.answer.length) part.stale = true
    } else if (
      before.join("\n") !== code &&
      (!q.parts.some(hasCode) ||
        ["table", "input", "tests", "memory", "solution"].includes(part.kind))
    )
      part.stale = true
  }
}
export function blankChoice() {
  return {
    prompt: "",
    context: "",
    code: "",
    why: "",
    level: "Understand",
    parts: [
      { kind: "choice", label: "Choose one answer.", options: ["", ""], tags: ["", ""], answer: 0 },
    ],
  }
}
export function addPart(q, fmt) {
  // Materialize example variables before adding a part to an unrelated question.
  const p = clone(variant(fmt.example).parts[0])
  delete p.id
  delete p.optionIds
  delete p.notes
  if (hasCode(p)) {
    if (!q.code) q.code = fmt.example.code
    if (p.kind === "labels") p.groups = lines(q.code).map((s) => (s.trim() ? 0 : -1))
    else p.answer = []
  } else if (
    p.kind === "choice" ||
    p.kind === "multi" ||
    p.kind === "commit" ||
    p.kind === "compare"
  ) {
    p.options = ["", ""]
    p.tags = ["", ""]
    p.answer = p.kind === "multi" ? [] : 0
  } else if (p.kind === "typed" || p.kind === "self") p.answer = ""
  else if (p.kind === "input") {
    p.runs = [
      ["", ""],
      ["", ""],
    ]
    p.answer = ""
  } else if (p.kind === "task") {
    p.spec = p.cases = p.examples = ""
    delete p.partial
    delete p.signature
    p.scaffold = "derive"
  } else if (p.kind === "tests") {
    p.tests = [["", false]]
    p.bugs = [""]
  } else if (p.kind === "memory") {
    p.cells = [["", "", ""]]
    p.answer = []
  } else if (p.kind === "tokens" || p.kind === "order") {
    p.words = ["", ""]
    if (p.depths) p.depths = [0, 0]
    if (p.extras) p.extras = []
  } else if (p.kind === "table") {
    p.rows = [
      ["before", ""],
      ["after", ""],
    ]
    p.columns = [""]
    p.blanks = ["1.0"]
    p.step = ""
    delete p.chunk
  } else if (p.kind === "solution") {
    p.solution = {
      goal: "",
      before: "",
      after: "",
      steps: [{ goal: "", before: "", after: "", code: "" }],
    }
    p.hidden = []
  }
  q.parts.push(p)
}

export function setKey(q, i, value) {
  const p = q.parts[i]
  if (hasCode(p)) delete p.stale
  switch (p.kind) {
    case "typed":
      p.answer = value ?? ""
      p.noOutput = p.check === "output" && value === ""
      break
    case "table":
      p.blanks = value
      break
    case "solution":
      p.hidden = value
      break
    case "labels":
      p.groups = p.groups.map((g, i) => (g < 0 ? -1 : (value[i] ?? g)))
      break
    case "input":
      p.answer = p.runs[value][1]
      break
    case "order": {
      if (p.alternatives || p.precedence) p.stale = true
      const prior = p.words
      p.words = value.map((v) => prior[v.id])
      p.depths = value.map((v) => v.depth)
      break
    }
    default:
      p.answer = value ?? []
  }
}
