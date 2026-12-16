// The canvas view uses text bindings, loops and conditions. Render from native
// templates so authored problem text is always inserted as text, not HTML.
const binding = /^\{\{\s*([\w.]+)\s*\}\}$/
const bindings = /\{\{\s*([\w.]+)\s*\}\}/g

function lookup(scope, path) {
  const [name, ...keys] = path.split(".")
  const frame = scope.findLast((value) => Object.hasOwn(value, name))
  return keys.reduce((value, key) => value?.[key], frame?.[name])
}

function resolve(scope, text) {
  const match = binding.exec(text)
  if (match) return lookup(scope, match[1])
  return text.replace(bindings, (_, path) => lookup(scope, path) ?? "")
}

function renderChildren(node, scope, output) {
  for (const child of node.childNodes) renderNode(child, scope, output)
}

function renderNode(node, scope, output) {
  if (node.nodeType === Node.TEXT_NODE) {
    output.append(document.createTextNode(String(resolve(scope, node.data) ?? "")))
    return
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return

  const value = resolve(scope, node.getAttribute("value") ?? "")
  switch (node.localName) {
    case "sc-if":
      if (value) renderChildren(node, scope, output)
      return
    case "sc-for":
      for (const item of resolve(scope, node.getAttribute("list"))) {
        renderChildren(node, [...scope, { [node.getAttribute("as")]: item }], output)
      }
      return
    case "sc-use": {
      const template = document.getElementById(node.getAttribute("template"))
      renderChildren(template.content, [...scope, { view: value }], output)
      return
    }
  }

  const element = node.cloneNode(false)
  for (const { name, value: source } of node.attributes) {
    if (!source.includes("{{")) continue
    const bound = resolve(scope, source)
    if (name.startsWith("data-action-")) {
      element.removeAttribute(name)
      if (typeof bound === "function") element.addEventListener(name.slice(12), bound)
    } else if (["checked", "disabled", "selected"].includes(name)) {
      element.toggleAttribute(name, Boolean(bound))
    } else if (bound == null) {
      element.removeAttribute(name)
    } else {
      element.setAttribute(name, String(bound))
    }
  }
  renderChildren(node, scope, element)
  output.append(element)
}

export class View {
  setState(patch) {
    this.state = { ...this.state, ...patch }
    this.scheduleRender()
  }
}

export function mount(root, template, component) {
  let queued = false
  let previous = null

  function render() {
    const { screen, stage, mode, i } = component.state
    const active = document.activeElement
    const key = root.contains(active) ? active.dataset.focusKey : null
    const selection =
      key && typeof active.selectionStart === "number"
        ? [active.selectionStart, active.selectionEnd, active.selectionDirection]
        : null
    const previousGrid = root.querySelector(".topic-scroll")
    const scrollLeft = previousGrid?.scrollLeft ?? 0
    const scrollTop = previousGrid?.scrollTop ?? 0
    const output = document.createDocumentFragment()

    renderChildren(template.content, [component.renderVals()], output)
    root.replaceChildren(output)
    const grid = root.querySelector(".topic-scroll")
    if (grid) grid.scrollTo(scrollLeft, scrollTop)

    const newScreen =
      previous && (previous.screen !== screen || (screen === "session" && previous.i !== i))
    const newStage = previous && screen === "session" && previous.stage !== stage
    const next = key && root.querySelector('[data-focus-key="' + CSS.escape(key) + '"]')
    if (newScreen) {
      root.querySelector("[data-view-heading]")?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    } else if (newStage) {
      root.querySelector("[data-stage-heading]")?.focus()
    } else if (next) {
      next.focus({ preventScroll: true })
      if (selection) next.setSelectionRange(...selection)
    } else if (previous && previous.mode !== mode) {
      root.querySelector("[data-view-heading]")?.focus()
    }

    previous = { screen, stage, mode, i }
  }

  component.scheduleRender = () => {
    if (queued) return
    queued = true
    queueMicrotask(() => {
      queued = false
      render()
    })
  }
  render()
}
