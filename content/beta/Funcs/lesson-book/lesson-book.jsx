/* Shared lesson-book baseline. The handoff supplies presentation; our fixtures supply content. */
;(() => {
  const { useState, useEffect, useMemo, useRef } = React
  const PARTS = [
    ["fullExample", "Example", "run"],
    ["preQuiz", "Pre-quiz", "check"],
    ["mainLesson", "Lesson", "read"],
    ["rigorousQuiz", "Quiz", "check"],
    ["exercises", "Exercises", "practice"],
  ]
  const MODES = { run: "Run", check: "Check", read: "Read", practice: "Practice" }
  const partColor = (mode) =>
    `var(--${mode === "run" ? "lime" : mode === "check" ? "ck-acc" : mode === "read" ? "rd-acc" : "pr-acc"})`
  const partBar = (i, current, mode) => ({
    background: i <= current ? partColor(mode) : "var(--m-line)",
    opacity: i < current ? 0.45 : 1,
  })
  const STORAGE = "funcs.progress.v1"
  function sourceViewportRows() {
    const width = Number(window.innerWidth) || 0,
      height = Number(window.innerHeight) || 0
    // Reserve room for state and console evidence. Size by the window, never
    // by the current step's contents, so navigation keeps the source stable.
    return width < 1100 || height <= 600
      ? 5
      : Math.min(18, Math.max(5, Math.floor((height - 400) / 32)))
  }
  function readProgress() {
    try {
      const p = JSON.parse(localStorage.getItem(STORAGE))
      return p && typeof p === "object" && p.lessons && typeof p.lessons === "object"
        ? p
        : { lessons: {} }
    } catch {
      return { lessons: {} }
    }
  }
  function saveProgress(id, state) {
    try {
      const p = readProgress()
      p.last = { lesson: id, part: state.page }
      p.lessons[id] = state
      localStorage.setItem(STORAGE, JSON.stringify(p))
    } catch {
      /* Lessons remain usable when browser storage is unavailable. */
    }
  }
  function initialState(model) {
    const raw = readProgress().lessons[model.id] || {}
    return {
      step: 0,
      preIndex: 0,
      quizIndex: 0,
      pre: {},
      checks: {},
      recall: {},
      quiz: {},
      graded: false,
      exercise: 0,
      ...raw,
      page: model.sequence.some((p) => p.id === raw.page) ? raw.page : model.sequence[0].id,
    }
  }
  const asText = (v) => (v == null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v))
  // Retain curriculum wording while correcting legacy interface directions.
  const bookDirections = (text) =>
    typeof text === "string"
      ? text
          .replace(
            "Each question has a short answer you can check immediately.",
            "Answer every question, then use Check answers to review the whole attempt.",
          )
          .replace(
            "Executes only the highlighted instruction, then updates the evidence.",
            "Runs the line named on the button, then updates the evidence. The source highlight marks the step currently shown.",
          )
      : text
  function right(q, v) {
    if (window.flowQuestionRight && ["choice", "chips", "order", "row"].includes(q.kind))
      return window.flowQuestionRight(q, v)
    if (q.kind === "input")
      return (q.accept || q.ok || [q.correct]).some(
        (x) => String(x).trim() === String(v ?? "").trim(),
      )
    return v === q.correct
  }
  function answered(q, v) {
    if (q.kind === "order") return Array.isArray(v) && v.length === (q.correct || []).length
    if (q.kind === "row") return q.cells.every((c, i) => v?.[c.col] != null)
    return v !== undefined && v !== null && v !== ""
  }
  function Code({ code, active, onLine, translations = false, tokens }) {
    return <window.LessonBookCode {...{ code, active, onLine, translations, tokens }} />
  }
  function Feedback({ q, value, focusRef }) {
    const ok = right(q, value)
    return (
      <div
        className={`lb-feedback ${ok ? "" : "wrong"}`}
        role="status"
        ref={focusRef}
        tabIndex={focusRef ? -1 : undefined}
      >
        <strong>{ok ? "✓ Correct" : "✗ Not quite"}</strong>
        <p>{ok ? q.why : q.retry || q.why}</p>
      </div>
    )
  }
  function Question({ q, value, onChange, reveal = false, headingRef }) {
    const locked = reveal
    const orderButton = useRef(null),
      feedback = useRef(null)
    useEffect(() => {
      // Immediate checks can remove the final ordering button during its
      // click. Keep keyboard reading at the feedback, without taking focus
      // from an explicit Pre-Quiz or Quiz submission control.
      if (
        reveal &&
        orderButton.current &&
        !orderButton.current.isConnected &&
        document.activeElement === document.body
      )
        feedback.current?.focus({ preventScroll: true })
      orderButton.current = null
    }, [reveal, q.id])
    const cls = (picked, ok) =>
      reveal ? (ok ? "correct" : picked ? "wrong" : "") : picked ? "picked" : ""
    const opts = q.kind === "chips" ? q.chips : q.choices || q.opts || []
    return (
      <div className="lb-q" data-revealed={reveal || undefined}>
        <h2 ref={headingRef} tabIndex={headingRef ? -1 : undefined}>
          {q.q}
        </h2>
        {q.rowLabel && <span className="lb-label">{q.rowLabel}</span>}
        {q.fillInCode && (
          <>
            <span className="lb-label">{q.label}</span>
            <Code
              code={q.fillInCode.lines.map((line) =>
                line.map((part) => (typeof part === "string" ? part : `[${part.blank}]`)).join(""),
              )}
            />
          </>
        )}
        {q.code && q.kind !== "line" && <Code code={q.code} />}{" "}
        {["choice", "chips"].includes(q.kind) && (
          <div className={`lb-options ${q.mono ? "mono" : ""}`}>
            {opts.map((o, i) => {
              const val = q.kind === "chips" ? o : i
              return (
                <button
                  key={i}
                  disabled={locked}
                  className={`lb-option ${q.mono ? "mono" : ""} ${cls(value === val, q.correct === val)}`}
                  onClick={() => onChange(val)}
                  aria-pressed={value === val}
                >
                  {q.kind === "choice" && <small>{String.fromCharCode(65 + i)}</small>}
                  <span>{asText(o)}</span>
                  {reveal && q.correct === val && <span aria-label="Correct answer">✓</span>}
                </button>
              )
            })}
          </div>
        )}
        {q.kind === "input" && (
          <label className="lb-answer-input">
            <span aria-hidden="true">›</span>
            <input
              aria-label="Your answer"
              value={value || ""}
              disabled={locked}
              placeholder={q.placeholder || q.ph || "Type your answer"}
              onChange={(e) => onChange(e.target.value)}
            />
          </label>
        )}
        {q.kind === "line" && (
          <Code
            code={q.code}
            active={String(value)}
            onLine={locked ? undefined : (l) => onChange(l.id)}
          />
        )}
        {q.kind === "order" && (
          <>
            <div className="lb-order-slots" role="list" aria-label="Your ordered answer">
              {(q.correct || []).map((expected, i) => {
                const picked = value?.[i]
                const label = (id) => q.items?.[id]?.label || q.items?.[id]?.title || asText(id)
                const correct = picked === expected
                return (
                  <div
                    key={i}
                    role="listitem"
                    className={`lb-order-slot ${reveal ? (correct ? "correct" : "wrong") : ""}`}
                  >
                    <span className="lb-label">{i + 1}.</span>
                    {picked != null && !locked ? (
                      <button
                        aria-label={`Remove ${label(picked)} from position ${i + 1}`}
                        onClick={() => onChange(value.filter((_, j) => i !== j))}
                      >
                        {label(picked)} <span aria-hidden="true">×</span>
                      </button>
                    ) : (
                      <span>
                        {picked != null ? label(picked) : q.placeholder || "Choose an item below"}
                      </span>
                    )}
                    {reveal && (
                      <>
                        <span className="lb-order-result">
                          {correct ? "✓ Correct position" : "✗ Incorrect position"}
                        </span>
                        {!correct && (
                          <span className="lb-order-correction">Expected: {label(expected)}</span>
                        )}
                      </>
                    )}
                  </div>
                )
              })}
            </div>
            {!locked && (
              <div className="lb-options mono">
                {(q.bank || []).map((o, i) => (
                  <button
                    key={i}
                    disabled={(value || []).includes(o)}
                    className="lb-option"
                    onClick={(event) => {
                      orderButton.current = event?.currentTarget
                      onChange([...(value || []), o])
                    }}
                  >
                    {q.items?.[o]?.label || asText(o)}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
        {q.kind === "row" &&
          q.cells.map((cell, i) => (
            <div className="lb-row-cell" key={i} role="group" aria-label={`${cell.col} result`}>
              <span className="lb-label">{cell.col}</span>
              <div className="lb-options">
                {cell.chips.map((o, j) => (
                  <button
                    key={j}
                    disabled={locked}
                    className={`lb-option mono ${cls(value?.[cell.col] === o, cell.correct === o)}`}
                    aria-pressed={value?.[cell.col] === o}
                    aria-label={`${cell.col}: ${o}`}
                    onClick={() => onChange({ ...value, [cell.col]: o })}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>
          ))}
        {reveal && <Feedback q={q} value={value} focusRef={feedback} />}
      </div>
    )
  }
  function Footer({ prev, next, onPrev, onNext }) {
    return (
      <div className="lb-actions">
        {prev && (
          <button className="lb-btn lb-ghost" onClick={onPrev}>
            ← {prev.title}
          </button>
        )}
        {next && (
          <button className="lb-btn" onClick={onNext}>
            {next.title} →
          </button>
        )}
      </div>
    )
  }
  function Intro({ page, prev, next, onPrev, onNext }) {
    const d = page.data || {}
    return (
      <article className="lb-intro">
        <span className="lb-label">{d.eyebrow || page.title}</span>
        <h1>{d.title || page.title}</h1>
        <p>{d.lede}</p>
        {(d.sections || []).map((s, i) => (
          <section key={s.id || i}>
            <h2>{s.title}</h2>
            {(s.body || []).map((p, j) => (
              <p key={j}>{p}</p>
            ))}
            {s.code && <Code code={s.code} />}{" "}
            {s.cards && (
              <div className="lb-card-grid">
                {s.cards.map((c, j) => (
                  <div className="lb-card" key={c.id || j}>
                    <h3>{c.label}</h3>
                    <p>{bookDirections(c.body)}</p>
                  </div>
                ))}
              </div>
            )}
            {s.steps && (
              <ol>
                {s.steps.map((s, j) => (
                  <li key={s.id || j}>
                    <strong>{s.label}</strong>
                    <p>{s.body}</p>
                  </li>
                ))}
              </ol>
            )}
          </section>
        ))}
        {d.callout && (
          <aside className="lb-callout">
            <span className="lb-label">{d.callout.label}</span>
            <p>{d.callout.body}</p>
          </aside>
        )}
        <Footer {...{ prev, next, onPrev, onNext }} />
      </article>
    )
  }
  function EvaluationDialog({ detail, label, panelId, onReturn }) {
    const dialog = useRef(null)
    useEffect(() => {
      const element = dialog.current
      const previousFocus = document.activeElement
      const overflow = document.body.style.overflow
      const trap = (event) => {
        // Keep the book shortcut out of the modal, but let the stepper receive
        // its own React arrow-key handler before events reach the document.
        if (event.key.toLowerCase() === "m") event.stopPropagation()
        if (event.key !== "Tab") return
        const controls = [
          ...element.querySelectorAll("button:not(:disabled),[tabindex='0'],a[href]"),
        ].filter(
          (node) => node.getClientRects().length && getComputedStyle(node).visibility !== "hidden",
        )
        const first = controls[0],
          last = controls.at(-1)
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
      element.addEventListener("keydown", trap)
      element.showModal()
      document.body.style.overflow = "hidden"
      return () => {
        element.removeEventListener("keydown", trap)
        element.close()
        document.body.style.overflow = overflow
        if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true })
      }
    }, [])
    return (
      <dialog
        ref={dialog}
        id={panelId}
        className="lb-evaluation-dialog"
        aria-labelledby={`${panelId}-title`}
        onCancel={(event) => {
          event.preventDefault()
          onReturn()
        }}
      >
        <header className="lb-evaluation-head">
          <div>
            <span className="lb-label">Program paused · {label}</span>
            <h2 id={`${panelId}-title`}>Expression evaluation</h2>
          </div>
          <button className="lb-btn lb-ghost" autoFocus onClick={onReturn}>
            Return to program steps
          </button>
        </header>
        <window.LessonBookEvaluation detail={detail} mobile acc="var(--lime)" />
      </dialog>
    )
  }
  function Example({ model, state, patch, prev, next, onPrev, onNext }) {
    const e = model.example,
      header = e.header || {},
      purpose = header.purpose || model.learningTarget,
      events = e.events || [],
      index = Math.min(Math.max(0, Number(state.step) || 0), Math.max(0, events.length - 1)),
      event = events[index] || {},
      evidence = event.state || {},
      prior = events[index - 1]?.state || {},
      sourceContext = events
        .slice(0, index + 1)
        .reverse()
        .find((entry) => entry.rowKey)?.rowKey
    const cards = useRef([]),
      program = useRef(null),
      currentStep = useRef(index),
      pendingJump = useRef(null),
      jumpFrame = useRef(null),
      scrollPosition = useRef(null),
      focusCoach = useRef(false)
    const [viewportRows, setViewportRows] = useState(sourceViewportRows)
    const [phone, setPhone] = useState(() => window.innerWidth > 0 && window.innerWidth <= 760)
    const evaluationId = React.useId()
    useEffect(() => {
      const resize = () => {
        setViewportRows(sourceViewportRows())
        setPhone(window.innerWidth <= 760)
      }
      window.addEventListener("resize", resize, { passive: true })
      return () => window.removeEventListener("resize", resize)
    }, [])
    currentStep.current = index
    const setStep = (k, preservePosition = false) => {
      const selected = Math.max(0, Math.min(k, events.length - 1))
      const target = cards.current[selected]
      scrollPosition.current =
        preservePosition && target ? { target, top: target.getBoundingClientRect().top } : null
      if (selected !== currentStep.current)
        cards.current[currentStep.current]?.querySelector("details[open]")?.removeAttribute("open")
      currentStep.current = selected
      patch({ step: selected, evaluation: false })
    }
    const mapOpen = () => {
      const root = program.current?.closest(".lesson-book")
      return (
        root?.getAttribute("role") === "dialog" ||
        Boolean(root?.querySelector(".lb-map, .lb-evaluation-dialog[open]"))
      )
    }
    const readingArea = () => {
      const headerHeight =
        program.current?.closest(".lesson-book")?.querySelector(".lb-head")?.offsetHeight || 52
      const stacked =
        program.current?.parentElement &&
        getComputedStyle(program.current.parentElement).display === "block"
      const pinned = program.current && getComputedStyle(program.current).position === "sticky"
      const top = Math.min(
        headerHeight + (stacked && pinned ? program.current.offsetHeight : 0) + 12,
        innerHeight - 80,
      )
      const height = Math.max(1, innerHeight - top - 12)
      return { top, height, center: top + height / 2, radius: Math.min(48, height * 0.1) }
    }
    const align = (k) => {
      const target = cards.current[k]
      if (target && !mapOpen()) {
        const area = readingArea(),
          bounds = target.getBoundingClientRect()
        window.scrollTo({
          top:
            bounds.top + window.scrollY - (area.center - Math.min(bounds.height, area.height) / 2),
          behavior: "instant",
        })
      }
    }
    const jump = (requested, select = true) => {
      if (mapOpen()) return
      const k = Math.max(0, Math.min(requested, events.length - 1))
      if (select) focusCoach.current = Boolean(document.activeElement?.closest(".lb-coach"))
      pendingJump.current = k
      if (select) setStep(k)
      cancelAnimationFrame(jumpFrame.current)
      // Commit the active card first, then measure its final layout. Keep scroll
      // selection suspended until reflow and the resulting scroll events settle.
      jumpFrame.current = requestAnimationFrame(() => {
        if (pendingJump.current !== k) return
        align(k)
        jumpFrame.current = requestAnimationFrame(() => {
          if (pendingJump.current === k) pendingJump.current = null
        })
      })
    }
    const returnToProgram = () => {
      // Closing the full-screen view restores the selected coach before native
      // scroll selection resumes, including when an open evaluation was restored.
      pendingJump.current = index
      patch({ evaluation: false })
      cancelAnimationFrame(jumpFrame.current)
      jumpFrame.current = requestAnimationFrame(() => {
        jump(index, false)
        cards.current[index]?.querySelector(".lb-detail-toggle")?.focus({ preventScroll: true })
      })
    }
    useEffect(() => {
      let restoring = index > 0
      const restore = () => {
        if (restoring && currentStep.current === index) jump(index, false)
      }
      // A restored step must account for fonts and the responsive companion's
      // final size. Stop observing as soon as the reader takes control.
      const observer =
        index > 0 && typeof ResizeObserver !== "undefined" ? new ResizeObserver(restore) : null
      const stopRestoring = () => {
        restoring = false
        observer?.disconnect()
      }
      const inputs = ["wheel", "touchstart", "pointerdown", "keydown"]
      inputs.forEach((name) =>
        window.addEventListener(name, stopRestoring, { passive: true, capture: true }),
      )
      if (program.current) observer?.observe(program.current)
      document.fonts?.ready.then(restore)
      const frame = requestAnimationFrame(restore)
      return () => {
        stopRestoring()
        inputs.forEach((name) => window.removeEventListener(name, stopRestoring, { capture: true }))
        cancelAnimationFrame(frame)
        cancelAnimationFrame(jumpFrame.current)
      }
    }, [])
    React.useLayoutEffect(() => {
      // Measure deliberate navigation after the new evidence commits. A frame
      // queued by the click alone can run before React finishes that update.
      if (pendingJump.current === index) {
        align(index)
        cancelAnimationFrame(jumpFrame.current)
        jumpFrame.current = requestAnimationFrame(() => {
          align(index)
          jumpFrame.current = requestAnimationFrame(() => {
            if (pendingJump.current === index) pendingJump.current = null
          })
        })
      }
      // Native scrolling owns the viewport. Only compensate if leaving an
      // expanded detail removed content above the card the reader reached.
      if (focusCoach.current) {
        focusCoach.current = false
        cards.current[index]?.focus({ preventScroll: true })
      }
      const position = scrollPosition.current
      scrollPosition.current = null
      if (position) {
        const delta = position.target.getBoundingClientRect().top - position.top
        if (Math.abs(delta) > 1) window.scrollBy({ top: delta, behavior: "instant" })
      }
    }, [index])
    useEffect(() => {
      const onKey = (e) => {
        if (mapOpen() || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey)
          return
        const vertical = e.key === "ArrowDown" || e.key === "ArrowUp"
        if (e.target.closest("input,textarea,select,a,summary,[contenteditable]")) return
        if (
          e.target.closest("button") &&
          !(vertical && e.target.closest(".lb-coach-select,.lb-coach .lb-actions > button"))
        )
          return
        if (state.evaluation || e.target.closest(".lb-source-details,.lb-source-scroll")) return
        if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) {
          e.preventDefault()
          jump(currentStep.current + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1))
        }
      }
      window.addEventListener("keydown", onKey)
      return () => window.removeEventListener("keydown", onKey)
    }, [index, state.evaluation])
    useEffect(() => {
      let raf
      const scroll = () => {
        if (pendingJump.current != null || mapOpen()) return
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(() => {
          if (pendingJump.current != null || mapOpen()) return
          const area = readingArea()
          const distances = cards.current.map((card) => {
            if (!card) return Infinity
            const bounds = card.getBoundingClientRect()
            if (bounds.bottom <= area.top || bounds.top >= innerHeight) return Infinity
            // Enter a card at the center. An open tool stays active until its
            // bottom leaves the reading area, so its last controls remain usable
            // beneath a pinned source pane even after the summary scrolls away.
            const expanded = card.querySelector("details[open],.lb-eval")
            return expanded
              ? Math.max(bounds.top - area.center, area.top - bounds.bottom, 0)
              : Math.abs(bounds.top + bounds.height / 2 - area.center)
          })
          // A small center band avoids flicker from tiny scroll movements.
          if (distances[currentStep.current] <= area.radius) return
          let best = currentStep.current,
            distance = Infinity
          distances.forEach((value, k) => {
            if (value < distance) {
              distance = value
              best = k
            }
          })
          // Require a clear improvement at the boundary between cards. This
          // also absorbs small companion-height changes when evidence updates.
          if (best !== currentStep.current && distance + 24 < distances[currentStep.current])
            setStep(best, true)
        })
      }
      window.addEventListener("scroll", scroll, { passive: true })
      window.addEventListener("resize", scroll, { passive: true })
      scroll()
      return () => {
        window.removeEventListener("scroll", scroll)
        window.removeEventListener("resize", scroll)
        cancelAnimationFrame(raf)
      }
    }, [events.length])
    const goToLine = (line) => {
      const k = events.findIndex((entry) => entry.rowKey === line.id)
      if (k >= 0) jump(k)
    }
    const changes = (k) => {
      const snapshot = events[k]?.state || {},
        before = events[k - 1]?.state || {}
      const previousMemory = new Map((before.memory || []).map((cell) => [cell.name, cell]))
      const deltas = (snapshot.memory || []).flatMap((cell) => {
        const previous = previousMemory.get(cell.name)
        if (previous && asText(previous.value) === asText(cell.value)) return []
        return [
          {
            id: `memory-${cell.name}`,
            label: cell.name,
            before: previous?.value,
            value: cell.value,
          },
        ]
      })
      ;(snapshot.console || []).forEach((value, n) => {
        if (asText(value) !== asText(before.console?.[n]))
          deltas.push({ id: `console-${n}`, label: "console", value })
      })
      return deltas
    }
    const runLabel = (k) => {
      const upcoming = events[k + 1]
      return upcoming?.eventType === "goal-transition"
        ? `Continue to ${upcoming.state?.label || "next goal"}`
        : upcoming
          ? `Run line ${upcoming.line?.num || upcoming.sourceLabel || ""} ▶`
          : "↺ Replay"
    }
    return (
      <>
        <div className="lb-example-intro">
          <div className="lb-example-heading">
            <h1>{header.exampleTitle || model.title}</h1>
            {purpose && <p className="lb-example-purpose">{purpose}</p>}
          </div>
        </div>
        <div className="lb-stepper">
          <div className="lb-example-section-heading lb-environment-heading">
            <h2 id={`${evaluationId}-environment-title`}>Program environment</h2>
            <p>
              {header.instructions ||
                "Watch Program State and Console as you step through the program."}
            </p>
            {header.programNote && <p className="lb-example-note">{header.programNote}</p>}
          </div>
          <div
            className="lb-program"
            ref={program}
            role="group"
            aria-labelledby={`${evaluationId}-environment-title`}
          >
            <window.LessonBookCode
              code={e.code}
              active={event.rowKey}
              context={sourceContext}
              compact
              viewportRows={viewportRows}
            />
            <div className="lb-evidence">
              <section>
                <span className="lb-label">Program State</span>
                <window.LessonBookMemory state={evidence} prior={prior} />
              </section>
              <section>
                <span className="lb-label">Console</span>
                <div className="lb-console">
                  {evidence.console?.length
                    ? evidence.console.map((s, i) => (
                        <div className="lb-console-line" key={i}>
                          › {asText(s)}
                        </div>
                      ))
                    : "—"}
                </div>
              </section>
            </div>
          </div>
          <div className="lb-coaches" role="group" aria-labelledby={`${evaluationId}-steps-title`}>
            <div className="lb-example-section-heading lb-steps-heading">
              <h2 id={`${evaluationId}-steps-title`}>Step through the program</h2>
              <p>
                <span className="lb-step-directions-desktop">
                  Scroll through the steps, use Up/Down arrows, or use the highlighted step’s
                  button.
                </span>
                <span className="lb-step-directions-mobile">
                  Scroll the steps, or use the highlighted step’s button.
                </span>
              </p>
            </div>
            {events.map((ev, k) => {
              const active = k === index,
                snapshot = ev.state || {},
                line = ev.eventType === "execution" ? ev.line : null,
                readingId = line?.subgoalLabel && line.translation ? `${evaluationId}-reading-${k}` : undefined,
                deltas = changes(k)
              return (
                <article
                  key={ev.id || k}
                  ref={(el) => (cards.current[k] = el)}
                  className={`lb-coach ${active ? "active" : k < index ? "past" : "future"}`}
                  tabIndex={-1}
                  aria-label={`Example step ${k + 1}: ${snapshot.label || ev.title || ""}`}
                  aria-describedby={readingId}
                  aria-current={active ? "step" : undefined}
                >
                  <button
                    className="lb-coach-select"
                    onClick={() => {
                      if (!active) jump(k)
                    }}
                    tabIndex={active ? -1 : 0}
                    aria-label={`${active ? "Current" : "Go to"} example step ${k + 1}: ${snapshot.label || ev.title || ""}`}
                    aria-describedby={readingId}
                  >
                    <span className="lb-label lb-step-status" role={active ? "status" : undefined}>
                      {snapshot.label || ev.title || `Step ${k + 1}`} · {k + 1}/{events.length}
                    </span>
                    {readingId ? (
                      <span className="lb-line-reading" id={readingId}>
                        <span className="lb-reading-label">Translation</span>
                        <span className="lb-coach-note">
                          <window.LessonBookTranslation row={line} tokens={e.code.tokens} />
                        </span>
                        <span className="lb-line-subgoal">
                          <span className="lb-reading-label">Subgoal</span>
                          <strong>{line.subgoalLabel}</strong>
                        </span>
                      </span>
                    ) : (
                      <span className="lb-coach-note">{ev.note || snapshot.desc}</span>
                    )}
                  </button>
                  {/* Preserve each collapsed card's geometry. Inactive tools take
                      space but are invisible, inert and absent from accessibility. */}
                  <div
                    className="lb-coach-tools"
                    inert={active ? undefined : ""}
                    aria-hidden={!active || undefined}
                  >
                    {deltas.length > 0 && (
                      <div className="lb-deltas" aria-label="Changes in this step">
                        {deltas.map((delta) => (
                          <span className="lb-delta" key={delta.id}>
                            <span>{delta.label}</span>
                            {delta.before != null && <del>{asText(delta.before)}</del>}
                            <span aria-hidden="true">{delta.before == null ? "=" : "→"}</span>
                            <strong>{asText(delta.value)}</strong>
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="lb-actions">
                      <button
                        className="lb-btn lb-ghost"
                        disabled={k === 0}
                        onClick={() => jump(k - 1)}
                        aria-label="Previous example step"
                        aria-keyshortcuts={k > 0 && !state.evaluation ? "ArrowUp" : undefined}
                        title={state.evaluation ? "Previous step" : "Previous step (Up arrow)"}
                      >
                        ↑
                      </button>
                      <button
                        className="lb-btn lb-run"
                        style={{
                          visibility:
                            active && state.evaluation && snapshot.evalDetail
                              ? "hidden"
                              : undefined,
                        }}
                        tabIndex={
                          active && state.evaluation && snapshot.evalDetail ? -1 : undefined
                        }
                        onClick={() => jump(events[k + 1] ? k + 1 : 0)}
                        aria-keyshortcuts={
                          events[k + 1] && !state.evaluation ? "ArrowDown" : undefined
                        }
                        title={events[k + 1] ? "Next step (Down arrow)" : "Replay example"}
                      >
                        {runLabel(k)}
                      </button>
                    </div>
                    {snapshot.evalDetail && (
                      <button
                        className="lb-detail-toggle"
                        aria-label={`${active && state.evaluation ? "Hide" : "Show"} evaluation`}
                        aria-expanded={active && Boolean(state.evaluation)}
                        aria-describedby={`${evaluationId}-hint-${k}`}
                        aria-controls={
                          active && state.evaluation ? `${evaluationId}-panel-${k}` : undefined
                        }
                        onClick={() => patch({ evaluation: !state.evaluation })}
                      >
                        <span>
                          <strong>{active && state.evaluation ? "Hide" : "Show"} evaluation</strong>
                          <span className="lb-detail-hint" id={`${evaluationId}-hint-${k}`}>
                            {active && state.evaluation
                              ? "Return to the program steps"
                              : "Step through this expression"}
                          </span>
                        </span>
                        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                          <path
                            d={active && state.evaluation ? "M4 10l4-4 4 4" : "M4 6l4 4 4-4"}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          />
                        </svg>
                      </button>
                    )}
                    <div className="lb-coach-disclosures">
                      <details className="lb-source-details">
                        <summary>Code explanations</summary>
                        {active && (
                          <>
                            {readingId && ev.note && <p className="lb-step-result">{ev.note}</p>}
                            <window.LessonBookCode
                              code={e.code}
                              active={event.rowKey}
                              onLine={goToLine}
                              canNavigate={(line) =>
                                events.some((entry) => entry.rowKey === line.id)
                              }
                              annotations
                            />
                            {snapshot.console?.length > 0 && (
                              <section className="lb-console-history" aria-label="Console history">
                                <span className="lb-label">Console history</span>
                                {snapshot.console.map((line, i) => (
                                  <div key={i}>› {asText(line)}</div>
                                ))}
                              </section>
                            )}
                          </>
                        )}
                      </details>
                    </div>
                    {active &&
                      state.evaluation &&
                      snapshot.evalDetail &&
                      window.LessonBookEvaluation &&
                      (phone ? (
                        <EvaluationDialog
                          detail={snapshot.evalDetail}
                          label={snapshot.label || ev.title}
                          panelId={`${evaluationId}-panel-${k}`}
                          onReturn={returnToProgram}
                        />
                      ) : (
                        <div className="lb-eval" id={`${evaluationId}-panel-${k}`}>
                          <window.LessonBookEvaluation
                            detail={snapshot.evalDetail}
                            acc="var(--m-acc)"
                          />
                        </div>
                      ))}
                  </div>
                </article>
              )
            })}
            <Footer {...{ prev, next, onPrev, onNext }} />
          </div>
        </div>
      </>
    )
  }
  function Prequiz({ model, state, patch, prev, next, onPrev, onNext }) {
    const qs = model.prequiz
    const stored = state.pre || {}
    const index = Math.min(Number(state.preIndex) || 0, Math.max(0, qs.length - 1))
    const heading = useRef(null),
      focusQuestion = useRef(false)
    const setIndex = (preIndex) => {
      focusQuestion.current = true
      patch({ preIndex })
    }
    useEffect(() => {
      if (focusQuestion.current) {
        focusQuestion.current = false
        heading.current?.focus({ preventScroll: true })
        heading.current?.scrollIntoView({ block: "start" })
      }
    }, [index])
    const q = qs[index]
    if (!q)
      return (
        <article className="lb-intro">
          <h1>{model.source.preQuiz?.title || "Pre-quiz"}</h1>
          <p>{model.source.preQuiz?.prompt}</p>
          <Footer {...{ prev, next, onPrev, onNext }} />
        </article>
      )
    const entry = stored[q.id] || {}
    const act = () => {
      if (!entry.revealed) {
        if (answered(q, entry.value))
          patch({ pre: { ...stored, [q.id]: { ...entry, revealed: true } } })
      } else if (index + 1 < qs.length) setIndex(index + 1)
      else onNext()
    }
    return (
      <article
        className="lb-intro lb-prequiz"
        onKeyDown={(e) => {
          if (
            e.key === "Enter" &&
            !e.metaKey &&
            !e.ctrlKey &&
            !e.altKey &&
            !e.target.closest("button,a,summary")
          ) {
            e.preventDefault()
            act()
          }
        }}
      >
        <div className="lb-label">
          Guess {index + 1} of {qs.length}
        </div>
        <p>{model.source.preQuiz?.prompt}</p>
        <Question
          q={q}
          headingRef={heading}
          value={entry.value}
          reveal={entry.revealed}
          onChange={(value) => patch({ pre: { ...stored, [q.id]: { value } } })}
        />
        <div className="lb-actions lb-prequiz-footer">
          <button
            className="lb-btn lb-ghost"
            disabled={index === 0 && !prev}
            onClick={() => (index === 0 ? onPrev() : setIndex(index - 1))}
          >
            {index === 0 ? `← ${prev?.title || "Previous page"}` : "← Previous question"}
          </button>
          {!entry.revealed ? (
            <button className="lb-btn" disabled={!answered(q, entry.value)} onClick={act}>
              Lock in guess
            </button>
          ) : (
            <button className="lb-btn" onClick={act}>
              {index + 1 < qs.length ? "Next question →" : `${next?.title || "Lesson"} →`}
            </button>
          )}
        </div>
      </article>
    )
  }
  function Reading({ act }) {
    const blocks = act.reading || [
      ...(act.body || []).map((text) => ({ type: "paragraph", text })),
      ...(act.definitions || []).map((d) => ({ type: "definition", ...d })),
      ...(act.code?.length ? [{ type: "code", lines: act.code }] : []),
      ...(act.translations || []).map((text) =>
        typeof text === "string" ? { type: "translation", text } : { type: "translation", ...text },
      ),
    ]
    return (
      <div className="lb-reading">
        {blocks.map((b, i) =>
          b.type === "paragraph" ? (
            <p key={i}>
              {b.text}
              {b.definition && (
                <>
                  {" "}
                  {b.definition.lead} <strong>{b.definition.term}</strong> {b.definition.text}
                </>
              )}
              {b.after && <> {b.after}</>}
            </p>
          ) : b.type === "code" ? (
            <Code key={i} code={b.lines} />
          ) : b.type === "translation" ? (
            <div key={i} className="lb-translation-block">
              {b.code &&
                !(
                  blocks[i - 1]?.type === "code" &&
                  (blocks[i - 1].lines || []).some(
                    (row) =>
                      String(typeof row === "string" ? row : row.text).trim() === b.code.trim(),
                  )
                ) && <code>{b.code}</code>}
              {b.text || b.translation}
            </div>
          ) : b.type === "definition" ? (
            <p key={i}>
              <strong>{b.term}</strong> {b.definition || b.text}
            </p>
          ) : null,
        )}
      </div>
    )
  }
  function Lesson({ model, state, patch, prev, next, onPrev, onNext }) {
    const checks = state.checks || {},
      recall = state.recall || {}
    const checkFor = (i) =>
      model.acts[i].check || model.checks?.[i] || model.source.flow?.mainLesson?.checks?.[i]
    const cardsFor = (i) => model.acts[i].recall?.cards || []
    const checkDone = (i) => !checkFor(i) || Boolean(checks[i]?.revealed)
    const recallCount = (i) => cardsFor(i).filter((c, j) => recall[`${i}:${c.id || j}`]).length
    const firstIncomplete = model.acts.findIndex(
      (_, i) => !checkDone(i) || recallCount(i) !== cardsFor(i).length,
    )
    return (
      <article className="lb-read">
        <span className="lb-label">Lesson</span>
        <h1>{model.source.mainLesson?.title || model.title}</h1>
        <p>{model.source.mainLesson?.intro}</p>
        {model.acts.map((act, i) => {
          if (firstIncomplete !== -1 && i > firstIncomplete) return null
          const q = checkFor(i)
          const entry = checks[i] || {}
          const cards = cardsFor(i)
          const revealedCount = recallCount(i)
          return (
            <section className="lb-act" key={act.id || i}>
              <span className="lb-label">
                Act {act.n || i + 1} of {model.acts.length}
              </span>
              <h2>{act.title}</h2>
              <Reading act={act} />
              {q && (
                <div className="lb-check">
                  <span className="lb-label">Quick check</span>
                  <Question
                    q={q}
                    value={entry.value}
                    reveal={entry.revealed}
                    onChange={(value) =>
                      patch({ checks: { ...checks, [i]: { value, revealed: answered(q, value) } } })
                    }
                  />
                </div>
              )}
              {(!q || entry.revealed) && cards.length > 0 && (
                <section className="lb-recall" aria-label="Recall before continuing">
                  <div className="lb-recall-head">
                    <span className="lb-label">Recall before continuing</span>
                    <span className="lb-recall-progress" role="status" aria-live="polite">
                      {revealedCount}/{cards.length} revealed
                    </span>
                    <p>
                      {act.recall.prompt || "Say or write your answer before revealing each card."}
                    </p>
                  </div>
                  {cards.map((c, j) => {
                    const key = `${i}:${c.id || j}`
                    return (
                      <div className="lb-card" key={key}>
                        <h3>{c.prompt}</h3>
                        {recall[key] ? (
                          <p>{c.answer}</p>
                        ) : (
                          <button
                            className="lb-btn lb-ghost"
                            onClick={() => patch({ recall: { ...recall, [key]: true } })}
                          >
                            Reveal answer
                          </button>
                        )}
                      </div>
                    )
                  })}
                  {revealedCount === cards.length && (
                    <p>Recall complete. The next part is available.</p>
                  )}
                </section>
              )}
              {i === firstIncomplete && (
                <div className="lb-callout" role="status">
                  <p>
                    {!checkDone(i)
                      ? cards.length
                        ? "Answer this check, then reveal the recall cards to continue."
                        : "Answer this check to continue."
                      : "Reveal the remaining recall cards to continue."}
                  </p>
                </div>
              )}
            </section>
          )
        })}
        {firstIncomplete === -1 && <Footer {...{ prev, next, onPrev, onNext }} />}
      </article>
    )
  }
  function Quiz({ model, state, patch, prev, next, onPrev, onNext }) {
    const qs = model.quiz,
      answers = state.quiz || {},
      graded = state.graded
    const index = Math.min(Number(state.quizIndex) || 0, Math.max(0, qs.length - 1))
    const questionNav = useRef(null),
      heading = useRef(null),
      focusQuestion = useRef(false)
    const setIndex = (quizIndex) => {
      focusQuestion.current = true
      patch({ quizIndex })
    }
    useEffect(() => {
      if (focusQuestion.current) {
        focusQuestion.current = false
        heading.current?.focus({ preventScroll: true })
        heading.current?.scrollIntoView({ block: "start" })
      }
    }, [index, graded])
    useEffect(() => {
      const showCurrent = () => {
        const nav = questionNav.current,
          target = nav?.querySelector('[aria-current="true"]')
        if (!target || nav.scrollWidth <= nav.clientWidth) return
        const bounds = target.getBoundingClientRect(),
          rail = nav.getBoundingClientRect()
        if (bounds.left < rail.left)
          nav.scrollTo({ left: nav.scrollLeft + bounds.left - rail.left, behavior: "instant" })
        else if (bounds.right > rail.right)
          nav.scrollTo({ left: nav.scrollLeft + bounds.right - rail.right, behavior: "instant" })
      }
      showCurrent()
      window.addEventListener("resize", showCurrent, { passive: true })
      return () => window.removeEventListener("resize", showCurrent)
    }, [index])
    const score = qs.filter((q) => right(q, answers[q.id])).length,
      count = qs.filter((q) => answered(q, answers[q.id])).length
    const prompt = bookDirections(model.source.rigorousQuiz?.prompt)
    const submit = (
      <button
        className="lb-btn"
        disabled={!graded && count !== qs.length}
        onClick={() => {
          if (graded) {
            focusQuestion.current = true
            patch({ quiz: {}, graded: false, quizIndex: 0 })
          } else patch({ graded: true })
        }}
      >
        {graded ? "Retake ↺" : `Check answers · ${count}/${qs.length}`}
      </button>
    )
    if (!qs.length)
      return (
        <article className="lb-intro">
          <h1>{model.source.rigorousQuiz?.title || "Quiz"}</h1>
          <p>{model.source.rigorousQuiz?.prompt}</p>
          <Footer {...{ prev, next, onPrev, onNext }} />
        </article>
      )
    const q = qs[index]
    return (
      <div className="lb-quiz-layout">
        <aside className="lb-quiz-aside">
          <span className="lb-label">Quiz</span>
          <h2 role={graded ? "status" : undefined} aria-live="polite">
            {graded ? `${score} of ${qs.length} correct` : model.title}
          </h2>
          <p>{prompt}</p>
          <nav className="lb-quiz-list" aria-label="Quiz questions" ref={questionNav}>
            {qs.map((q, i) => (
              <button
                key={q.id}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                aria-label={`Question ${i + 1}${graded ? (right(q, answers[q.id]) ? ", correct" : ", not quite") : answered(q, answers[q.id]) ? ", answered" : ", unanswered"}`}
              >
                <small>{String(i + 1).padStart(2, "0")}</small>
                <span>{q.type || q.kind}</span>
                <small>
                  {graded
                    ? right(q, answers[q.id])
                      ? "✓"
                      : "✗"
                    : answered(q, answers[q.id])
                      ? "●"
                      : "○"}
                </small>
              </button>
            ))}
          </nav>
          <div className="lb-quiz-submit-desktop">{submit}</div>
        </aside>
        <main className="lb-quiz-main">
          <span className="lb-label">
            Question {index + 1} of {qs.length}
          </span>
          {!q.code && model.source.rigorousQuiz?.transferCode && (
            <Code code={model.source.rigorousQuiz.transferCode} />
          )}
          <Question
            q={q}
            headingRef={heading}
            value={answers[q.id]}
            reveal={graded}
            onChange={(value) => patch({ quiz: { ...answers, [q.id]: value } })}
          />
          <div className="lb-actions lb-quiz-question-actions">
            <button
              className="lb-btn lb-ghost"
              disabled={index === 0}
              onClick={() => setIndex(index - 1)}
            >
              ← Previous question
            </button>
            {index + 1 < qs.length && (
              <button className="lb-btn lb-ghost" onClick={() => setIndex(index + 1)}>
                Next question →
              </button>
            )}
          </div>
          {graded && <Footer {...{ prev, next, onPrev, onNext }} />}
        </main>
        <div className="lb-quiz-mobile-footer" aria-label="Quiz question actions">
          <button
            className="lb-btn lb-ghost"
            aria-label="Previous question"
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
          >
            ←
          </button>
          {index + 1 < qs.length ? (
            <button className="lb-btn" onClick={() => setIndex(index + 1)}>
              Next →
            </button>
          ) : (
            submit
          )}
        </div>
      </div>
    )
  }
  function ExerciseDoc({ exercise, model, compact = false, headingRef }) {
    const x = exercise
    return (
      <article className="lb-exdoc">
        {!compact && (
          <>
            <span className="lb-label">
              Exercise {x.n || x.number} {x.tag && `· ${x.tag}`}
            </span>
            <h1 ref={headingRef} tabIndex={headingRef ? -1 : undefined}>
              {x.title}
            </h1>
          </>
        )}
        <p>{x.statement || x.prompt}</p>
        {x.given?.length > 0 && (
          <>
            <span className="lb-label">Given</span>
            <Code code={x.given} />
          </>
        )}
        {x.example && (
          <div className="lb-card-grid">
            <div className="lb-card">
              <span className="lb-label">Input</span>
              <Code code={[asText(x.example.input ?? x.example.in)]} />
            </div>
            <div className="lb-card">
              <span className="lb-label">Output</span>
              <Code code={[asText(x.example.output ?? x.example.out)]} />
            </div>
          </div>
        )}
        {x.constraints?.length > 0 && (
          <>
            <span className="lb-label">Constraints</span>
            <ol>
              {x.constraints.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ol>
          </>
        )}
        {model.availableSyntax?.length > 0 && (
          <details className="lb-ex-syntax">
            <summary>Available syntax</summary>
            {model.availableSyntax.map((group, i) => (
              <section key={i}>
                <h3>{group.group}</h3>
                <dl>
                  {(group.items || []).map((item, j) => (
                    <div key={j}>
                      <dt>
                        <code>{typeof item === "string" ? item : item.term}</code>
                      </dt>
                      {item.note && <dd>{item.note}</dd>}
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </details>
        )}
        {x.model && (
          <details>
            <summary>Model answer</summary>
            <Code code={x.model} />
            {x.feedback && <p>{x.feedback}</p>}
          </details>
        )}
        {x.hints && (
          <details>
            <summary>Hints</summary>
            {x.hints.map((h, i) => (
              <p key={i}>{h}</p>
            ))}
          </details>
        )}
      </article>
    )
  }
  function Exercises({ model, state, patch, prev, onPrev }) {
    const xs = model.exercises,
      index = Math.min(Number(state.exercise) || 0, Math.max(xs.length - 1, 0))
    const heading = useRef(null),
      focusProblem = useRef(false)
    const setIndex = (exercise) => {
      focusProblem.current = true
      patch({ exercise })
    }
    useEffect(() => {
      if (focusProblem.current) {
        focusProblem.current = false
        heading.current?.focus({ preventScroll: true })
        heading.current?.scrollIntoView({ block: "start" })
      }
    }, [index])
    return (
      <>
        <div className="lb-exercises">
          <aside className="lb-ex-aside">
            <span className="lb-label">Exercises · {xs.length} problems</span>
            <h2>{model.source.exercises?.title || model.title}</h2>
            <p>{model.source.flow?.exercises?.intro || model.source.exercises?.intro}</p>
            <p className="lb-work-location">
              Work in your C# editor, then compare your solution with the model answer. These
              exercises are ungraded.
            </p>
            {xs.map((x, i) => (
              <button key={x.n || i} aria-current={i === index} onClick={() => setIndex(i)}>
                <b>{x.n || x.number || i + 1}</b>
                <span>{x.title}</span>
                {x.tag && <span className="lb-ex-tag">{x.tag}</span>}
              </button>
            ))}
            {prev && (
              <button className="lb-btn lb-ghost" onClick={onPrev}>
                ← {prev.title}
              </button>
            )}
          </aside>
          {xs[index] && (
            <div className="lb-ex-desktop">
              <ExerciseDoc key={index} exercise={xs[index]} model={model} headingRef={heading} />
              <div className="lb-exdoc">
                <div className="lb-actions">
                  <button
                    className="lb-btn lb-ghost"
                    disabled={index === 0}
                    onClick={() => setIndex(index - 1)}
                  >
                    ← Previous
                  </button>
                  <button
                    className="lb-btn lb-ghost"
                    disabled={index === xs.length - 1}
                    onClick={() => setIndex(index + 1)}
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          )}
          <div className="lb-ex-mobile">
            <h1>{model.source.exercises?.title || "Exercises"}</h1>
            <p>{model.source.flow?.exercises?.intro || model.source.exercises?.intro}</p>
            <p className="lb-work-location">
              Work in your C# editor, then compare your solution with the model answer. These
              exercises are ungraded.
            </p>
            {xs.map((x, i) => (
              <details
                key={i}
                open={i === index}
                onToggle={(e) => {
                  if (e.currentTarget.open && index !== i) patch({ exercise: i })
                }}
              >
                <summary>
                  <span>
                    {x.n || x.number || i + 1}. {x.title}
                  </span>
                  {x.tag && <span className="lb-ex-tag">{x.tag}</span>}
                </summary>
                <ExerciseDoc exercise={x} model={model} compact />
              </details>
            ))}
            <Footer {...{ prev, onPrev }} />
          </div>
        </div>
        {model.source.flow?.exercises?.completion?.href && (
          <div className="lb-intro">
            <a className="lb-btn" href={model.source.flow.exercises.completion.href}>
              Continue to {model.source.flow.exercises.completion.label} →
            </a>
          </div>
        )}
      </>
    )
  }
  function releasedModel(model) {
    const ch = window.funcsBetaReleaseChapter?.(model.chapterId)
    const l = ch?.lessons?.find((l) => l.id === model.lessonId || l.number === model.source.order)
    return window.funcsBetaReleaseAllows ? window.funcsBetaReleaseAllows(ch, l) : true
  }
  function mapChapters(model) {
    const chapters = window.funcsBetaReleaseChapters?.() || model.source.chapterNav?.chapters || []
    const seen = new Set()
    return chapters.map((ch) => {
      const authored = ch.id === model.chapterId ? model.source.chapterExamples || [] : []
      const overview = ch.id === "ch1" ? window.CH1_BETA_CHAPTER_OVERVIEW?.lessons || [] : []
      const lessons = (ch.lessons || []).map((l) => {
        const a =
          overview.find((a) => a.id === l.id) ||
          authored.find((a) => a.id === l.id || a.label === `Lesson ${l.number}`) ||
          {}
        const current =
          ch.id === model.chapterId && (l.id === model.lessonId || l.number === model.source.order)
        const tools = (l.tools || a.concepts || a.tags || []).map((t) =>
          t.replace(/^Console\./, ""),
        )
        const introduced = tools.filter((t) => !seen.has(t))
        tools.forEach((t) => seen.add(t))
        return {
          ...l,
          title: current ? model.title : l.title || a.title || `Lesson ${l.number}`,
          tools,
          introduced,
          current,
          available: ch.releaseStatus === "released" && l.releaseStatus === "released",
        }
      })
      return { ...ch, lessons }
    })
  }
  function sourceRoute(route) {
    if (!route) return "/beta/"
    const ch0 = "/beta/Funcs/Ch0-1-Programs-Input-Output-Tour.html"
    return route === ch0 && location.pathname.includes("Ch0%20") ? location.pathname : route
  }
  function ToolMap({ model, close, theme, setTheme, onPart, partIndex }) {
    const chapters = useMemo(() => mapChapters(model), [model])
    const [chapter, setChapter] = useState(model.chapterId)
    const [tool, setTool] = useState("")
    const dialog = useRef(null)
    const primaryUrl = model.stableUrl?.startsWith("/")
      ? model.stableUrl
      : model.source.source
        ? "/" + model.source.source.replace(/index\.md$/, "").replace(/\.md$/, ".html")
        : null
    const ch = chapters.find((c) => c.id === chapter) || chapters[0]
    const progress = readProgress()
    const isDone = (l) =>
      Object.values(progress.lessons).some(
        (p) => p.chapterId === ch.id && p.lessonId === l.id && p.done,
      )
    const inherited = new Set(
      chapters.slice(0, chapters.indexOf(ch)).flatMap((c) => c.lessons.flatMap((l) => l.tools)),
    )
    const tools = [...new Set(ch.lessons.flatMap((l) => l.tools))].sort(
      (a, b) => Number(inherited.has(b)) - Number(inherited.has(a)),
    )
    useEffect(() => {
      const el = dialog.current.closest('[role="dialog"]')
      dialog.current.querySelector(".lb-map-close")?.focus()
      const trap = (e) => {
        if (e.key === "Escape") {
          e.preventDefault()
          e.stopPropagation()
          close()
        }
        if (e.key === "Tab") {
          const focus = [...el.querySelectorAll("button:not(:disabled),a[href],select,input")]
            .filter(
              (node) =>
                node.getClientRects().length && getComputedStyle(node).visibility !== "hidden",
            )
            .filter((node) => !node.closest("[inert]"))
          const first = focus[0],
            last = focus.at(-1)
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault()
            last?.focus()
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault()
            first?.focus()
          }
        }
      }
      el.addEventListener("keydown", trap)
      return () => el.removeEventListener("keydown", trap)
    }, [])
    const pick = (id) => {
      setChapter(id)
      setTool("")
    }
    const themes = (
      <div className="lb-theme" role="group" aria-label="Theme">
        {["dark", "light"].map((t) => (
          <button key={t} aria-pressed={theme === t} onClick={() => setTheme(t)}>
            {t === "dark" ? "Dark" : "Light"}
          </button>
        ))}
      </div>
    )
    const status = (l) => (!l.available ? "Coming soon" : isDone(l) ? "✓" : l.current ? "here" : "")
    const open = (l) => {
      if (l.current) {
        close()
        return
      }
      location.assign(sourceRoute(l.betaRoute))
    }
    return (
      <div className="lb-map" ref={dialog}>
        <aside>
          <span className="lb-label">Book</span>
          {chapters.map((c) => (
            <button key={c.id} aria-current={c.id === chapter} onClick={() => pick(c.id)}>
              <small>Ch {c.n}</small>
              <span>{c.title}</span>
              <small>
                {c.lessons.some((l) => l.available)
                  ? `${c.lessons.filter((l) => l.available && Object.values(progress.lessons).some((p) => p.chapterId === c.id && p.lessonId === l.id && p.done)).length}/${c.lessons.filter((l) => l.available).length} completed`
                  : "Coming soon"}
              </small>
            </button>
          ))}
          <p className="lb-label">M or Esc to close</p>
          <div className="lb-map-links">
            <a href="/beta/">Beta home</a>
            {primaryUrl && <a href={primaryUrl}>Primary edition</a>}
          </div>
          {themes}
        </aside>
        <div className="lb-map-chapters-mobile">
          {chapters.map((c) => (
            <button key={c.id} aria-current={c.id === chapter} onClick={() => pick(c.id)}>
              Ch {c.n}
            </button>
          ))}
        </div>
        <div className="lb-map-main">
          <div className="lb-map-title">
            <div>
              <span className="lb-label">Chapter {ch.n}</span>
              <h2 id="lb-map-title">{ch.title}</h2>
            </div>
            <button className="lb-map-close" aria-label="Close contents" onClick={close}>
              ×
            </button>
          </div>
          <p className="lb-map-intro-desktop">
            Each lesson combines a few tools. ● marks where a tool first appears, ○ where it comes
            back. Pick a tool to see which lessons use it.
          </p>
          <p className="lb-map-intro-mobile">
            Choose a lesson or filter by a tool. New tools are listed under each lesson.
          </p>
          <div className="lb-tool-filter">
            <select
              aria-label="Filter lessons by tool"
              value={tool}
              onChange={(e) => setTool(e.target.value)}
            >
              <option value="">All lessons · filter by tool</option>
              {[true, false].map((earlier) => {
                const group = tools.filter((t) => inherited.has(t) === earlier)
                return (
                  group.length > 0 && (
                    <optgroup
                      key={String(earlier)}
                      label={earlier ? "Earlier chapters" : "This chapter"}
                    >
                      {group.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </optgroup>
                  )
                )
              })}
            </select>
          </div>
          {tool && (
            <span className="lb-label">
              {ch.lessons.filter((l) => l.tools.includes(tool)).length} of {ch.lessons.length}{" "}
              lessons use {tool}
            </span>
          )}
          <div className="lb-tool-table">
            <div
              className="lb-tool-row lb-tool-head"
              style={{ gridTemplateColumns: `minmax(320px,380px) repeat(${tools.length},44px)` }}
            >
              <span className="lb-label">
                Lessons <small>Dim tools come from earlier chapters</small>
              </span>
              {tools.map((t) => (
                <button
                  key={t}
                  className={inherited.has(t) ? "inherited" : undefined}
                  aria-pressed={tool === t}
                  onClick={() => setTool(tool === t ? "" : t)}
                >
                  {t}
                </button>
              ))}
            </div>
            {ch.lessons.map((l) => (
              <div
                key={l.id}
                className={`lb-tool-row ${l.current ? "current" : ""} ${tool && !l.tools.includes(tool) ? "dim" : ""}`}
                style={{ gridTemplateColumns: `minmax(320px,380px) repeat(${tools.length},44px)` }}
              >
                <button disabled={!l.available} onClick={() => open(l)}>
                  <small className="lb-label">
                    {ch.n}.{l.number}
                  </small>
                  <span>{l.title}</span>
                  <small className="lb-label">{status(l)}</small>
                </button>
                {tools.map((t) => (
                  <span key={t} className={`lb-tool-cell ${tool === t ? "selected" : ""}`}>
                    {l.tools.includes(t) ? (l.introduced.includes(t) ? "●" : "○") : ""}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className="lb-mobile-lessons">
            {ch.lessons.map((l) => (
              <div
                key={l.id}
                className={`${l.current ? "current" : ""} ${tool && !l.tools.includes(tool) ? "dim" : ""}`}
              >
                <button disabled={!l.available} onClick={() => open(l)}>
                  <small>
                    {ch.n}.{l.number}
                  </small>
                  <span>{l.title}</span>
                  <small>{status(l)}</small>
                </button>
                <div className="lb-mobile-tools">
                  {[
                    ...l.introduced,
                    ...(tool && l.tools.includes(tool) && !l.introduced.includes(tool)
                      ? [tool]
                      : []),
                  ].map((t) => (
                    <span key={t} className={l.introduced.includes(t) ? "" : "reused"}>
                      {t}
                    </span>
                  ))}
                </div>
                {l.current && (
                  <nav className="lb-map-parts" aria-label="Lesson parts">
                    {PARTS.map(([k, t, mode], i) => (
                      <button
                        key={k}
                        aria-current={i === partIndex ? "step" : undefined}
                        onClick={() => {
                          onPart(k)
                          close()
                        }}
                      >
                        <i style={partBar(i, partIndex, mode)} aria-hidden="true" />
                        <span>{t}</span>
                      </button>
                    ))}
                  </nav>
                )}
              </div>
            ))}
          </div>
          {!ch.lessons.length && (
            <p className="lb-empty">
              Coming soon. {ch.homeNote || "This chapter is still being prepared."}
            </p>
          )}
          <div className="lb-map-mobile-theme">
            {primaryUrl && <a href={primaryUrl}>Primary edition</a>}
            {themes}
          </div>
        </div>
      </div>
    )
  }
  function LessonBookGate({ chapterId = "ch1" }) {
    const ch = window.funcsBetaReleaseChapter?.(chapterId)
    return (
      <div className="lesson-book" data-mode="read">
        <header className="lb-head">
          <span className="lb-mode">Read</span>
          <a className="lb-btn lb-ghost" href="/beta/">
            Beta home
          </a>
        </header>
        <main className="lb-gate">
          <span className="lb-label">{ch?.label || "Interactive beta"}</span>
          <h1>{ch?.title || "Coming soon"}</h1>
          <h2>Coming soon</h2>
          <p>This chapter is still being prepared for student testing.</p>
          <a className="lb-btn" href="/beta/">
            Return to the beta →
          </a>
        </main>
      </div>
    )
  }
  function LessonBookSequence({ lesson }) {
    const model = useMemo(() => window.lessonBookAdapt(lesson), [lesson])
    const [state, setState] = useState(() => initialState(model))
    const [map, setMap] = useState(false)
    const [theme, setThemeState] = useState(() => {
      try {
        const stored = localStorage.getItem("funcs.theme")
        return stored === "light" || stored === "dark"
          ? stored
          : matchMedia("(prefers-color-scheme:light)").matches
            ? "light"
            : "dark"
      } catch {
        return "dark"
      }
    })
    const crumb = useRef(null),
      main = useRef(null)
    const patch = (delta) =>
      setState((s) => {
        const next = { ...s, ...delta }
        next.visited = [...new Set([...(s.visited || []), next.page])]
        const selected = model.sequence.find((p) => p.id === next.page)
        next.done = Boolean(s.done || (next.graded && selected?.kind === "exercises"))
        return next
      })
    const index = Math.max(
        0,
        model.sequence.findIndex((p) => p.id === state.page),
      ),
      page = model.sequence[index],
      prev = model.sequence[index - 1],
      next = model.sequence[index + 1]
    const allowed = releasedModel(model)
    const close = () => {
      setMap(false)
      requestAnimationFrame(() => crumb.current?.focus())
    }
    const go = (i) => {
      if (i >= 0 && i < model.sequence.length) {
        patch({ page: model.sequence[i].id })
        window.scrollTo(0, 0)
      }
    }
    const part = (kind) => {
      const activity = model.sequence.find((p) => p.kind === kind)
      go(model.sequence.findIndex((p) => p.phaseId === activity?.phaseId))
    }
    const setTheme = (t) => {
      setThemeState(t)
      try {
        localStorage.setItem("funcs.theme", t)
      } catch {}
    }
    useEffect(() => {
      document.documentElement.dataset.theme = theme
    }, [theme])
    useEffect(() => {
      if (allowed)
        saveProgress(model.id, { ...state, chapterId: model.chapterId, lessonId: model.lessonId })
    }, [state, allowed])
    useEffect(() => {
      if (main.current) main.current.inert = map
      const onKey = (e) => {
        if (
          !allowed ||
          e.target.closest("input,textarea,select,[contenteditable]") ||
          e.metaKey ||
          e.ctrlKey ||
          e.altKey
        )
          return
        if (e.key.toLowerCase() === "m") {
          e.preventDefault()
          map ? close() : setMap(true)
        }
        if (e.key === "Escape" && map) close()
      }
      document.addEventListener("keydown", onKey)
      return () => document.removeEventListener("keydown", onKey)
    }, [map, allowed])
    useEffect(() => {
      if (!map) return
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = "hidden"
      return () => {
        document.body.style.overflow = previousOverflow
      }
    }, [map])
    if (!allowed) return <LessonBookGate chapterId={model.chapterId} />
    const props = {
      model,
      state,
      patch,
      prev,
      next,
      onPrev: () => go(index - 1),
      onNext: () => go(index + 1),
    }
    const canonical =
      PARTS.find(([k]) => k === page.kind) ||
      PARTS.find(([k]) => model.sequence.find((p) => p.kind === k)?.phaseId === page.phaseId) ||
      PARTS[0]
    const partIndex = PARTS.indexOf(canonical)
    return (
      <div
        className="lesson-book"
        data-mode={page.mode}
        role={map ? "dialog" : undefined}
        aria-modal={map ? "true" : undefined}
        aria-labelledby={map ? "lb-map-title" : undefined}
      >
        <header className="lb-head">
          <div className="lb-heading">
            <span className="lb-mode">{MODES[page.mode]}</span>
            <button
              ref={crumb}
              className="lb-crumb"
              aria-expanded={map}
              aria-haspopup="dialog"
              aria-label={`${map ? "Close" : "Open"} contents: ${model.title}`}
              onClick={() => (map ? close() : setMap(true))}
            >
              <span className="lb-crumb-copy">
                <small>
                  Contents · {model.chapterId}.{lesson.order || 1}{" "}
                  <b className="lb-crumb-slash">/</b>
                </small>
                <span>{model.title}</span>
              </span>
              <span className="lb-crumb-arrow" aria-hidden="true">
                {map ? "▴" : "▾"}
              </span>
              <kbd aria-hidden="true">M</kbd>
            </button>
          </div>
          <nav className="lb-parts" aria-label="Lesson parts" inert={map ? "" : undefined}>
            {PARTS.map(([kind, title, mode], i) => (
              <button
                key={kind}
                aria-current={canonical?.[0] === kind ? "step" : undefined}
                onClick={() => part(kind)}
              >
                <i style={partBar(i, partIndex, mode)} aria-hidden="true" />
                <span>{title}</span>
              </button>
            ))}
          </nav>
          <div className="lb-mobile-segments" aria-hidden="true">
            {PARTS.map(([kind, , mode], i) => (
              <span key={kind} style={partBar(i, partIndex, mode)} />
            ))}
          </div>
          <select
            className="lb-mobile-part"
            aria-label="Current lesson part"
            value={canonical[0]}
            disabled={map}
            onChange={(e) => part(e.target.value)}
          >
            {PARTS.map(([kind, title], i) => (
              <option key={kind} value={kind}>
                {title} · {i + 1}/{PARTS.length}
              </option>
            ))}
          </select>
        </header>
        <div ref={main}>
          {page.kind === "intro" ? (
            <Intro page={page} {...props} />
          ) : page.kind === "fullExample" ? (
            <Example {...props} />
          ) : page.kind === "preQuiz" ? (
            <Prequiz {...props} />
          ) : page.kind === "mainLesson" ? (
            <Lesson {...props} />
          ) : page.kind === "rigorousQuiz" ? (
            <Quiz {...props} />
          ) : (
            <Exercises {...props} />
          )}
        </div>
        {map && (
          <ToolMap
            model={model}
            close={close}
            theme={theme}
            setTheme={setTheme}
            onPart={part}
            partIndex={partIndex}
          />
        )}
      </div>
    )
  }
  Object.assign(window, {
    LessonBookSequence,
    LessonBookGate,
    LESSON_BOOK_DOC_BREADCRUMBS: {
      componentReference: "beta/Funcs/lesson-book/lesson-book.jsx",
      authoringContract: "beta/Funcs/lesson-kit/FLOW_AUTHORING.md",
      prototypeWorkflow: "beta/Funcs/lesson-book/BASELINE.md",
      baseline: "beta/Funcs/lesson-book/BASELINE.md",
    },
  })
})()
