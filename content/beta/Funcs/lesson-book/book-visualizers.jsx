/* Lesson-book presentation for the existing source-annotation and memory grammar. */
;(() => {
  const { useMemo, useState, useRef, useEffect, useLayoutEffect } = React
  const EMPTY = Object.freeze({})
  const tokenPattern =
    /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b[A-Za-z_]\w*(?:\.\w+)*\b|\b\d+(?:\.\d+)?\b|&&|\|\||==|!=|<=|>=|[!+*/%<>=-])/g
  const textOf = (value) =>
    value == null ? "" : typeof value === "object" ? JSON.stringify(value) : String(value)
  const identity = (value) => (typeof value === "object" ? value?.id : value)

  function normalizedLabels(source, helper) {
    if (typeof helper === "function") return helper(source)
    const entries = Array.isArray(source)
      ? source.map((item, index) => [item.id || `label-${index + 1}`, item])
      : Object.entries(source || EMPTY)
    return Object.fromEntries(
      entries.map(([id, value]) => [
        id,
        typeof value === "string"
          ? { id, label: value }
          : { ...value, id: value.id || id, label: value.label || value.title || id },
      ]),
    )
  }

  function normalizeRows(code, translations) {
    const input = typeof code === "string" ? code.split("\n") : code || []
    const normalized =
      typeof window.funcsNormalizeCodeLines === "function"
        ? window.funcsNormalizeCodeLines(input, Array.isArray(translations) ? translations : [])
        : Array.isArray(input)
          ? input
          : input.lines || []
    const visit = (item, index, parent) => {
      const line = typeof item === "string" ? { text: item } : item || EMPTY
      const id = line.id || (parent ? `${parent.id}-scope-${index + 1}` : `line-${index + 1}`)
      const num =
        line.num ?? (line.scopeClose ? "" : parent ? `${parent.num}.${index + 1}` : index + 1)
      const row = {
        ...line,
        id,
        num,
        text: line.text ?? line.code ?? "",
        indent: line.indent ?? (parent ? parent.indent + 1 : 0),
      }
      const children = line.scope || line.scopedLines || line.children || line.bodyLines || []
      const scope = children.map((child, childIndex) => visit(child, childIndex, row))
      const rawClose = line.close || line.closeText
      const close = rawClose
        ? visit(typeof rawClose === "string" ? { text: rawClose } : rawClose, 0, row)
        : null
      if (close) {
        close.id = rawClose.id || `${id}-close`
        close.num = rawClose.num ?? ""
        close.indent = line.indent || 0
      }
      return { ...row, scope, close }
    }
    return normalized.map((line, index) => visit(line, index))
  }

  function rowTokens(text, tokens) {
    return String(text)
      .split(tokenPattern)
      .filter(Boolean)
      .map((text) => {
        const supplied = tokens[text] || tokens[text.split(".").at(-1)]
        const spec = typeof supplied === "string" ? { tone: supplied } : supplied || EMPTY
        let tone = spec.tone
        if (!tone) {
          if (
            /^(bool|string|int|double|void|if|else|while|return|struct|class|new|for|static|public|private)$/.test(
              text,
            )
          )
            tone = "type"
          else if (/^(true|false|null|\d)|^["']/.test(text)) tone = "value"
          else if (/^Console\./.test(text)) tone = "call"
          else if (/^[!+*/%<>=&|-]+$/.test(text)) tone = "op"
        }
        return { text, tone, description: spec.description }
      })
  }

  function LessonBookTranslation({ row, tokens = EMPTY }) {
    if (!row.translationParts?.length) return row.translation
    const pieces = rowTokens(row.text, tokens)
    return row.translationParts.map((part, index) => {
      if (typeof part === "string") return part
      const source = pieces.find((piece) => piece.text === part.token)
      const Tag = part.text ? "span" : "code"
      return (
        <Tag
          key={index}
          className={source?.tone ? `lb-token-${source.tone}` : undefined}
          title={part.text ? part.token : undefined}
        >
          {part.text ?? part.token}
        </Tag>
      )
    })
  }

  function SourceLabel({ label, active = false }) {
    if (!label) return null
    return (
      <div className={`lb-source-label ${active ? "active" : ""}`}>
        {label.n && <small>{label.n}</small>}
        <span>{label.label}</span>
      </div>
    )
  }

  function ContinuationMark() {
    return (
      <svg className="lb-source-continuation" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M4 3v6h8m-3-3 3 3-3 3" />
      </svg>
    )
  }

  function SourceRow({
    row,
    active,
    onLine,
    translations,
    tokens,
    subgoals,
    prefix,
    compact = false,
    annotations = false,
    visualLines = 1,
  }) {
    const [expanded, setExpanded] = useState(false)
    const pieces = useMemo(() => rowTokens(row.text, tokens), [row.text, tokens])
    const descriptions = pieces.filter(
      (piece, index) =>
        piece.description && pieces.findIndex((other) => other.text === piece.text) === index,
    )
    const hasDetails = !compact && Boolean(row.translation || descriptions.length)
    const selected =
      active != null && (String(active) === String(row.id) || String(active) === String(row.num))
    const subgoal = subgoals[identity(row.subgoal || row.sg)]
    const role = row.badge || row.roleLabel || row.caseLabel || row.phaseLabel
    const explanationId = `${prefix}-${row.id}-explanation`
    const suffix = row.text.match(/[()\[\]{};,]+(?=\s*$)/u)
    const beforeSuffix = suffix ? row.text.slice(0, suffix.index).trimEnd() : ""
    let tailStart = -1,
      offset = 0
    for (const piece of pieces) {
      // Keep the last lexical token intact, including its accessible text and
      // token description. Oversized tokens can still wrap inside this group.
      if (beforeSuffix.length > offset && beforeSuffix.length <= offset + piece.text.length)
        tailStart = offset
      offset += piece.text.length
    }
    const tailEnd = suffix ? suffix.index + suffix[0].length : -1
    const renderPieces = (from = 0, to = row.text.length) => {
      let offset = 0
      return pieces.flatMap((piece, index) => {
        const start = Math.max(0, from - offset)
        const end = Math.min(piece.text.length, to - offset)
        offset += piece.text.length
        return end > start
          ? [
              <span
                key={`${index}:${from}`}
                className={piece.tone ? `lb-token-${piece.tone}` : undefined}
                title={piece.description}
              >
                {piece.text.slice(start, end)}
              </span>,
            ]
          : []
      })
    }
    const source =
      !suffix || tailStart < 0 ? (
        renderPieces()
      ) : (
        <>
          {renderPieces(0, tailStart)}
          <span className="lb-source-tail">{renderPieces(tailStart, tailEnd)}</span>
          {renderPieces(tailEnd)}
        </>
      )
    return (
      <div
        className={`lb-source-row ${hasDetails && !annotations ? "has-explanation" : ""} ${selected ? "active" : ""} ${row.scopeClose ? "scope-close" : ""}`}
        data-source-row={row.id}
      >
        <small className="lb-source-number" aria-hidden="true">
          <span>{row.num}</span>
          {Array.from({ length: Math.max(0, visualLines - 1) }, (_, index) => (
            <ContinuationMark key={index} />
          ))}
        </small>
        {onLine ? (
          <button
            className="lb-source-action"
            style={{ paddingLeft: `min(${Math.max(0, row.indent) * 20}px, 30%)` }}
            onClick={() => onLine(row)}
            aria-current={selected ? "step" : undefined}
            aria-label={`Go to line ${row.num}: ${row.text}`}
          >
            <code className="lb-source-line-content">{source}</code>
          </button>
        ) : (
          <code
            className="lb-source-text"
            style={{ paddingLeft: `min(${Math.max(0, row.indent) * 20}px, 30%)` }}
          >
            <span className="lb-source-line-content">{source}</span>
          </code>
        )}
        {hasDetails && !annotations ? (
          <button
            className="lb-source-explain"
            aria-label={`Explain line ${row.num}`}
            aria-expanded={expanded}
            aria-controls={explanationId}
            onClick={() => setExpanded((value) => !value)}
          >
            ?
          </button>
        ) : null}
        {!compact && role && <span className="lb-source-role">{role}</span>}
        {!compact && subgoal && (
          <span className="lb-source-row-label">
            {subgoal.n || ""} {subgoal.label}
          </span>
        )}
        {!compact && (translations || annotations) && row.translation && (
          <p className="lb-source-translation">
            <LessonBookTranslation row={row} tokens={tokens} />
          </p>
        )}
        {hasDetails && !annotations && (
          <div
            id={explanationId}
            className="lb-source-explanation"
            hidden={!annotations && !expanded}
          >
            {!translations && !annotations && row.translation && (
              <p><LessonBookTranslation row={row} tokens={tokens} /></p>
            )}
            {descriptions.length > 0 && (
              <dl>
                {descriptions.map((piece) => (
                  <React.Fragment key={piece.text}>
                    <dt>
                      <code>{piece.text}</code>
                    </dt>
                    <dd>{piece.description}</dd>
                  </React.Fragment>
                ))}
              </dl>
            )}
          </div>
        )}
      </div>
    )
  }

  function LessonBookCode({
    code,
    active,
    context,
    onLine,
    canNavigate,
    translations = false,
    tokens,
    compact = false,
    viewportRows = 6,
    annotations = false,
  }) {
    const prefix = React.useId()
    const compactScroller = useRef(null)
    const compactPosition = useRef({ rows: null, index: 0, count: 0 })
    const [sourceLayout, setSourceLayout] = useState({ lines: EMPTY, overflow: null })
    const rows = useMemo(() => normalizeRows(code, translations), [code, translations])
    const count = Math.max(1, Math.floor(Number(viewportRows) || 6))
    const subgoals = useMemo(
      () => normalizedLabels(code?.subgoals, window.funcsNormalizeSubgoals),
      [code?.subgoals],
    )
    const goals = useMemo(
      () => normalizedLabels(code?.goals, window.funcsNormalizeGoals),
      [code?.goals],
    )
    const tokenSpec = tokens || code?.tokens || EMPTY
    const used = new Set()
    const allRows = []
    const collect = (row) => {
      allRows.push(row)
      row.scope.forEach(collect)
      if (row.close) collect(row.close)
    }
    rows.forEach(collect)
    const byId = new Map(allRows.map((row) => [String(row.id), row]))
    const activeRow = allRows.find(
      (row) =>
        active != null && (String(active) === String(row.id) || String(active) === String(row.num)),
    )
    const contextRow = activeRow || allRows.find((row) => String(row.id) === String(context))
    const activeSubgoal = identity(activeRow?.subgoal || activeRow?.sg)
    const activeGoal = identity(subgoals[activeSubgoal]?.goal || activeRow?.goal)
    const alignCompact = (behavior = "instant") => {
      const source = compactScroller.current
      const row = source?.children[compactPosition.current.index]
      if (!row) return
      const bounds = row.getBoundingClientRect()
      const top =
        bounds.top -
        source.getBoundingClientRect().top +
        source.scrollTop -
        Math.max(0, (source.clientHeight - bounds.height) / 2)
      source.scrollTo({
        top: Math.max(0, Math.min(top, source.scrollHeight - source.clientHeight)),
        behavior,
      })
    }
    useLayoutEffect(() => {
      if (!compact || !compactScroller.current) return
      const reset = compactPosition.current.rows !== rows || compactPosition.current.count !== count
      if (reset)
        compactPosition.current = { rows, index: Math.max(0, allRows.indexOf(contextRow)), count }
      if (activeRow) compactPosition.current.index = allRows.indexOf(activeRow)
      else if (!contextRow) compactPosition.current.index = 0
      // Goal-only events have no source row. Keep the previous source context.
      if (!reset && !activeRow && contextRow) return
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      alignCompact(reset || reduced ? "instant" : "smooth")
    }, [compact, rows, active, context, count])
    useLayoutEffect(() => {
      const source = compactScroller.current
      if (!source) return
      const contents = [...source.querySelectorAll(".lb-source-line-content")]
      let geometry = null
      let mounted = true
      const measure = () => {
        if (!mounted) return
        const lines = {}
        const heights = []
        for (const content of contents) {
          const row = content.closest(".lb-source-row")
          const lineHeight = parseFloat(getComputedStyle(content).lineHeight)
          const visualLines = Math.max(
            1,
            Math.round(content.getBoundingClientRect().height / lineHeight),
          )
          if (visualLines > 1) lines[row.dataset.sourceRow] = visualLines
          heights.push(row.getBoundingClientRect().height)
        }
        const overflow = source.scrollHeight > source.clientHeight + 1
        const nextGeometry = `${source.clientHeight}:${source.scrollHeight}:${heights.join(",")}`
        setSourceLayout((previous) =>
          previous.overflow === overflow && JSON.stringify(previous.lines) === JSON.stringify(lines)
            ? previous
            : { lines, overflow },
        )
        // Wrapping can change row positions without changing the pane height.
        // Width changes that leave vertical geometry intact preserve manual scrolling.
        if (compact && geometry !== nextGeometry) alignCompact()
        geometry = nextGeometry
      }
      measure()
      const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null
      observer?.observe(source)
      contents.forEach((content) => observer?.observe(content))
      document.fonts?.ready.then(measure)
      return () => {
        mounted = false
        observer?.disconnect()
      }
    }, [compact, rows, count, annotations])
    useEffect(() => {
      if (!compact) return
      const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)")
      const reduce = () => {
        if (motion.matches) alignCompact()
      }
      motion?.addEventListener("change", reduce)
      return () => {
        motion?.removeEventListener("change", reduce)
      }
    }, [compact, rows, count])
    const wrapped = Object.keys(sourceLayout.lines).length > 0
    const overflow = compact && (sourceLayout.overflow ?? allRows.length > count)
    const guidance = (wrapped || overflow) && (
      <div className="lb-source-elision" id={`${prefix}-source-guidance`}>
        {wrapped && (
          <span className="lb-source-wrap-guide">
            <ContinuationMark /> Wrapped rows continue the same line
          </span>
        )}
        {overflow && (
          <span>
            {allRows.length} {allRows.length === 1 ? "line" : "lines"} · Scroll vertically to view
            all
          </span>
        )}
      </div>
    )
    if (compact) {
      return (
        <div
          className="lb-code lb-book-code lb-source-compact"
          aria-label="Source code"
          style={{
            "--lb-source-rows": count,
            "--lb-source-context": overflow ? "8px" : "0px",
          }}
        >
          <div
            className="lb-source-scroll"
            ref={compactScroller}
            tabIndex={0}
            role="region"
            aria-label="Program source"
            aria-describedby={guidance ? `${prefix}-source-guidance` : undefined}
          >
            {allRows.map((row) => (
              <SourceRow
                key={row.id}
                {...{ row, active, subgoals, prefix }}
                tokens={tokenSpec}
                visualLines={sourceLayout.lines[row.id] || 1}
                compact
              />
            ))}
          </div>
          {guidance}
        </div>
      )
    }
    const rowView = (row) => {
      if (!row || used.has(row.id)) return null
      used.add(row.id)
      return (
        <React.Fragment key={row.id}>
          <SourceRow
            {...{ row, active, translations, subgoals, prefix, annotations }}
            onLine={!canNavigate || canNavigate(row) ? onLine : undefined}
            tokens={tokenSpec}
            visualLines={sourceLayout.lines[row.id] || 1}
          />
          {row.scope.length > 0 && <div className="lb-source-scope">{row.scope.map(rowView)}</div>}
          {row.close && rowView(row.close)}
        </React.Fragment>
      )
    }
    const frameView = (node, index) => {
      const subgoalId = identity(node.subgoal || node.sg)
      const label = subgoals[subgoalId]
      if (node.kind === "seg")
        return (
          <section
            key={`segment-${index}`}
            className={`lb-source-group ${activeSubgoal === subgoalId ? "active" : ""} ${node.inset ? "inset" : ""}`}
          >
            <SourceLabel label={label} active={activeSubgoal === subgoalId} />
            {rows.filter((row) => identity(row.subgoal || row.sg) === subgoalId).map(rowView)}
          </section>
        )
      if (node.kind === "wrap") {
        const headers = Array.isArray(node.header) ? node.header : [node.header].filter(Boolean)
        return (
          <section
            key={`wrap-${index}`}
            className={`lb-source-group ${activeSubgoal === subgoalId ? "active" : ""}`}
          >
            <SourceLabel label={label} active={activeSubgoal === subgoalId} />
            {headers.map((id) => rowView(byId.get(String(id))))}
            <div className="lb-source-scope">{(node.body || []).map(frameView)}</div>
            {rowView(byId.get(String(node.footer)))}
          </section>
        )
      }
      return null
    }
    const framed = Array.isArray(code?.frame) ? code.frame.map(frameView) : null
    const remainder = rows.map(rowView)
    return (
      <div
        className={`lb-code lb-book-code${annotations ? " lb-source-annotations" : ""}`}
        aria-label="Source code"
      >
        {Object.values(goals).length > 0 && (
          <div className="lb-source-goals">
            {Object.values(goals).map((goal) => (
              <div key={goal.id}>
                <SourceLabel label={goal} active={activeGoal === goal.id} />
                {goal.gloss && <p>{goal.gloss}</p>}
              </div>
            ))}
          </div>
        )}
        <div
          className="lb-source-scroll"
          ref={compactScroller}
          tabIndex={0}
          role="region"
          aria-label="Program source"
          aria-describedby={guidance ? `${prefix}-source-guidance` : undefined}
        >
          {framed}
          {remainder}
        </div>
        {guidance}
        {annotations && Object.values(tokenSpec).some((spec) => spec?.description) && (
          <section className="lb-source-token-definitions" aria-label="Token meanings">
            <span className="lb-label">Token meanings</span>
            <dl>
              {Object.entries(tokenSpec)
                .filter(([, spec]) => spec?.description)
                .map(([token, spec]) => (
                  <React.Fragment key={token}>
                    <dt>
                      <code>{token}</code>
                    </dt>
                    <dd>{spec.description}</dd>
                  </React.Fragment>
                ))}
            </dl>
          </section>
        )}
      </div>
    )
  }

  function LessonBookMemory({ state = EMPTY, prior = EMPTY }) {
    const memory = Array.isArray(state.memory) ? state.memory : []
    const previous = new Map((prior.memory || []).map((cell) => [cell.name, cell]))
    const structured =
      (Array.isArray(state.stack) && state.stack.length) ||
      (Array.isArray(state.heap) && state.heap.length)
    const StructuredMemory = window.FuncsMemoryStatePanel
    return (
      <div className="lb-book-memory" aria-label="Program memory">
        {memory.map((cell, index) => {
          const old = previous.get(cell.name)
          const changed = !old || textOf(old.value) !== textOf(cell.value)
          return (
            <div className={`lb-memory ${changed ? "changed" : ""}`} key={cell.name || index}>
              <span>{cell.name}</span>
              <small>{cell.type}</small>
              {old && changed && (
                <span className="lb-memory-prior" aria-label={`Previously ${textOf(old.value)}`}>
                  <del>{textOf(old.value)}</del>
                  <span aria-hidden="true">→</span>
                </span>
              )}
              <strong>{textOf(cell.value)}</strong>
            </div>
          )
        })}
        {structured && StructuredMemory && (
          <div className="lb-structured-memory">
            <StructuredMemory state={state} />
          </div>
        )}
        {!memory.length && !structured && <span className="lb-label">Empty</span>}
      </div>
    )
  }

  Object.assign(window, { LessonBookCode, LessonBookMemory, LessonBookTranslation })
})()
