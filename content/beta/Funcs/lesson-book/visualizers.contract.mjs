import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import vm from "node:vm"
import { fileURLToPath } from "node:url"
import { transformSync } from "esbuild"

const here = path.dirname(fileURLToPath(import.meta.url))
const funcs = path.dirname(here)
let nextId = 0
let hooks = null
const effects = []
const React = {
  Fragment: Symbol("Fragment"),
  createElement: (type, props, ...children) => ({ type, props: { ...props, children } }),
  useMemo: (derive) => derive(),
  useId: () => `source-${++nextId}`,
  useRef: (initial) => ({ current: initial }),
  useEffect: (effect) => {
    effects.push(effect)
  },
  useLayoutEffect: (effect) => {
    effects.push(effect)
  },
  useState: (initial) => {
    if (!hooks) return [typeof initial === "function" ? initial() : initial, () => {}]
    const current = hooks
    const index = current.cursor++
    if (!(index in current.values))
      current.values[index] = typeof initial === "function" ? initial() : initial
    return [
      current.values[index],
      (value) => {
        current.values[index] = typeof value === "function" ? value(current.values[index]) : value
      },
    ]
  },
}
const context = vm.createContext({ window: {}, React, console })
for (const relative of [
  "lesson-kit/concept-lesson-kit.jsx",
  "flow-ch0-1-program-tour.jsx",
  "flow-ch1-1-boolean-values.jsx",
  "flow-ch1-2-simple-decisions.jsx",
  "flow-ch1-3-truth-tables-compound-evaluation.jsx",
  "lesson-book/book-visualizers.jsx",
]) {
  const filename = path.join(funcs, relative)
  vm.runInContext(
    transformSync(fs.readFileSync(filename, "utf8"), {
      loader: "jsx",
      format: "iife",
      target: "es2020",
    }).code,
    context,
    { filename },
  )
}

function nodes(node) {
  if (!node || typeof node !== "object") return []
  if (Array.isArray(node)) return node.flatMap(nodes)
  if (typeof node.type === "function") return nodes(node.type(node.props))
  return [node, ...nodes(node.props?.children)]
}
function text(node) {
  if (node == null || typeof node === "boolean") return ""
  if (typeof node !== "object") return String(node)
  if (Array.isArray(node)) return node.map(text).join("")
  if (typeof node.type === "function") return text(node.type(node.props))
  return text(node.props?.children)
}
function sourceRows(node) {
  if (!node || typeof node !== "object") return []
  if (Array.isArray(node)) return node.flatMap(sourceRows)
  if (node.type?.name === "SourceRow") return [node]
  return sourceRows(node.props?.children)
}
function interactive(element) {
  const state = { values: [], cursor: 0 }
  return () => {
    state.cursor = 0
    hooks = state
    const result = element.type(element.props)
    hooks = null
    return result
  }
}

const api = context.window
for (const lesson of [
  api.CH0_PROGRAM_TOUR_LESSON,
  api.CH1_BOOLEAN_VALUES_LESSON,
  api.CH1_SIMPLE_DECISIONS_LESSON,
  api.CH1_COMPOUND_BOOLEAN_LESSON,
]) {
  const code = lesson.fullExample.code
  const unchanged = JSON.stringify(code)
  let inspected
  const view = api.LessonBookCode({
    code,
    active: code.lines[0].id,
    onLine: (line) => {
      inspected = line
    },
  })
  const rendered = nodes(view)
  const actions = rendered.filter((node) => node.props?.className === "lb-source-action")
  assert.equal(
    actions.length,
    code.lines.length,
    `${lesson.id}: each authored source row must appear once`,
  )
  assert.equal(new Set(actions.map((node) => node.props["aria-label"])).size, code.lines.length)
  actions[0].props.onClick()
  assert.equal(
    inspected.id,
    code.lines[0].id,
    "Source inspection must preserve the execution row id",
  )
  assert.equal(inspected.text, code.lines[0].text)
  assert.equal(JSON.stringify(code), unchanged, "Source overlays must not alter authored content")
  const displayed = text(view)
  for (const goal of Object.values(code.goals))
    assert.ok(displayed.includes(goal.label), "Authored goals must remain visible")
  for (const subgoal of Object.values(code.subgoals))
    assert.ok(
      displayed.includes(subgoal.label),
      "Frame segments must retain authored subgoal labels",
    )

  const explanatoryRow = sourceRows(view).find((node) => node.props.row.translation)
  const renderRow = interactive(explanatoryRow)
  let row = nodes(renderRow())
  const explain = row.find((node) => node.props?.className === "lb-source-explain")
  assert.equal(explain.type, "button", "Translation access must be a keyboard-operable control")
  assert.equal(explain.props["aria-expanded"], false)
  assert.equal(
    row.find((node) => node.props?.id === explain.props["aria-controls"]).props.hidden,
    true,
  )
  explain.props.onClick()
  row = nodes(renderRow())
  assert.equal(
    row.find((node) => node.props?.className === "lb-source-explain").props["aria-expanded"],
    true,
  )
  const details = row.find((node) => node.props?.id === explain.props["aria-controls"])
  assert.equal(details.props.hidden, false)
  assert.ok(
    text(details).includes(explanatoryRow.props.row.translation),
    "Opening Explain must reveal the authored translation",
  )
}

const tour = api.CH0_PROGRAM_TOUR_LESSON.fullExample.code
assert.equal(tour.lines[0].translation, 'Display the string "Type your name: " to the console.')
assert.equal(tour.lines[0].subgoalLabel, "Prompt the user for their name.")
assert.equal(tour.lines[1].subgoalLabel, "Retrieve user input.")
assert.equal(new Set(tour.lines.map((row) => row.subgoalLabel)).size, 5)
const tourRows = sourceRows(api.LessonBookCode({ code: tour, compact: true }))
for (const source of tourRows) {
  const { row } = source.props
  const translation = api.LessonBookTranslation({ row, tokens: tour.tokens })
  assert.equal(text(translation), row.translation, "Token colors must preserve the English reading")
  const pieces = nodes(source).filter((node) => node.props.className?.startsWith("lb-token-"))
  const phrases = nodes(translation)
  const links = row.translationParts.filter((part) => part.token)
  assert.equal(phrases.length, links.length)
  for (const [index, { token, text: phrase }] of links.entries()) {
    const piece = pieces.find((node) => text(node) === token)
    assert.ok(piece, `Line ${row.num} must contain the linked token ${token}`)
    assert.equal(phrases[index].props.className, piece.props.className)
    assert.equal(text(phrases[index]), phrase || token)
  }
}

let nestedInspection
const nested = {
  subgoals: {
    branch: { id: "branch", n: "B.a", label: "Choose a branch" },
    body: { id: "body", n: "B.b", label: "Run the guarded action" },
  },
  frame: [
    {
      kind: "wrap",
      subgoal: "branch",
      header: "test",
      body: [{ kind: "seg", subgoal: "body" }],
      footer: "end",
    },
  ],
  lines: [
    { id: "test", num: 3, text: "if (ready) {", subgoal: "branch" },
    {
      id: "action",
      num: 4,
      text: "Run();",
      subgoal: "body",
      scope: [
        { id: "nested", text: "Remember();", translation: "Keep the result.", badge: "body" },
      ],
    },
    { id: "end", num: 5, text: "}", subgoal: "branch" },
  ],
}
const framed = nodes(
  api.LessonBookCode({
    code: nested,
    active: "nested",
    onLine: (line) => {
      nestedInspection = line
    },
  }),
)
const nestedActions = framed.filter((node) => node.props?.className === "lb-source-action")
assert.equal(nestedActions.length, 4, "A frame wrap must not duplicate or drop nested source rows")
nestedActions.find((node) => node.props["aria-current"] === "step").props.onClick()
assert.equal(
  nestedInspection.id,
  "nested",
  "The active nested row must inspect its own execution id",
)
assert.equal(nestedInspection.badge, "body", "Source role metadata must survive normalization")
assert.ok(
  framed.some((node) => node.props?.className === "lb-source-role" && text(node) === "body"),
)
const plain = nodes(api.LessonBookCode({ code: "int count = 0;\nConsole.WriteLine(count);" }))
const plainRows = plain.filter((node) => node.props?.className?.startsWith("lb-source-row "))
assert.equal(plainRows.length, 2)
for (const row of plainRows) {
  assert.ok(!row.props.className.includes("has-explanation"))
  assert.ok(
    !row.props.children.flat().some((child) => child?.type === "span" && !child.props.className),
    "Rows without explanations must not reserve an empty action cell.",
  )
}
assert.equal(
  plain.filter((node) => node.props?.className === "lb-source-text").length,
  2,
  "Plain string programs must retain both source rows",
)

// Compact evidence keeps the program mounted inside a bounded native viewport.
for (const lesson of [
  api.CH0_PROGRAM_TOUR_LESSON,
  api.CH1_BOOLEAN_VALUES_LESSON,
  api.CH1_SIMPLE_DECISIONS_LESSON,
  api.CH1_COMPOUND_BOOLEAN_LESSON,
]) {
  const code = lesson.fullExample.code
  const compact = api.LessonBookCode({ code, active: code.lines[0].id, compact: true })
  const compactRows = sourceRows(compact)
  assert.equal(
    compactRows.length,
    code.lines.length,
    "Source continuity keeps every authored row mounted",
  )
  assert.ok(compact.props.style["--lb-source-rows"] <= 6, "Pinned source viewport remains bounded")
  assert.ok(compactRows.some((row) => row.props.row.id === code.lines[0].id))
  assert.equal(
    nodes(compact).some(
      (node) =>
        node.props?.className === "lb-source-action" ||
        node.props?.className === "lb-source-explain",
    ),
    false,
    "Compact readable source must not add small competing controls",
  )
  const annotations = api.LessonBookCode({ code, annotations: true, onLine: () => {} })
  const full = text(annotations)
  for (const line of code.lines) {
    assert.ok(full.includes(line.text), "Source details must retain every authored source row")
    if (line.translation) assert.ok(full.includes(line.translation))
  }
  for (const label of [...Object.values(code.goals), ...Object.values(code.subgoals)])
    assert.ok(full.includes(label.label), "Source details must retain authored goals and subgoals")
  for (const token of Object.values(code.tokens || {}))
    if (token.description)
      assert.ok(
        full.includes(token.description),
        "Source details must retain authored token definitions",
      )
  assert.equal(
    nodes(annotations).some((node) => node.props?.className === "lb-source-explain"),
    false,
    "The supporting disclosure must not require additional per-row disclosure clicks",
  )
}
const longSource = {
  lines: Array.from({ length: 16 }, (_, i) => ({
    id: `long-${i + 1}`,
    num: i + 1,
    text: `Step${i + 1}();`,
  })),
}
const longCompact = api.LessonBookCode({ code: longSource, active: "long-12", compact: true })
assert.deepEqual(
  sourceRows(longCompact).map((node) => node.props.row.id),
  Array.from({ length: 16 }, (_, i) => `long-${i + 1}`),
  "Long source must preserve the same row sequence instead of swapping a context slice",
)
assert.equal(longCompact.props.style["--lb-source-rows"], 6)
assert.ok(text(longCompact).includes("16 lines · Scroll vertically to view all"))

// A single logical statement can exceed the physical viewport after wrapping.
// Annotations are taller than its source text and must not create extra markers.
const oversizedText = `bool ready = ${"doorClosed && ".repeat(24)}recordedDoorClosed;`
const wrappedCode = { lines: [{ id: "wrapped", num: 7, text: oversizedText }] }
const renderWrapped = interactive({
  type: api.LessonBookCode,
  props: { code: wrappedCode, active: "wrapped", compact: true, viewportRows: 5 },
})
const firstEffect = effects.length
const beforeMeasurement = renderWrapped()
let physicalRowHeight = 280
let sourceContentHeight = 224
const physicalRow = {
  dataset: { sourceRow: "wrapped" },
  getBoundingClientRect: () => ({ top: 0, height: physicalRowHeight }),
}
const sourceContent = {
  closest: () => physicalRow,
  getBoundingClientRect: () => ({ height: sourceContentHeight }),
}
let aligned
const alignments = []
const physicalSource = {
  children: [physicalRow],
  querySelectorAll: () => [sourceContent],
  clientHeight: 140,
  scrollHeight: 280,
  scrollTop: 0,
  getBoundingClientRect: () => ({ top: 0 }),
  scrollTo: (options) => {
    aligned = options
    alignments.push(options)
  },
}
nodes(beforeMeasurement).find(
  (node) => node.props?.className === "lb-source-scroll",
).props.ref.current = physicalSource
context.getComputedStyle = () => ({ lineHeight: "32px" })
context.document = {}
let resizeSource
let disconnected = false
const observed = []
context.ResizeObserver = class {
  constructor(callback) {
    resizeSource = callback
  }
  observe(element) {
    observed.push(element)
  }
  disconnect() {
    disconnected = true
  }
}
const cleanupMeasurement = effects[firstEffect + 1]()
const measured = renderWrapped()
assert.equal(
  sourceRows(measured)[0].props.visualLines,
  7,
  "Only physical code lines determine continuation marks",
)
assert.equal(aligned.top, 0, "An oversized statement starts at its first visual line")
assert.equal(aligned.behavior, "instant", "Layout correction does not animate a resize")
assert.ok(
  text(measured).includes("1 line · Scroll vertically to view all"),
  "Physical overflow is announced even with one logical row",
)
assert.ok(text(measured).includes("Wrapped rows continue the same line"))
const measuredNodes = nodes(measured)
assert.equal(
  text(measuredNodes.find((node) => node.props?.className === "lb-source-line-content")),
  oversizedText,
  "Copyable source excludes continuation decorations",
)
assert.equal(
  text(measuredNodes.find((node) => node.props?.className === "lb-source-number")),
  "7",
  "The active statement keeps its original line number",
)
assert.equal(
  measuredNodes.filter((node) => node.type === "svg").length,
  7,
  "Six continued rows plus a legend use non-text marks",
)
assert.deepEqual(
  observed,
  [physicalSource, sourceContent],
  "One observer watches the pane and its actual code content",
)
physicalSource.scrollTop = 37
resizeSource()
assert.equal(
  alignments.length,
  1,
  "A resize with unchanged vertical geometry preserves manual source scrolling",
)
sourceContentHeight = 256
physicalRowHeight = physicalSource.scrollHeight = 312
resizeSource()
assert.equal(alignments.length, 2, "Changed wrap geometry realigns the source")
assert.equal(aligned.behavior, "instant")
assert.equal(sourceRows(renderWrapped())[0].props.visualLines, 8)
effects[firstEffect]()
effects[firstEffect]()
context.window.matchMedia = () => ({ matches: true })
effects[firstEffect]()
assert.deepEqual(
  alignments.slice(-3).map((alignment) => alignment.behavior),
  ["instant", "smooth", "instant"],
  "Source reset, ordinary navigation, and reduced motion retain distinct alignment behavior",
)
cleanupMeasurement()
assert.equal(disconnected, true)
delete context.getComputedStyle
delete context.document
delete context.ResizeObserver
delete context.window.matchMedia
assert.equal(
  sourceRows(api.LessonBookCode({ code: nested, active: "nested", compact: true })).length,
  4,
)

const navigableSource = nodes(
  api.LessonBookCode({ code: nested, onLine: () => {}, canNavigate: (row) => row.id !== "end" }),
)
assert.equal(
  navigableSource.filter((node) => node.props?.className === "lb-source-action").length,
  3,
  "Source rows without an execution event must remain readable, without fake navigation controls",
)
assert.ok(
  navigableSource.some((node) => node.props?.className === "lb-source-text" && text(node) === "}"),
)

const previous = { memory: [{ name: "count", type: "int", value: "0" }] }
const current = { memory: [{ name: "count", type: "int", value: "1" }] }
const memory = nodes(api.LessonBookMemory({ state: current, prior: previous }))
assert.ok(memory.some((node) => node.props?.className === "lb-memory changed"))
assert.ok(
  memory.some((node) => node.type === "del" && text(node) === "0"),
  "Changed bindings must preserve the previous value",
)
assert.ok(
  memory.some((node) => node.type === "strong" && text(node) === "1"),
  "Memory must show the current authored value",
)
assert.equal(
  nodes(api.LessonBookMemory({ state: current, prior: current })).some(
    (node) => node.props?.className === "lb-memory changed",
  ),
  false,
)

const structured = {
  memory: [],
  stack: [{ name: "values", type: "double[]", ref: "array", addr: "0x200" }],
  heap: [
    {
      id: "array",
      addr: "0x200",
      type: "double[2]",
      shape: "array",
      elements: ["72.3", "71.5"],
      changed: [0],
    },
    {
      id: "node",
      addr: "0x300",
      type: "Node",
      fields: { Value: "8", Next: { ref: "array", addr: "0x200" } },
    },
  ],
}
const shapeView = api.LessonBookMemory({ state: structured })
function delegates(node) {
  if (!node || typeof node !== "object") return []
  if (Array.isArray(node)) return node.flatMap(delegates)
  return [node, ...delegates(node.props?.children)]
}
assert.ok(
  delegates(shapeView).some(
    (node) => node.type === api.FuncsMemoryStatePanel && node.props.state === structured,
  ),
  "Structured memory must use the existing shared grammar renderer",
)
for (const value of ["Stack Frame", "Heap", "0x200", "72.3", "71.5", "0x300", "Next", "8"])
  assert.ok(text(shapeView).includes(value), `Shared memory shapes must retain ${value}`)

console.log(
  "Lesson-book visualizers passed: canonical annotations, compact source context, keyboard explanations, nested execution ids, memory deltas and shared heap/stack shapes.",
)

for (const source of [
  "Console.WriteLine(food.Length);",
  "string food = Console.ReadLine();",
  'Console.WriteLine("hello");',
  "Read(veryLongIdentifierThatMustStillWrapNormally);  ",
  'var text = "🧠";',
]) {
  const view = nodes(api.LessonBookCode({ code: [source] }))
  const content = view.find((node) => node.props?.className === "lb-source-line-content")
  assert.equal(text(content), source, "Punctuation wrapping preserves exact authored source")
  const tail = view.find((node) => node.props?.className === "lb-source-tail")
  assert.ok(tail, "Closing punctuation has a short unbroken source tail")
  assert.match(text(tail), /[)\]};,]+$/u, "Keep the previous source token with closing punctuation")
  assert.ok(
    text(tail).length < source.length,
    "Long tokens outside the small tail remain wrappable",
  )
}
