import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { test } from "node:test"
import { fileURLToPath } from "node:url"
import { transform } from "lightningcss"
import { initial } from "./model.mjs"
import { applyCSS, marker, previewSource, withSlot } from "./project.mjs"
import { portableCSS, themeCSS } from "./theme.mjs"

const file = (name) => fileURLToPath(new URL(name, import.meta.url))
const approved = readFileSync(file("../beta/palette.css"), "utf8")
const minify = (css) =>
  transform({ filename: "palette.css", code: Buffer.from(css), minify: true }).code.toString()
function build(t, script, ...args) {
  const dir = mkdtempSync(join(tmpdir(), "funcs-palette-"))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const out = join(dir, "output.html")
  execFileSync(process.execPath, [file(script), ...args, out])
  return readFileSync(out, "utf8")
}
function embedded(html, id) {
  return JSON.parse(
    html.split('<script id="' + id + '" type="application/json">')[1].split("</script>")[0],
  )
}

test("the approved site and lesson styles match the light and dark export of combination 166", (t) => {
  assert.match(approved, /Combination 166/)
  assert.match(approved, /--palette-accent: #f48067;/i)
  assert.match(approved, /--palette-highlight: #fbe6a0;/i)
  assert.match(approved, /--palette-console: #112f2c;/i)
  assert.equal(minify(approved), minify(themeCSS(initial.ids)))
  for (const flags of [[], ["--examples"]]) {
    const site = build(t, "../beta/build.mjs", ...flags)
    const lesson = JSON.parse(site.match(/window\.lessonFrame=(.*);\n/)[1])
    for (const html of [site, lesson]) {
      const head = html.split("</head>")[0].trimEnd()
      assert.ok(head.endsWith('</style><style id="palette-theme">' + approved + "</style>"))
      assert.ok(!html.includes(marker) && !html.includes('id="palette-project"'))
      assert.ok(!html.includes('id="font-files"'))
    }
  }
})

test("Original reproduces the normal example, including its nested lesson and progress keys", (t) => {
  const studio = build(t, "../beta/build.mjs", "--palettes", "--type")
  assert.ok(studio.includes('data-start="type"'))
  const fonts = embedded(studio, "font-files")
  assert.ok(fonts["Lora.ttf"] && fonts["SourceSans3.ttf"] && fonts["SourceCodePro-400.ttf"])
  const source = embedded(studio, "site-source")
  const { original, kind } = embedded(studio, "palette-project")
  assert.equal(original, approved)
  assert.ok(applyCSS(source, original) === build(t, "../beta/build.mjs", "--examples"))
  assert.ok(previewSource(source, kind).includes("funcs.studio.theme"))
})

test("portable CSS exposes only palette properties and works without a theme switch", () => {
  const css = portableCSS(initial.ids)
  assert.ok(minify(css))
  assert.match(css, /prefers-color-scheme: dark/)
  assert.match(css, /:root:not\(\[data-theme\]\)/)
  assert.match(css, /--palette-accent: #F48067;/)
  assert.match(css, /--palette-link: #924d3e;/)
  assert.match(css, /--palette-link: #f69985;/)
  assert.doesNotMatch(css, /FunCS|\.x-|\.primary|--(?!palette-)/)
})

test("a standalone page retains its own CSS and scripts, with a project-specific mapping", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "other-site-"))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const source =
    '<!doctype html><html><head><style>button{color:var(--brand)}</style></HEAD><body><button>Save</button><script>log("funcs.theme")</script></body></html>'
  const map = ":root { --brand: var(--palette-link); }"
  const html = join(dir, "Notes.html")
  const style = join(dir, "theme.css")
  writeFileSync(html, source)
  writeFileSync(style, map)
  const studio = build(t, "standalone.mjs", html, "--map", style, "--out")
  const app = embedded(studio, "site-source")
  const project = embedded(studio, "palette-project")
  assert.deepEqual(project, { kind: "standalone", name: "Notes", mapping: map })
  assert.equal(previewSource(app, project.kind), app)
  const css = portableCSS(initial.ids, project.mapping)
  assert.ok(css.endsWith(map + "\n"))
  assert.equal(
    applyCSS(app, css),
    source.replace("</HEAD>", '<style id="palette-theme">' + css + "</style></HEAD>"),
  )
  assert.equal(readFileSync(html, "utf8"), source)
  assert.throws(() => withSlot(app), /already contains/)
  assert.throws(() => withSlot("<main>Text</main>"), /closing/)
})

test("the Questions tab edits the same chapter bank embedded in the offline lesson", (t) => {
  const studio = build(t, "../beta/build.mjs", "--questions")
  assert.ok(studio.includes('data-start="questions"'))
  const source = embedded(studio, "site-source")
  const deck = embedded(source, "question-bank")
  assert.equal(deck.pre.length, 4)
  assert.equal(deck.quiz.length, 5)
  assert.deepEqual(
    deck.quiz[0].parts.map((p) => p.kind),
    ["choice", "lines"],
  )
  assert.ok(!source.includes('id="studio"'))
  const sample = build(t, "../beta/build.mjs", "--examples")
  assert.deepEqual(embedded(sample, "question-bank"), deck)
  const fontCSS = sample.split('<style id="book-fonts">')[1].split("</style>")[0]
  assert.equal((fontCSS.match(/data:font\/ttf;base64,/g) || []).length, 4)
  for (const name of ["Bitter", "DM Sans", "Courier Prime"])
    assert.ok(fontCSS.includes('font-family:"' + name + '"'))
})
