// Build one catalogue from the method bank and the release-authorized Flow fixtures.
import { readFileSync } from "node:fs"
import { runInNewContext } from "node:vm"
export const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8")
const base = "../../content/beta/"
export const source = (path) => read(base + "Funcs/" + path)
const fixtures = {
  "c0-1": ["flow-ch0-1-program-tour.jsx", "Console input and output", "Console I/O", ["console"]],
  "c1-1": [
    "flow-ch1-1-boolean-values.jsx",
    "Boolean values and state",
    "Value → value",
    ["console", "choose"],
  ],
  "c1-2": [
    "flow-ch1-2-simple-decisions.jsx",
    "Simple decisions",
    "Value → value",
    ["choose", "console"],
  ],
  "c1-3": [
    "flow-ch1-3-truth-tables-compound-evaluation.jsx",
    "Compound expressions",
    "Value → value",
    ["choose"],
  ],
}
export const release = JSON.parse(source("beta-release-manifest.json"))
export function catalog(manifest = release) {
  const bank = Object.fromEntries(
    ["problems", "taxonomy", "tools", "signatures"].map((k) => [
      k,
      JSON.parse(read(base + "practice/data/" + k + ".json")),
    ]),
  )
  const { problems, taxonomy: t } = bank
  const sections = Object.fromEntries(
    t.branches.flatMap((b) => b.leaves.map((l) => [l.code, l.section])),
  )
  const course = {
    chapters: [],
    lessons: {},
    stacks: [],
    methodCount: problems.length,
    sectionCount: t.sections.length,
    topicCount: t.leafOrder.length,
  }
  const ids = new Set()
  function register(p, stack) {
    if (ids.has(p.id) || problems[p.index] !== p) throw Error("Problem identity conflict " + p.id)
    ids.add(p.id)
    p.stack = stack.id
    stack.ids.push(p.id)
  }
  const sectionsById = new Map(
    t.sections.map((s) => [s.num, { id: "section-" + s.num, num: s.num, name: s.name, ids: [] }]),
  )
  for (const p of problems) {
    if (p.removed) continue
    const last = p.plans
      .map((c) => sections[c])
      .sort()
      .at(-1)
    register(p, sectionsById.get(last))
  }
  for (const ch of manifest.chapters) {
    const chapter = { n: ch.n, title: ch.title, lessons: [] }
    course.chapters.push(chapter)
    if (ch.releaseStatus !== "released") continue
    for (const l of ch.lessons) {
      if (l.releaseStatus !== "released") continue
      if (!fixtures[l.id]) throw Error("Add a Flow fixture mapping for " + l.id)
      const [file, name, branch, needs] = fixtures[l.id]
      const window = {}
      runInNewContext(source(file), { window }, { filename: file, timeout: 1500 })
      const lesson = Object.values(window).find(
        (x) => x?.flow?.exercises && x.chapterId === ch.id && x.order === l.number,
      )
      if (!lesson) throw Error("Missing released fixture " + l.id)
      const num = ch.n + "." + l.number
      const stack = { id: l.id, lesson: l.id, num, name, ids: [] }
      const code = "lesson-" + l.id
      if (!t.sections.some((s) => s.num === num)) t.sections.push({ num, name, url: l.betaRoute })
      t.leafOrder.push(code)
      t.branches.find((b) => b.name === branch).leaves.push({ code, name, section: num })
      // A lesson stores references, never its own second copy of a problem.
      const { problems: exercises } = lesson.flow.exercises
      delete lesson.flow.exercises.problems
      for (const exercise of exercises) {
        if (!Number.isInteger(exercise.n) || !exercise.title || !exercise.statement)
          throw Error("Exercise needs a fixed number, title and statement")
        const id = "exercise-" + l.id + "-" + exercise.n
        const p = {
          index: problems.length,
          id,
          base: id,
          name: exercise.title,
          exercise,
          kind: "leaf",
          plans: [code],
          needs,
          pins: [],
          refs: ["console"],
          isVariant: false,
        }
        problems.push(p)
        register(p, stack)
      }
      if (!stack.ids.length) throw Error("Empty stack " + l.id)
      course.stacks.push(stack)
      course.lessons[l.id] = lesson
      chapter.lessons.push(l.id)
    }
  }
  course.stacks.push(...[...sectionsById.values()].filter((s) => s.ids.length))
  return { ...bank, course }
}
