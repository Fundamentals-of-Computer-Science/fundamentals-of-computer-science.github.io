/* Updated evaluation-stepper presentation from the supplied 2026-10-07 handoff.
 * Active beta only; load after concept-lesson-kit.jsx and with lesson-book theme/book CSS.
 * Uses existing evalDetail payloads and the shared atomic reveal/validation functions.
 */
;(() => {
  const EV_KW = new Set([
    "bool",
    "double",
    "int",
    "string",
    "char",
    "if",
    "else",
    "return",
    "new",
    "static",
    "void",
    "var",
  ])
  const EV_VAL = /^(true|false|null|\d+(\.\d+)?[fmdFMD]?|"[^"]*"|'[^']*')$/

  // The lesson kit remains the sole authority for timing and payload validation.
  const evBuild = window.funcsBuildAtomicEvaluationDetail
  const evValidate = window.funcsValidateStackedEvaluationDetail

  /* ---- layout in ch units, computed over ALL levels so nothing moves when revealed ---- */
  const evTxt = (s) => (typeof s === "string" ? s : s?.expression || "")
  const evMid = (x, t, sp) => {
    const [a, b] = sp || [0, t.length]
    return x + (a + b) / 2
  }
  function evLayout(d) {
    const PAD = 2.5,
      AW = 3
    let x = 2
    const out = d.blocks.map((block) => {
      const slots = block.slots || d.stackSlots || d.slots || []
      const sp = []
      slots.forEach((s, i) => {
        sp[i] =
          i === 0
            ? x
            : evMid(sp[i - 1], evTxt(slots[i - 1]), slots[i - 1]?.evalSpan || slots[i - 1]?.span) -
              evTxt(s).length / 2
      })
      let lo = x,
        hi = x
      const grow = (a, b) => {
        lo = Math.min(lo, a)
        hi = Math.max(hi, b)
      }
      slots.forEach((s, i) => {
        const t = evTxt(s),
          q = s?.evalSpan || s?.span
        grow(sp[i], sp[i] + t.length)
        if (q) grow(sp[i] + q[0], sp[i] + q[1])
      })
      const pos = []
      block.levels.forEach((lv, i) => {
        const t = lv.expression || ""
        if (lv.slot != null && sp[lv.slot] != null) {
          const st = evTxt(slots[lv.slot])
          pos[i] = lv.slotAlign === "start" ? sp[lv.slot] : sp[lv.slot] + (st.length - t.length) / 2
        } else if (i === 0) pos[i] = x
        else {
          const p = block.levels[i - 1]
          pos[i] = evMid(pos[i - 1], p.expression || "", p.evalSpan || p.span) - t.length / 2
        }
        grow(pos[i], pos[i] + t.length)
        const slot = lv.slot != null ? slots[lv.slot] : null
        const inherit =
          slot && lv.inheritSlotLine !== false && !lv.evalSpan && !lv.span && t === evTxt(slot)
        const q = lv.evalSpan || lv.span || (inherit ? slot.evalSpan || slot.span : null)
        if (q) {
          grow(pos[i] + q[0], pos[i] + q[1])
          const label = lv.label ?? (inherit ? slot.label : null)
          // Reserve a conservative monospace bound for the left-hand label.
          if (label) grow(pos[i] + q[0] - String(label).length - 1.5, pos[i] + q[1])
        }
        if (lv.strike?.span) grow(pos[i] + lv.strike.span[0], pos[i] + lv.strike.span[1])
      })
      const shift = lo < x ? x - lo : 0,
        right = hi + shift
      const res = { pos: pos.map((p) => p + shift), slots, right }
      if (block.arrowAfter) {
        res.arrowX = right + PAD
        x = right + PAD + AW + PAD
      } else x = right + PAD
      return res
    })
    return { blocks: out, width: x }
  }

  /* per reveal index: kind + which block it belongs to (for grouped progress) */
  function evKinds(a) {
    const k = [{ kind: "start", g: 0 }]
    a.blocks.forEach((b, bi) => {
      b.levels.forEach((lv, li) => {
        if (li >= (b.baseLevelCount ?? 1)) k[lv.showAt] = { kind: "eval", g: bi }
      })
      if (b.arrowAfter) k[b.arrowAfter.showAt] = { kind: "subst", g: bi + 1 }
    })
    return k
  }

  function EvTokens({ text }) {
    const parts = text.split(/(\s+|[(){};,=+\-*/<>!?:%&|]+)/).filter(Boolean)
    return parts.map((t, i) => {
      let c = "var(--text)"
      if (EV_KW.has(t)) c = "var(--tok-kw)"
      else if (EV_VAL.test(t)) c = "var(--cyan)"
      else if (/^[A-Za-z_]\w*$/.test(t) && /^\s*\(/.test(parts[i + 1] || "")) c = "var(--tok-call)"
      else if (!/^[A-Za-z_]\w*$/.test(t)) c = "var(--mute)"
      return (
        <span key={i} style={{ color: c }}>
          {t}
        </span>
      )
    })
  }
  const evNote = (s) =>
    String(s)
      .split(/(`[^`]+`)/)
      .map((p, i) =>
        p[0] === "`" ? (
          <code
            key={i}
            style={{
              fontFamily: "'JetBrains Mono',monospace",
              fontSize: ".88em",
              color: "var(--cyan)",
              background: "var(--hover-6)",
              padding: "1px 5px",
              borderRadius: 4,
            }}
          >
            {p.slice(1, -1)}
          </code>
        ) : (
          p
        ),
      )

  const EV_G = 2.5,
    EV_TH = 1.4,
    EV_PT = 1.5
  function EvStage({ a, lay, sub, acc, maxLv }) {
    const top = (i) => EV_PT + (maxLv - 1 - i) * EV_G
    const items = []
    a.blocks.forEach((b, bi) => {
      if (b.showAt > sub) return
      const L = lay.blocks[bi]
      b.levels.forEach((lv, li) => {
        if (lv.showAt > sub) return
        const t = lv.expression || "",
          x = L.pos[li],
          y = top(li)
        const on = (lv.activeAt || [lv.showAt]).includes(sub)
        const slot = lv.slot != null ? L.slots[lv.slot] || null : null
        const inh =
          slot &&
          lv.inheritSlotLine !== false &&
          !lv.evalSpan &&
          !lv.span &&
          t === evTxt(slot) &&
          (slot.evalSpan || slot.span)
            ? slot
            : null
        const struck = lv.strike && lv.strike.showAt <= sub
        items.push(
          <div
            key={`t${bi}-${li}`}
            data-ev=""
            style={{
              position: "absolute",
              left: `${x}ch`,
              top: `${y}em`,
              lineHeight: `${EV_TH}em`,
              whiteSpace: "pre",
              fontWeight: on ? 600 : 400,
              color: "var(--mute)",
              animation: "evIn .28s ease both",
            }}
          >
            {on ? <EvTokens text={t}></EvTokens> : t}
          </div>,
        )
        const q = lv.evalSpan || lv.span || inh?.evalSpan || inh?.span
        const lineShow = lv.lineShowAt ?? inh?.lineShowAt ?? lv.showAt
        if (q && lineShow <= sub) {
          const lOn = (lv.lineActiveAt || inh?.lineActiveAt || lv.activeAt || [lineShow]).includes(
            sub,
          )
          const label = lv.label ?? inh?.label
          items.push(
            <div
              key={`b${bi}-${li}`}
              data-ev=""
              style={{
                position: "absolute",
                left: `${x + q[0]}ch`,
                width: `${q[1] - q[0]}ch`,
                top: `${y - (EV_G - EV_TH) / 2}em`,
                height: 0,
                animation: "evIn .28s ease both",
              }}
            >
              <div
                style={{
                  height: lOn ? 2.5 : 1.5,
                  marginTop: lOn ? -1.25 : -0.75,
                  borderRadius: 2,
                  background: lOn ? acc : "var(--dim)",
                }}
              ></div>
              {label && (
                <span
                  style={{
                    position: "absolute",
                    right: "calc(100% + 8px)",
                    top: -8,
                    fontFamily: "'Instrument Sans',sans-serif",
                    fontSize: 11,
                    fontStyle: "italic",
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    color: lOn ? acc : "var(--dim)",
                  }}
                >
                  {label}
                </span>
              )}
            </div>,
          )
        }
        if (struck) {
          const s = lv.strike.span || [0, t.length],
            sOn = (lv.strike.activeAt || []).includes(sub)
          items.push(
            <div
              key={`s${bi}-${li}`}
              style={{
                position: "absolute",
                left: `${x + s[0] - 0.15}ch`,
                width: `${s[1] - s[0] + 0.3}ch`,
                top: `${y + EV_TH / 2}em`,
                height: sOn ? 2.5 : 1.5,
                marginTop: sOn ? -1.25 : -0.75,
                borderRadius: 2,
                background: sOn ? "var(--amber)" : "var(--dim)",
                transformOrigin: "left",
                animation: "evStrike .3s ease both",
              }}
            ></div>,
          )
        }
      })
      const ar = b.arrowAfter
      if (ar && ar.showAt <= sub) {
        const on = (ar.activeAt || []).includes(sub),
          y = top(ar.level ?? 0)
        items.push(
          <div
            key={`a${bi}`}
            data-ev=""
            style={{
              position: "absolute",
              left: `${L.arrowX}ch`,
              width: "3ch",
              top: `${y - 1.1}em`,
              height: `${EV_TH + 1.1}em`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-end",
              color: on ? acc : "var(--dim)",
              animation: "evIn .28s ease both",
            }}
          >
            <span
              style={{
                fontFamily: "'Instrument Sans',sans-serif",
                fontSize: 11,
                fontStyle: "italic",
                lineHeight: 1,
              }}
            >
              {ar.label || "subst."}
            </span>
            <span style={{ fontSize: "1.3em", lineHeight: `${EV_TH / 1.3}em`, fontWeight: 700 }}>
              →
            </span>
          </div>,
        )
      }
    })
    return (
      <div
        style={{
          position: "relative",
          width: `${lay.width}ch`,
          minWidth: "100%",
          height: `${top(0) + EV_TH + 1.1}em`,
        }}
      >
        {items}
      </div>
    )
  }

  function EvalStepper({ detail, mobile, acc = "var(--lime)", start = 0 }) {
    const [phone, setPhone] = React.useState(() =>
      Boolean(window.matchMedia?.("(max-width: 760px)").matches),
    )
    React.useEffect(() => {
      const media = window.matchMedia?.("(max-width: 760px)")
      if (!media) return undefined
      const update = () => setPhone(media.matches)
      update()
      media.addEventListener("change", update)
      return () => media.removeEventListener("change", update)
    }, [])
    mobile = mobile ?? phone
    const a = React.useMemo(() => evBuild(detail), [detail])
    const v = React.useMemo(() => evValidate(detail), [detail])
    const lay = React.useMemo(() => (v.valid ? evLayout(a) : null), [a, v.valid])
    const kinds = React.useMemo(() => (v.valid ? evKinds(a) : []), [a, v.valid])
    const max = Math.max(0, a.revealCount - 1)
    const clamp = (n) => Math.max(0, Math.min(max, Math.trunc(Number(n)) || 0))
    const [storedSub, setSub] = React.useState(() => clamp(start))
    // A new detail can render before its reset effect runs. Keep that render
    // within the new payload's bounds when it has fewer reveal states.
    const sub = clamp(storedSub)
    const sc = React.useRef(null),
      progress = React.useRef(null)
    React.useEffect(() => setSub(clamp(start)), [detail, start, max])
    const go = (n) => setSub(clamp(n))
    React.useEffect(() => {
      const el = sc.current
      if (!el) return
      const f = window.requestAnimationFrame(() => {
        if (sub === 0) {
          el.scrollTo({ left: 0, behavior: "auto" })
          return
        }
        const z = el.getBoundingClientRect().width / el.offsetWidth || 1,
          r0 = el.getBoundingClientRect().left
        const right = Math.max(
          0,
          ...[...el.querySelectorAll("[data-ev]")].map(
            (n) => (n.getBoundingClientRect().right - r0) / z + el.scrollLeft,
          ),
        )
        el.scrollTo({
          left: Math.max(0, right + 8 - el.clientWidth),
          behavior:
            sub === 0 || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
        })
      })
      return () => window.cancelAnimationFrame(f)
    }, [sub, lay])

    React.useEffect(() => {
      const row = progress.current,
        tick = row?.querySelector('[aria-current="step"]')
      if (!tick) return
      const left = tick.offsetLeft,
        right = left + tick.offsetWidth
      if (left < row.scrollLeft) row.scrollTo({ left, behavior: "auto" })
      else if (right > row.scrollLeft + row.clientWidth)
        row.scrollTo({ left: right - row.clientWidth, behavior: "auto" })
    }, [sub, mobile])

    if (!v.valid)
      return (
        <div
          style={{
            border: "1.5px dashed var(--red)",
            borderRadius: 12,
            padding: 16,
            color: "var(--red)",
            fontFamily: "'JetBrains Mono',monospace",
            fontSize: 13,
            lineHeight: 1.5,
          }}
        >
          evalDetail breaks the vertical stepping rule: {v.missing.join(" · ")}
        </div>
      )

    const maxLv = Math.max(...a.blocks.map((b) => b.levels.length))
    const k = kinds[sub],
      nk = kinds[sub + 1],
      end = sub === max
    const kindLabel = end
      ? "Value"
      : { start: "Start", eval: "Evaluate ↑", subst: "Substitute →" }[k.kind]
    const nextLabel = end ? "↺ Start over" : nk.kind === "eval" ? "Evaluate ↑" : "Substitute →"
    const groups = []
    kinds.forEach((x, i) => (groups[x.g] = groups[x.g] || []).push(i))
    const mono = "'JetBrains Mono',monospace"
    const label = {
      fontFamily: mono,
      fontSize: mobile ? 11 : 11.5,
      letterSpacing: ".12em",
      textTransform: "uppercase",
    }
    const btn = (p) => ({
      height: mobile ? 48 : 52,
      borderRadius: 10,
      cursor: "pointer",
      fontFamily: mono,
      fontSize: mobile ? 14 : 15,
      fontWeight: 600,
      border: `1.5px solid ${p ? acc : "var(--line)"}`,
      background: p ? acc : "transparent",
      color: p ? "var(--bg)" : "var(--text)",
      padding: "0 18px",
      whiteSpace: "nowrap",
    })
    const onKey = (e) => {
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.target?.closest?.("input,textarea,select,[contenteditable]")
      )
        return
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault()
        e.stopPropagation()
        go(sub + (e.key === "ArrowRight" ? 1 : -1))
      }
    }

    return (
      <div
        className="ev-root"
        role="group"
        aria-label={`Evaluation: ${detail.title}`}
        tabIndex={0}
        onKeyDown={onKey}
        style={{
          "--ev-acc": acc,
          background: "var(--panel)",
          border: "1px solid var(--line)",
          borderRadius: 14,
          color: "var(--text)",
          fontFamily: "'Instrument Sans',sans-serif",
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        <div
          style={{
            padding: mobile ? "14px 16px" : "18px 24px",
            borderBottom: "1px solid var(--line)",
            display: "flex",
            flexWrap: "wrap",
            gap: mobile ? 8 : 16,
            alignItems: "baseline",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
            <span style={{ ...label, color: acc }}>Evaluate</span>
            <span
              style={{
                fontSize: mobile ? 17 : 19,
                fontWeight: 600,
                letterSpacing: "-.01em",
                textWrap: "pretty",
              }}
            >
              {detail.title}
            </span>
          </div>
          <span
            style={{
              display: "inline-flex",
              gap: 10,
              alignItems: "baseline",
              minWidth: 0,
              maxWidth: "100%",
            }}
          >
            <span style={{ ...label, fontSize: 10.5, color: "var(--dim)" }}>from</span>
            <code
              style={{
                fontFamily: mono,
                fontSize: mobile ? 13 : 14,
                minWidth: 0,
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
              }}
            >
              <EvTokens text={detail.sourceLine}></EvTokens>
            </code>
          </span>
        </div>
        <div
          style={{
            padding: mobile ? 12 : 20,
            display: "flex",
            flexDirection: "column",
            gap: mobile ? 14 : 18,
          }}
        >
          <div
            ref={sc}
            className="ev-stage-scroll"
            role="region"
            aria-label="Evaluation diagram: results stack upward; substitutions continue to the right"
            style={{
              overflowX: "auto",
              overflowY: "hidden",
              borderRadius: 10,
              border: "1px solid var(--line)",
              background: "var(--bg)",
              backgroundImage: "radial-gradient(var(--line) 1px, transparent 1.3px)",
              backgroundSize: "18px 18px",
              fontFamily: mono,
              fontSize: mobile ? 14 : 17,
              scrollbarWidth: "thin",
              scrollbarColor: "var(--dim) transparent",
            }}
          >
            <EvStage a={a} lay={lay} sub={sub} acc={acc} maxLv={maxLv}></EvStage>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              minHeight: mobile ? 88 : 84,
            }}
          >
            <div
              style={{
                ...label,
                display: "flex",
                justifyContent: "space-between",
                color: end ? "var(--cyan)" : acc,
              }}
            >
              <span>{kindLabel}</span>
              <span style={{ color: "var(--dim)" }}>
                {sub + 1} / {max + 1}
              </span>
            </div>
            <div
              key={sub}
              aria-live="polite"
              aria-atomic="true"
              style={{
                fontSize: mobile ? 16.5 : 19,
                lineHeight: 1.45,
                textWrap: "pretty",
                animation: "evIn .28s ease both",
              }}
            >
              {evNote(detail.steps[sub]?.note ?? "")}
            </div>
          </div>
          <div className="ev-progress" ref={progress} role="group" aria-label="Evaluation steps">
            <div className="ev-progress-track">
              {groups.map((g, gi) => (
                <div className="ev-progress-group" key={gi}>
                  {g.map((i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Go to evaluation step ${i + 1}`}
                      aria-current={i === sub ? "step" : undefined}
                      onClick={() => go(i)}
                    >
                      <span
                        style={{
                          height: i === sub ? 6 : 4,
                          background: i === sub ? acc : i < sub ? "var(--mute)" : "var(--line)",
                        }}
                      ></span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="ev-actions">
            <button
              type="button"
              aria-label="Previous evaluation step"
              disabled={sub === 0}
              onClick={() => go(sub - 1)}
              style={{
                ...btn(false),
                width: mobile ? 48 : 52,
                padding: 0,
                opacity: sub === 0 ? 0.35 : 1,
                cursor: sub === 0 ? "default" : "pointer",
              }}
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => (end ? go(0) : go(sub + 1))}
              style={{ ...btn(true), minWidth: mobile ? 0 : 168 }}
            >
              {nextLabel}
            </button>
          </div>
        </div>
      </div>
    )
  }

  function LessonBookEvaluation(props) {
    return <EvalStepper {...props}></EvalStepper>
  }
  Object.assign(window, {
    EvalStepper,
    LessonBookEvaluation,
    evBuild,
    evValidate,
    evLayout,
    evKinds,
  })
})()
