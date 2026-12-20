import { useLayoutEffect, useRef, useState } from "preact/hooks"
import { Icon, Action } from "../palettes/icons.jsx"
import {
  names,
  blankChoice,
  clone,
  addPart,
  backup,
  parseBank,
  draftKey,
  previousKey,
} from "./author.mjs"
import { formats, controls, title, bank, statuses } from "./bank.mjs"
import { duplicate } from "./sources.mjs"
import { variant } from "./model.mjs"

const groups = {
  Choose: ["choice", "multi", "commit", "k14", "k27", "k34", "k35"],
  Explain: ["typed", "self", "labels", "task", "k11", "k36"],
  Trace: ["lines", "token", "table", "chunk", "call", "subgoals", "memory", "input", "k25", "k29"],
  Evaluate: ["compare", "equivalent", "counter", "tests", "slips", "coverage", "rules"],
  Build: ["tokens", "order", "solution", "outline"],
  Style: ["prefer", "tournament"],
  Combine: ["proof", "trace", "step"],
}
const snippets = {
  choice: ["○   Ada", "◉   3"],
  multi: ["☑   Line 1     ☑   Line 3", "☐   Line 2     ☑   Line 4"],
  compare: ["A   Write(name);", "B   Write(name.Length);"],
  commit: ["ReadLine()", "Skip       Commit →"],
  typed: ["Enter a value", "  6  ___"],
  self: ["In your own words…", "Reveal     Rate"],
  lines: ["1   Write(prompt);", "2   name = ReadLine();"],
  token: ["WriteLine( name.Length );", "           ───────────"],
  table: ["Step       x      y", "  2        4     [ ? ]"],
  memory: ["total     price     items", " 10         4         2"],
  labels: ["1   Prompt        ●", "2   Read input    ●"],
  tokens: ["string   name   =   …", "[ ; ]   [ ReadLine() ]"],
  order: ["1    Visit each score", "2       Check the score"],
  input: ["Ada   →   3", "Jo    →   ?"],
  tests: ["Test         Bug 1   Bug 2", "[45, 60]       ✓       ×"],
  solution: ["Goal     →   Subgoals", "Before   →   [ ? ]"],
  task: ["int Count(int[] xs)", "☐   Tested in my editor"],
  proof: ["◉   Display 4", "2   color = ReadLine();"],
  trace: ["Step   Value     Output", "  4    [ ? ]     [ ? ]"],
  chunk: ["       i     count", "after  —     [ ? ]"],
  call: ["       marks      n", "after  {…}     [ ? ]"],
  subgoals: ["Subgoal       before  after", "Visit each    0       [ ? ]"],
  counter: ["{ 59 }  →  agrees", "{ 60 }  →  differs"],
  equivalent: ["for (i…)  ≡  foreach?", "◉ Yes    ○ No"],
  prefer: ["A  foreach … count++", "B  scores.Count(…)"],
  slips: ["Tests  { 90 }  { 45 }", "◉   > pass"],
  coverage: ["Test    true  false  0×", "{ }      ·     ·     ✓"],
  step: ["scores[ i ] >= pass", "  i  →  [ 1 ]"],
  rules: ["3   int c = 0;     names", "5   if (…) c++;    braces"],
  k11: ["WriteLine(CountPassing(…))", "  [ 2 ]"],
  k14: ["static int ______(…)", "◉   CountPassing"],
  k25: ["3   int count = 0;", "8   count++;"],
  k27: ["How many pass?", "◉   Filter then count"],
  k29: ["6   if (scores[i] >= pass)", "8   count++;"],
  k34: ["> instead of >=", "☑ {60}   ☐ {59}"],
  k35: ["Top of every pass:", "◉   count = passes so far"],
  k36: ["n doubles: 5 → 10", "line 6 runs  [ 5 ] more"],
  tournament: ["Round 3 of 6", "A  braces    B  compact"],
  outline: ["Main", "   PrintReport → Percent"],
}
export function Modal({ title, close, children, wide = false }) {
  const dialog = useRef(null)
  useLayoutEffect(() => {
    const el = dialog.current
    el.showModal()
    el.querySelector("input[type=search]")?.focus()
    return () => el.close()
  }, [])
  return (
    <dialog
      class={"qe-dialog" + (wide ? " qe-wide" : "")}
      ref={dialog}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div class="qe-sheet">
        <header>
          <h2>{title}</h2>
          <Action name="close" label="Close" onClick={close} />
        </header>
        {children}
      </div>
    </dialog>
  )
}

export function Gallery({ tool, menu, close, expand }) {
  const [filter, search] = useState(""),
    [group, select] = useState("All")
  const replacing = typeof menu === "number",
    adding = menu === "part" || replacing,
    creating = menu === "new"
  const results = (adding ? controls : formats).filter(
    (f) =>
      (group === "All" || groups[group].includes(f.kind)) &&
      (f.id + " " + f.name + " " + f.example.prompt + " " + f.example.parts[0].label)
        .toLowerCase()
        .includes(filter.trim().toLowerCase()),
  )
  function choose(fmt) {
    tool.commit((cur, items, q) => {
      if (adding) {
        addPart(q, fmt)
        if (replacing) q.parts[menu] = q.parts.pop()
      } else {
        const next = fmt ? { ...clone(fmt.example), recipe: fmt.kind } : blankChoice()
        delete next.id
        delete next.placementId
        for (const part of next.parts) {
          delete part.id
          delete part.optionIds
        }
        if (creating) cur.index = items.push(next) - 1
        else items[cur.index] = { ...next, id: q.id, placementId: q.placementId }
      }
    })
    const part = replacing ? menu : adding ? tool.q.parts.length : 0
    expand(part)
    close()
    tool.request({ target: adding ? part : "prompt", select: !adding })
  }
  return (
    <Modal
      wide
      title={
        replacing
          ? "Change response type"
          : adding
            ? "Add a response"
            : creating
              ? "New " + names[tool.stage].toLowerCase() + " question"
              : "Replace this question"
      }
      close={close}
    >
      <p>
        {replacing
          ? "Keep the prompt, program and other parts. Replace this response and its key."
          : adding
            ? "Keep the question and add another part to its answer."
            : creating
              ? "Start from scratch or adapt a working example."
              : "This replaces the prompt, code and responses. You can undo the change."}
      </p>
      <div class="qe-find">
        <Icon name="search" />
        <input
          type="search"
          aria-label="Search formats"
          placeholder="Search by format or task"
          value={filter}
          onInput={(e) => search(e.target.value)}
        />
      </div>
      <div class="qe-tabs">
        {["All", ...Object.keys(groups)]
          .filter((g) => !adding || g !== "Combine")
          .map((g) => (
            <button key={g} aria-pressed={group === g} onClick={() => select(g)}>
              {g}
            </button>
          ))}
      </div>
      <div class="qe-grid">
        {!adding && group === "All" && !filter && (
          <button class="qe-preset qe-blank" onClick={() => choose(null)}>
            <div class="qe-sample">＋</div>
            <b>Start from scratch</b>
            <span>Write a prompt and add responses.</span>
          </button>
        )}
        {results.map((f) => (
          <button key={f.kind} class={"qe-preset sample-" + f.kind} onClick={() => choose(f)}>
            <div class="qe-sample" aria-hidden="true">
              {snippets[f.kind].map((s) => (
                <div key={s}>{s}</div>
              ))}
            </div>
            <b>
              {f.name}
              <small>{f.id}</small>
            </b>
            <em class="qe-status" data-status={f.status}>
              {statuses[f.status]}
              {f.kinds?.length
                ? " · kind" + (f.kinds.length > 1 ? "s " : " ") + f.kinds.join(", ")
                : ""}
            </em>
            <span>{adding ? f.example.parts[0].label : variant(f.example).prompt}</span>
            {f.note && !adding && <span class="qe-note">{f.note}</span>}
          </button>
        ))}
      </div>
      {!results.length && (
        <p>
          No matching formats.{" "}
          <button
            onClick={() => {
              search("")
              select("All")
            }}
          >
            Show all
          </button>
        </p>
      )}
    </Modal>
  )
}
const savedKey = draftKey + ".versions"
function versions() {
  try {
    const list = JSON.parse(
      localStorage.getItem(savedKey) ?? localStorage.getItem(previousKey + ".versions"),
    )
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}
export function QuestionList({ tool, close, download }) {
  const { current, stage, deck, commit, navigate, problems } = tool
  const [tab, show] = useState(stage),
    [msg, report] = useState(""),
    [pending, review] = useState(null)
  const [list, refresh] = useState(versions),
    [name, rename] = useState("")
  const file = useRef(null)
  function replace(next) {
    commit((c) => Object.assign(c, clone(next)))
    close()
  }
  function preview(raw, name) {
    try {
      const data = parseBank(raw)
      review({ data, name })
      report("")
    } catch (e) {
      report(e.message)
    }
  }
  async function loadFile(e) {
    const input = e.target,
      doc = input.files?.[0]
    if (!doc) return
    input.value = ""
    try {
      preview(await doc.text(), doc.name)
    } catch {
      report("Couldn’t read this file. Try another JSON file.")
    }
  }
  function snapshot() {
    const now = new Date()
    const next = [{ name: name.trim() || now.toLocaleString(), content: backup(current) }, ...list]
    if (next.length > 12) {
      report("You have 12 versions. Download a JSON copy or remove an older version first.")
      return
    }
    persist(next)
    rename("")
  }
  function persist(next) {
    try {
      localStorage.setItem(savedKey, JSON.stringify(next))
      refresh(next)
      report("")
    } catch {
      report("No storage available. Download your draft as JSON.")
    }
  }
  const other = tab === "quiz" ? "pre" : "quiz"
  function move(i, j) {
    commit((c) => {
      const arr = c.deck[tab]
      arr.splice(j, 0, ...arr.splice(i, 1))
      c.stage = tab
      c.index = j
    })
  }
  return (
    <Modal title="Question bank" close={close}>
      {pending ? (
        <div class="qe-confirm">
          <h3>{pending.name}</h3>
          <p>
            {pending.data.deck.pre.length} pre-quiz questions · {pending.data.deck.quiz.length} quiz
            questions
          </p>
          <p>This will replace your current bank. You can undo it.</p>
          <button onClick={() => review(null)}>Cancel</button>
          <button class="dark" onClick={() => replace(pending.data)}>
            Load bank
          </button>
        </div>
      ) : (
        <>
          <div class="qe-filebar">
            <button onClick={() => file.current.click()}>Open JSON</button>
            <input
              ref={file}
              type="file"
              hidden
              accept=".json,application/json"
              onChange={loadFile}
            />
            <button
              onClick={() =>
                download(
                  JSON.stringify(backup(current), null, 2),
                  "FunCS-draft.json",
                  "application/json",
                )
              }
            >
              <Icon name="download" size={15} />
              Save JSON
            </button>
          </div>
          <p role="alert">{msg}</p>
          <div class="qe-tabs">
            {["pre", "quiz", "versions"].map((s) => (
              <button key={s} aria-pressed={tab === s} onClick={() => show(s)}>
                {names[s] || "Versions"} {deck[s]?.length ?? list.length}
              </button>
            ))}
          </div>
          {tab === "versions" ? (
            <>
              <p>
                Keep up to 12 named versions in this browser. Save JSON to move a draft between
                computers.
              </p>
              <div class="qe-filebar">
                <input
                  placeholder="Version name"
                  aria-label="Version name"
                  value={name}
                  onInput={(e) => rename(e.target.value)}
                />
                <button class="dark" onClick={snapshot}>
                  Save version
                </button>
              </div>
              {list.map((snap, i) => (
                <div key={i} class="qe-record">
                  <button onClick={() => preview(JSON.stringify(snap.content), snap.name)}>
                    {snap.name}
                  </button>
                  <Action
                    name="download"
                    label={"Download " + snap.name}
                    onClick={() =>
                      download(
                        JSON.stringify(snap.content, null, 2),
                        "FunCS-version.json",
                        "application/json",
                      )
                    }
                  />
                  <Action
                    name="close"
                    label={"Delete " + snap.name}
                    onClick={() => {
                      if (confirm("Delete this saved version?"))
                        persist(list.filter((_, j) => i !== j))
                    }}
                  />
                </div>
              ))}
            </>
          ) : (
            <>
              {deck[tab].map((q, i) => {
                const problem = problems.find((p) => p.stage === tab && p.index === i)
                return (
                  <div
                    key={i}
                    class="qe-record"
                    data-current={stage === tab && i === current.index}
                  >
                    <button
                      onClick={() => {
                        navigate(tab, i)
                        close()
                      }}
                    >
                      <b>
                        {i + 1}. {variant(q).prompt || "Untitled question"}
                      </b>
                      <small data-issue={!!problem}>
                        {problem?.message || q.parts.map((p) => title(p.kind)).join(" + ")}
                      </small>
                    </button>
                    <button
                      aria-label={"Move question " + (i + 1) + " up"}
                      disabled={i === 0}
                      onClick={() => move(i, i - 1)}
                    >
                      ↑
                    </button>
                    <button
                      aria-label={"Move question " + (i + 1) + " down"}
                      disabled={i === deck[tab].length - 1}
                      onClick={() => move(i, i + 1)}
                    >
                      ↓
                    </button>
                    <Action
                      name="copy"
                      label={"Copy question " + (i + 1) + " to " + names[other]}
                      onClick={() => {
                        commit((c) => {
                          c.stage = other
                          c.index = c.deck[other].push(duplicate(q)) - 1
                        })
                        show(other)
                      }}
                    />
                  </div>
                )
              })}
              <p>Use the arrows to reorder. The copy button adds the question to {names[other]}.</p>
              <button
                onClick={() => {
                  if (
                    confirm("Restore the starter questions in this section? You can undo this.")
                  ) {
                    commit((c) => {
                      c.deck[tab] = clone(bank[tab])
                      c.stage = tab
                      c.index = 0
                    })
                    close()
                  }
                }}
              >
                Reset {names[tab].toLowerCase()}
              </button>
            </>
          )}
        </>
      )}
    </Modal>
  )
}
