// Opt-in design comparison. Keep the actual lesson, question and code renderers.
import { readFileSync } from "node:fs"
import * as examples from "../examples/preview.mjs"

const read = (name) => readFileSync(new URL(name, import.meta.url), "utf8")
const isolate = (src) => src.replaceAll("funcs.example-preview.v1", "funcs.section-preview.v1")
function swap(src, from, to) {
  if (src.split(from).length !== 2) throw Error("Check section preview hook for " + from)
  return src.replace(from, () => to)
}

export function adapt(file, original) {
  let src = examples.adapt(file, original)
  if (file === "lesson-book/book-visualizers.jsx") {
    // Offer a break between chained calls without inserting a character into
    // the source. Only the adaptive full-width layout enables this hint.
    src = swap(
      src,
      "{piece.text.slice(start, end)}",
      `{piece.text.slice(start, end) === ")."
        ? <>)<wbr className="s-chain-break" />.</>
        : piece.text.slice(start, end)}`,
    )
    // Keep the sample's compound tokens intact. Otherwise hovering "greater
    // than" also highlights the end of a generic type and every lambda arrow.
    return swap(src, "\\b[A-Za-z_]", "=>|\\+\\+|\\b[A-Z]\\w*<\\w+>|\\b[A-Za-z_]")
  }
  if (file !== "lesson-book/lesson-book.jsx") return src
  src = isolate(src)
  // The review header switches layouts in place. Its five links jump straight
  // to their content so the same work can be compared without repeating guides.
  for (const [from, to] of [
    ['p=>p.kind==="fullExample"', 'p=>p.kind==="mainLesson"'],
    [
      "go(model.sequence.findIndex((p) => p.phaseId === activity?.phaseId))",
      "go(model.sequence.indexOf(activity))",
    ],
    [
      'className="lesson-book"\n        data-mode',
      'className="lesson-book" data-study={layout}\n        data-mode',
    ],
    ["<Lesson {...props} />", "<Lesson {...props} layout={layout} />"],
    [
      "<Exercises {...props} />",
      'layout === "current" ? <Exercises {...props} /> : <StudyExercises {...props} layout={layout} />',
    ],
    [
      "function Lesson({ model, state, patch, prev, next, onPrev, onNext }) {",
      "function Lesson({ model, state, patch, prev, next, onPrev, onNext, layout }) {\nconst blockStyle = useReadingStyle(layout)",
    ],
    [
      '<span className="lb-label">Lesson</span>\n        <h1>{model.source.mainLesson?.title || model.title}</h1>\n        <p>{model.source.mainLesson?.intro}</p>',
      "<ReadTitle model={model} layout={layout} />",
    ],
    [
      '<span className="lb-label">\n                Act {act.n || i + 1} of {model.acts.length}\n              </span>\n              <h2>{act.title}</h2>\n              <Reading act={act} />',
      "<ReadAct {...{act,i,model,layout,blockStyle}} />",
    ],
    [
      "function ExerciseDoc({ exercise, model, compact = false, headingRef })",
      "function ExerciseDoc({ exercise, model, compact = false, headingRef, study })",
    ],
    [
      "<p>{x.statement || x.prompt}</p>",
      "{study ? <Task exercise={x} {...study}/> : <p>{x.statement || x.prompt}</p>}",
    ],
    ["{x.given?.length > 0 && (", "{!study && x.given?.length > 0 && ("],
    ["{x.constraints?.length > 0 && (", "{!study && x.constraints?.length > 0 && ("],
    [
      "function LessonBookSequence({ lesson }) {",
      read("readings.js") +
        "\n" +
        read("later.js") +
        "\n" +
        read("block.jsx") +
        "\n" +
        read("teacher.jsx") +
        "\n" +
        read("pages.jsx") +
        `
        function LessonBookSequence({ lesson }) {
          const choice = useLayoutChoice()
          if (choice === "samples") return <LaterChapters />
          const layout = lesson.id === 'ch0-programs-input-output-tour' ? choice : 'current'
          return <StudySequence lesson={lesson} layout={layout} />
        }
        function StudySequence({ lesson, layout }) {
        `,
    ],
  ])
    src = swap(src, from, to)
  return src
}
export function bootstrap(src) {
  return (
    read("switcher.js") +
    "\n" +
    swap(
      isolate(examples.bootstrap(src)),
      "function header() {",
      'function header() {\n if (screen === "lesson") return sectionStudy.header(dark)',
    )
  )
}
export const component = examples.component
export const css = examples.css + read("pages.css") + read("block.css") + read("teacher.css")
export const shell = examples.shell + read("switcher.css")
