// Render an instructor review from the book inventory and this proposal. No lesson fixtures are read or modified.
import { layout } from "./layout.mjs"
import assert from "node:assert/strict"
import { createHash } from "node:crypto"
import { readFileSync, writeFileSync } from "node:fs"
import { baseline } from "../../../../mockups/beta/fonts.mjs"
const here = (name) => new URL(name, import.meta.url)
const read = (file) => readFileSync(here(file), "utf8")
const json = (file) => JSON.parse(read(file))
const plan = json("plan.json"),
  review = json("review.json"),
  inventory = json("../lesson-map/planning-data.json")
const { lessons, units, chapters } = plan
const all = lessons.flatMap((l) => l.objectives)
const distinct = (a, k) => assert.equal(new Set(a).size, a.length, "Duplicate " + k)
const eq = (a, b, k) => assert.deepEqual([...a].sort(), [...b].sort(), k)
const spines = {
  construct: "Recognize Translate Model Trace Summarize",
  model: "Model Trace Analyze",
  plan: "Summarize Analyze Trace Evaluate Apply",
  composition: "Analyze Apply Create",
  testing: "Evaluate Create",
  style: "Style Evaluate",
}
distinct(
  lessons.map((l) => l.id),
  "lesson",
)
distinct(
  all.map((o) => o.id),
  "objective",
)
distinct(
  lessons.map((l) => l.type + " " + l.object),
  "object and type",
)
eq(
  units.map((u) => u.start),
  new Set(lessons.map((l) => l.unit)),
  "unit membership",
)
const ids = new Set(lessons.map((l) => l.id)),
  prior = new Set(),
  priorLessons = new Set(),
  owner = new Map(),
  segments = {}
// The author-facing table owns the vocabulary. Each ID has one teaching act.
const constructs = new Map()
for (const line of read("../lesson-authoring/construct-list.md").split("\n")) {
  if (!line.startsWith("| ") || line.startsWith("| ID |")) continue
  const [id, host, use, form, gloss] = line.slice(2, -2).split(" | ")
  assert(/^[a-z][a-z0-9-]*$/.test(id) && ids.has(host) && ["Core", "Given"].includes(use), line)
  assert(form && gloss && !constructs.has(id), id)
  constructs.set(id, host)
}
eq(
  lessons.flatMap((l) => l.constructs || []),
  constructs.keys(),
  "Construct coverage",
)
let currentUnit,
  chapter = -1
for (const l of lessons) {
  assert(l.title && l.object && /^[A-Z]+$/.test(l.id), l.id)
  if (l.type === "construct") assert(l.constructs?.length, l.id)
  for (const id of l.constructs || []) assert.equal(constructs.get(id), l.id, id)
  if (l.id === l.unit) currentUnit = l.id
  assert.equal(l.unit, currentUnit, l.id)
  assert(l.chapter === chapter || l.chapter === chapter + 1, l.id)
  chapter = l.chapter
  assert(chapters[chapter] && lessons.find((b) => b.id === l.unit).chapter === chapter, l.id)
  // Objective count sets quiz load, not lesson length; woven lessons can hold up to 12.
  assert(l.objectives.length >= 3 && l.objectives.length <= 12, l.id)
  const spine = spines[l.type].split(" ")
  const external = new Set()
  for (const [i, o] of l.objectives.entries()) {
    assert.equal(o.id, l.id + "-" + (i + 1))
    if (spine[0] === o.level) spine.shift()
    assert(
      o.act && o.trap && o.scale && review.mastery[o.direction] && review.evidence[o.level]?.length,
      o.id,
    )
    if (o.direction === "writing")
      assert(
        l.objectives.slice(0, i).some((p) => p.direction === "reading"),
        o.id,
      )
    if (o.weave) {
      assert(["joint", "return", "style"].includes(o.weave) && o.focus, o.id)
      if (o.weave === "joint")
        assert(new Set(o.requires.map((id) => owner.get(id))).size >= 2, o.id)
      if (o.weave === "return") {
        assert(o.cue && prior.has(o.from) && owner.get(o.from) !== l.id, o.id)
        assert(o.requires.includes(o.from) || l.recap.includes(o.from), o.id)
      }
    }
    if (o.level === "Style" || o.weave === "style")
      assert(o.level === "Style" && o.weave === "style" && o.assessed === false && o.rule, o.id)
    distinct(o.requires, o.id)
    for (const k of o.requires) {
      assert(prior.has(k), o.id + " needs a missing, cyclic or later objective " + k)
      if (owner.get(k) !== l.id) external.add(owner.get(k))
    }
    prior.add(o.id)
    owner.set(o.id, l.id)
  }
  assert.equal(spine.length, 0, l.id + " has a missing level")
  for (const k of l.recap) assert(prior.has(k) && owner.get(k) !== l.id, l.id + " recap " + k)
  if (priorLessons.size) assert(external.size, l.id + " disconnected")
  l.needs = [...priorLessons].filter((k) => external.has(k))
  l.links = Object.fromEntries(
    l.needs.map((k) => [
      k,
      l.objectives.flatMap((o) =>
        o.requires.filter((x) => owner.get(x) === k).map((x) => [x, o.id]),
      ),
    ]),
  )
  priorLessons.add(l.id)
}
assert.equal(chapter, chapters.length - 1)
for (const row of inventory.coverage) segments[row.id] = [row.source, row.heading, row.lead]
distinct(
  lessons.flatMap((l) => l.sources),
  "source home",
)
eq(
  lessons.flatMap((l) => l.sources),
  inventory.coverage.map((s) => s.id),
  "source gaps",
)
eq(
  inventory.source_issues.map((x) => x.id),
  Object.keys(review.issues),
  "unaddressed source issues",
)
for (const [key] of Object.values(review.issues)) assert(ids.has(key), key)
for (const choice of review.decisions)
  for (const k of [choice.id, ...choice.compare]) assert(ids.has(k), k)
for (const l of lessons) for (const s of l.shared || []) assert(segments[s], s)
for (const f of inventory.source_files) {
  const data = read("../../../" + f.path)
  assert.equal(
    createHash("sha256").update(data).digest("hex"),
    f.sha256,
    "Recheck source changes to " + f.path,
  )
  const chunks = inventory.coverage
    .filter((c) => c.source === f.path)
    .sort((a, b) => a.start - b.start)
  let next = 1
  for (const c of chunks) {
    assert.equal(c.start, next)
    assert(c.end >= c.start)
    next = c.end + 1
  }
  assert.equal(next, f.line_count + 1)
}
const old = new Set(inventory.coverage.map((x) => x.lead))
eq(
  old,
  inventory.groupings.map((g) => g.id),
  "prior groups",
)
const depends = (l) => l.needs.flatMap((id) => [id, ...lessons.find((x) => x.id === id).ancestors])
for (const l of lessons) {
  const ancestors = new Set(depends(l))
  l.ancestors = lessons.filter((x) => ancestors.has(x.id)).map((x) => x.id)
  l.next = lessons.filter((x) => x.needs.includes(l.id)).map((x) => x.id)
}
const counts = {
  units: units.length,
  lessons: lessons.length,
  objectives: all.length,
  hard: all.reduce((sum, o) => sum + o.requires.length, 0),
  lessonEdges: lessons.reduce((sum, l) => sum + l.needs.length, 0),
  recaps: lessons.reduce((sum, l) => sum + l.recap.length, 0),
  files: inventory.source_files.length,
  segments: Object.keys(segments).length,
  groupings: old.size,
}
const snapshot = JSON.stringify({ ...plan, ...review, counts, segments }).replaceAll("<", "\\u003c")
const lines = [
  "---",
  "title: Proposed lesson sequence and dependencies",
  "draft: true",
  "---",
  "",
  "# Lesson sequence",
  "",
  "[Read the argument](README.md) · [Review the source data](plan.json)",
  "",
  "Use the tables to review order and boundaries. The last column gives the direct requirements across the lesson’s objectives. Their exact levels, the optional recaps and the possible errors are visible in the interactive view. Each exit is a target for later authoring.",
  "",
]
for (const [i, ch] of chapters.entries()) {
  lines.push("## " + i + " · " + ch, "")
  for (const l of lessons.filter((x) => x.chapter === i)) {
    if (l.type === "construct") assert(l.constructs?.length, l.id)
    for (const id of l.constructs || []) assert.equal(constructs.get(id), l.id, id)
    if (l.id === l.unit) {
      const u = units.find((u) => u.start === l.id)
      lines.push(
        "### " + u.title,
        "",
        u.goal,
        "",
        "| Lesson | Type | What students can do at the end | Requires |",
        "|---|---|---|---|",
      )
    }
    lines.push(
      "| **" +
        l.id +
        "** · " +
        l.title +
        " | " +
        l.type +
        " | " +
        l.objectives.findLast((o) => !o.weave || l.type === "style").act +
        " | " +
        (l.needs.join(", ") || "Start here") +
        " |",
    )
    if (!lessons.some((x) => x.unit === l.unit && lessons.indexOf(x) > lessons.indexOf(l)))
      lines.push("")
  }
}
lines.push(
  "## Woven objectives",
  "",
  "The main tables retain each act’s original exit. A return names the earlier skill to retrieve. A supplied recap can substitute for that skill unless it is also required. Style is practice without a mastery score.",
  "",
)
for (const [mode, heading] of [
  ["joint", "Joint decisions"],
  ["return", "Returns"],
  ["style", "Style"],
]) {
  lines.push(
    "### " + heading,
    "",
    "| ID | Focus | Student task | " +
      { joint: "Requires", return: "Retrieval prompt", style: "House rule" }[mode] +
      " |",
    "|---|---|---|---|",
  )
  for (const o of all.filter((o) => o.weave === mode)) {
    const focus = o.focus + (o.from ? " · " + o.from : "")
    lines.push(
      "| " + [o.id, focus, o.act, o.cue || o.rule || o.requires.join(", ")].join(" | ") + " |",
    )
  }
  lines.push("")
}
lines.push("## Open choices", "")
for (const d of review.decisions)
  lines.push("### " + d.title, "", d.case, "", d.cost, "", "**Decision test**  ", d.test, "")
lines.push(
  "## Source decisions",
  "",
  "These are proposed resolutions to the ten issues in the [older source review](../lesson-map/review.md). The book text is unchanged.",
  "",
  "| Owner | Decision |",
  "|---|---|",
)
for (const [id, note] of Object.values(review.issues)) lines.push("| " + id + " | " + note + " |")
const sequence = lines.join("\n") + "\n"
const dest = process.argv[2]
if (dest === "--write") writeFileSync(here("sequence.md"), sequence)
else assert.equal(read("sequence.md"), sequence, "Rebuild sequence.md with --write")
if (!dest || dest.startsWith("--")) console.log(JSON.stringify(counts))
else {
  const page = read("view.html")
    .replace("<!-- fonts -->", () => baseline(""))
    .replace("<!-- graph styles -->", () => "<style>" + read("graph.css") + "</style>")
    .replace("/* GRAPH_VIEW */", () => layout.toString() + "\n" + read("graph.js"))
    .replace(/\/\* PLAN_DATA \*\/\s*null/, () => snapshot)
  if (dest === "-") process.stdout.write(page)
  else writeFileSync(dest, page)
}
