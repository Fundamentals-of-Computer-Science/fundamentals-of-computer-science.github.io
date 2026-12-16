import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import vm from "node:vm"
import { fileURLToPath } from "node:url"
import { transformSync } from "esbuild"

const funcs = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const manifest = JSON.parse(fs.readFileSync(path.join(funcs, "beta-release-manifest.json")))
const entry = fs.readFileSync(path.join(funcs, manifest.activeEntries[0].source), "utf8")
const tags = [...entry.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)].map(([, attrs, text]) => ({
  src: attrs.match(/src="([^"]+)"/)?.[1],
  type: attrs.match(/type="([^"]+)"/)?.[1] || "",
  exports: attrs.match(/data-exports="([^"]+)"/)?.[1] || "",
  requires: attrs.match(/data-requires="([^"]+)"/)?.[1] || "",
  textContent: text,
  getAttribute(name) {
    return name === "data-requires" ? this.requires : name === "data-exports" ? this.exports : null
  },
}))

for (const active of manifest.activeEntries) {
  const html = fs.readFileSync(path.join(funcs, active.source), "utf8")
  assert.doesNotMatch(html, /type="text\/babel"/, "Active entries have one startup owner")
  assert.equal((html.match(/src="lesson-book\/startup\.js\?/g) || []).length, 1)
  assert.match(
    html,
    /<script defer src="lesson-book\/startup\.js/,
    "Startup waits for the root element",
  )
  assert.match(
    html,
    /data-requires="[^"]*LessonBook/,
    "Entry mount declares its renderer prerequisites",
  )
}

async function run(initialMode) {
  let mode = initialMode,
    mounted = false
  const requests = new Map(),
    listeners = new Set(),
    errors = []
  const element = (tag) => ({
    tagName: tag,
    children: [],
    dataset: {},
    style: {},
    textContent: "",
    setAttribute(name, value) {
      this[name] = value
    },
    append(...nodes) {
      this.children.push(...nodes)
    },
    appendChild(node) {
      this.children.push(node)
      return node
    },
    replaceChildren(...nodes) {
      this.children = nodes
    },
    remove() {},
  })
  const root = element("div")
  const React = {
    createElement(type, props, ...children) {
      assert.ok(type, "Element type is invalid: got undefined")
      return { type, props: { ...props, children } }
    },
    Fragment: "fragment",
  }
  const document = {
    getElementById: () => root,
    querySelectorAll: () => tags.filter((s) => s.type === "text/funcs-jsx"),
    createElement: element,
    head: {
      appendChild(node) {
        try {
          vm.runInContext(node.textContent, context)
        } catch (error) {
          for (const listener of listeners)
            listener({ error, message: error.message, preventDefault() {} })
        }
        return node
      },
    },
  }
  const window = {
    React,
    ReactDOM: {
      createRoot: () => ({
        render(node) {
          if (node.type.name === "App") node = node.type(node.props)
          assert.equal(typeof node.type, "function", "Renderer must be ready before mounting")
          mounted = true
          root.replaceChildren(node)
        },
      }),
    },
    addEventListener(name, listener) {
      if (name === "error") listeners.add(listener)
    },
    removeEventListener(name, listener) {
      listeners.delete(listener)
    },
  }
  const sandbox = {
    window,
    document,
    React,
    ReactDOM: window.ReactDOM,
    console: {
      log() {},
      warn() {},
      error(...args) {
        errors.push(args)
      },
    },
    setTimeout,
    clearTimeout,
    AbortController,
    fetch: async (url) => {
      const file = url.split("?")[0]
      const count = (requests.get(file) || 0) + 1
      requests.set(file, count)
      const target = file.endsWith("lesson-book.jsx")
      if (target && mode === "delayed") await new Promise((resolve) => setTimeout(resolve, 10))
      if (target && (mode === "empty-always" || (mode === "empty-once" && count === 1)))
        return { ok: true, status: 200, text: async () => "" }
      if (target && mode === "failed-once" && count === 1) return { ok: false, status: 503 }
      if (target && mode === "unregistered-renderer")
        return { ok: true, status: 200, text: async () => "/* valid but incomplete module */" }
      if (target && mode === "execution-error")
        return {
          ok: true,
          status: 200,
          text: async () => 'throw new Error("Renderer execution failed")',
        }
      return {
        ok: true,
        status: 200,
        text: async () => fs.readFileSync(path.join(funcs, file), "utf8"),
      }
    },
  }
  sandbox.Babel = window.Babel = {
    transform: (source) => ({
      code: transformSync(source, { loader: "jsx", target: "es2015", format: "iife" }).code,
    }),
  }
  const context = vm.createContext(sandbox)
  // Native local scripts execute before the deferred book loader.
  for (const script of tags.filter(
    (s) => s.src && !s.type && !s.src.startsWith("https:") && !s.src.includes("startup.js"),
  ))
    vm.runInContext(fs.readFileSync(path.join(funcs, script.src.split("?")[0]), "utf8"), context)
  const loader = tags.find((s) => s.src?.includes("lesson-book/startup.js"))
  let failure
  if (loader) {
    vm.runInContext(fs.readFileSync(path.join(funcs, "lesson-book/startup.js"), "utf8"), context)
    await window.funcsBookStartup()
  } else {
    // Exercise the original entry on the same missing-module boundary before
    // fixing it: Babel skips the empty/failed source, then mounts an undefined component.
    try {
      for (const script of tags.filter((s) => s.type === "text/babel")) {
        const response = script.src ? await sandbox.fetch(script.src) : null
        const source = response ? (response.ok ? await response.text() : "") : script.textContent
        vm.runInContext(sandbox.Babel.transform(source).code, context)
      }
    } catch (error) {
      failure = error
    }
  }
  return {
    root,
    requests,
    errors,
    get mounted() {
      return mounted
    },
    failure,
    async retry() {
      mode = "normal"
      await window.funcsBookStartup()
    },
  }
}
for (const mode of ["normal", "empty-once", "failed-once", "delayed"]) {
  const result = await run(mode)
  assert.equal(
    result.mounted,
    true,
    `${mode}: must render, not leave a blank page. ${result.failure?.message || ""}`,
  )
  assert.equal(
    result.errors.length,
    0,
    `${mode}: a recovered download must not emit application errors`,
  )
}
const ready = await run("normal")
const mountedTree = ready.root.children[0]
await ready.retry()
assert.ok(
  ready.root.children[0] === mountedTree,
  "Starting an already mounted lesson must be a no-op",
)

for (const mode of ["empty-always", "execution-error", "unregistered-renderer"]) {
  const result = await run(mode)
  assert.equal(result.mounted, false)
  assert.equal(
    result.root.dataset.bookStatus,
    "error",
    `${mode}: failed startup must have a visible recovery state`,
  )
  assert.equal(result.errors.length, 1)
  const loadedCore = result.requests.get("tb-core.jsx")
  await result.retry()
  assert.equal(
    result.mounted,
    true,
    "Retry must resume without repeating successfully executed scripts",
  )
  if (mode === "execution-error") assert.equal(result.requests.get("tb-core.jsx"), loadedCore)
}
console.log(
  "Beta startup passed: normal/delayed loads, transient empty/503 recovery, persistent failure and retry, execution failure isolation.",
)
