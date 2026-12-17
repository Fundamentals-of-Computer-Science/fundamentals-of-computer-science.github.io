// node mockups/beta/build.mjs [destination.html] [--sections | --examples | --palettes [--type | --questions]] [--serve]
// Standalone review build. All assets are local and the published entries stay intact.
import { buildSync } from "esbuild"
import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { read, source, catalog } from "./catalog.mjs"
import { baseline } from "./fonts.mjs"
import { connect } from "../questions/integrate.mjs"
import { bank as starterBank } from "../questions/bank.mjs"
import { readDraft } from "../questions/publish.mjs"
import { studentDeck } from "../questions/sources.mjs"
const bank = process.env.FUNCS_QUESTIONS
  ? studentDeck(readDraft(readFileSync(process.env.FUNCS_QUESTIONS, "utf8")).deck)
  : starterBank
const startType = process.argv.includes("--type")
const startQuestions = process.argv.includes("--questions")
const studio =
  startType || startQuestions || process.argv.includes("--palettes")
    ? await import("../palettes/build.mjs")
    : null
const sections = process.argv.includes("--sections")
if (sections && studio) throw Error("Build the section comparison separately from Studio.")
const examples = sections
  ? await import("../sections/preview.mjs")
  : studio || process.argv.includes("--examples")
    ? await import("../examples/preview.mjs")
    : null
const practice = (file) => read("../practice/" + file)
const json = (value) => JSON.stringify(value).replaceAll("<", "\\u003c")
// The site and its lesson iframe have independent cascades. Keep both on the
// approved export, even when the studio's palette generator changes.
const palette = read("palette.css")
const paletteStyle = studio?.slot ?? '<style id="palette-theme">' + palette + "</style>"
const kit = [
  "beta-release-state.js",
  "tb-core.jsx",
  "tb-quiz.jsx",
  "tb-cycle-components.jsx",
  "lesson-kit/concept-lesson-kit.jsx",
  "lesson-kit/flow-lesson-kit.jsx",
  "lesson-kit/flow-lesson-stages.jsx",
  "lesson-book/fixture-adapter.js",
  "lesson-book/book-visualizers.jsx",
  "lesson-book/evaluation-stepper.jsx",
  "lesson-book/lesson-book.jsx",
]
// Give the real lesson renderer its own viewport, just as in the static beta.
// Preact's React API is already a Quartz dependency, so no CDN or Babel runtime.
const lesson = buildSync({
  stdin: {
    contents:
      'import * as React from "preact/compat";window.React=React;import {QuestionPage,useQuestionBridge} from "../questions/lesson.jsx";\n' +
      kit
        .map(
          (file) =>
            ";(()=>{\n" +
            connect(file, examples ? examples.adapt(file, source(file)) : source(file)) +
            "\n})();",
        )
        .join("\n") +
      (examples?.component || "") +
      read("lesson.jsx"),
    loader: "jsx",
    resolveDir: fileURLToPath(new URL(".", import.meta.url)),
  },
  bundle: true,
  minify: true,
  write: false,
  format: "iife",
  target: "es2022",
}).outputFiles[0].text
const lessonCSS =
  ["theme", "book", "visualizers"].map((f) => source("lesson-book/" + f + ".css")).join("\n") +
  read("lesson.css") +
  (examples?.css || "") +
  read("../questions/lesson.css")
const frame =
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>' +
  lessonCSS +
  "</style>" +
  paletteStyle +
  '</head><body><div id="root"></div><script>' +
  lesson.replaceAll("</script", "<\\/script") +
  "</script></body></html>"
const app = practice("index.html")
  .replace(
    "<body>",
    () => '<body><script id="question-bank" type="application/json">' + json(bank) + "</script>",
  )
  .replace('data-view="home"', 'data-view="book" data-site="beta"')
  .replace(
    '<link rel="stylesheet" href="practice.css" />',
    () =>
      "<style>" +
      practice("practice.css") +
      read("site.css") +
      (examples?.shell || "") +
      "</style>" +
      baseline(read("type.css")) +
      paletteStyle,
  )
  .replace(/<script src="(\w+\.js)"><\/script>/g, (_, file) => {
    const init =
      file === "practice.js"
        ? "window.bank=" +
          json(catalog()) +
          ";\nwindow.lessonFrame=" +
          json(frame) +
          ";\n" +
          read("study.js") +
          "\n" +
          (examples ? examples.bootstrap(read("site.js")) : read("site.js")) +
          "\n"
        : ""
    return "<script>" + init + practice(file) + "</script>"
  })
const serve = process.argv.includes("--serve")
const destination = process.argv
  .slice(2)
  .find(
    (arg) =>
      !["--sections", "--examples", "--palettes", "--type", "--questions", "--serve"].includes(arg),
  )
const output =
  destination ||
  (sections
    ? "/tmp/FunCS-Sections.html"
    : studio
      ? "/tmp/FunCS-Palette-Studio.html"
      : examples
        ? "/tmp/FunCS-Examples.html"
        : "/tmp/FunCS-Beta.html")
const html = studio
  ? studio.build(app, { kind: "funcs", original: palette }, startType, startQuestions)
  : app
if (destination === "-") {
  process.stdout.write(html)
} else if (!serve || destination) {
  writeFileSync(output, html)
  console.log(output)
}
if (serve) {
  // A fixed origin keeps drafts available across rebuilds. Serve only this
  // in-memory document, never the repository or the temporary directory.
  const { createServer } = await import("node:http")
  const host = "127.0.0.1"
  const port = sections ? 8138 : 8137
  const url = `http://${host}:${port}/`
  const server = createServer((req, res) => {
    if (req.url !== "/" || !["GET", "HEAD"].includes(req.method)) {
      res.writeHead(404).end()
      return
    }
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" })
    res.end(html)
  })
  server.on("error", (err) => {
    if (err.code !== "EADDRINUSE") throw err
    console.error(`Port ${port} is busy. If this preview is already running, open ${url}`)
    process.exitCode = 1
  })
  server.listen(port, host, () => console.log(`Open ${url} in your browser. Press Ctrl+C to stop.`))
}
