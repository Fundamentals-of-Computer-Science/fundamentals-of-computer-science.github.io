/* Ordered, validated startup for the static beta HTML/JSX entries. */
;(() => {
  const root = document.getElementById("root")
  const scripts = [...document.querySelectorAll('script[type="text/funcs-jsx"]')]
  const executed = new Set()
  let pending

  const dependenciesReady = () => window.React && window.ReactDOM && window.Babel
  function status(failed) {
    root.dataset.bookStatus = failed ? "error" : "loading"
    const panel = document.createElement("section")
    panel.className = "lb-startup"
    panel.setAttribute("role", failed ? "alert" : "status")
    const heading = document.createElement(failed ? "h1" : "p")
    heading.textContent = failed ? "The lesson couldn’t load" : "Loading lesson…"
    panel.append(heading)
    if (failed) {
      const help = document.createElement("p")
      help.textContent = "Check your connection and try again. Your saved work is still here."
      const retry = document.createElement("button")
      retry.type = "button"
      retry.textContent = "Try again"
      retry.onclick = () => (dependenciesReady() ? start() : window.location.reload())
      panel.append(help, retry)
    }
    root.replaceChildren(panel)
  }

  async function download(script) {
    if (!script.src) return script.textContent
    let failure
    for (let attempt = 0; attempt < 2; attempt++) {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 10000)
      try {
        const response = await fetch(script.src, {
          signal: controller.signal,
          cache: attempt ? "reload" : "default",
        })
        if (!response.ok) throw new Error(`HTTP ${response.status}: ${script.src}`)
        const source = await response.text()
        if (!source.trim()) throw new Error(`Empty lesson script: ${script.src}`)
        return source
      } catch (error) {
        failure = error
      } finally {
        clearTimeout(timeout)
      }
    }
    throw failure
  }

  function execute(script, source) {
    const required = (script.getAttribute("data-requires") || "").split(/\s+/).filter(Boolean)
    const missing = required.filter((name) => window[name] == null)
    if (missing.length) throw new Error(`Lesson prerequisites missing: ${missing.join(", ")}`)
    const compiled = document.createElement("script")
    compiled.textContent = window.Babel.transform(source, {
      presets: ["react", "env"],
      filename: script.src || "beta-entry.jsx",
      sourceMaps: "inline",
    }).code
    let failure
    const onError = (event) => {
      failure = event.error || new Error(event.message)
      event.preventDefault()
    }
    window.addEventListener("error", onError)
    try {
      document.head.appendChild(compiled)
    } finally {
      window.removeEventListener("error", onError)
      compiled.remove()
    }
    if (failure) throw failure
    const exports = (script.getAttribute("data-exports") || "").split(/\s+/).filter(Boolean)
    const absent = exports.filter((name) => window[name] == null)
    if (absent.length) throw new Error(`Lesson script did not register: ${absent.join(", ")}`)
    executed.add(script)
  }

  function start() {
    if (root.dataset.bookStatus === "ready") return Promise.resolve()
    if (pending) return pending
    pending = (async () => {
      status(false)
      try {
        if (!dependenciesReady()) throw new Error("A lesson framework dependency did not load")
        const remaining = scripts.filter((script) => !executed.has(script))
        // Fetch concurrently; execute only after every response is valid, in
        // document order. A failed module must never be skipped before mount.
        const sources = await Promise.all(remaining.map(download))
        remaining.forEach((script, index) => execute(script, sources[index]))
        root.dataset.bookStatus = "ready"
      } catch (error) {
        console.error("Beta lesson startup failed.", error)
        status(true)
      }
    })()
    pending.finally(() => {
      pending = null
    })
    return pending
  }
  window.funcsBookStartup = start
  start()
})()
