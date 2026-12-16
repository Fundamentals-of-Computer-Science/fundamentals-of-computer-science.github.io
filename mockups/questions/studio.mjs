import { useState, useLayoutEffect, useRef, useEffect, useMemo } from "preact/hooks"
import {
  names,
  legacyKey,
  previousKey,
  draftKey,
  parseBank,
  backup,
  start,
  clone,
  issues,
  setKey,
} from "./author.mjs"
import { prepare, studentDeck } from "./sources.mjs"
import { hasCode } from "./model.mjs"

const initial = () => {
  try {
    const raw =
      localStorage.getItem(draftKey) ||
      localStorage.getItem(previousKey) ||
      localStorage.getItem(legacyKey)
    if (raw) return parseBank(raw)
  } catch {
    /* Keep incompatible drafts intact until the first edit. */
  }
  return start()
}
function instruction(q) {
  const kinds = q.parts.map((p) => p.kind)
  if (kinds.some((k) => k === "table" || k === "solution"))
    return "Select fields to hide them from students."
  if (kinds.includes("order")) return "Arrange the steps in the correct order."
  if (kinds.includes("labels")) return "Choose a label and assign it to a line."
  if (q.parts.some(hasCode))
    return kinds.length > 1
      ? "Select the correct response and its evidence."
      : "Select the correct code."
  if (kinds.some((k) => ["multi", "choice", "memory", "compare", "input", "commit"].includes(k)))
    return "Select the correct answer here or in the sidebar."
  if (kinds.includes("typed") || kinds.includes("self"))
    return "Enter the model answer here or in the sidebar."
  return "Edit the solution in the sidebar."
}

// Studio owns the draft. The lesson owns the student's response and can
// request a focused edit without taking over serialization or undo.
export function useQuestions(frame, active) {
  const [current, set] = useState(() => prepare(initial()))
  const [mode, test] = useState("edit"),
    [nonce, restart] = useState(0)
  const [past, back] = useState([]),
    [future, ahead] = useState([])
  const [persist, stored] = useState(true)
  const [focus, request] = useState(null)
  const [input, chooseInput] = useState(0)
  const { stage, index, deck } = current
  const items = deck[stage],
    q = items[index]
  const sample = input % (q.inputs?.length || 1)
  const problems = useMemo(() => issues(deck), [deck])
  const local = problems.find((x) => x.stage === stage && x.index === index)
  const top = local || problems.find((x) => x.stage === stage) || problems[0]
  const error = top ? names[top.stage] + " " + (top.index + 1) + " · " + top.message : ""
  const gui = useRef(null),
    initialValue = useRef(current),
    group = useRef(null)
  const bump = () => restart((n) => n + 1)
  function commit(edit) {
    const next = clone(current)
    edit(next, next.deck[stage], next.deck[stage][index])
    prepare(next)
    if (
      next.stage !== stage ||
      next.index !== index ||
      JSON.stringify(next.deck[next.stage][next.index].inputs) !== JSON.stringify(q.inputs)
    )
      chooseInput(0)
    if (mode !== "edit") test("edit")
    // Consecutive input events from one text field are one undo operation.
    const el = document.activeElement
    const field = el?.matches("textarea,input:not([type=radio],[type=checkbox])") ? el : null
    if (!field || group.current !== field) back([...past.slice(-79), current])
    group.current = field
    ahead([])
    set(next)
  }
  function navigate(stage, index) {
    chooseInput(0)
    group.current = null
    set({ ...current, stage, index })
    test("edit")
    bump()
  }
  function fix(issue = top) {
    if (!issue) return
    navigate(issue.stage, issue.index)
    request({ ...issue })
  }
  function run(next) {
    const problem = next === "section" ? problems.find((x) => x.stage === stage) : local
    if (next !== "edit" && problem) return fix(problem)
    if (next === "section") chooseInput(0)
    test(next)
    bump()
  }
  function restore(next) {
    chooseInput(0)
    group.current = null
    test("edit")
    set(next)
    bump()
  }
  const undo = past.length
    ? () => {
        back(past.slice(0, -1))
        ahead([current, ...future])
        restore(past.at(-1))
      }
    : null
  const redo = future.length
    ? () => {
        back([...past, current])
        ahead(future.slice(1))
        restore(future[0])
      }
    : null
  useLayoutEffect(() => {
    if (!active || current === initialValue.current) return
    initialValue.current = null
    try {
      localStorage.setItem(draftKey, JSON.stringify(backup(current)))
      stored(true)
    } catch {
      stored(false)
    }
  }, [current, active])
  gui.current = { current, commit, run, local, navigate, request, set, mode, fix }
  useLayoutEffect(() => {
    if (!active) return
    let stopped = false,
      handle,
      attached
    function send() {
      if (stopped) return
      const doc = frame.current?.contentDocument
      const reader = doc?.getElementById("reader")?.contentWindow
      if (reader?.setQuestionPreview) {
        attached = reader
        reader.onQuestionPosition = (stage, index) => {
          if (stopped) return
          const last = gui.current.current
          if (last.stage !== stage || last.index !== index) {
            if (problems.some((p) => p.index === index && p.stage === stage)) test("edit")
            else if (mode === "review") test("try")
            set({ ...last, stage, index })
          }
        }
        const now = gui.current.current
        const designer =
          mode === "edit"
            ? {
                stage: now.stage,
                problem: local,
                sample,
                chooseInput,
                hint: instruction(now.deck[now.stage][now.index]),
                tryIt: () => gui.current.run("try"),
                navigate: (s, i) => gui.current.navigate(s, i),
                focus: (target) => request({ target }),
                setKey: (i, v) => {
                  gui.current.commit((_, __, draft) => setKey(draft, i, v))
                },
              }
            : null
        reader.setQuestionPreview({
          ...now,
          mode,
          designer,
          sample,
          index: mode === "section" ? 0 : now.index,
        })
        if (!problems.length)
          doc.getElementById("question-bank").textContent = JSON.stringify(studentDeck(now.deck))
        return
      }
      if (doc?.defaultView?.betaSite && !doc.getElementById("reader"))
        doc.defaultView.betaSite.follow("#lesson/c0-1")
      handle = requestAnimationFrame(send)
    }
    send()
    return () => {
      stopped = true
      cancelAnimationFrame(handle)
      if (attached) attached.onQuestionPosition = null
    }
  }, [active, deck, mode, nonce, sample])
  useEffect(() => {
    if (active) return
    const reader = frame.current?.contentDocument?.getElementById("reader")?.contentWindow
    if (reader?.questionDesigner && reader.document.querySelector(".q-page"))
      reader.setQuestionPreview({ ...gui.current.current, mode: "try" })
    else if (reader?.questionDesigner) reader.questionDesigner = null
  }, [active])
  return {
    stage,
    index,
    deck,
    q,
    items,
    commit,
    navigate,
    undo,
    redo,
    error,
    mode,
    run,
    persist,
    local,
    problems,
    fix,
    focus,
    request,
    current,
    chooseInput,
    student: studentDeck(deck),
  }
}
