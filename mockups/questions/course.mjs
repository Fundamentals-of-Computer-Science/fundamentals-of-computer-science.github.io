// The course catalog (content/docs/catalog/) owns lessons, objectives and
// problem-kinds. Studio reads their IDs from here and writes back one item
// record per reviewed question. Question bodies stay in the Studio draft.
import { course as bundled } from "./course-data.mjs"

export const bar = 3 // committed items per assessed objective (quiz + exercises)

// Read the YAML front matter that catalog notes use: one `key: value` per line,
// where a value is JSON, a [list], a "[[wiki link]]" or a bare string.
export function frontMatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)
  if (!m) return null
  const out = {}
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z_][\w-]*):\s*(.*?)\s*(#.*)?$/.exec(line)
    if (kv) out[kv[1]] = value(kv[2])
  }
  return out
}
const unlink = (s) => s.replace(/^\[\[(.*)\]\]$/, "$1")
function value(raw) {
  if (raw === "") return ""
  try {
    const v = JSON.parse(raw)
    return typeof v === "string" ? unlink(v) : Array.isArray(v) ? v.map((x) => (typeof x === "string" ? unlink(x) : x)) : v
  } catch {}
  if (/^\[.*\]$/.test(raw))
    return raw
      .slice(1, -1)
      .split(",")
      .map((x) => unlink(x.trim().replace(/^["']|["']$/g, "")))
      .filter(Boolean)
  return unlink(raw.replace(/^["']|["']$/g, ""))
}

// Records → the lists Studio offers. Unknown record types are ignored.
export function courseFrom(records) {
  const course = { lessons: [], objectives: [], problemKinds: [] }
  for (const r of records) {
    if (!r) continue
    if (r.record === "lesson" && r.id) course.lessons.push({ id: r.id, title: r.title || r.id })
    if (r.record === "objective" && r.id)
      course.objectives.push({
        id: r.id,
        lesson: r.lesson || "",
        level: r.level || "",
        assessed: r.assessed !== false,
      })
    if (r.record === "problem-kind" && r.number != null)
      course.problemKinds.push({ id: String(r.number), name: r.name || "", status: r.status || "" })
  }
  // Objective notes link their lesson by its full name; Studio stores the lesson ID.
  const byTitle = new Map(course.lessons.map((l) => [l.title, l.id]))
  for (const o of course.objectives) o.lesson = byTitle.get(o.lesson) || o.lesson
  for (const list of Object.values(course)) list.sort((a, b) => a.id.localeCompare(b.id, "en", { numeric: true }))
  return course
}

// The objectives a question is evidence for: one per part when parts name
// their own (two-part items), otherwise the question's.
export const objectivesOf = (q) => {
  const own = q.parts.map((p) => p.objective).filter(Boolean)
  return [...new Set(own.length ? own : q.objective ? [q.objective] : [])]
}

// ID problems. An empty field is allowed; a field naming something the catalog
// lacks is not, and neither is an objective from a different lesson.
export function courseWarnings(q, course = bundled) {
  const out = []
  const lessons = new Set(course.lessons.map((x) => x.id))
  const kinds = new Set(course.problemKinds.map((x) => x.id))
  const objectives = new Map(course.objectives.map((x) => [x.id, x]))
  if (q.lesson && !lessons.has(q.lesson)) out.push("Lesson " + q.lesson + " is not in the catalog.")
  if (q.problemKind && !kinds.has(String(q.problemKind)))
    out.push("Problem-kind " + q.problemKind + " is not in the catalog.")
  for (const id of objectivesOf(q)) {
    const o = objectives.get(id)
    if (!o) out.push("Objective " + id + " is not in the catalog.")
    else if (q.lesson && o.lesson && o.lesson !== q.lesson)
      out.push("Objective " + id + " belongs to " + o.lesson + ", not " + q.lesson + ".")
  }
  return out
}

// Committed quiz items per assessed objective. Pre-quiz items build an
// objective but do not count; exercises are counted in the catalog itself.
export function coverage(deck, course = bundled) {
  const counts = new Map()
  for (const q of deck.quiz) for (const id of objectivesOf(q)) counts.set(id, (counts.get(id) || 0) + 1)
  // Only the lessons this draft names, directly or through an objective.
  const byId = new Map(course.objectives.map((o) => [o.id, o]))
  const lessons = new Set(
    [...deck.pre, ...deck.quiz].flatMap((q) => [q.lesson, ...objectivesOf(q).map((id) => byId.get(id)?.lesson)]).filter(Boolean),
  )
  return course.objectives
    .filter((o) => o.assessed && lessons.has(o.lesson))
    .map((o) => ({ objective: o.id, lesson: o.lesson, quiz: counts.get(o.id) || 0, bar }))
}

// One catalog item note for a reviewed question. `generated_by: studio` marks
// notes the publisher may overwrite; hand-written notes are left alone.
export function itemRecord(q, stage, index) {
  const objectives = objectivesOf(q)
  const front = {
    id: q.id,
    record: "item",
    generated_by: "studio",
    studio_question: q.id,
    revision: q.rev,
    stage,
    position: index + 1,
    lesson: q.lesson ? "[[" + q.lesson + "]]" : "",
    objective: objectives.length === 1 ? "[[" + objectives[0] + "]]" : objectives.map((x) => "[[" + x + "]]"),
    "problem-kind": q.problemKind ? String(q.problemKind) : "",
    level: q.level,
    status: "reviewed",
  }
  const yaml = Object.entries(front)
    .map(([k, v]) => k + ": " + JSON.stringify(v))
    .join("\n")
  return "---\n" + yaml + "\n---\n\n" + q.prompt + "\n\nGenerated by the question Studio publisher. Edit the question in Studio and publish again.\n"
}
export { bundled as course }
