import { pilots } from "./pilots.mjs"
import { fields, variant } from "./model.mjs"
import { assistance, labelFor, revision, modeOf } from "./policies.mjs"
export const uid = (prefix) =>
  prefix +
  "-" +
  (globalThis.crypto?.randomUUID?.() ??
    Date.now().toString(36) + "-" + Math.random().toString(36).slice(2))
const clone = (x) => JSON.parse(JSON.stringify(x))
export const placements = (deck) =>
  ["pre", "quiz"].flatMap((stage) => deck[stage].map((q, index) => ({ stage, index, q })))
export const studentDeck = (deck) =>
  Object.fromEntries(
    ["pre", "quiz"].map((stage) => [
      stage,
      deck[stage].map(({ override, cueReason, ...item }) => item),
    ]),
  )
export function prepare(draft) {
  const { deck } = draft
  deck.sources ??= clone(pilots)
  const seen = new Set(),
    placed = new Set(),
    partIds = new Set()
  for (const { q } of placements(deck)) {
    const copy = seen.has(q.id)
    if (copy || !q.id) q.id = uid("question")
    seen.add(q.id)
    if (copy || !q.placementId || placed.has(q.placementId)) q.placementId = uid("place")
    placed.add(q.placementId)
    for (const p of q.parts) {
      if (copy || !p.id || partIds.has(p.id)) p.id = uid("part")
      partIds.add(p.id)
      if (p.options)
        p.optionIds = p.options.map((_, i) => (!copy && p.optionIds?.[i]) || uid("option"))
      if (p.kind === "solution")
        for (const s of p.solution.steps) if (!s.id || copy) s.id = uid("step")
      if (p.kind === "table")
        p.eventIds = p.rows.map((_, i) => (!copy && p.eventIds?.[i]) || uid("event"))
    }
    const { rev, override, cueReason, ...body } = q
    q.rev = revision(body)
  }
  return draft
}
export function duplicate(item) {
  const q = clone(item)
  delete q.id
  delete q.placementId
  delete q.rev
  delete q.override
  delete q.cueReason
  for (const p of q.parts) {
    delete p.id
    delete p.optionIds
    delete p.eventIds
    if (p.solution) for (const s of p.solution.steps) delete s.id
  }
  return q
}
export const recipes = {
  predict: "Predict the result",
  trace: "Trace the run",
  anatomy: "Fade a solution",
  reverse: "Find an input",
  task: "Write the method",
}
export const program = (p, s) =>
  p.signature +
  "\n{\n" +
  s.steps
    .map((x) =>
      x.code
        .split("\n")
        .map((l) => "    " + l)
        .join("\n"),
    )
    .join("\n") +
  "\n}"
export function dependency(deck, q) {
  const p = deck.sources?.find((x) => x.id === q.source?.problem)
  const s = p?.solutions.find((x) => x.id === q.source.solution)
  const stamp = s ? revision({ ...p, solutions: [s] }) : null
  return { p, s, stamp, stale: !!q.source && (!s || q.source.rev !== stamp) }
}
const distinct = (a) => new Set(a.map((x) => x.id)).size === a.length
const ok = (x) => typeof x === "string"
const records = (a, keys) =>
  Array.isArray(a) &&
  a.length &&
  a.every((x) => x && keys.every((k) => ok(x[k])) && x.id) &&
  distinct(a)
export function validSources(a) {
  return !!(
    records(a, ["id", "title", "spec", "signature", "target", "plan"]) &&
    a.every(
      (p) =>
        ["setup", "required", "permitted", "forbidden", "algorithm", "structure", "inspect"].every(
          (k) => p[k] === undefined || ok(p[k]),
        ) &&
        records(p.cases, ["id", "input", "expected", "effect"]) &&
        p.cases.every((c) => typeof c.held === "boolean") &&
        records(p.solutions, ["id", "name", "binding"]) &&
        p.solutions.every(
          (s) =>
            records(s.steps, ["id", "goal", "before", "after", "code"]) &&
            records(s.events, ["id", "context", "value"]) &&
            s.events.every((e) => Number.isInteger(e.line)),
        ),
    )
  )
}
export function sourceError(p, s, recipe) {
  const visible = p.cases.filter((c) => !c.held)
  const split = (text) =>
    (text || "")
      .split(",")
      .map((t) => t.toLowerCase().trim())
      .filter(Boolean)
  if (split(p.required).some((t) => split(p.forbidden).includes(t)))
    return "A required tool cannot also be forbidden."
  if (![p.title, p.spec, p.signature, p.target, s.name].every((x) => x.trim()))
    return "Add a name, target, signature and specification."
  if (
    !visible.length ||
    p.cases.some((c) => !c.input.trim() || !c.expected.trim()) ||
    new Set(p.cases.map((c) => c.input.trim())).size !== p.cases.length
  )
    return "Use distinct, complete cases with at least one visible example."
  if (recipe === "task" && !p.cases.some((c) => c.held)) return "Add a held-back check."
  if (recipe === "reverse" && visible.length < 2) return "Add a second visible input."
  if (
    recipe !== "task" &&
    s.steps.some((t) => [t.goal, t.before, t.after, t.code].some((x) => !x.trim()))
  )
    return "Complete the solution steps."
  if (
    recipe === "trace" &&
    (!s.binding.trim() ||
      s.events.some(
        (e) =>
          !e.context.trim() ||
          !e.value.trim() ||
          e.line < 1 ||
          e.line > program(p, s).split("\n").length,
      ))
  )
    return "Complete the trace for the first visible input and check its line numbers."
  return ""
}
export function derive(p, s, recipe) {
  const err = sourceError(p, s, recipe)
  if (err) throw Error(err)
  const visible = p.cases.filter((c) => !c.held),
    first = visible[0]
  const call = (c) => p.title + "(" + c.input + ")"
  const show = (c) => call(c) + " → " + c.expected + (c.effect ? " · " + c.effect : "")
  const source = { problem: p.id, solution: s.id, recipe, rev: revision({ ...p, solutions: [s] }) }
  const rules = Object.entries({
    required: "Use",
    permitted: "Allowed alternatives",
    forbidden: "Avoid",
    algorithm: "Algorithm",
    structure: "Structure",
  }).flatMap(([k, label]) => (p[k]?.trim() ? [label + " · " + p[k]] : []))
  const q = {
    source,
    target: p.target,
    tags: { Plan: p.plan },
    context: call(first),
    level: "Trace",
    code: program(p, s),
    prompt: recipes[recipe],
    why: show(first),
    scale: "Block",
    parts: [],
  }
  let part
  if (recipe === "predict") {
    q.prompt = "What does this call return?"
    part = { kind: "typed", label: "Return value", answer: first.expected, check: "literal" }
  } else if (recipe === "reverse") {
    q.level = "Analyze"
    q.prompt = "Which input produces " + first.expected + "?"
    q.context = "Choose any input that works from this sample."
    part = {
      kind: "input",
      label: "Choose an input.",
      domain: "sample",
      runs: visible.map((c) => [c.input, c.expected]),
      answer: first.expected,
    }
  } else if (recipe === "trace") {
    q.prompt = "Trace " + p.title + " on this input."
    part = {
      kind: "table",
      label: "Fill the state after each step.",
      step: "Event",
      columns: [s.binding],
      rows: s.events.map((e) => ["L" + e.line + " · " + e.context, e.value]),
      eventIds: s.events.map((e) => e.id),
      blanks: s.events.flatMap((e, i) => (i || s.events.length === 1 ? [i + ".0"] : [])),
    }
  } else if (recipe === "anatomy") {
    q.level = "Apply"
    q.code = ""
    q.prompt = "Complete the solution for " + p.title + "."
    part = {
      kind: "solution",
      label: "Fill in the missing code.",
      solution: { goal: p.spec, before: first.input, after: first.expected, steps: clone(s.steps) },
      hidden: [Math.floor(s.steps.length / 2) + ".code"],
    }
  } else if (recipe === "task") {
    q.level = "Create"
    q.code = ""
    q.context = p.setup || ""
    q.prompt = "Write " + p.title + " in your editor."
    part = {
      kind: "task",
      label: "Compare your result with the examples.",
      spec: [p.spec, ...rules].join("\n"),
      signature: p.signature,
      partial: p.signature.replace(/\(.*\)/, "(…)"),
      scaffold: "derive",
      examples: visible.map(show).join("\n"),
      cases: [...p.cases.filter((c) => c.held).map(show), p.inspect].filter(Boolean).join("\n"),
    }
    q.why = "Compare the return value and any changes to the input."
  } else throw Error("Unknown recipe")
  if (p.setup && recipe !== "task") q.context += "\n" + p.setup
  q.parts = [part]
  return q
}
export function warnings(q, deck) {
  const notes = new Set()
  for (let n = 0; n < (q.inputs?.length || 1); n++) {
    const item = variant(q, n)
    for (const part of item.parts) {
      const visible = [
        item.prompt,
        item.context,
        ...item.parts.filter((b) => b !== part).flatMap((b) => [b.label, ...(b.options || [])]),
      ]
      const hidden = []
      if (part.kind === "solution") {
        for (const f of fields(part.solution))
          (part.hidden.includes(f.key) ? hidden : visible).push(f.value)
      }
      if (part.kind === "typed") hidden.push(part.answer)
      if (part.kind === "table")
        part.rows.forEach((r, i) =>
          r.slice(1).forEach((x, j) => {
            if (part.blanks.includes(i + "." + j) && x.length > 4) hidden.push(x)
            else if (!part.blanks.includes(i + "." + j)) visible.push(x)
          }),
        )
      if (
        hidden.some(
          (x) => x.trim() && visible.some((v) => v === x || (x.length >= 4 && v.includes(x))),
        )
      )
        notes.add(
          "An answer also appears in visible text, a neighboring state or another response.",
        )
      if (item.level === "Recall" && assistance(part) !== "Unaided")
        notes.add("The response supplies cues for a recall question.")
      if (
        part.kind === "input" &&
        part.domain !== "exhaustive" &&
        /always|every possible|never|all inputs/i.test(item.prompt)
      )
        notes.add("A sample cannot establish a universal claim.")
    }
  }
  if (
    /purpose|what does this method do|best name|what shape/i.test(q.prompt) &&
    /\b[A-Z]\w{3,}\(/.test(q.code)
  )
    notes.add("The method name may give away its purpose.")
  if (
    q.source &&
    placements(deck).some(
      ({ q: b }) => b !== q && b.source?.problem === q.source.problem && b.why === q.why,
    )
  )
    notes.add("A related item shares this feedback. Check the order of reveals.")
  return [...notes]
}
export function coverage(deck) {
  const rows = new Map()
  for (const { q, stage } of placements(deck)) {
    const name = labelFor(q)
    if (!rows.has(name))
      rows.set(name, {
        name,
        pre: 0,
        quiz: 0,
        contexts: new Set(),
        support: new Set(),
        modes: new Set(),
      })
    const r = rows.get(name)
    r[stage]++
    r.modes.add(modeOf(q, stage))
    r.contexts.add(
      q.source?.problem ||
        q.practice?.id?.split("/")[0] ||
        revision(q.code || q.context || q.prompt),
    )
    q.parts.forEach((p) => r.support.add(assistance(p)))
  }
  return [...rows.values()]
}
