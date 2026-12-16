// Embedded by build.mjs alongside the plan. The fragment describes what is
// being reviewed, so a colleague can open the same branch of the graph.
function graph(key) {
  const [, token, view] = key.split("-")
  let lesson = Object.hasOwn(byId, token) ? byId[token] : null
  const chapter = chapters.findIndex((_, i) => view === "c" + i)
  const mode =
    chapter >= 0 ? view : lesson && ["near", "before", "after"].includes(view) ? view : ""
  if (chapter >= 0 && lesson?.chapter !== chapter) lesson = null
  if (lesson) selected = lesson.id
  const near = mode === "near"
  const url = (id, scope) =>
    "graph" + (scope || id ? "-" + (id || "") : "") + (scope ? "-" + scope : "")
  const subset = lessons.filter((l) => {
    if (chapter >= 0) return l.chapter === chapter
    if (mode === "before") return l === lesson || lesson.ancestors.includes(l.id)
    if (mode === "after") return l === lesson || l.ancestors.includes(lesson.id)
    return true
  })
  const label = (l) => l.id + " · " + l.title
  const options = lessons.map((l) => `<option value="${l.id}">${html(label(l))}</option>`).join("")
  const shortName = ["Intro", "Booleans", "Numbers", "Arrays", "Classes & lists"]
  const legend = chapters
    .map(
      (ch, i) =>
        `<button data-chapter="${i}" title="${html(ch)}" aria-label="${html(ch)}" aria-pressed="${chapter === i}"><i class="ch${i}"></i><span class="full-name">${html(ch)}</span><span class="short-name">${html(shortName[i] || ch)}</span></button>`,
    )
    .join("")
  root.innerHTML = `<div class="network">
    <div class="net-title">
      <h1>Lesson graph</h1>
      <select aria-label="Find a lesson" id="graph-pick"><option value="">Find a lesson…</option>${options}</select>
    </div>
    <div class="net-key" aria-label="Filter by chapter">
      <button data-chapter="-1" aria-pressed="${!mode}">Whole course</button>${legend}
    </div>
    <div class="net-frame">
      <div class="net-toolbar">
        <div class="net-caption" aria-live="polite"></div>
        <div class="net-scopes"></div>
      </div>
      ${
        near
          ? '<div class="net-closeup"></div>'
          : `<div class="net-controls">
        <div class="net-count"></div>
        <label><input type="checkbox" id="all-links"> All direct links</label>
        <div class="net-zoom"><button data-zoom="out" aria-label="Zoom out">−</button><button data-zoom="center" title="Fit graph to width">Fit width</button><button data-zoom="all">Fit all</button><button data-zoom="in" aria-label="Zoom in">+</button></div>
      </div>
      <div class="net-viewport" tabindex="0" role="region" aria-label="Prerequisite graph. Arrows point down to later lessons.">
        <div class="net-stage"><div class="net-sheet"></div></div>
        <div class="net-tip" hidden></div>
      </div>`
      }
    </div>
    <p class="net-note">${near ? "Each arrow represents a direct requirement between two lessons. Pick a neighboring lesson to follow the connection." : "Read downward. Lessons on the same row can be taught in either order. The simplified view hides a direct arrow when another path already connects the lessons."} ${mode === "after" ? "These lessons can also have other prerequisites. " : ""}Optional recall is excluded.</p>
  </div>`
  const box = root.querySelector(".network")
  const find = (s) => box.querySelector(s)
  const pick = find("#graph-pick")
  function toolbar() {
    pick.value = lesson?.id || ""
    find(".net-caption").innerHTML = lesson
      ? `<span class="code">${lesson.id}</span> <button data-id="${lesson.id}" title="Open lesson details">${html(lesson.title)} <span>↗</span></button>`
      : `<strong>${chapter >= 0 ? html(chapters[chapter]) : "Prerequisites"}</strong><span>${chapter >= 0 ? "Only links within this chapter" : "Select a lesson to trace its connections."}</span>`
    find(".net-scopes").innerHTML = lesson
      ? [
          ["near", "Direct"],
          ["before", "Prerequisites"],
          ["after", "Unlocks"],
        ]
          .map(
            ([k, title]) =>
              `<button data-scope="${k}" aria-pressed="${mode === k}">${title}</button>`,
          )
          .join("") +
        '<button data-scope="clear" aria-label="Clear selection" title="Clear selection">×</button>'
      : '<span class="net-direction">Earlier <b>↓</b> Later</span>'
  }
  toolbar()
  function choose(id) {
    if (!id) return go(url("", chapter >= 0 ? mode : ""))
    if (near || mode === "before" || mode === "after") return go(url(id, mode))
    if (chapter >= 0 && byId[id].chapter !== chapter) return go(url(id, ""))
    selected = id
    lesson = byId[id]
    history.replaceState(null, "", "#" + url(id, mode))
    toolbar()
    highlight(id)
  }
  pick.onchange = () => {
    choose(pick.value)
    if (viewport && buttons.has(pick.value)) center(pick.value)
  }
  box.onclick = (e) => {
    const b = e.target.closest("button")
    if (!b) return
    const { chapter: c, scope, node, zoom } = b.dataset
    if (c !== undefined) {
      const keep = lesson && (c === "-1" || lesson.chapter === Number(c))
      go(url(keep ? lesson.id : "", c === "-1" ? "" : "c" + c))
    } else if (scope === "clear") go(url("", chapter >= 0 ? mode : ""))
    else if (scope) go(url(lesson.id, scope === mode ? "" : scope))
    else if (node) choose(node)
    else if (zoom) scale(zoom)
  }
  box.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lesson) go(url("", chapter >= 0 ? mode : ""))
  })
  const viewport = find(".net-viewport")
  if (near) {
    // A one-hop view shows every direct link, even if the two endpoints
    // also have a longer path between them. Each column has its own scale.
    const card = (l, current = false) =>
      `<button class="net-card ch${l.chapter}" ${current ? 'data-id="' + l.id + '"' : 'data-node="' + l.id + '"'}><span class="code">${l.id}</span><span>${html(l.title)}</span>${current ? "<small>Lesson details ↗</small>" : ""}</button>`
    const column = (ids, heading) =>
      `<div class="net-column"><div class="tag">${heading} · ${ids.length}</div><div class="net-cards">${ids.length ? ids.map((k) => card(byId[k])).join("") : "<small>None</small>"}</div></div>`
    const close = find(".net-closeup")
    close.innerHTML = `<svg aria-hidden="true"></svg>${column(lesson.needs, "Requires")}<div class="net-column"><div class="tag">Selected lesson</div><div class="net-cards">${card(lesson, true)}</div></div>${column(lesson.next, "Leads to")}`
    const svg = close.querySelector("svg")
    const focus = close.querySelector("[data-id]")
    close.addEventListener("scroll", connect, true)
    function connect() {
      const bounds = close.getBoundingClientRect()
      const rect = (el) => {
        const r = el.getBoundingClientRect()
        return {
          left: r.left - bounds.left,
          right: r.right - bounds.left,
          y: r.top + r.height / 2 - bounds.top,
        }
      }
      const middle = rect(focus)
      const arrows = []
      for (const card of close.querySelectorAll("[data-node]")) {
        const before = lesson.needs.includes(card.dataset.node)
        const neighbor = rect(card)
        const column = card.parentElement.getBoundingClientRect()
        if (neighbor.y < column.top - bounds.top || neighbor.y > column.bottom - bounds.top)
          continue
        const [a, b] = before ? [neighbor, middle] : [middle, neighbor]
        const mid = (a.right + b.left) / 2
        arrows.push(
          `<path class="${before ? "up" : "down"}" d="M${a.right} ${a.y} C${mid} ${a.y} ${mid} ${b.y} ${b.left - 3} ${b.y}"/>`,
        )
      }
      svg.innerHTML = markers() + arrows.join("")
    }
    return observe(close, connect)
  }
  const stage = find(".net-stage"),
    sheet = find(".net-sheet"),
    tip = find(".net-tip")
  const all = find("#all-links")
  let model,
    factor,
    fit = "initial",
    buttons,
    paths
  function paint() {
    model = layout(subset, all.checked)
    find(".net-count").textContent =
      `${subset.length} lesson${subset.length === 1 ? "" : "s"} · ${model.links.length} of ${model.count} link${model.count === 1 ? "" : "s"}`
    sheet.style.width = model.width + "px"
    sheet.style.height = model.height + "px"
    sheet.innerHTML =
      `<svg aria-hidden="true">${markers()}${model.links.map((e) => `<path data-from="${e.from}" data-to="${e.to}" d="${e.d}"/>`).join("")}</svg>` +
      model.points
        .map(
          ({ id, x, y }) =>
            `<button data-node="${id}" class="net-node ch${byId[id].chapter}" data-length="${id.length}" aria-label="${html(label(byId[id]))}" style="left:${x}px;top:${y}px">${id}</button>`,
        )
        .join("")
    buttons = new Map([...sheet.querySelectorAll("button")].map((b) => [b.dataset.node, b]))
    paths = [...sheet.querySelectorAll("path[data-from]")]
    highlight(lesson?.id)
    scale(fit || "initial")
  }
  function highlight(id) {
    const l = byId[id]
    for (const [k, b] of buttons) {
      b.setAttribute("aria-pressed", k === lesson?.id)
      b.classList.toggle(
        "muted",
        !!l && k !== id && !l.ancestors.includes(k) && !byId[k].ancestors.includes(id),
      )
      b.classList.toggle("traced", k === id)
    }
    for (const line of paths) {
      const { from, to } = line.dataset
      const side = !l
        ? ""
        : l.ancestors.includes(from) && (to === id || l.ancestors.includes(to))
          ? "up"
          : byId[to].ancestors.includes(id) && (from === id || byId[from].ancestors.includes(id))
            ? "down"
            : "muted"
      line.setAttribute("class", side)
      if (side === "up" || side === "down") line.parentElement.append(line)
    }
  }
  function center(id) {
    const b = buttons.get(id)
    if (!b) return
    viewport.scrollLeft = b.offsetLeft * factor + stage.offsetLeft - viewport.clientWidth / 2
    viewport.scrollTop = b.offsetTop * factor - viewport.clientHeight / 2
  }
  function scale(action) {
    const w = viewport.clientWidth || model.width
    const widthScale = Math.min(1.25, w / model.width)
    // Open at a readable scale on phones. Both explicit fit options always
    // show the requested extent, even on very small viewports.
    fit = ["initial", "center", "all"].includes(action) ? action : null
    let next = widthScale
    if (action === "initial" && w < 580) next = Math.max(0.75, widthScale)
    if (action === "all")
      next = Math.min(widthScale, (viewport.clientHeight || model.height) / model.height)
    if (!fit) next = Math.min(2.5, Math.max(0.12, factor * (action === "in" ? 1.22 : 1 / 1.22)))
    const x = (viewport.scrollLeft + w / 2 - stage.offsetLeft) / (factor || 1)
    const y = (viewport.scrollTop + viewport.clientHeight / 2) / (factor || 1)
    factor = next
    sheet.classList.toggle("compact", factor < 0.85)
    stage.style.width = Math.floor(model.width * factor) + "px"
    stage.style.height = Math.ceil(model.height * factor) + "px"
    sheet.style.transform = "scale(" + factor + ")"
    if (fit) {
      viewport.scrollLeft = (stage.offsetWidth - w) / 2
      viewport.scrollTop = 0
      if (lesson) center(lesson.id)
    } else {
      viewport.scrollLeft = x * factor + stage.offsetLeft - w / 2
      viewport.scrollTop = y * factor - viewport.clientHeight / 2
    }
    tip.hidden = true
  }
  function inspect(e) {
    const b = e.target.closest("[data-node]")
    if (!b) return
    const l = byId[b.dataset.node]
    highlight(l.id)
    const r = b.getBoundingClientRect(),
      frame = viewport.getBoundingClientRect()
    tip.textContent = label(l)
    tip.hidden = false
    const x = Math.max(
      6,
      Math.min(
        r.left + r.width / 2 - frame.left - tip.offsetWidth / 2,
        viewport.clientWidth - tip.offsetWidth - 6,
      ),
    )
    tip.style.left = viewport.scrollLeft + x + "px"
    tip.style.top =
      viewport.scrollTop +
      (r.top - frame.top > tip.offsetHeight + 14
        ? r.top - frame.top - tip.offsetHeight - 8
        : r.bottom - frame.top + 8) +
      "px"
  }
  function restore() {
    tip.hidden = true
    highlight(lesson?.id)
  }
  sheet.onmouseover = sheet.onfocusin = inspect
  sheet.onmouseout = sheet.onfocusout = restore
  viewport.onscroll = () => {
    tip.hidden = true
  }
  // Touch uses native scrolling. Mouse users can also drag empty paper.
  let drag
  viewport.onpointerdown = (e) => {
    if (e.pointerType !== "mouse" || e.button || e.target.closest("button")) return
    drag = { x: e.clientX + viewport.scrollLeft, y: e.clientY + viewport.scrollTop }
    viewport.setPointerCapture(e.pointerId)
  }
  viewport.onpointermove = (e) => {
    if (!drag) return
    viewport.scrollLeft = drag.x - e.clientX
    viewport.scrollTop = drag.y - e.clientY
  }
  viewport.onlostpointercapture = () => {
    drag = null
  }
  all.onchange = paint
  paint()
  return observe(viewport, () => {
    if (fit) scale(fit)
  })

  function observe(el, draw) {
    draw()
    if (!window.ResizeObserver) return
    const observer = new ResizeObserver(draw)
    observer.observe(el)
    return () => observer.disconnect()
  }
  function markers() {
    return (
      "<defs>" +
      ["line", "up", "down"]
        .map(
          (name) =>
            `<marker id="arrow-${name}" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto" markerUnits="userSpaceOnUse"><path fill="var(--${name})" d="M0 0L7 3.5L0 7Z"/></marker>`,
        )
        .join("") +
      "</defs>"
    )
  }
}
