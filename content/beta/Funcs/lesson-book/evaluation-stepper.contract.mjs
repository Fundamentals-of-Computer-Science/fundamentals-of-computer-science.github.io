import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import vm from "node:vm"
import { fileURLToPath } from "node:url"
import { transformSync } from "esbuild"
import * as Preact from "preact/compat"
import renderToString from "preact-render-to-string"

const here = path.dirname(fileURLToPath(import.meta.url))
const funcs = path.dirname(here)
const plain = (value) => JSON.parse(JSON.stringify(value))
const fixtures = [
  "flow-ch0-1-program-tour.jsx",
  "flow-ch1-1-boolean-values.jsx",
  "flow-ch1-2-simple-decisions.jsx",
  "flow-ch1-3-truth-tables-compound-evaluation.jsx",
  "tb-ch1-sequence.jsx",
  "tb-ch1-2-sequence.jsx",
  "tb-ch1-v1-sequence.jsx",
  "tb-ch2-sequence.jsx",
  "tb-grammar-proof-sequence.jsx",
]

function environment(React) {
  const listeners = []
  const media = () => ({
    matches: false,
    addEventListener: () => {},
    removeEventListener: () => {},
  })
  const sandbox = {
    React,
    console,
    requestAnimationFrame: () => 1,
    cancelAnimationFrame: () => {},
    matchMedia: media,
    window: {
      FUNCS_CHAPTERS: ["ch0", "ch1", "ch2", "ch3", "ch4"].map((id) => ({ id, label: id })),
      addEventListener: (...args) => listeners.push(args),
      removeEventListener: () => {},
      requestAnimationFrame: () => 1,
      cancelAnimationFrame: () => {},
      matchMedia: media,
    },
  }
  const context = vm.createContext(sandbox)
  function load(relative) {
    const filename = path.join(funcs, relative)
    const source = fs.readFileSync(filename, "utf8")
    const compiled = filename.endsWith(".jsx")
      ? transformSync(source, { loader: "jsx", format: "iife", target: "es2020" }).code
      : source
    vm.runInContext(compiled, context, { filename })
  }
  load("beta-release-state.js")
  load("lesson-kit/concept-lesson-kit.jsx")
  for (const fixture of fixtures) load(fixture)
  const api = sandbox.window
  const original = {
    build: api.funcsBuildAtomicEvaluationDetail,
    validate: api.funcsValidateStackedEvaluationDetail,
    renderer: api.FuncsStackedEvaluationDetail,
  }
  load("lesson-book/evaluation-stepper.jsx")
  return { api, original, listeners }
}

function collectDetails(root) {
  const seen = new WeakSet()
  const details = new Set()
  function visit(value) {
    if (!value || typeof value !== "object" || seen.has(value)) return
    seen.add(value)
    if (value.evalDetail && typeof value.evalDetail === "object") details.add(value.evalDetail)
    for (const child of Object.values(value)) visit(child)
  }
  visit(root)
  return [...details]
}

function nodes(node) {
  if (Array.isArray(node)) return node.flatMap(nodes)
  if (!node || typeof node !== "object") return []
  if (typeof node.type === "function") return nodes(node.type(node.props))
  return [node, ...nodes(node.props?.children)]
}
function text(node) {
  if (Array.isArray(node)) return node.map(text).join("")
  if (!node || typeof node !== "object") return node == null ? "" : String(node)
  if (typeof node.type === "function") return text(node.type(node.props))
  return text(node.props?.children)
}

// Run the actual renderer callbacks with retained hook state. Browser review
// separately checks font metrics, pointer targets, focus and contained scrolling.
function interactive() {
  const values = []
  const refs = []
  const dependencies = []
  let stateCursor = 0
  let refCursor = 0
  let effectCursor = 0
  let pending = []
  const React = {
    Fragment: "fragment",
    createElement: (type, props, ...children) => ({ type, props: { ...props, children } }),
    useMemo: (derive) => derive(),
    useRef: (initial) => {
      const index = refCursor++
      return (refs[index] ||= { current: initial })
    },
    useEffect: (effect, deps) => {
      const index = effectCursor++
      if (
        !dependencies[index] ||
        !deps ||
        deps.some((value, i) => value !== dependencies[index][i])
      ) {
        dependencies[index] = deps
        pending.push(effect)
      }
    },
    useState: (initial) => {
      const index = stateCursor++
      if (!(index in values)) values[index] = typeof initial === "function" ? initial() : initial
      return [
        values[index],
        (update) => {
          values[index] = typeof update === "function" ? update(values[index]) : update
        },
      ]
    },
  }
  const env = environment(React)
  function render(props) {
    stateCursor = refCursor = effectCursor = 0
    pending = []
    const rendered = nodes(env.api.LessonBookEvaluation(props))
    for (const effect of pending) effect()
    return rendered
  }
  return { ...env, render }
}

const env = environment(Preact)
const { api, original } = env
assert.equal(api.funcsBuildAtomicEvaluationDetail, original.build)
assert.equal(api.funcsValidateStackedEvaluationDetail, original.validate)
assert.equal(
  api.FuncsStackedEvaluationDetail,
  original.renderer,
  "The active book module must preserve the historical kit renderer.",
)
assert.equal(api.evBuild, original.build, "Book reveal timing must use the shared semantic engine.")
assert.equal(
  api.evValidate,
  original.validate,
  "Book validation must use the complete shared validator.",
)
assert.equal(typeof api.LessonBookEvaluation, "function")
assert.equal(typeof api.EvalStepper, "function")

const details = collectDetails(api)
assert.equal(details.length, 27, "Exercise every existing evaluation walkthrough.")
const fixtureSnapshot = JSON.stringify(details)
for (const detail of details) {
  const atomic = api.evBuild(detail)
  assert.deepEqual(plain(atomic), plain(original.build(detail)), detail.title)
  const validation = api.evValidate(detail)
  assert.equal(validation.valid, true, `${detail.title}: ${validation.missing.join(", ")}`)
  assert.equal(validation.stepCount, detail.steps.length)
  assert.equal(validation.blockCount, detail.blocks.length)
  const layout = api.evLayout(atomic)
  assert.ok(
    Number.isFinite(layout.width) && layout.width > 0,
    `${detail.title}: finite canvas width`,
  )
  assert.equal(layout.blocks.length, detail.blocks.length)
  for (const [index, block] of layout.blocks.entries()) {
    assert.equal(block.pos.length, detail.blocks[index].levels.length)
    assert.ok(block.pos.every(Number.isFinite), `${detail.title}: finite level positions`)
    assert.ok(Number.isFinite(block.right), `${detail.title}: finite block boundary`)
    if (detail.blocks[index].arrowAfter) assert.ok(Number.isFinite(block.arrowX))
  }
  const kinds = api.evKinds(atomic)
  assert.equal(
    kinds.length,
    atomic.revealCount,
    `${detail.title}: one progress tick per atomic state`,
  )
  assert.equal(kinds[0].kind, "start")
  assert.ok(kinds.every((step) => ["start", "eval", "subst"].includes(step.kind)))

  // Each already-revealed expression stays in the same column and row as later
  // results appear, including the recursive SumTo fixture with shared slots.
  const interactiveEnv = interactive()
  const positions = new Map()
  for (let start = 0; start < atomic.revealCount; start += 1) {
    const view = interactiveEnv.render({ detail, start })
    // Navigate with progress controls because a changed start prop need not reset
    // an already-mounted stepper unless the authored detail changes.
    const tick = view.find(
      (node) => node.props?.["aria-label"] === `Go to evaluation step ${start + 1}`,
    )
    assert.ok(tick, `${detail.title}: each reveal state remains directly selectable`)
    tick.props.onClick()
    const selected = interactiveEnv.render({ detail, start })
    assert.equal(selected.filter((node) => node.props?.["aria-current"] === "step").length, 1)
    for (const node of selected.filter((item) => item.props?.["data-ev"] != null)) {
      const key = node.props.key
      const position = { left: node.props.style.left, top: node.props.style.top }
      if (positions.has(key))
        assert.deepEqual(position, positions.get(key), `${detail.title}: ${key} moved`)
      else positions.set(key, position)
    }
  }
  assert.equal(
    interactiveEnv.listeners.length,
    0,
    "Evaluation must not register global arrow-key listeners.",
  )
  // Mobile must retain the same complete spatial history, not just the newest
  // block's text. Compare every expression, term bar, strike and across arrow.
  const phone = interactive(),
    desktop = interactive()
  const geometry = (view) =>
    view
      .filter((node) => /^(t|b|s|a)\d/.test(node.props?.key || ""))
      .map((node) => ({
        key: node.props.key,
        text: text(node),
        left: node.props.style.left,
        top: node.props.style.top,
        width: node.props.style.width,
      }))
  for (let step = 0; step < atomic.revealCount; step++) {
    const renderStep = (instance, mobile) => {
      instance
        .render({ detail, mobile })
        .find((node) => node.props?.["aria-label"] === `Go to evaluation step ${step + 1}`)
        .props.onClick()
      return instance.render({ detail, mobile })
    }
    const phoneView = renderStep(phone, true),
      desktopView = renderStep(desktop, false)
    assert.deepEqual(
      geometry(phoneView),
      geometry(desktopView),
      `${detail.title}: phone preserves the full stacked and substituted diagram at step ${step + 1}`,
    )
    const expectedLevels = atomic.blocks.flatMap((block, bi) =>
      block.showAt <= step
        ? block.levels.flatMap((level, li) => (level.showAt <= step ? [`t${bi}-${li}`] : []))
        : [],
    )
    assert.deepEqual(
      geometry(phoneView)
        .filter((node) => node.key.startsWith("t"))
        .map((node) => node.key),
      plain(expectedLevels),
      "All previously revealed expressions remain mounted",
    )
    for (const [bi, block] of atomic.blocks.entries()) {
      if (block.arrowAfter?.showAt <= step)
        assert.ok(
          geometry(phoneView).some((node) => node.key === `a${bi}`),
          "Substitution retains its across arrow",
        )
    }
  }
}
assert.equal(
  JSON.stringify(details),
  fixtureSnapshot,
  "Presentation must not rewrite authored lesson payloads.",
)

// A slot can retain a contextual bar after substitution, with its own timing
// and an empty active set. Those inherited fields are part of the kit contract.
const inherited = {
  title: "Retain a contextual slot bar",
  sourceLine: "Read();",
  layout: "verticalStack",
  steps: ["Start", "Evaluate", "Substitute", "Evaluate"].map((note) => ({ note })),
  stackSlots: [
    { expression: "1 + 1", evalSpan: [0, 5], label: "context", lineShowAt: 3, lineActiveAt: [] },
  ],
  blocks: [
    {
      levels: [
        { expression: "Read()", evalSpan: [0, 6], strike: { span: [0, 6] } },
        { expression: "1 + 1" },
      ],
      arrowAfter: {},
    },
    { levels: [{ expression: "1 + 1", slot: 0 }, { expression: "2" }] },
  ],
}
assert.equal(api.evValidate(inherited).valid, true)
const inheritanceEnv = interactive()
let inheritedView = inheritanceEnv.render({ detail: inherited, start: 2 })
assert.ok(
  !inheritedView.some((node) => node.props?.key === "b1-0"),
  "An inherited contextual bar waits for its slot's authored lineShowAt.",
)
inheritedView
  .find((node) => node.props?.["aria-label"] === "Go to evaluation step 4")
  .props.onClick()
inheritedView = inheritanceEnv.render({ detail: inherited, start: 2 })
const contextualBar = inheritedView.find((node) => node.props?.key === "b1-0")
assert.ok(contextualBar, "The inherited contextual bar appears at its specified step.")
assert.equal(
  contextualBar.props.children[0].props.style.background,
  "var(--dim)",
  "An inherited empty active set keeps the contextual bar dim.",
)
assert.ok(text(contextualBar).includes("context"), "The authored slot label remains visible.")

for (const mutate of [
  (detail) => {
    detail.blocks[0].showAt = 0
  },
  (detail) => {
    detail.blocks[0].arrowAfter.showAt = 2
  },
  (detail) => {
    detail.blocks[0].levels[0].showAt = 0
  },
  (detail) => {
    detail.blocks[0].levels[0].lineShowAt = 0
  },
  (detail) => {
    detail.blocks[0].levels.find((level) => level.strike).strike.showAt = 2
  },
]) {
  const invalid = plain(details[0])
  mutate(invalid)
  const result = api.evValidate(invalid)
  assert.equal(result.valid, false, "Fixture-authored reveal timing stays prohibited.")
  assert.ok(result.missing.some((message) => message.includes("timing is derived")))
  const rendered = renderToString(
    Preact.createElement(api.LessonBookEvaluation, { detail: invalid }),
  )
  assert.ok(
    rendered.includes("timing is derived"),
    "Invalid detail explains its authored timing error.",
  )
  assert.ok(
    !rendered.includes("Go to evaluation step"),
    "Invalid detail must not expose stepping controls.",
  )
}

const detail = plain(details[0])
detail.steps[0].note = "Read `name` before checking whether name < limit."
for (const theme of ["dark", "light"]) {
  const rendered = renderToString(
    Preact.createElement(
      "div",
      { "data-theme": theme },
      Preact.createElement(api.LessonBookEvaluation, { detail, acc: "var(--ck-acc)" }),
    ),
  )
  assert.ok(rendered.includes(`data-theme="${theme}"`))
  assert.ok(rendered.includes("var(--panel)"), "The card inherits the surrounding theme panel.")
  assert.ok(rendered.includes("var(--text)"), "Expression text inherits theme colors.")
  assert.ok(rendered.includes("var(--ck-acc)"), "The caller's mode accent reaches the renderer.")
  assert.ok(
    /<code[^>]*>name<\/code>/.test(rendered),
    "Backtick note fragments become readable inline code.",
  )
  assert.ok(rendered.includes("name &lt; limit"), "Authored prose remains escaped text.")
  assert.ok(!rendered.includes("<svg"), "The active book uses the supplied HTML evaluation layout.")
}

const actionEnv = interactive()
const props = { detail }
const current = (view) => view.find((node) => node.props?.["aria-current"] === "step")
const buttonNamed = (view, label) =>
  view.find((node) => node.type === "button" && text(node) === label)
let view = actionEnv.render(props)
assert.equal(current(view).props["aria-label"], "Go to evaluation step 1")
assert.equal(
  view.find((node) => node.props?.["aria-label"] === "Previous evaluation step").props.disabled,
  true,
)
const firstNext =
  api.evKinds(api.evBuild(detail))[1].kind === "eval" ? "Evaluate ↑" : "Substitute →"
buttonNamed(view, firstNext).props.onClick()
view = actionEnv.render(props)
assert.equal(current(view).props["aria-label"], "Go to evaluation step 2")
view.find((node) => node.props?.["aria-label"] === "Previous evaluation step").props.onClick()
view = actionEnv.render(props)
assert.equal(current(view).props["aria-label"], "Go to evaluation step 1")

for (const [key, expected] of [
  ["ArrowRight", 2],
  ["ArrowLeft", 1],
]) {
  let prevented = 0
  let stopped = 0
  const root = view.find((node) => node.props?.className?.split(" ").includes("ev-root"))
  assert.equal(root.props.tabIndex, 0, "The arrow-key interaction has an explicit focus target.")
  root.props.onKeyDown({
    key,
    target: { tagName: "DIV", closest: () => null, matches: () => false },
    preventDefault: () => prevented++,
    stopPropagation: () => stopped++,
  })
  view = actionEnv.render(props)
  assert.equal(current(view).props["aria-label"], `Go to evaluation step ${expected}`)
  assert.equal(prevented, 1, "Focused arrows must prevent page scrolling.")
  assert.equal(stopped, 1, "Focused arrows must not advance ancestor example controls.")
}
for (const ignored of [
  { key: "ArrowRight", ctrlKey: true },
  { key: "ArrowRight", altKey: true },
  { key: "ArrowRight", metaKey: true },
  { key: "ArrowRight", target: { tagName: "INPUT", closest: () => ({}), matches: () => true } },
  { key: "ArrowDown" },
]) {
  const root = view.find((node) => node.props?.className?.split(" ").includes("ev-root"))
  root.props.onKeyDown({
    target: { tagName: "DIV", closest: () => null, matches: () => false },
    preventDefault: () =>
      assert.fail("Modified arrows and text entry must keep native keyboard behavior."),
    stopPropagation: () =>
      assert.fail("Unowned keys must remain available to their intended control."),
    ...ignored,
  })
  view = actionEnv.render(props)
  assert.equal(current(view).props["aria-label"], "Go to evaluation step 1")
}
const last = detail.steps.length
view.find((node) => node.props?.["aria-label"] === `Go to evaluation step ${last}`).props.onClick()
view = actionEnv.render(props)
assert.ok(buttonNamed(view, "↺ Start over"), "Completion exposes an intentional restart.")
buttonNamed(view, "↺ Start over").props.onClick()
view = actionEnv.render(props)
assert.equal(current(view).props["aria-label"], "Go to evaluation step 1")

for (const [start, expected] of [
  [-5, 1],
  [2, 3],
  [999, last],
]) {
  const startEnv = interactive()
  const started = startEnv.render({ detail, mobile: true, acc: "var(--ck-acc)", start })
  assert.equal(
    current(started).props["aria-label"],
    `Go to evaluation step ${expected}`,
    "The public wrapper forwards and clamps the initial step.",
  )
  const root = started.find((node) => node.props?.className?.split(" ").includes("ev-root"))
  assert.equal(root.props.style["--ev-acc"], "var(--ck-acc)")
  assert.equal(
    started.find((node) => node.props?.["aria-label"] === "Previous evaluation step").props.style
      .height,
    48,
    "The public wrapper forwards phone sizing.",
  )
}

// A changed detail renders once with the previous hook state before its reset
// effect runs. Completed longer walkthroughs must stay safe during that frame.
const byLength = [...details].sort((a, b) => a.steps.length - b.steps.length)
const shorter = byLength[0]
const longer = byLength.at(-1)
assert.ok(shorter.steps.length < longer.steps.length)
const transitionEnv = interactive()
function completeLonger() {
  let completed = transitionEnv.render({ detail: longer })
  completed
    .find((node) => node.props?.["aria-label"] === `Go to evaluation step ${longer.steps.length}`)
    .props.onClick()
  completed = transitionEnv.render({ detail: longer })
  assert.ok(buttonNamed(completed, "↺ Start over"))
}
completeLonger()
let changed
assert.doesNotThrow(() => {
  changed = transitionEnv.render({ detail: shorter })
}, "The first render of a shorter detail must bound the previous completed step before reset effects run.")
assert.equal(current(changed).props["aria-label"], `Go to evaluation step ${shorter.steps.length}`)
assert.ok(
  buttonNamed(changed, "↺ Start over"),
  "The transient bounded final step exposes a coherent restart action.",
)
changed = transitionEnv.render({ detail: shorter })
assert.equal(
  current(changed).props["aria-label"],
  "Go to evaluation step 1",
  "The detail-change effect then restores the new walkthrough's opening state.",
)
const shorterNext =
  api.evKinds(api.evBuild(shorter))[1].kind === "eval" ? "Evaluate ↑" : "Substitute →"
assert.ok(
  buttonNamed(changed, shorterNext),
  "The reset state names the new walkthrough's next action.",
)

completeLonger()
const invalidTransition = {
  title: "Invalid shorter walkthrough",
  sourceLine: "Read();",
  layout: "verticalStack",
  steps: [],
  blocks: [],
}
assert.doesNotThrow(() => {
  changed = transitionEnv.render({ detail: invalidTransition })
}, "A completed walkthrough can also transition safely to invalid shorter detail.")
assert.ok(
  text(changed).includes("steps[]"),
  "The invalid replacement displays its validation error.",
)
assert.ok(
  !changed.some((node) => node.props?.["aria-label"]?.startsWith("Go to evaluation step")),
  "Invalid replacement detail exposes no stepping controls.",
)

console.log(
  "Lesson-book evaluation passed: 27 unchanged timelines, fixed HTML geometry, shared validation, theme tokens, inline-code notes, local keyboard stepping, progress, back/restart, forwarded props and safe shorter-detail transitions.",
)
