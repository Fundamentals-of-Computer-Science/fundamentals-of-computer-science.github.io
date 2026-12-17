import { states } from "./policies.mjs"
import * as React from "preact/compat"
import { lines, tokens, keyAt, changeSet, indexes, permute, fieldPart, correct } from "./model.mjs"

function tone(t) {
  if (
    /^(string|int|bool|double|void|if|else|while|return|foreach|for|in|static|public|new)$/.test(t)
  )
    return "kw"
  if (/^Console\.|^\w+\($/.test(t)) return "call"
  if (/^(["'0-9]|true|false|null)/.test(t)) return "value"
  if (/^[!+*/%<>=&|-]+$/.test(t)) return "op"
  if (/^[a-zA-Z_]/.test(t)) return "name"
  return ""
}

export function Source({ code, part, value, change, review = false, start = 1, focus, embedded }) {
  const [brush, paint] = React.useState(0)
  const last = React.useRef(null)
  const line = part?.kind === "lines",
    token = part?.kind === "token",
    labels = part?.kind === "labels"
  const picked = value || []
  function mark(e, i) {
    let next = changeSet(picked, i)
    if (e.shiftKey && last.current != null) {
      const range = lines(code)
        .map((_, k) => k + 1)
        .filter(
          (n) =>
            lines(code)[n - 1].trim() &&
            n >= Math.min(last.current, i) &&
            n <= Math.max(last.current, i),
        )
      next = picked.includes(i)
        ? picked.filter((n) => !range.includes(n))
        : [...new Set([...picked, ...range])]
    }
    last.current = i
    change(next)
  }
  function status(k) {
    if (!part?.answer) return ""
    if (!review) return picked.includes(k) ? " ✓" : ""
    const expected = part.answer.includes(k)
    // A rule check names the rule each line breaks once answers are in.
    const note = part.notes?.[k] ? ": " + part.notes[k] : ""
    return picked.includes(k) ? (expected ? " ✓" + note : " ×") : expected ? " Missed" + note : ""
  }
  // focus is one line, or a [first, last] range for a chunk.
  const focused = (n) => (Array.isArray(focus) ? n >= focus[0] && n <= focus[1] : n === focus)
  return (
    <div className="q-source">
      {labels && (
        <div className="q-palette">
          {part.options.map((g, i) => (
            <button
              key={i}
              data-tone={i % 4}
              aria-pressed={brush === i}
              disabled={review}
              onClick={() => paint(i)}
            >
              {g}
            </button>
          ))}
        </div>
      )}
      <div className="q-listing" tabIndex={embedded ? undefined : 0} aria-label="C# source">
        {lines(code).map((text, i) => {
          const n = i + start
          const active = line ? picked.includes(n) : labels && picked[i] != null
          const Button = (line && text.trim()) || (labels && part.groups[i] >= 0) ? "button" : "div"
          const props =
            Button === "button"
              ? {
                  "aria-pressed": !!active,
                  disabled: review,
                  onClick: (e) =>
                    line
                      ? mark(e, n)
                      : change({ ...picked, [i]: picked[i] === brush ? undefined : brush }),
                }
              : {}
          return (
            <Button
              key={i}
              className="q-line"
              data-focus={focused(n)}
              data-tone={labels && active ? picked[i] % 4 : undefined}
              {...props}
            >
              <span className="q-ln">{n}</span>
              <code>
                {tokens(text).map((t, j) => {
                  const k = keyAt(n, j)
                  const txt = (
                    <span key={j} className={"q-syn-" + tone(t)}>
                      {t}
                    </span>
                  )
                  return token && t.trim() ? (
                    <button
                      key={k}
                      aria-pressed={picked.includes(k)}
                      disabled={review}
                      onClick={() => change(changeSet(picked, k))}
                    >
                      {txt}
                      {status(k)}
                    </button>
                  ) : (
                    txt
                  )
                })}
              </code>
              {line && status(n) && <small>{status(n)}</small>}
              {labels && active && (
                <small>
                  {part.options[picked[i]]}{" "}
                  {review ? (part.groups[i] === picked[i] ? "✓" : "×") : ""}
                </small>
              )}
            </Button>
          )
        })}
      </div>
    </div>
  )
}

function Choice({ p, v, change, review, round, author }) {
  const multi = p.kind === "multi" || p.kind === "tests"
  const compare = p.kind === "compare"
  const options =
    p.kind === "tests"
      ? p.tests.map((t) => t[0])
      : p.kind === "input"
        ? p.runs.map((t) => t[0])
        : p.options
  const order =
    (round || (p.kind === "input" && !author)) && !compare
      ? permute(options, round)
      : indexes(options)
  return (
    <div className={"q-options" + (compare ? " q-compare" : "")}>
      {order.map((id, i) => {
        const picked = multi ? v?.includes(id) : v === id
        const right = review && !p.ungraded && (multi ? p.answer?.includes(id) : correct(p, id))
        return (
          <button
            key={id}
            className="q-option"
            title={author ? "Set the answer key" : undefined}
            aria-pressed={!!picked}
            disabled={review}
            onClick={() => {
              const next = multi ? changeSet(v, id) : id
              change(multi && !next.length ? undefined : next)
            }}
          >
            <span className="q-letter">{String.fromCharCode(65 + i)}</span>
            {compare ? (
              <Source code={options[id]} embedded />
            ) : (
              <span>{options[id] || (author ? "Option " + String.fromCharCode(65 + id) : "")}</span>
            )}
            {review && p.kind !== "tests" && !p.ungraded && (right || picked) ? (
              <strong aria-label={right ? "Correct" : "Incorrect"}>{right ? "✓" : "×"}</strong>
            ) : (
              <i aria-hidden="true">{picked ? "✓" : ""}</i>
            )}
          </button>
        )
      })}
      {p.kind === "multi" && (
        <button
          className="q-none"
          disabled={review}
          aria-pressed={v?.length === 0}
          onClick={() => change([])}
        >
          None of these
        </button>
      )}
      {p.kind === "tests" && review && (
        <div className="q-overflow">
          <table>
            <thead>
              <tr>
                <th>{p.coverage ? "Covers" : "Test"}</th>
                {p.bugs.map((bug, i) => (
                  <th key={i}>{bug}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {p.tests.map(([name, ...results], i) => (
                <tr key={i}>
                  <th>{name}</th>
                  {results.map((hit, j) => (
                    <td key={j}>{hit ? (p.coverage ? "Covered" : "Caught") : "Missed"}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function Confidence({ p, v = { index: 0, picks: [] }, change, review }) {
  const next = (commit) => {
    const picks = commit ? [...v.picks, v.index] : v.picks
    const done = commit || v.index === p.options.length - 1
    change({
      skips: commit ? v.skips || [] : [...(v.skips || []), v.index],
      picks,
      done,
      index: done ? v.index : v.index + 1,
    })
  }
  if (v.done || review)
    return (
      <div>
        {v.picks.length
          ? v.picks.map((i) => <p key={i}>{p.options[i]}</p>)
          : "All options skipped."}
      </div>
    )
  return (
    <div className="q-commit">
      <small>
        Option {v.index + 1} of {p.options.length}
      </small>
      <code>{p.options[v.index]}</code>
      <button onClick={() => next(false)}>Skip</button>
      <button onClick={() => next(true)}>Commit</button>
    </div>
  )
}

// One before/after format for every trace (kinds 8, 9 and 18). Each row is the
// state after a chunk; the row above it is the state before. The chunk grows
// from one line to a loop pass, a whole loop or a method call.
const given = (cell) =>
  cell === "Out of scope" ? <span title="Out of scope">—</span> : cell === "Null" ? "null" : cell
function Trace({ p, v = {}, change, review, author }) {
  const modes = states
  return (
    <div className="q-overflow">
      {p.chunk && (
        <p className="q-chunk">
          <small>Chunk</small> {p.chunk}
        </p>
      )}
      <table>
        <thead>
          <tr>
            <th>{p.step ?? "Step"}</th>
            {p.columns.map((c, i) => (
              <th key={i}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {p.rows.map(([row, ...cells], i) => (
            <tr key={i}>
              <th>{row}</th>
              {cells.map((cell, j) => {
                const k = keyAt(i, j),
                  label =
                    (p.step === "after line" ? "After line " + row : row) + ", " + p.columns[j]
                const mode = Math.max(0, modes.indexOf(v[k]))
                const update = (text) => change({ ...v, [k]: text })
                return (
                  <td key={k}>
                    {author ? (
                      <Mask
                        name={label}
                        hidden={p.blanks.includes(k)}
                        onClick={() => change(changeSet(p.blanks, k))}
                      >
                        {cell || "…"}
                      </Mask>
                    ) : !p.blanks.includes(k) ? (
                      given(cell)
                    ) : (
                      <div className="q-cell">
                        <button
                          title="Choose a binding state"
                          aria-label={label + " state: " + modes[mode]}
                          disabled={review}
                          onClick={() => update(mode === modes.length - 1 ? "" : modes[mode + 1])}
                        >
                          {modes[mode]} ↻
                        </button>
                        {!mode && (
                          <input
                            value={v[k] ?? ""}
                            placeholder="…"
                            aria-label={label}
                            disabled={review}
                            onInput={(e) => update(e.target.value)}
                          />
                        )}
                      </div>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function TokenBank({ p, v = [], change, review, round }) {
  const words = [...p.words, ...p.extras]
  return (
    <>
      <div className="q-built">
        {!v.length && <span>Your answer</span>}
        {v.map((id, i) => (
          <button
            key={id}
            disabled={review}
            title="Remove token"
            onClick={() => change(v.filter((_, j) => i !== j))}
          >
            {words[id]}
          </button>
        ))}
      </div>
      {!review && (
        <div className="q-tiles">
          {permute(words, round).map((i) => (
            <button key={i} disabled={v.includes(i)} onClick={() => change([...v, i])}>
              {words[i]}
            </button>
          ))}
        </div>
      )}
    </>
  )
}

function Arrange({ p, v, change, review, round }) {
  const start = permute(p.words, round).map((id) => ({ id, depth: 0 })),
    items = v || start
  const drag = React.useRef(null)
  function shift(i, j) {
    const next = items.slice()
    next.splice(j, 0, ...next.splice(i, 1))
    change(next)
  }
  function indent(i, delta) {
    change(items.map((row, j) => (j === i ? { ...row, depth: row.depth + delta } : row)))
  }
  return (
    <>
      {items.map(({ id, depth }, i) => (
        <div
          key={id}
          className="q-order"
          data-depth={depth}
          draggable={!review}
          style={{ "--depth": Math.min(depth, 6) }}
          onDragStart={() => (drag.current = i)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            if (!review && drag.current != null) shift(drag.current, i)
          }}
          onDragEnd={() => (drag.current = null)}
        >
          <small>{i + 1}</small>
          <span>{p.words[id]}</span>
          {!review && (
            <div>
              {p.nest && (
                <>
                  <button
                    aria-label={"Outdent step " + (i + 1)}
                    disabled={!depth}
                    onClick={() => indent(i, -1)}
                  >
                    ←
                  </button>
                  <button
                    aria-label={"Indent step " + (i + 1)}
                    disabled={!i || depth > items[i - 1]?.depth}
                    onClick={() => indent(i, 1)}
                  >
                    →
                  </button>
                </>
              )}
              <button
                aria-label={"Move step " + (i + 1) + " up"}
                disabled={!i}
                onClick={() => shift(i, i - 1)}
              >
                ↑
              </button>
              <button
                aria-label={"Move step " + (i + 1) + " down"}
                disabled={i === items.length - 1}
                onClick={() => shift(i, i + 1)}
              >
                ↓
              </button>
            </div>
          )}
        </div>
      ))}
      {!v && !review && (
        <button className="q-none" onClick={() => change(items)}>
          Keep this order
        </button>
      )}
    </>
  )
}

function Mask({ hidden, name, onClick, children }) {
  return (
    <button className="q-mask" aria-pressed={hidden} aria-label={"Hide " + name} onClick={onClick}>
      <span>{children}</span>
      <small>{hidden ? "Hidden" : "Shown"}</small>
    </button>
  )
}
function Anatomy({ p, v = {}, change, review, round, author }) {
  function show(id, name, value) {
    const k = id + "." + name
    if (author)
      return (
        <Mask
          name={(id === "main" ? "overall" : "subgoal " + (id + 1)) + " " + name}
          hidden={p.hidden.includes(k)}
          onClick={() => change(changeSet(p.hidden, k))}
        >
          {name === "code" ? <code>{value || "…"}</code> : value || "…"}
        </Mask>
      )
    if (!p.hidden.includes(k))
      return name === "code" ? <Source code={value} /> : <span>{value}</span>
    const sub = fieldPart({ name, value })
    return (
      <Control
        p={{ ...sub, label: "Missing " + name }}
        v={v[k]}
        change={(x) => change({ ...v, [k]: x })}
        review={review}
        round={round}
      />
    )
  }
  function layer(s, id) {
    return (
      <section key={id}>
        <strong>{id === "main" ? "Goal" : "Subgoal " + (id + 1)}</strong>
        {show(id, "goal", s.goal)}
        <div className="q-behavior">
          <div>
            <small>Before</small>
            {show(id, "before", s.before)}
          </div>
          <div>
            <small>After</small>
            {show(id, "after", s.after)}
          </div>
        </div>
        {id !== "main" && show(id, "code", s.code)}
      </section>
    )
  }
  return (
    <div className="q-anatomy">
      {layer(p.solution, "main")}
      {p.solution.steps.map(layer)}
    </div>
  )
}

export function Control({ p, v, change, code, review, round = 0, author }) {
  const props = { p, v, change, code, review, round, author }
  if (author && p.kind === "commit") return <Choice {...props} v={p.answer} />
  if (author && p.kind === "task")
    return (
      <div className="q-task">
        {(author || review || p.scaffold === "provided") && p.signature ? (
          <pre>{p.signature}</pre>
        ) : p.scaffold === "partial" ? (
          <pre>{p.partial}</pre>
        ) : null}
        <div className="q-spec">{p.spec}</div>
        <p style={{ whiteSpace: "pre-wrap" }}>{p.examples}</p>
        <b>Held-back cases</b>
        <p>{p.cases}</p>
      </div>
    )
  if (author && p.kind === "tests") return <Choice {...props} review />
  if (author && p.kind === "tokens") return <TokenBank {...props} review />
  switch (p.kind) {
    case "choice":
    case "multi":
    case "input":
    case "compare":
    case "tests":
      return <Choice {...props} />
    case "commit":
      return <Confidence {...props} />
    case "typed":
    case "self": {
      const Field =
        p.kind === "self" || p.check === "output" || p.answer.includes("\n") ? "textarea" : "input"
      return (
        <>
          {p.check === "number" && p.tolerance > 0 && <small>Within ±{p.tolerance}</small>}
          <Field
            aria-label={p.label}
            value={v ?? ""}
            disabled={review}
            placeholder={p.kind === "self" ? "In your own words…" : "Enter your answer"}
            autoComplete="off"
            spellCheck={false}
            onInput={(e) => change(e.target.value || undefined)}
          />
          {p.check === "output" && (
            <button
              className="q-none"
              disabled={review}
              aria-pressed={v === ""}
              onClick={() => change("")}
            >
              No output
            </button>
          )}
        </>
      )
    }
    case "table":
      return <Trace {...props} />
    case "order":
      return <Arrange {...props} />
    case "tokens":
      return <TokenBank {...props} />
    case "solution":
      return <Anatomy {...props} />
    case "memory":
      return (
        <div className="q-memory">
          {p.cells.map(([name, type, value], i) => {
            const state = { memory: [{ name, type, value }] }
            return (
              <button
                key={i}
                disabled={review}
                aria-pressed={!!v?.includes(i)}
                onClick={() => change(changeSet(v, i))}
              >
                <window.LessonBookMemory state={state} prior={state} />
              </button>
            )
          })}
        </div>
      )
    case "task":
      return (
        <div className="q-task">
          {(author || review || p.scaffold === "provided") && p.signature ? (
            <pre>{p.signature}</pre>
          ) : p.scaffold === "partial" ? (
            <pre>{p.partial}</pre>
          ) : null}
          <div className="q-spec">{p.spec}</div>
          <p style={{ whiteSpace: "pre-wrap" }}>{p.examples}</p>
          <label>
            <input
              type="checkbox"
              disabled={review}
              checked={!!v}
              onChange={(e) => change(e.target.checked || undefined)}
            />{" "}
            I tested my solution in my editor.
          </label>
        </div>
      )
    default:
      return (
        <>
          <Source
            code={code}
            part={p}
            value={v}
            change={(val) => change(!author && p.allowNone && !val.length ? undefined : val)}
            review={review}
          />
          {p.allowNone && (
            <button
              className="q-none"
              aria-pressed={v?.length === 0}
              disabled={review}
              onClick={() => change([])}
            >
              None of these
            </button>
          )}
        </>
      )
  }
}
