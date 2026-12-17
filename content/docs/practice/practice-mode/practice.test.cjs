// Run with Node from any directory. Keep the old link and progress code as compatibility fixtures.
const path = require("node:path")
const fs = require("node:fs")
const assert = require("node:assert/strict")
const { JSDOM } = require("jsdom")
const esbuild = require("esbuild")
const dir = path.resolve(__dirname, "../../../beta/practice")
const tick = () => new Promise((r) => setImmediate(r))
async function open(hash = "") {
  const read = (f) => fs.readFileSync(path.join(dir, f), "utf8")
  const dom = new JSDOM(read("index.html"), {
    url: "https://example.org/beta/practice/" + hash,
    runScripts: "outside-only",
  })
  const w = dom.window,
    d = w.document
  // Freeze the date for the legacy progress code, which encodes days since review.
  w.Date.now = () => Date.UTC(2026, 0, 1 + 344)
  w.CSS = { escape: (s) => s }
  w.HTMLElement.prototype.scrollTo = () => {}
  w.scrollTo = () => {}
  w.HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  w.matchMedia = () => ({ matches: false, addEventListener() {} })
  w.fetch = async (url) => ({
    ok: true,
    json: () => JSON.parse(read("data/" + url.pathname.split("/").pop())),
  })
  let copied = []
  w.navigator.clipboard = { writeText: async (text) => copied.push(text) }
  w.eval(read("theme.js"))
  w.eval(
    esbuild.buildSync({
      entryPoints: [dir + "/practice.js"],
      bundle: true,
      write: false,
      format: "iife",
      define: { "import.meta.url": JSON.stringify(w.location.href) },
    }).outputFiles[0].text,
  )
  await tick()
  let q = (s) => d.querySelector(s),
    key = (k) => q('[data-focus-key="' + k + '"]')
  let click = async (el) => {
    assert(el)
    el.click()
    await tick()
  }
  let press = async (k) => {
    assert(key(k), k)
    await click(key(k))
  }
  let btn = async (name) => {
    let b = [...d.querySelectorAll("button")].find((el) => el.textContent.trim() == name)
    assert(b, name)
    await click(b)
  }
  let set = async (k, v, event = "input") => {
    let e = key(k)
    e.value = v
    e.dispatchEvent(new w.Event(event))
    await tick()
  }
  assert(key("start"), d.body.innerText)
  return { d, w, q, key, click, press, btn, set, copied }
}
;(async () => {
  const hash = "set=AQQB_____4QHBgB8AAAAAA"
  const prev = "FC1.AgwBWAEHEAAAAQEhABKN"
  const { q, key, click, press, btn, set, copied, d } = await open("#" + hash)
  const problems = require(path.join(dir, "data/problems.json"))
  const signatures = require(path.join(dir, "data/signatures.json"))
  for (const pr of problems.filter((p) => !p.removed)) {
    const prompt = pr.statement.map((block) => block.text).join(" ")
    assert.doesNotMatch([prompt, pr.examples, pr.extraChecks].join(" "), /\b\d+\.\d+[a-z]?-[A-Z]\b/)
    assert.ok(!pr.extraChecks?.includes("\\n"), pr.id + " contains a literal line separator")
    for (const group of pr.pins)
      assert.ok(group.length && group.every((t) => !pr.forbid?.includes(t)), pr.id)
    const signature = signatures[pr.id] || signatures[pr.base]
    if (!signature) continue
    const name = signature.split("(")[0].split(" ").pop().replace(/<T>$/, "")
    assert(prompt.includes(name), pr.name)
    if (prompt.startsWith("Add a method")) assert.match(signature, /^public /)
    if (prompt.startsWith("Write a method")) assert.match(signature, /^static /)
  }
  assert(q(".shared-notice"))
  assert.match(q("#set-summary").textContent, /^153 problems match/)
  assert.match(key("review-through").getAttribute("aria-valuetext"), /^Section 3.3, /)
  await press("share")
  assert.equal(copied.length, 0)
  await press("copy-link")
  assert.equal(new URL(copied[0]).hash, "#" + hash)
  await press("progress")
  assert(q("#practice-progress").textContent.includes("No sets yet"))
  await set("progress-input", "invalid")
  await press("load-code")
  assert(q("#practice-progress").textContent.includes("didn’t"))
  await set("progress-input", prev)
  await press("load-code")
  assert.equal(key("progress-output").value, prev)
  await press("copy-code")
  assert.equal(copied.at(-1), prev)
  await press("advanced")
  await press("clear-topics")
  assert(key("start").disabled)
  assert.match(key("review-through").getAttribute("aria-valuetext"), /custom topics \(0\)/)
  assert.equal(key("tool-console").textContent.trim(), "Console input and output")
  const id = q(".topic-check").dataset.cell
  await press("inspect-" + id)
  assert(q("#topic-detail"))
  assert(key("start").disabled)
  await press("cell-" + id)
  assert.equal(key("cell-" + id).getAttribute("aria-checked"), "true")
  assert(!key("start").disabled)
  await press("inspect-" + id)
  assert(!q("#topic-detail"))
  assert.equal(key("cell-" + id).getAttribute("aria-checked"), "true")
  assert.match(q("#review-through-label").textContent, /Custom topics \(1\)/)
  await btn("Reset to book sections")
  assert.match(q("#review-through-label").textContent, /Section 3.3/)
  await press("tool-for")
  await press("tool-recursion")
  assert(q(".section-stack [role=status]").textContent.includes("Recursion"))
  await press("any-tools")
  await press("mode-browse")
  assert.equal(d.querySelectorAll(".problem-toggle").length, 288)
  await set("search", "nonsenseqqq")
  assert.match(q(".browse-count").textContent, /No problems match/)
  await set("search", "AbsolutesInPlace")
  assert.equal(q(".browse-count").textContent, "1 problem")
  assert.equal(q(".problem-name").textContent, "AbsolutesInPlace")
  await click(q(".problem-toggle"))
  assert.match(q(".problem-body").textContent, /AbsolutesInPlace/)
  await btn("As written")
  assert.equal(q(".problem-name").textContent, "Absolutes")
  await set("search", "use recursion, not a loop")
  await click(q(".problem-toggle"))
  assert.match(q(".problem-body").textContent, /use recursion, not a loop/)
  await set("search", "Methods on Arrays")
  assert.match(q(".problem-toggle").textContent, /Section 3\.4/)
  await set("search", "SumOfSquaresTo")
  await press("tool-for")
  assert.equal(q(".browse-count").textContent, "1 problem")
  await press("problem-12")
  assert(!key("version-288"))
  await press("tool-recursion")
  assert.equal(q(".browse-count").textContent, "1 problem")
  assert(key("version-288"))
  await press("any-tools")
  await set("search", "SumOfSquaresTo")
  await press("problem-12")
  await press("version-288")
  assert(q(".problem-body").textContent.includes("recurs"))
  await press("mode-set")
  await set("review-through", "0", "change")
  await set("problem-count", "2", "change")
  await press("start")
  assert.equal(q(".step-line").textContent, "Problem 1 of 2")
  await press("copy-method")
  assert.equal(copied.at(-1), q(".starter code").textContent)
  await press("quit")
  assert(q("dialog").open)
  q("dialog").open = false
  await btn("Not yet")
  await btn("Writing the C#")
  assert(q(".review-card").textContent.includes("Stuck on syntax"))
  assert.match(q(".problem-card").textContent, /similar problem after 1 more/)
  await btn("Try again")
  await btn("Got it")
  assert(!q(".problem-card .notice"))
  await press("quit")
  await click(q("dialog button[type=button]"))
  assert.equal(q("h1").textContent, "Set ended early")
  assert.deepEqual(
    [...d.querySelectorAll(".summary-counts strong")].map((el) => el.textContent),
    ["0", "1", "1", "2"],
  )
  await btn("Practice these again")
  let n = 0
  while (q(".problem-card") && n++ < 10) {
    await btn("Got it")
    await btn("OK")
  }
  assert.equal(q("h1").textContent, "Set complete")
  await btn("Build another set")
  await set("problem-count", "4", "change")
  await set("review-through", "6", "change")
  await press("start")
  await btn("Got it")
  await btn("Hard")
  await btn("Knowing how to start")
  assert(q(".review-card").textContent.includes("Reread section"))
  assert(q(".problem-card .notice"))
  await btn("Next problem")
  assert(q(".step-line").textContent.includes("coming back"))
  await btn("Not yet")
  await btn("Understanding the question")
  assert(q(".review-card").textContent.includes("what comes out"))
  await btn("Skip for now")
  assert(!q(".problem-card .notice"))
  const fresh = await open()
  await fresh.press("start")
  await fresh.press("quit")
  await fresh.click(fresh.q("dialog button[type=button]"))
  assert.equal(fresh.q("h1").textContent, "Set ended early")
  assert(!fresh.key("progress-output"))
  assert.equal(fresh.w.localStorage.getItem("funcs-sets"), null)
  await fresh.btn("Build another set")
  await fresh.press("progress")
  assert.match(fresh.q("#practice-progress").textContent, /No sets yet/)
  console.log("Practice page interaction and compatibility checks passed.")
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
