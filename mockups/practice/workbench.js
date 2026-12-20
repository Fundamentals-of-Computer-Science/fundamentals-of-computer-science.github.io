// A filter changes the view. Only an explicit selection changes the shared pool.
function defaultFilters() {
  return {
    chapter: 0,
    section: "",
    type: "",
    topic: "",
    kind: "",
    state: "",
    tools: [],
    toolMode: "fits",
  }
}
let previousBrowse,
  checkedVersions,
  searchGrouping = false,
  indexed,
  typeOfTopic,
  visibleBank = [],
  batches,
  groupBy = "type"
const expanded = new Set()
const groupModes = {
  type: "Problem type",
  section: "Book section",
  topic: "Topic",
  list: "Flat list",
}
const kinds = { leaf: "Single topic", composite: "Combined topics", variant: "Alternate versions" }
const states = {
  ready: "Due for review",
  new: "New topics",
  unseen: "Untried problems",
  revisit: "Saved to revisit",
  selected: "Selected only",
}
const normalizeText = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9_#+.%?&|\[\]]+/g, " ")
    .trim()
function indexBank() {
  typeOfTopic = Object.fromEntries(
    T.branches.flatMap((b, j) => b.leaves.map((l) => [l.code, String(j)])),
  )
  indexed = P.filter((p) => !p.removed)
    .map((p) => {
      const section = sec(p),
        types = uniq(p.plans.map((c) => typeOfTopic[c]))
      const text = normalizeText(
        [
          p.id,
          p.name,
          p.name.replace(/([a-z])([A-Z])/g, "$1 $2"),
          signature(p),
          names(p),
          p.examples,
          ...(p.exercise
            ? [
                p.exercise.tag,
                p.exercise.statement,
                ...(p.exercise.given || []),
                ...(p.exercise.constraints || []),
              ]
            : p.statement.map((s) => s.text)),
          ...p.plans.flatMap((c) => [
            secLabel(leaves[c].section),
            chapterName(+leaves[c].section[0]),
          ]),
          ...types.map((t) => T.branches[t].name),
          ...p.pins.flat().map((t) => features.find((f) => f[0] === t)?.[1]),
          p.variant,
          ...p.refs.map((t) => T.csharpRefs[t]?.label),
        ].join(" "),
      )
      return { p, text, section, types }
    })
    .sort((a, b) => a.p.name.localeCompare(b.p.name) || a.p.index - b.p.index)
}
const chapterFits = (chapter, num) => !chapter || +num[0] === (chapter === "intro" ? 0 : chapter)
function matches(f = filter) {
  const terms = normalizeText(query).split(/\s+/).filter(Boolean)
  const saved = f.state === "revisit" ? new Set(revisitQueue()) : null
  const picked = f.state === "selected" ? new Set(selected) : null
  const day = planner.today()
  return indexed
    .filter(({ p, section, types, text }) => {
      if (
        !chapterFits(f.chapter, section) ||
        (f.section && section !== f.section) ||
        (f.type && !types.includes(f.type)) ||
        (f.topic && !p.plans.includes(f.topic))
      )
        return false
      if (f.kind && (f.kind === "variant" ? !p.isVariant : p.kind !== f.kind)) return false
      if (
        f.tools.length &&
        (f.toolMode === "required"
          ? !p.pins.flat().some((k) => f.tools.includes(k))
          : !eligible(p, f.tools))
      )
        return false
      if (
        (saved && !saved.has(p)) ||
        (picked && !picked.has(p)) ||
        (f.state === "unseen" && variants(p.base).some((v) => learning.seen[v.index]))
      )
        return false
      if (
        ["new", "ready"].includes(f.state) &&
        !p.plans.some((c) => planner.status(learning.prog, c, day) === f.state)
      )
        return false
      return terms.every((t) => text.includes(t))
    })
    .map((row) => row.p)
}
function optionList(choices, value) {
  return Object.entries(choices)
    .map(
      ([k, v]) => `<option value="${esc(k)}" ${value === k ? "selected" : ""}>${esc(v)}</option>`,
    )
    .join("")
}
function facets(f = filter) {
  return {
    section: [
      "Book section",
      Object.fromEntries(
        sections.filter((s) => chapterFits(f.chapter, s.num)).map((s) => [s.num, secLabel(s.num)]),
      ),
    ],
    type: ["Problem type", Object.fromEntries(T.branches.map((b, j) => [j, b.name]))],
    topic: [
      "Topic",
      Object.fromEntries(
        topics.map((c) => [c, leaves[c].name]).sort((a, b) => a[1].localeCompare(b[1])),
      ),
    ],
    kind: ["Format", kinds],
    state: ["Progress", states],
  }
}
function bankFilters() {
  return `<div class="facets">${Object.entries(facets(draft))
    .map(
      ([k, [label, options]]) =>
        `<label>${label}<select data-filter="${k}"><option value="">Any</option>${optionList(options, draft[k])}</select></label>`,
    )
    .join("")}</div>
    <label class="feature-mode">C# features<select data-filter="toolMode">${optionList({ fits: "Can use", required: "Requires" }, draft.toolMode)}</select></label>
    ${featuresUI()}
    <p class="dim">${draft.toolMode === "required" ? "Show versions with a restriction naming a selected feature." : "Show problems where a selected feature can help and the selection meets any restrictions."}</p>`
}
function filterChips() {
  const fields = Object.entries(facets())
    .filter(([k]) => filter[k])
    .map(([k, [, options]]) => [k, options[filter[k]]])
  for (const tool of filter.tools)
    fields.push([
      "tool-" + tool,
      (filter.toolMode === "required" ? "Requires " : "") + features.find((f) => f[0] === tool)[1],
    ])
  return fields
}
function browse() {
  const fields = filterChips()
  return `<section class="workspace split">
  <div class="catalog">${site?.bankTitle() ?? "<h1>Problem bank</h1>"}
  <div class="searchline"><label>${icon("search", 21)}<input id="search" type="search" value="${esc(query)}" placeholder="Search problems…" aria-label="Search problems"></label>
  ${btn("filters", icon("filter") + "Filters" + (fields.length ? " (" + fields.length + ")" : ""), "secondary")}</div>
  <div class="tabs">${[[0, "All"], ...chapterNumbers.map((n) => [n || "intro", chapterName(n)])].map(([j, name]) => btn("chapter:" + j, name, "chip", `aria-pressed="${filter.chapter === j}"`)).join("")}</div>
  ${fields.length ? `<div class="applied">${fields.map(([k, v]) => btn("unfilter:" + k, esc(v) + icon("close", 14), "chip on", aria("Remove " + v + " filter"))).join("")}${btn("clear", "Clear filters", "link")}</div>` : ""}
  <div id="list">${results()}</div></div>
  <aside class="desktop card"><div class="traytop"><h2>Your stack</h2>${readingGhost()}</div>${trayBody()}</aside>
  <div class="phonebar">${btn("tray", readingGhost() + "<span>Stack (" + maxCount() + ")</span>", "secondary")}${startButton(true)}</div></section>`
}
function countChecked(batch) {
  return sizeOf(batch.filter((p) => checkedVersions.has(p)))
}
function selectionBox(key, batch, label) {
  batches.set(key, batch)
  const n = countChecked(batch),
    size = sizeOf(batch)
  return `<input type="checkbox" data-batch="${key}" ${aria(label)} ${n === size ? "checked" : n ? "data-partial" : ""}>`
}
function groupInfo(p) {
  const c = p.plans[0]
  if (groupBy === "section")
    return [sec(p), secLabel(sec(p)), T.sections.findIndex((s) => s.num === sec(p))]
  if (groupBy === "topic") return [c, leaves[c].name, topics.indexOf(c)]
  const id = typeOfTopic[c]
  return [id, T.branches[id].name, +id]
}
function bankRows(batch) {
  const groupsByBase = new Map()
  for (const p of batch) {
    if (!groupsByBase.has(p.base)) groupsByBase.set(p.base, [])
    groupsByBase.get(p.base).push(p)
  }
  const picked = new Set(selected)
  return [...groupsByBase.values()]
    .map((options) => {
      const included = options.filter((p) => picked.has(p))
      const p = included[0] || options[0]
      const detail =
        options.length > 1 && included.length !== 1
          ? " · " + options.length + " versions"
          : variantLabel(p)
      const due = p.plans.some((c) => planner.status(learning.prog, c) === "ready")
      return `<li><label class="bank-check">${selectionBox("p" + p.index, options, p.name + variantLabel(p))}</label>
    ${btn(
      "preview:" + p.index,
      `<span class="problemname"><strong>${nameOf(p)}</strong><small>${esc(names(p))}${detail}</small></span>
      <span class="sectionNum">${due ? '<span class="due">Due</span> ' : ""}${sec(p)}</span>${icon("right", 16)}`,
      "problemrow",
      aria("Preview " + p.name),
    )}</li>`
    })
    .join("")
}
function grouped(batch, mode) {
  if (mode === "list") return `<ul class="bankrows flat">${bankRows(batch)}</ul>`
  const sections = new Map()
  for (const p of batch) {
    const [id, name, rank] = groupInfo(p)
    if (!sections.has(id)) sections.set(id, { id: groupBy + "-" + id, name, rank, items: [] })
    sections.get(id).items.push(p)
  }
  return [...sections.values()]
    .sort((a, b) => a.rank - b.rank)
    .map(({ id, name, items }) => {
      const n = countChecked(items),
        total = sizeOf(items)
      const sample = uniq(
        items.map((p) => (groupBy === "topic" || query.trim() ? p.name : leaves[p.plans[0]].name)),
      )
      const hint = sample.slice(0, 3).join(" · ") + (sample.length > 3 ? " …" : "")
      const open = expanded.has(id)
      return `<div class="bankgroup">
      <label class="bank-check">${selectionBox(id, items, "All " + total + " in " + name)}</label>
      <details data-group="${id}" ${open ? "open" : ""}><summary>
      <span class="groupname">${esc(name)}<small>${esc(hint)}</small></span>
      <span class="tally ${n ? "active" : ""}" title="${n} of ${total} selected">${n} / ${total}</span>${icon("right", 17)}</summary>
      <ul class="bankrows">${open ? bankRows(items) : ""}</ul></details></div>`
    })
    .join("")
}
function results() {
  checkedVersions = new Set(selected)
  visibleBank = matches()
  batches = new Map()
  const n = sizeOf(visibleBank)
  if (!n)
    return `<div class="empty"><h3>No matching problems</h3>${btn("clear", "Clear search and filters", "link")}</div>`
  const mode = query.trim() && n <= 12 && !searchGrouping ? "list" : groupBy
  const canNarrow =
    selected.length &&
    (query.trim() || filter.chapter || filterChips().length) &&
    (selected.length !== visibleBank.length ||
      countChecked(visibleBank) !== n ||
      visibleBank.some((p) => !selected.includes(p)))
  return `<div class="bank-tools">
    <label class="match-all">${selectionBox("all", visibleBank, "Select all " + n + " matches")}<span role="status"><span class="select-verb">Select </span>all ${n}</span></label>
    ${canNarrow ? btn("only", "Use only these", "link", aria("Use only these " + n + " matches")) : ""}
    <label class="sort"><span>Group by</span><select aria-label="Group by" id="group-mode">${optionList(groupModes, mode)}</select></label>
    </div><div class="bankbox">${grouped(visibleBank, mode)}</div>`
}
function trayBody() {
  const count = maxCount()
  return `<div class="traybody">
    <div class="row pool-actions">${count ? btn("selected", count + " selected", "link", `aria-pressed="${filter.state === "selected"}" title="Show problems in your stack"`) : "<span>0 selected</span>"}
    ${!count && !linked ? btn("quickPool", "Use Quick start", "link") : ""}${undoSelection ? btn("undo", icon("reset", 14) + "Undo", "link") : ""}${count ? btn("clearPool", "Clear", "link") : ""}</div>
    ${
      count
        ? `<div class="row quantity"><b>Start with</b>${stepper(true)}${btn("allCount", "All", "chip", `aria-pressed="${tray.length === count}"`)}</div>
    <div class="row orderline"><b>Practice order</b>${btn("ordering", "How it works", "link")}</div>
    <ol class="tray">${tray.map((p, j) => `<li><span class="idx">${String(j + 1).padStart(2, "0")}</span>${btn("preview:" + p.index, nameOf(p) + (p.variant ? "<small>" + esc(version(p)) + "</small>" : ""), "chosen")}${ib("remove:" + p.index, "close", "Remove " + p.name + " from stack")}</li>`).join("")}</ol>
    <p class="pool-note">${tray.length < count ? "Ratings can add follow-ups from your stack." : "Every selected problem, once."}</p>`
        : '<p class="pool-empty">Check a group or open it to pick individual problems.</p>'
    }
    ${startButton()}<div class="under">${shareButton()}</div></div>`
}
function syncBank() {
  document.querySelectorAll("[data-partial]").forEach((el) => (el.indeterminate = true))
}
// Let a student check their pool and return to the same place in a long list.
function inspectSelection() {
  closeModal()
  let y = 0
  if (filter.state === "selected") {
    if (previousBrowse) {
      ;({ filter, query, groupBy, searchGrouping, y } = previousBrowse)
      previousBrowse = null
    } else filter.state = ""
  } else {
    previousBrowse = { filter, query, groupBy, searchGrouping, y: window.scrollY }
    filter = { ...defaultFilters(), state: "selected" }
    query = ""
    searchGrouping = false
    groupBy = "list"
  }
  render()
  window.scrollTo(0, y)
  restore("selected")
}
function revealCatalog() {
  const catalog = $(".catalog")
  if (catalog.getBoundingClientRect().top < 0) catalog.scrollIntoView({ block: "start" })
}
function updateList() {
  $("#list").innerHTML = results()
  syncBank()
}
function setPicks(next) {
  undoSelection = { selected, config, manual, requested, linked }
  linked = true
  selected = uniq(next)
  manual = true
  config = {
    through: selected.map(sec).sort().at(-1) || config.through,
    topics: uniq(selected.flatMap((p) => p.plans)),
    tools: [],
    mixed: true,
  }
  replan()
}
function remove(p) {
  setPicks(selected.filter((q) => q.base !== p.base))
}
function selectBatch(el) {
  const key = el.dataset.batch,
    batch = batches.get(key)
  const old = maxCount()
  const bases = new Set(batch.map((p) => p.base))
  const keep = selected.filter((p) => !bases.has(p.base))
  if (el.checked) {
    // Keep explicit version choices when adding the remainder of a partial group.
    const checked = new Set(selected)
    const retained = new Set(batch.filter((p) => checked.has(p)).map((p) => p.base))
    setPicks([...keep, ...batch.filter((p) => !retained.has(p.base) || checked.has(p))])
  } else setPicks(keep)
  render(false, maxCount() > old)
  document.querySelector(`[data-batch="${key}"]`)?.focus({ preventScroll: true })
}
document.addEventListener(
  "toggle",
  (e) => {
    const el = e.target,
      key = el.dataset?.group
    if (!key || !el.isConnected) return
    if (el.open) {
      expanded.add(key)
      const list = el.querySelector("ul")
      if (!list.children.length) list.innerHTML = bankRows(batches.get(key))
    } else expanded.delete(key)
  },
  true,
)
document.addEventListener("change", (e) => {
  const el = e.target
  if (el.dataset.batch) selectBatch(el)
  if (el.id === "group-mode") {
    searchGrouping = true
    groupBy = el.value
    updateList()
    $("#group-mode").focus({ preventScroll: true })
  }
  if (el.dataset.filter) {
    draft[el.dataset.filter] = el.value
    $(".dfoot").innerHTML = settingsFooter()
    if (el.dataset.filter === "toolMode") {
      refreshModal()
      dialog.querySelector('[data-filter="toolMode"]').focus()
    }
  }
  if (el.hasAttribute("data-limit")) el.value = tray.length
})
document.addEventListener("input", (e) => {
  const el = e.target
  if (!el.hasAttribute("data-limit") || !el.value) return
  requested = Math.min(maxCount(), Math.max(1, Math.trunc(+el.value)))
  replan()
  // Keep the numeric input mounted while the user edits a multi-digit count.
  const template = document.createElement("template")
  template.innerHTML = trayBody()
  for (const body of document.querySelectorAll(".traybody")) {
    for (const selector of ["ol", ".pool-note", ".quantity button"]) {
      const fresh = template.content.querySelectorAll(selector)
      body
        .querySelectorAll(selector)
        .forEach((item, j) => item.replaceWith(fresh[j].cloneNode(true)))
    }
    const input = body.querySelector("[data-limit]")
    if (input !== el) input.value = tray.length
  }
  document
    .querySelectorAll('[data-do="start"]')
    .forEach((b) => (b.outerHTML = startButton(!!b.closest(".phonebar"))))
})
