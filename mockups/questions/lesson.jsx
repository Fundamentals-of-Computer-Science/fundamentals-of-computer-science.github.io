import { modeOf } from "./policies.mjs"
import { record, related } from "./evidence.mjs"
import * as React from "preact/compat"
import { Source, Control } from "./controls.jsx"
import {
  answer,
  attempt,
  correct,
  feedback,
  hasCode,
  seed,
  variant,
  misconceptions,
} from "./model.mjs"

const keys = { pre: "qPre", quiz: "qFull" }
const stageName = { pre: "Pre-quiz", quiz: "Quiz" }
const signature = (questions) => seed(JSON.stringify(questions))
export function useQuestionBridge(model, patch) {
  React.useLayoutEffect(() => {
    if (model.id !== "ch0-programs-input-output-tour") return
    window.setQuestionPreview = ({ deck, stage, index, mode, designer, sample = 0 }) => {
      window.questionDesigner = designer
      if (stage === "example")
        return patch({ page: model.sequence.find((p) => p.kind === "fullExample").id })
      window.lessonQuestions = deck
      const kind = stage === "pre" ? "preQuiz" : "rigorousQuiz"
      const page = model.sequence.find((p) => p.kind === kind).id
      const items = deck[stage]
      const current = {
        preview: true,
        index,
        stamp: signature(items),
        entries: [],
        solo: mode !== "section",
      }
      if (sample) current.entries[index] = { retry: sample }
      if (mode === "review")
        current.entries[index] = {
          retry: sample,
          values: variant(items[index], sample).parts.map(answer),
          locked: true,
          rating: "Got it",
        }
      patch({ page, [keys[stage]]: current, graded: false })
    }
    return () => {
      delete window.setQuestionPreview
    }
  }, [model])
}
function Editable({ designer, target, children }) {
  if (!designer) return children
  return (
    <button
      type="button"
      className="q-jump"
      title="Edit in the sidebar"
      onClick={() => designer.focus(target)}
    >
      {children}
    </button>
  )
}
function QuestionBody({ item, entry, update, review, round, designer }) {
  const values = entry.values || []
  const main = item.parts.findIndex(hasCode)
  const source = !!item.code.trim() || (!!designer && main >= 0)
  const beside = source && item.parts.some((_, i) => i !== main)
  function part(p, i) {
    const v = designer ? answer(p) : values[i]
    function change(next) {
      if (designer) return designer.setKey(i, next)
      if (review) return
      const fields = [...values]
      fields[i] = next
      update({ ...entry, values: fields })
    }
    return (
      <section className="q-part" data-kind={p.kind} key={i} aria-label={p.label}>
        <div className="q-label">
          <Editable designer={designer} target={i}>
            {p.label || (designer ? "Add instructions" : "")}
          </Editable>
        </div>
        {p.kind === "input" && (
          <small>
            {p.domain === "exhaustive" ? "Complete domain" : "Sample inputs"}
            {p.domainNote ? " · " + p.domainNote : ""}
          </small>
        )}
        <Control
          author={!!designer}
          {...{ p, change, review, round, code: item.code }}
          v={v ?? undefined}
        />
      </section>
    )
  }
  return (
    <div className={"q-layout" + (beside ? " q-split" : "")}>
      {source && (
        <section className="q-program">
          <div className="q-filename">
            <Editable designer={designer} target="code">
              <span aria-hidden="true">&lt;/&gt;</span> Program.cs
            </Editable>
          </div>
          {main < 0 ? <Source code={item.code} focus={item.focus} /> : part(item.parts[main], main)}
        </section>
      )}
      {(!source || beside) && (
        <div className="q-response">{item.parts.map((p, i) => i !== main && part(p, i))}</div>
      )}
    </div>
  )
}
// The code pane comes first on phones even if its evidence was authored
// second. Refer to the response itself instead of its position.
const responseNames = {
  lines: "lines",
  token: "expression",
  table: "trace",
  choice: "choice",
  multi: "choices",
  typed: "value",
  memory: "variables",
  input: "input",
  commit: "choice",
  tokens: "statement",
  order: "order",
  labels: "labels",
  compare: "program",
}
function reviewTitle(parts, p, v) {
  if (p.kind === "task") return "Held-back cases"
  if (p.kind === "self") return "Model subgoal"
  if (p.kind === "solution") return "Model solution"
  if (p.kind === "order" && (p.alternatives || p.precedence)) return "One valid order"
  if (p.kind === "tests") return "Coverage"
  const right = correct(p, v)
  if (parts.length === 1) return right ? "Answer" : "Expected"
  if (parts.some((other) => other !== p && other.kind === p.kind)) return p.label
  return (right ? "Correct " : "Expected ") + (responseNames[p.kind] || "answer")
}
function Review({ item, entry, update, patterns = [] }) {
  const { self, result, scored } = attempt(item, entry)
  const title =
    !scored && !self
      ? "Preference recorded"
      : self && !entry.rating
        ? "Compare your answer"
        : self && !scored
          ? "Self-check · " + entry.rating
          : result
            ? "Correct"
            : self
              ? "Review your solution"
              : "Take another look"
  return (
    <section className="q-feedback" role="status">
      <div>
        <strong>{title}</strong>
        <p>{item.why}</p>
        {patterns.map((t) => (
          <p>Worth revisiting across examples · {t}</p>
        ))}
      </div>
      <div>
        {item.parts.map((p, i) => {
          const v = entry.values[i]
          const missed = misconceptions(p, v)
          return (
            <div key={i}>
              <b>{p.ungraded ? "Your preference" : reviewTitle(item.parts, p, v)}</b>
              <p>{feedback(p, v, item.code)}</p>
              {!!missed.length && <p className="q-mistake">Review · {missed.join(" · ")}</p>}
            </div>
          )
        })}
        {self && (
          <div className="q-ratings">
            {["Got it", "Hard", "Not yet"].map((r) => (
              <button
                key={r}
                aria-pressed={entry.rating === r}
                onClick={() => update({ ...entry, rating: r })}
              >
                {r}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export function QuestionPage({ stage, state, patch, onNext, onPrev }) {
  const designer = window.questionDesigner?.stage === stage ? window.questionDesigner : null
  const source = window.lessonQuestions[stage]
  const stamp = signature(source)
  const key = keys[stage],
    pre = stage === "pre"
  const run = state[key]?.stamp === stamp ? state[key] : {}
  const entries = run.entries || [],
    index = Math.min(run.index || 0, source.length - 1)
  const roundFor = (i) => (run.round || 0) + (entries[i]?.retry || 0)
  const items = source.map((q, i) => variant(q, roundFor(i))),
    round = roundFor(index)
  const item = items[index],
    entry = entries[index] || {}
  const mode = modeOf(item, stage),
    explore = mode === "explore"
  const single = mode !== "check" || run.solo,
    review = !!(entry.locked || run.finished)
  const results = items.map((q, i) => attempt(q, entries[i]))
  const answered = results.filter((a) => a.complete).length
  const assessed = results.filter((a, i) => a.scored && modeOf(items[i], stage) !== "explore")
  const score = assessed.filter((a) => a.objective).length
  const { complete, self } = results[index]
  const missing = results.findIndex(
    (a, i) => !a.complete || (modeOf(items[i], stage) !== "check" && !entries[i]?.locked),
  )
  const unrated = results.findIndex((a, i) => a.self && !entries[i]?.rating)
  React.useEffect(() => {
    window.onQuestionPosition?.(stage, index)
  }, [stage, index])
  const nav = React.useRef(null)
  const area = React.useRef(null),
    title = React.useRef(null)
  const feedbackRef = React.useRef(null)
  React.useLayoutEffect(() => {
    if (area.current) area.current.scrollTop = 0
    const current = nav.current?.querySelector("[aria-current]")
    if (current)
      nav.current.scrollLeft =
        current.offsetLeft - (nav.current.clientWidth - current.offsetWidth) / 2
    if (!designer && title.current) title.current.focus({ preventScroll: true })
  }, [index, stage, round])
  React.useEffect(() => {
    if (review) feedbackRef.current?.scrollIntoView({ block: "nearest" })
    else if (area.current) area.current.scrollTop = 0
  }, [review, index, !!designer])
  function save(delta) {
    patch({
      [key]: { ...run, stamp, ...delta },
      ...(!pre && delta.finished !== undefined ? { graded: delta.finished } : {}),
    })
  }
  function update(value) {
    const next = [...entries]
    next[index] = { retry: entry.retry, ...value }
    if (!run.preview && (value.locked || value.rating))
      record(items, next, stage, [index], roundFor)
    save({ entries: next })
  }
  function go(i) {
    save({ index: i })
  }
  const last = index === items.length - 1
  function finish() {
    const next = items.map((_, i) => ({
      ...entries[i],
      attemptId: entries[i]?.attemptId || Date.now() + "-" + Math.random(),
    }))
    if (!run.preview)
      record(
        items,
        next,
        stage,
        items.flatMap((_, i) => (entries[i]?.locked ? [] : [i])),
        roundFor,
      )
    save({ finished: true, index: 0, entries: next })
  }
  const needsSubmission = !run.finished && items.some((x) => modeOf(x, stage) === "check")
  const retry = () => update({ retry: (entry.retry || 0) + 1 })
  const fresh = () => save({ finished: false, index: 0, round: round + 1, entries: [] })
  const action = () => {
    if (review) {
      if (!last) return go(index + 1)
      if (run.solo) return retry()
      if (!run.finished && missing >= 0) return go(missing)
      if (needsSubmission) return finish()
      if (unrated >= 0) return go(unrated)
      if (!pre && !run.finished && !run.preview) save({ finished: true })
      return onNext()
    }
    if (single)
      return update({ ...entry, locked: true, attemptId: Date.now() + "-" + Math.random() })
    if (missing < 0) return finish()
    go(last ? missing : index + 1)
  }
  const label = review
    ? !last
      ? "Next question"
      : run.solo
        ? "Try again"
        : !run.finished && missing >= 0
          ? "Finish questions"
          : needsSubmission
            ? "Submit quiz"
            : unrated >= 0
              ? "Finish self-check"
              : pre
                ? "Start lesson"
                : "Continue"
    : single
      ? explore
        ? "Finish exploring"
        : pre
          ? "Lock in guess"
          : "Check answer"
      : missing < 0
        ? "Submit quiz"
        : last
          ? "First unanswered"
          : "Next question"
  return (
    <article className="q-page" data-stage={stage} data-editing={designer ? "true" : undefined}>
      <div className="q-toolbar">
        <div className="q-stage">
          <span>{stageName[stage]}</span>
          <b>
            {designer
              ? "Answer key"
              : run.finished
                ? assessed.length
                  ? score + " of " + assessed.length + " correct"
                  : "Section complete"
                : "Question " + (index + 1) + " of " + items.length}
          </b>
        </div>
        <div ref={nav} className="q-nav" role="group" aria-label="Questions">
          {items.map((q, i) => (
            <button
              key={i}
              aria-label={
                "Question " +
                (i + 1) +
                (run.finished || entries[i]?.locked
                  ? !results[i].scored || modeOf(items[i], stage) === "explore"
                    ? ", reviewed"
                    : results[i].objective
                      ? ", correct"
                      : ", review"
                  : results[i].complete
                    ? ", answered"
                    : "")
              }
              aria-current={i === index ? "step" : undefined}
              data-status={
                run.finished || entries[i]?.locked
                  ? !results[i].scored || modeOf(items[i], stage) === "explore"
                    ? "filled"
                    : results[i].objective
                      ? "pass"
                      : "miss"
                  : results[i].complete
                    ? "filled"
                    : ""
              }
              onClick={() => (designer ? designer.navigate(stage, i) : go(i))}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
      <div className="q-card">
        <div ref={area} className="q-scroll">
          <div className="q-question">
            <h1 ref={title} tabIndex={-1}>
              <Editable designer={designer} target="prompt">
                {item.prompt || (designer ? "Write your question…" : "")}
              </Editable>
            </h1>
            {(item.context || designer) && (
              <p>
                <Editable designer={designer} target="context">
                  {item.context || "Add context…"}
                </Editable>
              </p>
            )}
          </div>
          <QuestionBody
            key={
              designer
                ? "author-" + index + "-" + item.parts.map((p) => p.kind).join("-")
                : index + "-" + round + "-" + stamp
            }
            {...{ item, entry, review, update, round, designer }}
          />
          {!designer && !review && item.askConfidence && (
            <div className="q-ratings">
              <span>How sure are you?</span>
              {["Unsure", "Fairly sure", "Sure"].map((s) => (
                <button
                  aria-pressed={entry.confidence === s}
                  onClick={() => update({ ...entry, confidence: s })}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          {explore && complete && !review && !designer && !self && results[index].scored && (
            <section className="q-feedback" role="status">
              <strong>{results[index].objective ? "That works." : "Try another answer."}</strong>
              {item.parts.map((p, i) => (
                <p>{feedback(p, entry.values[i], item.code)}</p>
              ))}
            </section>
          )}
          {review && (
            <div ref={feedbackRef}>
              <Review
                {...{ item, entry, update }}
                patterns={run.preview ? [] : related(item, entry, stage, round)}
              />
            </div>
          )}
        </div>
        <div className="q-track" aria-hidden="true">
          {items.map((_, i) => (
            <i key={i} data-filled={results[i].complete} data-current={i === index} />
          ))}
        </div>
        {designer ? (
          <div className="q-dock q-design">
            <span>{designer.hint}</span>
            {item.inputs?.length > 1 && (
              <button
                title="Preview the next input and answer"
                onClick={() => designer.chooseInput((designer.sample + 1) % item.inputs.length)}
              >
                Input {designer.sample + 1}/{item.inputs.length} ↻
              </button>
            )}
            <button className="q-feedback-link" onClick={() => designer.focus("feedback")}>
              Edit feedback
            </button>
            <button className="q-primary" onClick={designer.tryIt}>
              {designer.problem ? "Finish draft" : "Try question"} →
            </button>
          </div>
        ) : (
          <div className="q-dock">
            <button className="q-back" onClick={() => (index ? go(index - 1) : onPrev())}>
              ← Back
            </button>
            <span>
              {run.finished
                ? "Question " + (index + 1) + " of " + items.length
                : pre && mode !== "check"
                  ? "Ungraded"
                  : run.solo
                    ? "Preview"
                    : answered + " of " + items.length + " answered"}
            </span>
            {review && !(run.solo && last) && (
              <button onClick={single && !run.finished ? retry : fresh}>
                {single && !run.finished ? "Retry" : "Retake"}
              </button>
            )}
            <button
              className="q-primary"
              disabled={review ? self && !entry.rating : !complete}
              onClick={action}
            >
              {label} <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </div>
      <div className="q-note">
        {designer
          ? "Select a heading or instruction to edit it in the sidebar."
          : explore
            ? "Explore freely. These responses are ungraded."
            : mode === "practice" && review
              ? "Review your answer, then retry or move on."
              : mode === "practice"
                ? "Make a prediction. You’ll see the explanation after you lock it in."
                : run.solo
                  ? "Testing one question. Run the section to try the full quiz."
                  : run.finished
                    ? "Select a question to review your answer."
                    : "You can change your answers until you submit the quiz."}
      </div>
    </article>
  )
}
