// Keep the fixture renderer available for lessons outside this design study.
export function connect(file, src) {
  if (file !== "lesson-book/lesson-book.jsx") return src
  for (const [from, to] of [
    [
      "if (!allowed) return <LessonBookGate",
      "useQuestionBridge(model, patch)\n    if (!allowed) return <LessonBookGate",
    ],
    ...[
      ["Prequiz", "pre"],
      ["Quiz", "quiz"],
    ].map(([component, stage]) => [
      "<" + component + " {...props} />",
      'model.id === "ch0-programs-input-output-tour" ? <QuestionPage key="' +
        stage +
        '" stage="' +
        stage +
        '" {...props} /> : <' +
        component +
        " {...props} />",
    ]),
  ]) {
    if (src.split(from).length !== 2) throw Error("Update the question preview hook: " + from)
    src = src.replace(from, () => to)
  }
  return src
}
