import { useState } from "preact/hooks"
import { PracticeLibrary } from "./practice.jsx"
import { Modal } from "./library.jsx"
import { names } from "./author.mjs"
import {
  placements,
  dependency,
  coverage,
  recipes,
  derive,
  uid,
  program,
  sourceError,
  warnings,
} from "./sources.mjs"
import { variant, answer, feedback } from "./model.mjs"

const row = () => ({ id: uid("step"), goal: "", before: "", after: "", code: "" })
const event = () => ({ id: uid("event"), line: 1, context: "", value: "" })
const solution = () => ({
  id: uid("solution"),
  name: "New solution",
  binding: "",
  steps: [row()],
  events: [event()],
})
const sample = () => ({ id: uid("case"), input: "", expected: "", held: false, effect: "" })
const blank = () => ({
  id: uid("problem"),
  title: "New method",
  target: "",
  plan: "",
  spec: "",
  signature: "",
  cases: [sample()],
  solutions: [solution()],
})

function Checks({ tool, close }) {
  const { deck, problems, q } = tool
  const all = placements(deck)
  const open = (stage, index) => {
    tool.navigate(stage, index)
    close()
  }
  const runs = q.inputs?.length || 1
  return (
    <>
      <h3>Readiness</h3>
      <p>
        {problems.length ? problems.length + " blocking issues" : "All response keys are complete."}{" "}
        Review possible clues before sharing.
      </p>
      {all.map(({ q: item, stage, index }) => {
        const error = problems.find((x) => x.stage === stage && x.index === index)
        const flags = warnings(item, deck)
        const accepted = !!item.rev && item.override === item.rev
        if (!error && !flags.length) return null
        return (
          <div class="qe-audit" key={item.id}>
            <button onClick={() => open(stage, index)}>
              {names[stage]} {index + 1} · {item.prompt || "Untitled"} ↗
            </button>
            {error && <p role="alert">{error.message}</p>}
            {flags.map((x) => (
              <p>{x}</p>
            ))}
            {flags.length > 0 && (
              <button
                aria-pressed={accepted}
                onClick={() =>
                  tool.commit(({ deck }) => {
                    const a = deck[stage][index]
                    if (accepted) {
                      delete a.override
                      delete a.cueReason
                    } else a.override = a.rev
                  })
                }
              >
                {accepted ? "✓ Intentional cue" : "Mark cue as intentional"}
              </button>
            )}
            {accepted && (
              <label class="qe-field">
                <span>Why keep this cue?</span>
                <input
                  type="text"
                  placeholder="What does it help students practice?"
                  value={item.cueReason || ""}
                  onInput={(e) =>
                    tool.commit(({ deck }) => {
                      deck[stage][index].cueReason = e.target.value
                    })
                  }
                />
              </label>
            )}
          </div>
        )
      })}
      <h3>Coverage by primary skill</h3>
      {coverage(deck).map((r) => (
        <div class="qe-audit">
          <b>{r.name}</b>
          <p>
            {r.pre} pre-quiz · {r.quiz} quiz · {r.contexts.size} distinct context
            {r.contexts.size === 1 ? "" : "s"}
          </p>
          <span>
            {[...r.support].join(" · ")} · {[...r.modes].join(", ")}
          </span>
          {r.support.size === 1 && r.support.has("Recognition") && <p>Try a production task.</p>}
          {r.contexts.size < 2 && <p>Add a fresh context to check transfer.</p>}
        </div>
      ))}
      <h3>
        Current question · {runs} input{runs === 1 ? "" : "s"}
      </h3>
      {Array.from({ length: runs }, (_, i) => {
        const v = variant(q, i)
        return (
          <div class="qe-audit">
            <b>{v.prompt}</b>
            <p>{v.context}</p>
            {!tool.local && v.parts.map((p) => <pre>{feedback(p, answer(p), v.code)}</pre>)}
            <button
              disabled={!!tool.local}
              onClick={() => {
                tool.chooseInput(i)
                tool.run("try")
                close()
              }}
            >
              Try input {i + 1} →
            </button>
          </div>
        )
      })}
    </>
  )
}
export function Workshop({ tool, close, initial }) {
  const { deck, stage, commit, q } = tool
  const [tab, show] = useState(initial)
  const [pid, pick] = useState(q.source?.problem)
  const [sid, select] = useState(q.source?.solution)
  const [recipe, choose] = useState(q.source?.recipe || "predict")
  const p = deck.sources.find((a) => a.id === pid) || deck.sources[0],
    s = p.solutions.find((a) => a.id === sid) || p.solutions[0]
  const uses = placements(deck).filter(
    (x) => x.q.source?.problem === p.id && x.q.source.solution === s.id,
  )
  const edit = (fn) =>
    commit((c) => {
      const problem = c.deck.sources.find((a) => a.id === p.id)
      fn(
        problem,
        problem.solutions.find((a) => a.id === s.id),
      )
    })
  const field = (label, obj, key, write, rows = 0) => {
    const Input = rows ? "textarea" : "input"
    return (
      <label class="qe-field">
        <span>{label}</span>
        <Input
          value={obj[key] ?? ""}
          rows={rows || undefined}
          onInput={(e) => write(e.target.value)}
        />
      </label>
    )
  }
  const problemField = (label, key, rows) =>
    field(label, p, key, (v) => edit((a) => (a[key] = v)), rows)
  const solutionField = (label, key) => field(label, s, key, (v) => edit((_, b) => (b[key] = v)))
  const error = sourceError(p, s, recipe)
  function create() {
    const item = derive(p, s, recipe)
    commit((c, list) => {
      c.index = list.push(item) - 1
    })
    close()
  }
  const list = (label, items, add, remove, render) => (
    <>
      <h3>{label}</h3>
      {items.map((it, i) => (
        <div class="qe-audit" key={it.id}>
          {render(it, i)}
          {items.length > 1 && (
            <button onClick={() => remove(i)}>
              Remove {label.toLowerCase()} {i + 1}
            </button>
          )}
        </div>
      ))}
      <button onClick={add}>+ Add {label.toLowerCase()}</button>
    </>
  )
  return (
    <Modal wide title="Question workshop" close={close}>
      <div class="qe-tabs">
        {Object.entries({
          derive: "Derive",
          source: "Problems & solutions",
          practice: "Practice bank",
          checks: "Review & coverage",
        }).map(([id, label]) => (
          <button aria-pressed={id === tab} onClick={() => show(id)}>
            {label}
          </button>
        ))}
      </div>
      {tab === "practice" ? (
        <PracticeLibrary {...{ tool, close }} />
      ) : tab === "checks" ? (
        <Checks {...{ tool, close }} />
      ) : (
        <>
          <div class="qw-select">
            <label class="qe-field">
              <span>Problem</span>
              <select
                value={p.id}
                onChange={(e) => {
                  pick(e.target.value)
                  select(null)
                }}
              >
                {deck.sources.map((a) => (
                  <option value={a.id}>{a.title || "Untitled"}</option>
                ))}
              </select>
            </label>
            <label class="qe-field">
              <span>Solution</span>
              <select value={s.id} onChange={(e) => select(e.target.value)}>
                {p.solutions.map((a) => (
                  <option value={a.id}>{a.name || "Untitled"}</option>
                ))}
              </select>
            </label>
          </div>
          {tab === "derive" ? (
            <>
              <p>{p.spec}</p>
              <div class="qw-split">
                <pre>{program(p, s)}</pre>
                <div class="qw-recipes">
                  {Object.entries(recipes).map(([id, label]) => (
                    <button aria-pressed={recipe === id} onClick={() => choose(id)}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div class="qe-audit">
                {error ? (
                  <p role="alert">{error}</p>
                ) : (
                  <>
                    <b>{derive(p, s, recipe).prompt}</b>
                    <p>{derive(p, s, recipe).context}</p>
                  </>
                )}
                <button class="dark" disabled={!!error} onClick={create}>
                  Add to {names[stage].toLowerCase()} →
                </button>
              </div>
            </>
          ) : (
            <>
              <div class="qe-row">
                <button
                  onClick={() => {
                    const fresh = blank()
                    commit((c) => c.deck.sources.push(fresh))
                    pick(fresh.id)
                    select(null)
                  }}
                >
                  + New problem
                </button>
                <button
                  onClick={() => {
                    const next = solution()
                    edit((a) => a.solutions.push(next))
                    select(next.id)
                  }}
                >
                  + New solution
                </button>
              </div>
              <h3>
                Used by {uses.length} question{uses.length === 1 ? "" : "s"}
              </h3>
              <p>
                Edits are saved automatically. Linked questions keep their reviewed copy until you
                update them.
              </p>
              {uses.map((x) => (
                <button
                  onClick={() => {
                    tool.navigate(x.stage, x.index)
                    close()
                  }}
                >
                  {names[x.stage]} {x.index + 1} · {recipes[x.q.source.recipe]}{" "}
                  {dependency(deck, x.q).stale ? "· Review" : ""} ↗
                </button>
              ))}
              <h3>Shared contract</h3>
              <div class="qw-select">
                {problemField("Method name", "title")}
                {problemField("Primary skill", "target")}
              </div>
              {problemField("Specification", "spec", 3)}
              <details>
                <summary>Restrictions and code review</summary>
                <div class="qw-select">
                  {problemField("Required tools", "required")}
                  {problemField("Permitted alternatives", "permitted")}
                  {problemField("Forbidden tools", "forbidden")}
                  {problemField("Algorithm", "algorithm")}
                </div>
                {problemField("Required structure or helpers", "structure")}
                {problemField("Check by reading the solution", "inspect", 2)}
              </details>
              {problemField("Plan", "plan")}
              {problemField("Full signature", "signature")}
              {problemField("Provided types or helpers", "setup", 2)}
              {list(
                "Case",
                p.cases,
                () => edit((a) => a.cases.push(sample())),
                (i) => edit((a) => a.cases.splice(i, 1)),
                (c, i) => (
                  <>
                    <div class="qw-select">
                      {field("Arguments", c, "input", (v) => edit((a) => (a.cases[i].input = v)))}
                      {field("Expected result", c, "expected", (v) =>
                        edit((a) => (a.cases[i].expected = v)),
                      )}
                    </div>
                    {field("Mutation or other effect", c, "effect", (v) =>
                      edit((a) => (a.cases[i].effect = v)),
                    )}
                    <label class="qe-check">
                      <input
                        type="checkbox"
                        checked={c.held}
                        onChange={() => edit((a) => (a.cases[i].held = !c.held))}
                      />
                      Hold back until self-check
                    </label>
                  </>
                ),
              )}
              <h3>Implementation</h3>
              {solutionField("Solution name", "name")}
              {list(
                "Subgoal",
                s.steps,
                () => edit((_, b) => b.steps.push(row())),
                (i) => edit((_, b) => b.steps.splice(i, 1)),
                (step, i) => (
                  <>
                    {field("Goal", step, "goal", (v) => edit((_, b) => (b.steps[i].goal = v)))}
                    <div class="qw-select">
                      {["before", "after"].map((k) =>
                        field(k === "before" ? "Before" : "After", step, k, (v) =>
                          edit((_, b) => (b.steps[i][k] = v)),
                        ),
                      )}
                    </div>
                    {field(
                      "C# statements",
                      step,
                      "code",
                      (v) => edit((_, b) => (b.steps[i].code = v)),
                      3,
                    )}
                  </>
                ),
              )}
              <pre class="qw-code">
                {program(p, s)
                  .split("\n")
                  .map((l, i) => i + 1 + "  " + l)
                  .join("\n")}
              </pre>
              <h3>Trace the first visible case</h3>
              <p>
                Record one event for each checkpoint. Repeat the source line for repeated calls or
                iterations.
              </p>
              {solutionField("Binding or expression", "binding")}
              {list(
                "Event",
                s.events,
                () => edit((_, b) => b.events.push(event())),
                (i) => edit((_, b) => b.events.splice(i, 1)),
                (e, i) => (
                  <div class="qw-select">
                    {["line", "context", "value"].map((k) =>
                      field(
                        { line: "Line", context: "Frame or iteration", value: "Value" }[k],
                        e,
                        k,
                        (v) =>
                          edit(
                            (_, b) =>
                              (b.events[i][k] = k === "line" ? Math.floor(Number(v) || 0) : v),
                          ),
                      ),
                    )}
                  </div>
                ),
              )}
              <button
                class="dark"
                onClick={(e) => {
                  show("derive")
                  e.target.closest("dialog").scrollTop = 0
                }}
              >
                Derive a question →
              </button>
            </>
          )}
        </>
      )}
    </Modal>
  )
}
