// Only the review toolbar controls layout. Anchor the visible example while
// changing layouts, even if a previous block gets taller above the viewport.
function useReadingStyle(layout) {
  const [style, setStyle] = useState(parent.sectionStudy.block)
  const anchor = useRef(null)
  React.useLayoutEffect(() => {
    if (layout !== "combined") return
    const shell = parent.document.documentElement
    shell.toggleAttribute("data-review-blocks", true)
    window.showReadingStyle = (next) => {
      const middle = innerHeight / 2
      let best = Infinity
      for (const el of document.querySelectorAll(".s-reading")) {
        const { top, bottom } = el.getBoundingClientRect()
        const distance = Math.abs((top + bottom) / 2 - middle)
        if (top < innerHeight && bottom > 60 && distance < best) {
          anchor.current = { el, top }
          best = distance
        }
      }
      setStyle(next)
    }
    setStyle(parent.sectionStudy.block)
    return () => {
      shell.removeAttribute("data-review-blocks")
      delete window.showReadingStyle
    }
  }, [layout])
  React.useLayoutEffect(() => {
    if (!anchor.current) return
    const { el, top } = anchor.current
    anchor.current = null
    const restore = () => window.scrollBy(0, el.getBoundingClientRect().top - top)
    restore()
    // The source renderer updates continuation marks after measuring new rows.
    // Account for that second layout pass in the examples above this one.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(restore)
    })
    return () => cancelAnimationFrame(frame)
  }, [style])
  return style
}

function PurposeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 21V4c5.5-4 9 4 15 0v10c-6 4-9.5-4-15 0" />
    </svg>
  )
}

function LinePicker({ lines, index, select }) {
  return (
    <span className="s-line-picker">
      {[-1, 1].map((step) => (
        <React.Fragment key={step}>
          {step > 0 && <span>Line {lines[index].num}</span>}
          <button
            type="button"
            disabled={!lines[index + step]}
            aria-label={step < 0 ? "Previous line" : "Next line"}
            onClick={() => select(index + step)}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              aria-hidden="true"
            >
              <path d={step < 0 ? "M10 3 5 8l5 5" : "M6 3l5 5-5 5"} />
            </svg>
          </button>
        </React.Fragment>
      ))}
    </span>
  )
}

// The shared renderer already gives translated phrases their source token as
// a title. Match the actual token, so e.g. 7 and 2 can light up independently.
const readingPieces =
  ".lb-source-row.active .lb-source-line-content span[class^=lb-token-], .s-literal :is(code, span[title])"
function pairWords(block, element) {
  const target = element?.closest(readingPieces)
  const token = (el) => el.title || el.textContent
  for (const word of block.querySelectorAll(readingPieces))
    word.classList.toggle("s-match", !!target && token(word) === token(target))
}

// A lone statement should fit in one row. In a longer snippet, keep the
// line-by-line split for an occasional continuation, but never a third row.
function needsFullWidth(rows) {
  return rows.some((n) => n > 2) || rows.filter((n) => n > 1).length > rows.length / 3
}

function useAdaptiveWidth(source, lines, enabled) {
  React.useLayoutEffect(() => {
    if (!enabled) return
    const block = source.current.parentElement
    const code = source.current.querySelectorAll(".lb-source-line-content")
    let width
    const fit = () => {
      // Always measure the split, including the real font, indents and gutters.
      // The full-width result must never feed back into the decision.
      block.removeAttribute("data-wide")
      width = block.getBoundingClientRect().width
      const rows = Array.from(code, (el) =>
        Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight)),
      )
      if (!getComputedStyle(block).getPropertyValue("--can-split") || needsFullWidth(rows))
        block.setAttribute("data-wide", "")
    }
    fit()
    const observer = new ResizeObserver(() => {
      if (block.getBoundingClientRect().width !== width) fit()
    })
    observer.observe(block)
    document.fonts?.addEventListener("loadingdone", fit)
    return () => {
      observer.disconnect()
      document.fonts?.removeEventListener("loadingdone", fit)
      block.removeAttribute("data-wide")
    }
  }, [enabled, lines])
}

function ReadingBlock({ lines, style, tokens, initialLine = 1, board }) {
  const [index, select] = useState(initialLine - 1)
  const [taps, setTaps] = useState(0)
  const source = useRef(null)
  const hovered = useRef(null)
  const line = lines[index]
  const multiple = lines.length > 1
  const flow =
    style === "flow" || style === "adaptive" ? (multiple ? "multi" : "single") : undefined
  useAdaptiveWidth(source, lines, style === "adaptive")
  const change = (target) => select(lines.findIndex((l) => l.num === Number(target.num)))
  function stepTo(next) {
    if (board && next > index) setTaps((n) => n + 1)
    select(next)
  }

  // Movement keeps scrolling under a stationary pointer from choosing a line.
  // Leave the reading in place when the pointer crosses into the notes.
  function followLine(event) {
    if (event.pointerType !== "mouse" || event.buttons) return
    const next = event.target.closest(".lb-source-row:not(.active)")
    if (!next) return
    hovered.current = event.target
    select([...source.current.querySelectorAll(".lb-source-row")].indexOf(next))
  }
  React.useLayoutEffect(() => {
    // The matching phrase only exists once the new translation has rendered.
    if (flow === "multi") pairWords(source.current.parentElement, hovered.current)
    hovered.current = null
  }, [index, flow])

  return (
    <>
      {board && <ChalkTeacher topic={board} taps={taps} />}
      <div
        className="s-reading"
        data-block={style}
        data-flow={flow}
        onPointerOver={(e) => pairWords(e.currentTarget, e.target)}
        onPointerLeave={(e) => pairWords(e.currentTarget, null)}
      >
        <div
          className="s-source"
          ref={source}
          onPointerMove={flow === "multi" ? followLine : undefined}
        >
          <Code
            code={lines}
            active={line.num}
            tokens={tokens}
            onLine={multiple ? change : undefined}
          />
        </div>
        <div className="s-meanings">
          {flow === "multi" && <window.LessonReadingFlow sourceRef={source} rowKey={line.num} />}
          <section className="s-literal">
            <div className="s-reading-head">
              <h3>
                <NoteIcon />
                Read it like…
              </h3>
              {multiple && <LinePicker lines={lines} index={index} select={stepTo} />}
            </div>
            <p aria-live="polite" aria-atomic="true">
              <window.LessonBookTranslation row={line} tokens={tokens} />
            </p>
          </section>
          <section className="s-purpose" data-reading-goal="">
            <h3>
              <PurposeIcon />
              What this does
            </h3>
            <p aria-live="polite">{line.subgoalLabel}</p>
          </section>
        </div>
      </div>
    </>
  )
}
