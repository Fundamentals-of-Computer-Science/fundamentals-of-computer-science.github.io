// Optional, build-time-only adapters for the two Example alternatives.
// Keep the released source renderer, inspector, lesson routing and quizzes.
import { readFileSync } from "node:fs"
const read = (file) => readFileSync(new URL(file, import.meta.url), "utf8")
const key = "funcs.example-preview.v1"
function swap(src, from, to) {
  if (src.split(from).length !== 2)
    throw Error("Example preview needs a new integration point for " + from)
  return src.replace(from, () => to)
}
export function adapt(file, src) {
  if (file === "lesson-book/lesson-book.jsx") {
    src = swap(src, 'const STORAGE = "funcs.progress.v1"', 'const STORAGE = "' + key + '"')
    // A fresh comparison opens on the first translated line. Saved steps and Replay still win.
    src = swap(
      src,
      "step: 0,",
      'step: Math.max(0, model.example.events.findIndex(e => e.eventType === "execution" && e.line?.subgoalLabel)),',
    )
    src = swap(
      src,
      "? raw.page : model.sequence[0].id",
      '? raw.page : (model.sequence.find(p=>p.kind==="fullExample")||model.sequence[0]).id',
    )
    return swap(src, "<Example {...props} />", "<window.ExamplePreview {...props} />")
  }
  if (file === "lesson-book/book-visualizers.jsx") {
    // An optional slot below the selected source row for Inline only.
    src = swap(src, "    viewportRows = 6,", "    viewportRows = 6,\n    inlineNote,")
    src = swap(src, "    visualLines = 1,", "    visualLines = 1,\n    inlineNote,")
    src = swap(
      src,
      "{hasDetails && !annotations ? (",
      "{selected && inlineNote}\n        {hasDetails && !annotations ? (",
    )
    return swap(
      src,
      "{...{ row, active, subgoals, prefix }}",
      "{...{ row, active, subgoals, prefix, inlineNote }} onLine={!canNavigate || canNavigate(row) ? onLine : undefined}",
    )
  }
  return src
}
export function bootstrap(src) {
  // Embedded previews may have no writable history. Resolve the first route in memory.
  return swap(
    src.replaceAll("funcs.progress.v1", key),
    "function route(hash) {",
    'function route(hash) {\n    if (!hash) hash = "#lesson/c0-1"',
  )
}
export const component = ";(()=>{\n" + read("example.jsx") + "\n})();\n"
export const css = read("example.css")
export const shell = `
[data-view=lesson][data-expanded] body>header{display:none}
@media(max-height:550px){[data-view=lesson] header .top{height:46px}}
`
