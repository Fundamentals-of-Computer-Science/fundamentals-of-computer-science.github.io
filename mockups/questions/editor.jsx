import { useState, useLayoutEffect, useRef } from "preact/hooks"
import { title } from "./bank.mjs"
import { lines, tokens, changeSet, codeKeys, fields, keyAt, hasCode, variant } from "./model.mjs"
import { Action, Icon } from "../palettes/icons.jsx"
import { names, updateProgram } from "./author.mjs"
import { Workshop } from "./workshop.jsx"
import { duplicate, dependency, warnings, derive, recipes, sourceError } from "./sources.mjs"
import { states, modeOf, assistance } from "./policies.mjs"
import { course, courseWarnings } from "./course.mjs"
import { Gallery, QuestionList } from "./library.jsx"
export { useQuestions } from "./studio.mjs"
const modes = { edit: "Edit", try: "Try", review: "Feedback", section: "Run section" }
function Field({ label, value, change, rows, mono = false, placeholder, target }) {
  const Input = rows ? "textarea" : "input"
  return (
    <label class="qe-field" data-field={target}>
      <span>{label}</span>
      <Input
        rows={rows}
        class={mono ? "qe-mono" : ""}
        value={value ?? ""}
        placeholder={placeholder}
        spellcheck={mono ? false : undefined}
        onInput={(e) => change(e.target.value)}
      />
    </label>
  )
}
function Select({ label, value, change, children }) {
  return (
    <label class="qe-field">
      <span>{label}</span>
      <select value={value} onChange={(e) => change(e.target.value)}>
        {children}
      </select>
    </label>
  )
}
// Lesson, objective and problem-kind come from content/docs/catalog/ through
// course-data.mjs. An ID the catalog lacks stays visible so it can be fixed.
const keepUnknown = (value, ids) =>
  value && !ids.includes(value) ? <option value={value}>{value} (not in catalog)</option> : null
function objectiveChoices(q, current) {
  const list = course.objectives.filter((o) => !q.lesson || o.lesson === q.lesson)
  return (
    <>
      {list.map((o) => (
        <option value={o.id}>
          {o.id}
          {o.assessed ? "" : " (built only)"}
        </option>
      ))}
      {keepUnknown(current, list.map((o) => o.id))}
    </>
  )
}
function CourseFields({ q, edit, flags }) {
  const set = (key) => (v) => edit((a) => (v ? (a[key] = v) : delete a[key]))
  return (
    <>
      <Select label="Lesson" value={q.lesson || ""} change={set("lesson")}>
        <option value="">Unassigned</option>
        {course.lessons.map((l) => (
          <option value={l.id}>{l.title}</option>
        ))}
        {keepUnknown(q.lesson, course.lessons.map((l) => l.id))}
      </Select>
      <Select label="Objective" value={q.objective || ""} change={set("objective")}>
        <option value="">Unassigned</option>
        {objectiveChoices(q, q.objective)}
      </Select>
      <Select label="Problem-kind" value={q.problemKind || ""} change={set("problemKind")}>
        <option value="">Unassigned</option>
        {course.problemKinds.map((k) => (
          <option value={k.id}>
            {k.id} {k.name}
            {k.status === "flagged" ? " (flagged)" : ""}
          </option>
        ))}
        {keepUnknown(q.problemKind, course.problemKinds.map((k) => k.id))}
      </Select>
      {flags.map((f) => (
        <p role="alert">{f}</p>
      ))}
    </>
  )
}
function Toggle({ label, checked, change }) {
  return (
    <label class="qe-check">
      <input type="checkbox" checked={checked} onChange={(e) => change(e.target.checked)} />
      {label}
    </label>
  )
}
function Arr({ items, min = 1, add, remove, children, name }) {
  return (
    <div class="qe-array">
      {items.map((x, i) => (
        <div key={i} class="qe-entry">
          <div>{children(x, i)}</div>
          <Action
            name="close"
            label={"Remove " + name + " " + (i + 1)}
            disabled={items.length <= min}
            onClick={() => remove(i)}
          />
        </div>
      ))}
      <button
        class="qe-add"
        onClick={(e) => {
          const list = e.currentTarget.parentNode
          add()
          queueMicrotask(() =>
            list
              .querySelector(
                ".qe-entry:nth-last-child(2) input:not([type=radio],[type=checkbox]),.qe-entry:nth-last-child(2) textarea",
              )
              ?.focus(),
          )
        }}
      >
        + Add {name}
      </button>
    </div>
  )
}
function TextList({ items, change, label, min = 1 }) {
  return (
    <Arr
      items={items}
      name={label}
      min={min}
      add={() => change([...items, ""])}
      remove={(i) => change(items.filter((_, j) => i !== j))}
    >
      {(text, i) => (
        <input
          aria-label={label + " " + (i + 1)}
          value={text}
          onInput={(e) => change(items.map((v, j) => (j === i ? e.target.value : v)))}
        />
      )}
    </Arr>
  )
}
function Options({ p, edit }) {
  const multi = p.kind === "multi"
  return (
    <>
      <p>
        Mark the correct {multi ? "answers" : "answer"}. Give each distractor a misconception.{" "}
        {multi && "Leave all clear for none."}
      </p>
      <Arr
        items={p.options}
        min={2}
        name="option"
        add={() =>
          edit((b) => {
            b.options.push("")
            b.tags.push("")
          })
        }
        remove={(i) =>
          edit((b) => {
            b.options.splice(i, 1)
            b.optionIds?.splice(i, 1)
            b.tags.splice(i, 1)
            const fix = (n) => (n > i ? n - 1 : n)
            b.answer = multi
              ? b.answer.filter((n) => n !== i).map(fix)
              : b.answer === i
                ? 0
                : fix(b.answer)
          })
        }
      >
        {(text, i) => {
          const checked = multi ? p.answer.includes(i) : p.answer === i
          return (
            <div class="qe-option">
              <input
                aria-label={"Correct option " + (i + 1)}
                type={multi ? "checkbox" : "radio"}
                checked={checked}
                onChange={() => edit((b) => (b.answer = multi ? changeSet(b.answer, i) : i))}
              />
              <Field
                mono={p.kind === "compare"}
                rows={p.kind === "compare" ? 3 : undefined}
                label={"Option " + (i + 1)}
                placeholder={"Option " + String.fromCharCode(65 + i)}
                value={text}
                change={(v) => edit((b) => (b.options[i] = v))}
              />
              {!checked && (
                <input
                  class="qe-tag"
                  placeholder="What mistake does this reveal?"
                  aria-label={"Misconception " + (i + 1)}
                  value={p.tags[i]}
                  onInput={(e) => edit((b) => (b.tags[i] = e.target.value))}
                />
              )}
            </div>
          )
        }}
      </Arr>
    </>
  )
}

function TableKey({ p, edit }) {
  const perLine = p.step === "after line"
  return (
    <>
      <p>
        Enter the completed trace. Check the cells students should fill in. Choose a binding state
        or enter a literal value. Use quotes for strings.
      </p>
      <Field
        label="Row heading"
        value={p.step ?? ""}
        placeholder="after line, subgoal or blank for before/after"
        change={(v) => edit((b) => (b.step = v))}
      />
      <Field
        label="Chunk"
        value={p.chunk ?? ""}
        placeholder="Optional, such as Lines 4 to 10: the whole loop"
        change={(v) =>
          edit((b) => {
            if (v) b.chunk = v
            else delete b.chunk
          })
        }
      />
      <Arr
        items={p.columns}
        name="column"
        add={() =>
          edit((b) => {
            b.columns.push("Variable")
            b.rows.forEach((row) => row.push(""))
          })
        }
        remove={(j) =>
          edit((b) => {
            b.columns.splice(j, 1)
            b.rows.forEach((row) => row.splice(j + 1, 1))
            b.blanks = b.blanks.flatMap((k) => {
              const [r, c] = k.split(".").map(Number)
              return c === j ? [] : [keyAt(r, c > j ? c - 1 : c)]
            })
          })
        }
      >
        {(name, i) => (
          <input
            aria-label={"Column " + (i + 1)}
            value={name}
            onInput={(e) => edit((b) => (b.columns[i] = e.target.value))}
          />
        )}
      </Arr>
      <Arr
        items={p.rows}
        name="step"
        add={() =>
          edit((b) =>
            b.rows.push([
              perLine ? "" : p.chunk ? (p.rows.length ? "after" : "before") : "",
              ...p.columns.map(() => ""),
            ]),
          )
        }
        remove={(i) =>
          edit((b) => {
            b.rows.splice(i, 1)
            b.eventIds?.splice(i, 1)
            b.blanks = b.blanks.flatMap((k) => {
              const [r, c] = k.split(".").map(Number)
              return r === i ? [] : [keyAt(r > i ? r - 1 : r, c)]
            })
          })
        }
      >
        {(row, i) => (
          <>
            <input
              aria-label={"Row " + (i + 1)}
              value={row[0]}
              onInput={(e) => edit((b) => (b.rows[i][0] = e.target.value))}
            />
            {p.columns.map((name, j) => (
              <div class="qe-cell" key={j}>
                <Toggle
                  label={name}
                  checked={p.blanks.includes(keyAt(i, j))}
                  change={() => edit((b) => (b.blanks = changeSet(p.blanks, keyAt(i, j))))}
                />
                <select
                  aria-label={"State for " + row[0] + " " + name}
                  value={states.includes(row[j + 1]) ? row[j + 1] : "Value"}
                  onChange={(e) =>
                    edit(
                      (b) => (b.rows[i][j + 1] = e.target.value === "Value" ? "" : e.target.value),
                    )
                  }
                >
                  {states.map((x) => (
                    <option value={x}>{x}</option>
                  ))}
                </select>
                <input
                  aria-label={row[0] + " " + name}
                  value={row[j + 1]}
                  onInput={(e) => edit((b) => (b.rows[i][j + 1] = e.target.value))}
                />
              </div>
            ))}
          </>
        )}
      </Arr>
    </>
  )
}
function AnatomyKey({ p, edit }) {
  return (
    <>
      <p>
        Author the complete solution. Check a field to hide it and ask the student to supply it.
      </p>
      {fields(p.solution).map(({ name, key, value }) => {
        const id = key.split(".")[0]
        const caption =
          (id === "main" ? "Goal" : "Subgoal " + (Number(id) + 1)) +
          (name === "goal" ? "" : " · " + name)
        return (
          <div class="qe-mask" key={key}>
            <Toggle
              label={caption}
              checked={p.hidden.includes(key)}
              change={() => edit((b) => (b.hidden = changeSet(p.hidden, key)))}
            />
            <textarea
              aria-label={caption + " model"}
              rows={name === "code" ? 3 : 2}
              value={value}
              onInput={(e) =>
                edit(
                  (b) =>
                    ((id === "main" ? b.solution : b.solution.steps[id])[name] = e.target.value),
                )
              }
            />
          </div>
        )
      })}
      <div class="qe-row">
        <button
          onClick={() =>
            edit((b) => b.solution.steps.push({ goal: "", before: "", after: "", code: "" }))
          }
        >
          + Add subgoal
        </button>
        <button
          disabled={p.solution.steps.length < 2}
          onClick={() =>
            edit((b) => {
              b.solution.steps.pop()
              b.hidden = b.hidden.filter((k) => !k.startsWith(b.solution.steps.length + "."))
            })
          }
        >
          Remove last
        </button>
      </div>
    </>
  )
}

function KeyEditor({ p, edit, code }) {
  const field = (label, key, rows) => (
    <Field label={label} value={p[key]} rows={rows} change={(v) => edit((b) => (b[key] = v))} />
  )
  switch (p.kind) {
    case "choice":
    case "commit":
    case "multi":
      return <Options {...{ p, edit }} />
    case "compare":
      return (
        <>
          <Toggle
            label="Ungraded preference (no right answer)"
            checked={!!p.ungraded}
            change={(on) =>
              edit((b) => {
                if (on) b.ungraded = true
                else delete b.ungraded
              })
            }
          />
          <Options {...{ p, edit }} />
        </>
      )
    case "typed":
      return (
        <>
          <Select
            label="Compare answers"
            value={p.check || "literal"}
            change={(v) =>
              edit((b) => {
                b.check = v
                delete b.noOutput
              })
            }
          >
            <option value="literal">Exact text</option>
            <option value="output">Console output · exact spacing</option>
            <option value="number">Number with tolerance</option>
            <option value="normalized">Ignore case and extra spaces</option>
          </Select>
          {p.check === "number" && (
            <label class="qe-field">
              <span>Absolute tolerance</span>
              <input
                type="number"
                min="0"
                step="any"
                value={p.tolerance ?? 0}
                onInput={(e) => edit((b) => (b.tolerance = Number(e.target.value)))}
              />
            </label>
          )}
          {p.check === "output" && (
            <Toggle
              label="Expected output is empty"
              checked={!!p.noOutput}
              change={(on) =>
                edit((b) => {
                  b.noOutput = on
                  if (on) b.answer = ""
                })
              }
            />
          )}
          {!p.noOutput && field("Expected answer", "answer", 2)}
        </>
      )
    case "self":
      return field("Model subgoal", "answer", 2)
    case "lines":
    case "token":
      return (
        <>
          <Toggle
            label="Offer an explicit none answer"
            checked={!!p.allowNone}
            change={(v) => edit((b) => (b.allowNone = v))}
          />
          <p>
            Select the correct {p.kind === "lines" ? "lines" : "tokens"} here or in the preview.
          </p>
          <div class="qe-keys">
            {codeKeys(code, p.kind).map((k) => {
              const [i, j] = String(k).split(".")
              return (
                <button
                  key={k}
                  aria-pressed={p.answer.includes(k)}
                  onClick={() => edit((b) => (b.answer = changeSet(b.answer, k)))}
                >
                  {i} · {j !== undefined ? tokens(lines(code)[i - 1])[j] : lines(code)[i - 1]}
                </button>
              )
            })}
          </div>
          {p.kind === "lines" && (
            <Toggle
              label="Name the rule each line breaks (rule check)"
              checked={!!p.notes}
              change={(on) =>
                edit((b) => {
                  if (on) b.notes = {}
                  else delete b.notes
                })
              }
            />
          )}
          {p.notes &&
            p.answer.map((n) => (
              <Field
                key={n}
                label={"Line " + n + " breaks"}
                value={p.notes[n] ?? ""}
                placeholder="Rule name, shown after submit"
                change={(v) => edit((b) => (b.notes[n] = v))}
              />
            ))}
        </>
      )
    case "labels":
      return (
        <>
          <TextList
            items={p.options}
            label="label"
            change={(a) =>
              edit((b) => {
                if (a.length < b.options.length) {
                  const removed = b.options.findIndex((v, j) => v !== a[j])
                  b.groups = b.groups.map((i) => (i === removed ? -1 : i > removed ? i - 1 : i))
                }
                b.options = a
              })
            }
          />
          {lines(code).map((text, i) => (
            <Select
              key={i}
              label={i + 1 + " · " + text}
              value={p.groups[i]}
              change={(v) => edit((b) => (b.groups[i] = Number(v)))}
            >
              <option value="-1">Skip</option>
              {p.options.map((s, j) => (
                <option key={j} value={j}>
                  {s}
                </option>
              ))}
            </Select>
          ))}
        </>
      )
    case "table":
      return <TableKey {...{ p, edit }} />
    case "solution":
      return <AnatomyKey {...{ p, edit }} />
    case "order":
    case "tokens":
      return (
        <>
          {p.kind === "order" && !p.nest && (
            <details>
              <summary>Accept other valid orders</summary>
              <p>Use the model step numbers. Enter alternatives or required pairs.</p>
              {field("Alternative orders · one per line, e.g. 2 1 3", "alternatives", 2)}
              {field("Required pairs · e.g. 1<3, 2<3", "precedence")}
            </details>
          )}
          <p>Enter the correct order. The lesson shuffles these items.</p>
          {p.kind === "order" && (
            <Toggle
              label="Allow nesting"
              checked={p.nest}
              change={(v) => edit((b) => (b.nest = v))}
            />
          )}
          <Arr
            items={p.words}
            min={2}
            name={p.kind === "order" ? "step" : "token"}
            add={() =>
              edit((b) => {
                if (b.precedence || b.alternatives) b.stale = true
                b.words.push("")
                b.depths?.push(0)
              })
            }
            remove={(i) =>
              edit((b) => {
                if (b.precedence || b.alternatives) b.stale = true
                b.words.splice(i, 1)
                b.depths?.splice(i, 1)
              })
            }
          >
            {(text, i) => (
              <div class="qe-row">
                {p.nest && (
                  <input
                    aria-label={"Depth " + (i + 1)}
                    type="number"
                    min="0"
                    max={i}
                    value={p.depths[i]}
                    onInput={(e) => edit((b) => (b.depths[i] = Number(e.target.value)))}
                  />
                )}
                <input
                  aria-label={"Item " + (i + 1)}
                  value={text}
                  onInput={(e) => edit((b) => (b.words[i] = e.target.value))}
                />
              </div>
            )}
          </Arr>
          {p.extras && (
            <TextList
              min={0}
              items={p.extras}
              label="distractor"
              change={(v) => edit((b) => (b.extras = v))}
            />
          )}
        </>
      )
    case "memory":
    case "input": {
      const memory = p.kind === "memory",
        key = memory ? "cells" : "runs"
      return (
        <>
          {!memory && field("Target output", "answer")}
          <p>
            {memory
              ? "Check each binding that changes."
              : "Enter precomputed results. No code runs here."}
          </p>
          <Arr
            items={p[key]}
            name={memory ? "binding" : "run"}
            add={() => edit((b) => b[key].push(memory ? ["x", "int", "0"] : ["", ""]))}
            remove={(i) =>
              edit((b) => {
                b[key].splice(i, 1)
                if (memory)
                  b.answer = b.answer.filter((n) => n !== i).map((n) => (n > i ? n - 1 : n))
              })
            }
          >
            {(row, i) => (
              <div class="qe-row">
                {memory && (
                  <input
                    aria-label={"Changed " + (i + 1)}
                    type="checkbox"
                    checked={p.answer.includes(i)}
                    onChange={() => edit((b) => (b.answer = changeSet(b.answer, i)))}
                  />
                )}
                {row.map((s, j) => (
                  <input
                    key={j}
                    aria-label={
                      (memory ? ["Name", "Type", "Value"] : ["Input", "Output"])[j] + " " + (i + 1)
                    }
                    value={s}
                    onInput={(e) => edit((b) => (b[key][i][j] = e.target.value))}
                  />
                ))}
              </div>
            )}
          </Arr>
        </>
      )
    }
    case "tests":
      return (
        <>
          <Toggle
            label="Coverage targets instead of bugs"
            checked={!!p.coverage}
            change={(on) =>
              edit((b) => {
                if (on) b.coverage = true
                else delete b.coverage
              })
            }
          />
          <Arr
            items={p.bugs}
            name={p.coverage ? "target" : "bug"}
            add={() =>
              edit((b) => {
                b.bugs.push("New bug")
                b.tests.forEach((row) => row.push(false))
              })
            }
            remove={(i) =>
              edit((b) => {
                b.bugs.splice(i, 1)
                b.tests.forEach((row) => row.splice(i + 1, 1))
              })
            }
          >
            {(s, i) => (
              <input
                aria-label={"Bug " + (i + 1)}
                value={s}
                onInput={(e) => edit((b) => (b.bugs[i] = e.target.value))}
              />
            )}
          </Arr>
          <p>Check the {p.coverage ? "targets each test covers" : "bugs each test catches"}.</p>
          <Arr
            items={p.tests}
            name="test"
            add={() => edit((b) => b.tests.push(["", ...p.bugs.map(() => false)]))}
            remove={(i) => edit((b) => b.tests.splice(i, 1))}
          >
            {(test, i) => (
              <>
                <input
                  aria-label={"Test " + (i + 1)}
                  value={test[0]}
                  onInput={(e) => edit((b) => (b.tests[i][0] = e.target.value))}
                />
                {p.bugs.map((bug, j) => (
                  <Toggle
                    key={j}
                    label={bug}
                    checked={test[j + 1]}
                    change={(v) => edit((b) => (b.tests[i][j + 1] = v))}
                  />
                ))}
              </>
            )}
          </Arr>
        </>
      )
    case "task":
      return (
        <>
          {field("Specification", "spec", 2)}
          {field("Examples", "examples", 2)}
          {field("Held-back cases", "cases", 3)}
        </>
      )
  }
}

export function QuestionPanel({ tool, download }) {
  const {
    stage,
    index,
    items,
    q,
    deck,
    commit,
    navigate,
    error,
    mode,
    run,
    persist,
    focus,
    local,
    fix,
  } = tool
  const [menu, open] = useState(null),
    [expanded, expand] = useState(0)
  const scroller = useRef(null)
  const edit = (fn) => commit((_, __, draft) => fn(draft))
  const movePart = (i, d) => {
    edit((a) => a.parts.splice(i + d, 0, ...a.parts.splice(i, 1)))
    expand(i + d)
  }
  useLayoutEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0
    if (!focus || (focus.index !== undefined && focus.index !== index)) expand(0)
  }, [stage, index])
  useLayoutEffect(() => {
    if (!focus) return
    if (typeof focus.target === "number" && expanded !== focus.target) {
      expand(focus.target)
      return
    }
    tool.request(null)
    const zone = scroller.current?.querySelector(
      typeof focus.target === "number"
        ? '[data-part="' + focus.target + '"]'
        : '[data-field="' + focus.target + '"]',
    )
    if (!zone) return
    if (zone.tagName === "DETAILS") zone.open = true
    const fields = [
      ...zone.querySelectorAll("textarea,input:not([type=radio],[type=checkbox],[type=number])"),
    ]
    const field =
      focus.tag != null
        ? zone.querySelector('[aria-label="Misconception ' + (focus.tag + 1) + '"]')
        : focus.message
          ? fields.find((el) => !el.value.trim()) || fields[0]
          : fields[0]
    const target = field || zone
    target.focus({ preventScroll: true })
    if (focus.select || !focus.message) field?.select()
    target.scrollIntoView({ block: "center" })
  }, [focus, expanded])
  const close = () => open(null)
  const link = dependency(deck, q),
    flags = warnings(q, deck),
    idFlags = courseWarnings(q)
  return (
    <div class="qe">
      <div class="qe-top">
        <div class="qe-row">
          <div class="seg" role="group" aria-label="Edit section">
            {Object.entries(names).map(([key, name]) => (
              <button key={key} aria-pressed={stage === key} onClick={() => navigate(key, 0)}>
                {name} <small>{deck[key].length}</small>
              </button>
            ))}
          </div>
          <button class="dark" onClick={() => open("new")}>
            + New
          </button>
        </div>
        <div class="qe-row qe-locator">
          <button
            class="qe-outline"
            onClick={() => open("list")}
            aria-label="Question bank"
            title="Questions, versions and JSON files"
          >
            <Icon name="list" />
            Question bank
            <Icon name="down" size={14} />
          </button>
          <button
            aria-label="Previous question"
            disabled={!index}
            onClick={() => navigate(stage, index - 1)}
          >
            ‹
          </button>
          <span>
            {index + 1} / {items.length}
          </span>
          <button
            aria-label="Next question"
            disabled={index === items.length - 1}
            onClick={() => navigate(stage, index + 1)}
          >
            ›
          </button>
        </div>
      </div>
      <div class="qe-row qw-bar">
        <button onClick={() => open("derive")}>Derive question</button>
        <button onClick={() => open("checks")}>
          Review & coverage
          {flags.length + idFlags.length ? " · " + (flags.length + idFlags.length) : ""}
        </button>
      </div>
      <div class="qe-scroll" ref={scroller} key={stage + index}>
        {q.source && (
          <section class="qe-audit" data-field="source" tabIndex="-1">
            <button onClick={() => open("source")}>
              {link.p?.title || "Missing problem"} · {link.s?.name} ↗
            </button>
            {link.stale && (
              <>
                <p role="alert">
                  The source changed. Rebuild replaces this question’s prompt and keys. You can undo
                  it.
                </p>
                {link.s &&
                  (sourceError(link.p, link.s, q.source.recipe) ? (
                    <p>{sourceError(link.p, link.s, q.source.recipe)}</p>
                  ) : (
                    <button
                      onClick={() =>
                        edit((a) => {
                          const next = derive(link.p, link.s, q.source.recipe)
                          Object.assign(a, next)
                          delete a.focus
                          delete a.inputs
                        })
                      }
                    >
                      Rebuild {recipes[q.source.recipe]}
                    </button>
                  ))}
                <button onClick={() => edit((a) => delete a.source)}>Keep independent copy</button>
              </>
            )}
          </section>
        )}
        <div class="qe-row qe-format">
          <b>{q.parts.length === 1 ? title(q.parts[0].kind) : q.parts.length + " responses"}</b>
          <div class="qe-row">
            <button onClick={() => open("replace")} title="Replace with a different format">
              Change
            </button>
            <Action
              name="copy"
              label="Duplicate"
              onClick={() =>
                commit((cur, list, draft) => {
                  list.splice(index + 1, 0, duplicate(draft))
                  cur.index++
                })
              }
            />
          </div>
        </div>
        <Field
          label="Question"
          target="prompt"
          rows={2}
          value={q.prompt}
          placeholder="What should students work out?"
          change={(v) => edit((a) => (a.prompt = v))}
        />
        <Field
          label="Context"
          target="context"
          rows={1}
          value={q.context}
          placeholder="Optional input or setup"
          change={(v) => edit((a) => (a.context = v))}
        />
        <details class="qe-source" data-field="code">
          <summary>
            Program.cs <small>{q.code ? lines(q.code).length + " lines" : "Add code"}</small>
          </summary>
          <Field
            label="C# source"
            mono
            rows={6}
            value={q.code}
            change={(v) =>
              edit((a) => {
                updateProgram(a, v)
              })
            }
          />
          {!q.parts.some(hasCode) && q.code && (
            <Select
              label="Highlight"
              value={q.focus || 0}
              change={(v) =>
                edit((a) => (a.focus = v.includes(",") ? v.split(",").map(Number) : Number(v)))
              }
            >
              <option value="0">None</option>
              {Array.isArray(q.focus) && (
                <option value={q.focus}>
                  Lines {q.focus[0]} to {q.focus[1]}
                </option>
              )}
              {lines(q.code).map((_, i) => (
                <option key={i} value={i + 1}>
                  Line {i + 1}
                </option>
              ))}
            </Select>
          )}
        </details>
        <div class="qe-row qe-heading">
          <b>Responses</b>
          <button
            class="qe-add"
            onClick={() => {
              open("part")
            }}
          >
            + Add part
          </button>
        </div>
        {q.parts.map((p, i) => {
          const update = (fn) => edit((a) => fn(a.parts[i]))
          return (
            <section class="qe-part" key={i + "-" + p.kind} data-part={i}>
              <div class="qe-row">
                <button
                  aria-expanded={expanded === i}
                  onClick={() => expand(expanded === i ? -1 : i)}
                >
                  <span>{i + 1}</span>
                  {title(p.kind)}
                  <span>{expanded === i ? "−" : "+"}</span>
                </button>
                {q.parts.length > 1 && (
                  <>
                    <button
                      class="qe-shift"
                      aria-label={"Move response " + (i + 1) + " up"}
                      disabled={!i}
                      onClick={() => movePart(i, -1)}
                    >
                      ↑
                    </button>
                    <button
                      class="qe-shift"
                      aria-label={"Move response " + (i + 1) + " down"}
                      disabled={i === q.parts.length - 1}
                      onClick={() => movePart(i, 1)}
                    >
                      ↓
                    </button>
                  </>
                )}
                {q.parts.length > 1 && (
                  <Action
                    name="close"
                    label={"Remove response " + (i + 1)}
                    onClick={() => {
                      edit((a) => a.parts.splice(i, 1))
                      expand(0)
                    }}
                  />
                )}
              </div>
              {expanded === i && (
                <div class="qe-content">
                  <Field
                    label="Instruction"
                    value={p.label}
                    rows={1}
                    change={(v) => update((b) => (b.label = v))}
                  />
                  {p.stale && (
                    <button class="qe-error" onClick={() => update((b) => delete b.stale)}>
                      I reviewed this key after editing the code
                    </button>
                  )}
                  {p.kind === "tests" && (
                    <Toggle
                      label="Require the fewest tests"
                      checked={!!p.minimum}
                      change={(v) => update((b) => (b.minimum = v))}
                    />
                  )}
                  {p.kind === "input" && (
                    <>
                      <Select
                        label="Run domain"
                        value={p.domain || "sample"}
                        change={(v) => update((b) => (b.domain = v))}
                      >
                        <option value="sample">Sample</option>
                        <option value="exhaustive">Entire stated domain</option>
                      </Select>
                      <Field
                        label="Domain shown to students"
                        value={p.domainNote}
                        change={(v) => update((b) => (b.domainNote = v))}
                      />
                    </>
                  )}
                  {p.kind === "task" && (
                    <>
                      <Field
                        label="Model signature"
                        value={p.signature}
                        change={(v) => update((b) => (b.signature = v))}
                      />
                      <Select
                        label="Header support"
                        value={p.scaffold || "derive"}
                        change={(v) => update((b) => (b.scaffold = v))}
                      >
                        <option value="derive">Derive independently</option>
                        <option value="partial">Supply a partial header</option>
                        <option value="provided">Supply the full signature</option>
                      </Select>
                      {p.scaffold === "partial" && (
                        <Field
                          label="Partial header"
                          value={p.partial}
                          change={(v) => update((b) => (b.partial = v))}
                        />
                      )}
                    </>
                  )}
                  <KeyEditor p={p} edit={update} code={q.code} />
                  <details>
                    <summary>Evidence · {assistance(p)}</summary>
                    <Field
                      label="Skill for this response"
                      value={p.skill}
                      change={(v) => update((b) => (b.skill = v))}
                    />
                    {q.parts.length > 1 && (
                      <Select
                        label="Objective for this part"
                        value={p.objective || ""}
                        change={(v) => update((b) => (v ? (b.objective = v) : delete b.objective))}
                      >
                        <option value="">Same as the question</option>
                        {objectiveChoices(q, p.objective)}
                      </Select>
                    )}
                    <Select
                      label="Support"
                      value={assistance(p)}
                      change={(v) => update((b) => (b.assistance = v))}
                    >
                      {["Recognition", "Constrained", "Unaided"].map((x) => (
                        <option>{x}</option>
                      ))}
                    </Select>
                  </details>
                  <button class="qe-swap" onClick={() => open(i)}>
                    <Icon name="rotate" size={14} />
                    Change response type
                  </button>
                </div>
              )}
            </section>
          )
        })}
        <Field
          label="Feedback after submission"
          target="feedback"
          placeholder="Why is this answer correct?"
          rows={3}
          value={q.why}
          change={(v) => edit((a) => (a.why = v))}
        />
        <details class="qe-inputs" data-field="inputs">
          <summary>
            Input variants <small>{q.inputs?.length || "Optional"}</small>
          </summary>
          <p>
            Use <code>{"{{input}}"}</code> and <code>{"{{length}}"}</code> in the prompt, answers or
            feedback. The first input appears first. Retry rotates through the rest.
          </p>
          {!!q.inputs?.length && (
            <button
              class="qe-add"
              onClick={() =>
                edit((a) => {
                  const fixed = variant(a)
                  delete fixed.inputs
                  delete a.inputs
                  Object.assign(a, fixed)
                })
              }
            >
              Use “{q.inputs[0]}” only and remove placeholders
            </button>
          )}
          <TextList
            min={0}
            items={q.inputs || []}
            label="input"
            change={(v) => edit((a) => (a.inputs = v))}
          />
        </details>
        <details>
          <summary>
            Question details{" "}
            <small>
              {q.level} · {modeOf(q, stage)}
            </small>
          </summary>
          <Toggle
            label="Ask for confidence before submitting"
            checked={!!q.askConfidence}
            change={(v) => edit((a) => (a.askConfidence = v))}
          />
          <Field
            label="Primary skill or objective"
            value={q.target}
            change={(v) => edit((a) => (a.target = v))}
          />
          <CourseFields q={q} edit={edit} flags={idFlags} />
          <Field
            label="Supporting skills"
            value={q.support}
            change={(v) => edit((a) => (a.support = v))}
          />
          <Select label="Feedback" value={q.mode || ""} change={(v) => edit((a) => (a.mode = v))}>
            <option value="">Section default</option>
            <option value="explore">Explore · immediate</option>
            <option value="practice">Practice · after commitment</option>
            <option value="check">Check · after section</option>
          </Select>
          {Object.entries({
            scale: ["Expression", "Statement", "Block", "Program"],
            difficulty: ["Introductory", "Standard", "Challenge"],
          }).map(([k, opts]) => (
            <Select
              label={k === "scale" ? "Scale" : "Estimated difficulty"}
              value={q[k] || ""}
              change={(v) => edit((a) => (a[k] = v))}
            >
              <option value="">Unspecified</option>
              {opts.map((x) => (
                <option>{x}</option>
              ))}
            </Select>
          ))}
          <Select label="Level" value={q.level} change={(v) => edit((a) => (a.level = v))}>
            {[
              "Recognize",
              "Recall",
              "Understand",
              "Translate",
              "Model",
              "Summarize",
              "Trace",
              "Apply",
              "Analyze",
              "Evaluate",
              "Create",
              "Style",
            ].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
          {["Plan", "Task", "Data shape", "Restriction"].map((tag) => (
            <Field
              key={tag}
              label={tag}
              value={q.tags?.[tag]}
              change={(v) => edit((a) => (a.tags = { ...a.tags, [tag]: v }))}
            />
          ))}
        </details>

        <button
          class="qe-remove"
          disabled={items.length <= 1}
          onClick={() =>
            commit((cur, list) => {
              list.splice(index, 1)
              cur.index = Math.min(index, list.length - 1)
            })
          }
        >
          Remove question
        </button>
      </div>
      <div class="qe-bottom">
        <div class="seg" role="group" aria-label="Question preview">
          {Object.entries(modes).map(([key, label]) => (
            <button key={key} onClick={() => run(key)} aria-pressed={mode === key}>
              {label}
            </button>
          ))}
        </div>
        {error && (
          <button class="qe-error" onClick={() => fix()}>
            {local ? local.message : error} <b>Fix →</b>
          </button>
        )}
        <p role="status">
          {!persist
            ? "Storage unavailable. Save JSON in Question bank."
            : error
              ? "Draft saved locally"
              : mode === "review"
                ? "Showing the model answer"
                : mode === "section"
                  ? "Following the student’s quiz flow"
                  : mode === "try"
                    ? "Trying one question"
                    : "✓ Saved locally"}
        </p>
      </div>
      {["derive", "source", "checks"].includes(menu) ? (
        <Workshop tool={tool} close={close} initial={menu} />
      ) : menu === "list" ? (
        <QuestionList {...{ tool, close, download }} />
      ) : (
        menu !== null && <Gallery {...{ tool, menu, close, expand }} />
      )}
    </div>
  )
}
