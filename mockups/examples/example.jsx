const { useState, useEffect, useLayoutEffect, useRef } = React
const Icon = ({ name, size = 18 }) => (
  <span
    className="x-icon"
    aria-hidden="true"
    dangerouslySetInnerHTML={{ __html: parent.icon(name, size) }}
  />
)
const titleFor = (event) => event.state?.label || event.title
const noteFor = (event) => event.note || event.state?.desc

// The three curves leave the row at its top, middle and bottom and meet the
// two explanations at their actual edges, even when text wraps.
function ReadingFlow({ rowKey, sourceRef }) {
  const ref = useRef(null)
  const gradient = React.useId()
  const [bounds, setBounds] = useState(null)
  useLayoutEffect(() => {
    const svg = ref.current
    const source = sourceRef?.current || svg.closest(".x-work")?.querySelector(".x-code")
    if (!source) return
    const row = source.querySelector(".lb-source-row.active")
    const goal = svg.parentElement.querySelector(".x-subgoal, [data-reading-goal]")
    if (!row || !goal) return
    const measure = () => {
      const pane = svg.getBoundingClientRect()
      if (!pane.height) return
      const line = row.getBoundingClientRect()
      setBounds({
        top: line.top - pane.top,
        bottom: line.bottom - pane.top,
        split: goal.getBoundingClientRect().top - pane.top,
        height: pane.height,
      })
    }
    measure()
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure)
      return () => window.removeEventListener("resize", measure)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(svg)
    observer.observe(goal)
    source.querySelectorAll(".x-file, .lb-source-row").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [rowKey, sourceRef])

  const band = (start, end) => {
    const { height, bottom } = bounds
    return `M0 ${start} C55 ${start} 45 ${end} 100 ${end} V${height} C45 ${height} 55 ${bottom} 0 ${bottom} Z`
  }
  return (
    <svg
      className="x-flow"
      ref={ref}
      aria-hidden="true"
      viewBox={bounds && `0 0 100 ${bounds.height}`}
      preserveAspectRatio="none"
    >
      {bounds && (
        <>
          <defs>
            <linearGradient id={gradient}>
              <stop stopColor="var(--lime-soft)" />
              <stop offset="70%" stopColor="var(--goal-bg)" />
            </linearGradient>
          </defs>
          <path fill="var(--lime-soft)" d={band(bounds.top, 0)} />
          <path
            fill={`url(#${gradient})`}
            d={band((bounds.top + bounds.bottom) / 2, bounds.split)}
          />
        </>
      )}
    </svg>
  )
}

function Inspector({ title, close, children }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const dialog = ref.current,
      previous = document.activeElement
    dialog.showModal()
    const trap = (e) => {
      e.stopPropagation()
      if (e.key === "Escape") {
        e.preventDefault()
        close()
      }
    }
    dialog.addEventListener("keydown", trap)
    return () => {
      dialog.removeEventListener("keydown", trap)
      dialog.close()
      if (previous?.isConnected) previous.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      className="x-inspector"
      ref={ref}
      role="dialog"
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="x-inside">
        <div className="x-dialog-head">
          <h2>{title}</h2>
          <button className="x-square" aria-label="Close" onClick={close}>
            <Icon name="close" size={21} />
          </button>
        </div>
        <div className="x-dialog-body">{children}</div>
      </div>
    </dialog>
  )
}

function ExamplePreview({ model, state, patch, prev, next, onPrev, onNext }) {
  const { events: steps, header, code } = model.example
  const index = Math.max(0, Math.min(steps.length - 1, Number(state.step) || 0))
  const event = steps[index],
    snapshot = event.state || {},
    prior = steps[index - 1]?.state || {},
    upcoming = steps[index + 1]
  // Choose a starting view once. A resize must never change a student's layout.
  const [initialView] = useState(() => (innerWidth < 720 ? "inline" : "focus"))
  const inline = (state.exampleLayout ?? initialView) === "inline"
  const sample = header.programNote?.match(/supplied input ([^.]+)/)?.[1]
  const [wide, setWide] = useState(false),
    [panel, setPanel] = useState(null)
  const [allLines, setAllLines] = useState(false)
  const [phone, setPhone] = useState(() => innerWidth < 720)
  const ref = useRef(null),
    viewport = useRef(null)
  const isLast = !upcoming,
    detail = snapshot.evalDetail
  const show = state.evaluation && detail ? "evaluate" : panel
  function close() {
    setPanel(null)
    if (state.evaluation) patch({ evaluation: false })
  }
  function jump(n) {
    if (n < 0 || n >= steps.length) return
    setPanel(null)
    setAllLines(false)
    patch({ step: n, evaluation: false })
  }
  const gotoLine = (line) => {
    const k = steps.findIndex((s) => s.rowKey === line.id)
    if (k >= 0) jump(k)
  }
  useLayoutEffect(() => {
    const root = parent.document.documentElement
    root.toggleAttribute("data-expanded", wide)
    return () => root.removeAttribute("data-expanded")
  }, [wide])
  useEffect(() => {
    const update = () => setPhone(innerWidth < 720)
    addEventListener("resize", update)
    return () => removeEventListener("resize", update)
  }, [])
  useEffect(() => {
    const keys = (e) => {
      if (wide && !show && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === "m")
        setWide(false)
      if (
        show ||
        e.defaultPrevented ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.shiftKey ||
        e.target.closest?.("input,textarea,select,[contenteditable]") ||
        ref.current.closest("[inert]")
      )
        return
      if (e.key === "Escape" && wide) {
        setWide(false)
        return
      }
      if (e.target !== document.body && !ref.current.contains(e.target)) return
      if (["ArrowUp", "ArrowDown"].includes(e.key)) {
        e.preventDefault()
        jump(index + (e.key === "ArrowUp" ? -1 : 1))
      }
    }
    document.addEventListener("keydown", keys)
    return () => document.removeEventListener("keydown", keys)
  }, [show, index, wide])
  // Reflow never selects a step. Only an explicit navigation may reveal a new row.
  useLayoutEffect(() => {
    const area = viewport.current
    const active =
      area.querySelector(".x-code .lb-source-row.active") || area.querySelector(".x-inline-note")
    if (
      !active ||
      !event.rowKey ||
      getComputedStyle(area).getPropertyValue("--brief").trim() === "yes"
    ) {
      area.scrollTop = 0
      return
    }
    const bounds = area.getBoundingClientRect(),
      row = active.getBoundingClientRect()
    if (row.top < bounds.top || row.bottom > bounds.bottom) {
      area.scrollTop += row.top - bounds.top - Math.max(0, (bounds.height - row.height) / 2)
    }
  }, [index, inline])
  const navigation =
    upcoming?.eventType === "goal-transition"
      ? "See goal"
      : upcoming
        ? "Run line " + (upcoming.line?.num || upcoming.sourceLabel)
        : "Pre-quiz guide"
  const line = event.eventType === "execution" ? event.line : null
  const reading = Boolean(line?.translation && line.subgoalLabel)
  const evaluate = detail && (
    <button className="x-eval" onClick={() => patch({ evaluation: true })}>
      <Icon name="shuffle" size={16} />
      Show evaluation
      <Icon name="right" size={15} />
    </button>
  )
  const note = reading ? (
    <div className="x-reading">
      {!inline && <ReadingFlow rowKey={event.rowKey} />}
      <section className="x-translation">
        <div className="x-reading-head">
          <h2>Direct translation</h2>
          <span>{titleFor(event)}</span>
        </div>
        <p>
          <window.LessonBookTranslation row={line} tokens={code.tokens} />
        </p>
      </section>
      <section className="x-subgoal">
        <h2>Subgoal</h2>
        <p>{line.subgoalLabel}</p>
        {evaluate}
      </section>
    </div>
  ) : (
    <div className={inline ? "x-inline-note" : "x-note"}>
      <h2>{titleFor(event)}</h2>
      <p>{noteFor(event)}</p>
      {!index && header.programNote && (
        <p className="x-sample">
          {sample ? (
            <>
              The sample input is <code>{sample}</code>. You won’t need to type.
            </>
          ) : (
            header.programNote
          )}
        </p>
      )}
      {evaluate}
    </div>
  )
  const evidence = (
    <div className="x-evidence">
      <section className="x-state">
        <h3>
          <Icon name="box" size={17} />
          Program state
        </h3>
        <window.LessonBookMemory state={snapshot} prior={prior} />
      </section>
      <section className="x-terminal">
        <h3>
          <span aria-hidden="true">›_</span> Console
        </h3>
        <div className="x-output">
          {snapshot.console?.length ? (
            snapshot.console.map((s, j) => (
              <div key={j} className={prior.console?.[j] !== s ? "x-fresh" : ""}>
                {s}
              </div>
            ))
          ) : (
            <span className="x-cursor" aria-label="No output yet" />
          )}
        </div>
      </section>
    </div>
  )
  const intro = () => setPanel("about")
  const showNotes = (
    <button className="x-text" onClick={() => setPanel("notes")}>
      <Icon name="book" size={16} />
      Code notes
    </button>
  )
  const fullSource = (
    <button
      className="x-text x-all"
      aria-expanded={allLines}
      onClick={() => setAllLines((v) => !v)}
    >
      {allLines ? "Current line" : "All lines"}
    </button>
  )
  const changeView = (value) => patch({ exampleLayout: value })
  return (
    <div
      className={"x-example " + (inline ? "x-inline" : "x-focus") + (wide ? " x-expanded" : "")}
      ref={ref}
    >
      <span className="x-sr" role="status" aria-atomic="true">
        Step {index + 1} of {steps.length}. {titleFor(event)}.{" "}
        {reading ? `${line.translation} Subgoal. ${line.subgoalLabel}` : noteFor(event)}
      </span>
      <div className="x-wrap">
        <div className="x-heading">
          <h1>{header.exampleTitle.replace(/^Example: /, "")}</h1>
          <div className="x-small-tools">
            {showNotes}
            {event.rowKey && fullSource}
          </div>
          <div className="x-view">
            <div className="x-switch" role="group" aria-label="Compare example layouts">
              <button aria-pressed={!inline} onClick={() => changeView("focus")}>
                <Icon name="topic" size={16} />
                Focus
              </button>
              <button aria-pressed={inline} onClick={() => changeView("inline")}>
                <Icon name="code" size={17} />
                Inline
              </button>
            </div>
            <button
              className="x-square"
              aria-label={wide ? "Exit expanded view" : "Expand example"}
              title={wide ? "Exit expanded view (Esc)" : "Expand example"}
              onClick={() => setWide(!wide)}
            >
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d={
                    wide
                      ? "M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5"
                      : "M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"
                  }
                />
              </svg>
            </button>
          </div>
        </div>
        <div className="x-card">
          <main className="x-scroll" ref={viewport}>
            <div
              className={
                "x-work" +
                (reading ? " x-has-reading" : "") +
                (event.rowKey && !allLines ? " x-cut" : "") +
                (event.rowKey ? "" : " x-intro")
              }
            >
              <section className="x-code">
                <div className="x-file">
                  <h2>
                    <Icon name="code" size={18} />
                    {header.programLabel}
                  </h2>
                  {event.rowKey && fullSource}
                  {showNotes}
                </div>
                {inline && !event.rowKey && note}
                <window.LessonBookCode
                  code={code}
                  active={event.rowKey}
                  compact
                  viewportRows={Math.max(8, code.lines.length)}
                  inlineNote={inline ? note : null}
                  onLine={gotoLine}
                  canNavigate={(line) => steps.some((s) => s.rowKey === line.id)}
                />
              </section>
              {evidence}
              {!inline && (
                <aside className="x-coach">
                  {reading ? note : <div className="x-copy">{note}</div>}
                </aside>
              )}
            </div>
          </main>
          <div className="x-dock">
            <div className="x-progress" aria-hidden="true">
              {steps.map((s, k) => (
                <i key={k} className={k <= index ? "x-past" : ""} />
              ))}
            </div>
            <button
              className="x-step"
              aria-label={`Choose step, ${index + 1} of ${steps.length}`}
              onClick={() => setPanel("steps")}
            >
              <span>
                <span className="x-word">Step </span>
                {index + 1} <span className="x-of">of</span> {steps.length}
              </span>
              <Icon name="down" size={16} />
            </button>
            <button
              className="x-square x-reset"
              disabled={!index}
              title="Replay example"
              aria-label="Replay example"
              onClick={() => jump(0)}
            >
              <Icon name="reset" />
            </button>
            <button
              className="x-prev"
              disabled={!index}
              aria-label="Previous example step"
              title="Previous step (Up arrow)"
              aria-keyshortcuts="ArrowUp"
              onClick={() => jump(index - 1)}
            >
              <Icon name="back" />
              <span>Back</span>
            </button>
            <button
              className="x-primary"
              aria-keyshortcuts={isLast ? undefined : "ArrowDown"}
              onClick={() => (isLast ? onNext() : jump(index + 1))}
            >
              {!isLast && upcoming.rowKey && <Icon name="play" size={16} />}
              {navigation}
              {(isLast || !upcoming.rowKey) && <Icon name="next" size={17} />}
            </button>
          </div>
        </div>
        <div className="x-bottom">
          {prev && (
            <button onClick={onPrev}>
              <Icon name="back" size={15} />
              {prev.title}
            </button>
          )}
          <button onClick={intro}>
            <Icon name="book" size={15} />
            How to run
          </button>
          {next && !isLast && (
            <button onClick={onNext}>
              {next.title}
              <Icon name="next" size={15} />
            </button>
          )}
        </div>
      </div>
      {show && (
        <Inspector
          title={
            {
              notes: "Code notes",
              steps: "Jump to a step",
              about: "How to run",
              evaluate: detail?.title || "Expression evaluation",
            }[show]
          }
          close={close}
        >
          {show === "steps" && (
            <div className="x-choices">
              {steps.map((s, k) => (
                <button
                  key={k}
                  aria-current={k === index ? "step" : undefined}
                  onClick={() => jump(k)}
                >
                  <span>{k + 1}</span>
                  {titleFor(s)}
                  {k === index && <Icon name="check" />}
                </button>
              ))}
            </div>
          )}
          {show === "notes" && (
            <>
              <details className="x-directions">
                <summary>How to run</summary>
                <p>{header.instructions}</p>
                <p>{header.programNote}</p>
                <p>
                  Choose a line to jump to its result. You can also use ↑ and ↓ to move between
                  steps.
                </p>
              </details>
              <window.LessonBookCode
                code={code}
                active={event.rowKey}
                annotations
                onLine={gotoLine}
                canNavigate={(line) => steps.some((s) => s.rowKey === line.id)}
              />
              {snapshot.console?.length > 0 && (
                <section className="x-terminal x-log">
                  <h3>Console history</h3>
                  <div className="x-output">
                    {snapshot.console.map((s, j) => (
                      <div key={j}>{s}</div>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
          {show === "evaluate" && (
            <window.LessonBookEvaluation detail={detail} mobile={phone} acc="var(--lime)" />
          )}
          {show === "about" && (
            <div className="x-help">
              <p>{header.purpose}</p>
              <p>{header.instructions}</p>
              <p>{header.programNote}</p>
              <p>
                Pick a line to see what happened just after it ran. Use ↑ and ↓ to step back and
                forward.
              </p>
            </div>
          )}
          {show !== "evaluate" && (
            <div className="x-see">
              <button onClick={onPrev}>
                <Icon name="back" /> {prev?.title}
              </button>
              <button onClick={onNext}>
                {next?.title}
                <Icon name="next" />
              </button>
            </div>
          )}
        </Inspector>
      )}
    </div>
  )
}
window.LessonReadingFlow = ReadingFlow
window.ExamplePreview = ExamplePreview
