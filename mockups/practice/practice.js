const $ = (s) => document.querySelector(s),
  dialog = $("dialog"),
  baseURL = "https://fundamentals-of-computer-science.github.io"
const esc = (x) =>
  String(x)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
const rich = (x) => esc(x).replace(/`([^`]+)`/g, "<code>$1</code>")
const btn = (action, text, cls = "", attrs = "") =>
  `<button type="button" data-do="${action}" class="${cls}" ${attrs}>${text}</button>`
const aria = (s) => `aria-label="${esc(s)}" title="${esc(s)}"`
const ib = (act, img, name, extra = "") => btn(act, icon(img), "icon " + extra, aria(name))
const plural = (n, unit = "problem") => n + " " + unit + (n === 1 ? "" : "s")
const uniq = (a) => [...new Set(a)]
const site = window.betaSite
const storageKey = site ? "funcs.beta-study." : "funcs.route-study."
const read = (k, d) => {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey + k))
    if (value == null) return d
    return site ? site.readProgress(k, value) : value
  } catch {
    return d
  }
}
function save(k, d) {
  try {
    localStorage.setItem(storageKey + k, JSON.stringify(site ? site.storeProgress(k, d) : d))
    return true
  } catch {
    return false
  }
}
const chapters = ["All", "Booleans", "Numbers", "Arrays", "Objects & lists"]
const chapterNumbers = site ? [0, 1, 2, 3, 4] : [1, 2, 3, 4]
const chapterName = (n) => (n === 0 ? "Console" : chapters[n])
let P, T, signatures, features, leaves, topics, sections, order, groups
const initial = () => ({
  through: site?.firstSection || "3.3",
  topics: null,
  tools: [],
  mixed: true,
})
// Checking a later problem in the bank must not advance the course cutoff.
let config = initial(),
  courseThrough = config.through,
  filter = defaultFilters(),
  query = "",
  planner,
  learning,
  requested = 4,
  selected = [],
  undoSelection,
  sessionPool = [],
  extraCount = 0,
  note = "",
  originScreen = "home",
  sessionWorld = "meadow",
  dark = site?.dark() ?? read("dark", false),
  screen = "home",
  modal = "",
  draft,
  historyLog = read("progress", []),
  tray = [],
  linked = false,
  manual = false,
  session = [],
  i = 0,
  answers = [],
  stage = "",
  result = "",
  retry = false,
  preview,
  timeout,
  previousFocus,
  shareCode = "",
  incoming
const pages = site?.pages || { home: "Quick start", bank: "Workbench", progress: "Progress" }
const pageHashes = site?.hashes || {
  home: "#quick-start",
  bank: "#workbench",
  progress: "#progress",
}
const landingPage = document.documentElement.dataset.view
function locationPage() {
  if (site) return site.route(location.hash)
  return Object.keys(pageHashes).find((key) => pageHashes[key] === location.hash) || landingPage
}
const nameOf = (p) => esc(p.name)
const version = (p) =>
  p.variant
    ? p.variant === "recursion"
      ? "With recursion"
      : p.variant[0].toUpperCase() + p.variant.slice(1)
    : "Original"
const variantLabel = (p) => (p.variant ? " · " + esc(version(p)) : "")
const names = (p) => p.plans.map((c) => leaves[c].name).join(" + ")
const sec = (p) =>
  p.plans
    .map((c) => leaves[c].section)
    .sort()
    .at(-1)
const secLabel = (num) =>
  num +
  " · " +
  T.sections
    .find((s) => s.num === num)
    .name.replace("Control Flow and Advanced Array Problems", "Control flow and advanced arrays")
const covered = (cfg) => cfg.topics ?? topics.filter((c) => leaves[c].section <= cfg.through)
const eligible = (p, tools) =>
  !tools.length ||
  (p.pins.every((g) => g.some((t) => tools.includes(t))) &&
    features.some(
      ([k, , roles]) =>
        tools.includes(k) && !p.forbid?.includes(k) && roles.some((r) => p.needs.includes(r)),
    ))
const variants = (base) => groups.get(base)
// Keep all eligible versions until the scheduler chooses one per base.
function pool(cfg = config) {
  const codes = new Set(covered(cfg))
  return P.filter(
    (p) =>
      !p.removed &&
      p.plans.every((c) => codes.has(c)) &&
      (cfg.mixed || p.kind !== "composite") &&
      eligible(p, cfg.tools),
  )
}
const sizeOf = (list) => new Set(list.map((p) => p.base)).size
const maxCount = () => sizeOf(selected)
function replan() {
  tray = planner.choose(selected, requested, learning)
}
function refill(n) {
  selected = pool()
  manual = false
  undoSelection = null
  requested = n
  replan()
}
function notify(msg) {
  clearTimeout(timeout)
  $("#toast").textContent = msg
  timeout = setTimeout(() => ($("#toast").textContent = ""), 2900)
}
function render(focus = false, dropBook = false) {
  const root = document.documentElement
  root.dataset.view = screen
  root.dataset.theme = dark ? "dark" : "light"
  const doing = screen === "solve"
  const logo = '<span class="logo"><b>&gt;_</b>FunCS</span>'
  const links = Object.entries(pages)
    .map(([key, label]) => btn(key, label, "navlink", screen === key ? 'aria-current="page"' : ""))
    .join("")
  $("header").innerHTML =
    site?.header() ??
    `<div class="top">${doing ? logo : btn("home", logo, "brand")}${doing ? "" : '<nav aria-label="Main">' + links + "</nav>"}<div class="actions"><a class="book" href="${baseURL}/" target="_blank" rel="noopener">Course book ${icon("external", 15)}</a>${ib("theme", dark ? "sun" : "moon", dark ? "Light mode" : "Dark mode")}</div></div>`
  $("#main").innerHTML =
    site?.page() ??
    (screen === "solve"
      ? solve()
      : screen === "done"
        ? done()
        : screen === "progress"
          ? progress()
          : screen === "bank"
            ? browse()
            : quick())
  site?.mounted()
  if (screen === "bank") syncBank()
  syncBookPile(site?.bookCount() ?? maxCount(), dropBook)
  document.title = "FunCS · " + ($("main h1")?.textContent || site?.pageTitle() || "Practice")
  if (focus) {
    window.scrollTo(0, 0)
    $("#main").focus({ preventScroll: true })
  }
}
function quick() {
  const num = covered(config).length
  const row = (name, img, label, value) =>
    btn(
      name,
      `<span class="rowLabel">${icon(img, 21)}${label}</span><span class="value">${value}${icon("right", 17)}</span>`,
      "setting",
    )
  return `<section class="quick"><div class="card">
 <div class="hero">
  <practice-map aria-hidden="true" data-world="${practiceWorld(num, topics.length)}" data-count="${tray.length}"></practice-map>
  <div><h1>Quick practice</h1><p>Solve problems in your own C# editor.</p></div>
 </div>
 <div class="setup">
 ${row("sections", "book", config.topics ? "Latest section" : "Review through", secLabel(config.through))}
 ${row("topics", "filter", "Topics", (manual ? "Handpicked · " : num === topics.length ? "All " : "") + plural(num, "topic") + (config.tools.length ? " · " + plural(config.tools.length, "feature") : ""))}
 <div class="setting"><span class="rowLabel">${icon("stack", 21)}Problems</span>${stepper()}</div>
 ${startButton()}
 </div></div>
 <div class="under">${btn("edit", icon("stack", 16) + "Edit in Workbench", "link")}<i></i>${shareButton()}</div></section>`
}
function stepper(editable = false) {
  const n = tray.length
  return `<div class="step">${btn("less", icon("minus"), "icon", aria("One fewer problem") + (n <= 1 ? " disabled" : ""))}${editable ? `<input aria-label="Starting problem count" type="number" data-limit min="1" max="${maxCount()}" value="${n}" />` : `<output aria-live="polite">${n}</output>`}${btn("more", icon("plus"), "icon", aria("One more problem") + (n >= maxCount() ? " disabled" : ""))}</div>`
}
function startButton(compact = false) {
  if (!tray.length && screen === "home")
    return btn("setup", "Build a set" + icon("next"), "primary full")
  return btn(
    "start",
    tray.length
      ? (tray.length < maxCount()
          ? "Start with " + tray.length
          : "Start " + (compact ? tray.length : plural(tray.length))) + icon("next", 20)
      : "Choose problems",
    "primary full",
    tray.length ? "" : "disabled",
  )
}
function shareButton() {
  return btn("share", icon("share", 16) + (tray.length ? "Share stack" : "Open stack code"), "link")
}
function chapterSelect() {
  return `<select aria-label="Review through" id="cutoff">${T.sections
    .filter((s) => sections.includes(s) || s.num === draft.through)
    .sort((a, b) => a.num.localeCompare(b.num))
    .map(
      (s) =>
        `<option value="${s.num}" ${s.num === draft.through ? "selected" : ""}>${secLabel(s.num)}</option>`,
    )
    .join("")}</select>`
}
function featuresUI() {
  return `<div class="featureList">${features.map(([k, n]) => btn("feature:" + k, esc(n), "chip", `aria-pressed="${draft.tools.includes(k)}"`)).join("")}</div>`
}
function topicPicker() {
  const codes = covered(draft)
  return `<div class="topiclist">${chapterNumbers
    .map((number) => {
      const title = chapterName(number)
      const arr = topics.filter((c) => +leaves[c].section[0] === number)
      return `<div class="topic-group">
        <label class="chapter-check"><input type="checkbox" aria-label="All topics in ${number}. ${title}"></label>
        <details data-key="ch${number}" ${+draft.through[0] === number ? "open" : ""}>
          <summary>${number}. ${title}<small></small>${icon("right", 16)}</summary>
          <div class="opts">${arr.map((c) => `<label><input type="checkbox" data-code="${c}" ${codes.includes(c) ? "checked" : ""}>${esc(leaves[c].name)}<small>${leaves[c].section}</small></label>`).join("")}</div>
        </details></div>`
    })
    .join("")}</div>`
}
function syncChapter(group) {
  const chapter = group.querySelector(".chapter-check input")
  const children = group.querySelectorAll("[data-code]")
  const selected = [...children].filter((box) => box.checked).length
  chapter.checked = selected === children.length
  chapter.indeterminate = selected > 0 && !chapter.checked
  group.querySelector("summary small").textContent = selected + " / " + children.length
}
function settingContent() {
  if (modal === "sections") return chapterSelect()
  if (modal === "filters") return bankFilters()
  return (
    (modal === "setup"
      ? `<label class="line">Problems <input type="number" id="qty" min="1" max="${order.length}" value="${draft.count}"></label><label class="cutoff">Review through ${chapterSelect()}</label>`
      : "") +
    `${modal === "setup" ? "<h3>Topics</h3>" : ""}
    <div class="row topic-actions">${btn("covered", "Through " + draft.through, "link")}${btn("allTopics", "Select all", "link")}${btn("none", "Clear all", "link")}</div>${topicPicker()}
 <details class="more" data-key="tools"><summary>${icon("right", 16)}C# features <small>${draft.tools.length || "Any"}</small></summary>${featuresUI()}</details>
 <label class="line"><input id="mixed" type="checkbox" ${draft.mixed ? "checked" : ""}>Include problems that combine topics</label>`
  )
}
function settingsFooter() {
  if (modal === "filters")
    return (
      btn("resetTools", "Clear filters", "link") +
      btn("apply", "Show " + plural(sizeOf(matches(draft))), "primary")
    )
  const n = sizeOf(pool(draft)),
    planned = Math.min(draft.count, n)
  return `<span role="status">${n ? plural(n) + " available" : "No matches"}</span>${btn("apply", manual && tray.length ? "Replace with " + plural(planned) : modal === "setup" ? "Fill with " + plural(planned) : "Apply", "primary", planned ? "" : "disabled")}`
}
function showMath(str) {
  return esc(
    str
      .replace(/\\(?:mathrm|text)\{([^}]+)\}/g, "$1")
      .replace(/\\binom\{([^}]+)\}\{([^}]+)\}/g, "choose($1, $2)")
      .replace("\\begin{cases}", "\n")
      .replace("\\end{cases}", "")
      .replaceAll("\\\\", "\n")
      .replaceAll(" & ", "    ")
      .replaceAll("\\ge", "≥")
      .replaceAll("\\bmod", "%")
      .replaceAll("\\ ", " "),
  )
}
const signature = (p) => signatures[p.id] || signatures[p.base]
let hideHeader = false
function promptHTML(p, solving = false) {
  if (p.exercise) return site.exercise(p)
  const body = p.statement
    .filter((x) => !x.text.startsWith("Restriction:"))
    .map((x) => {
      if (x.kind === "math") return "<pre>" + showMath(x.text) + "</pre>"
      if (x.kind === "code") return "<pre>" + esc(x.text) + "</pre>"
      return "<p>" + (x.kind === "li" ? "• " : "") + rich(x.text) + "</p>"
    })
    .join("")
  const rules = p.statement
    .filter((x) => x.text.startsWith("Restriction:"))
    .map(
      (x) =>
        `<p class="rule">${rich(
          x.text
            .slice(12)
            .trim()
            .replace(/^./, (c) => c.toUpperCase()),
        )}</p>`,
    )
    .join("")
  return `<div class="prompt"><div class="spec">${body}${rules}${solving && signature(p) ? btn("toggleHeader", hideHeader ? "Show method header" : "Practice writing the header", "link") : ""}${signature(p) && (!solving || !hideHeader) ? `<div class="signature"><code>${esc(signature(p))}</code>${ib("copySig", "copy", "Copy method signature")}</div>` : ""}</div>
 <div class="examples"><h3>Examples</h3><pre>${esc(p.examples)
   .split("\n")
   .map((l) => l.replace(/(\/\/.*)$/, "<span>$1</span>"))
   .join(
     "\n",
   )}</pre>${!solving && p.extraChecks ? `<details><summary>More cases to check</summary><pre>${esc(p.extraChecks)}</pre></details>` : ""}</div></div>`
}
function previewHTML() {
  const group = screen === "stack" ? site.previewVersions(preview) : variants(preview.base)
  return (
    (group.length > 1
      ? `<div class="tabs">${group.map((p) => btn("version:" + p.index, esc(version(p)), "chip", `aria-pressed="${preview === p}"`)).join("")}</div>`
      : "") +
    promptHTML(preview) +
    (site?.sourceLink(preview) || "")
  )
}
function chosenAction() {
  if (screen === "stack")
    return (
      btn("close", "Back to stack", "secondary") +
      btn("solo", "Practice now" + icon("next", 16), "primary")
    )
  const group = selected.filter((t) => t.base === preview.base)
  const label =
    group.length === 0
      ? "Add to stack"
      : group.length === 1 && group[0] === preview
        ? "Remove from stack"
        : "Use this version"
  return btn("pick", label, "secondary") + btn("solo", "Practice now" + icon("next", 16), "primary")
}
function pennant() {
  return `<svg class="pennant" width="21" height="28" viewBox="0 0 18 24" shape-rendering="crispEdges" aria-hidden="true">
  <path fill="#242638" d="M1 0h4v4H1zM2 3h2v20H2zM4 4h2v1h2v1h2v1h2v1h2v1h2v1h2v2h-2v1h-2v1h-2v1h-2v1H8v1H6v1H4z"/>
  <path fill="#ff663d" d="M4 5h1v1h2v1h2v1h2v1h2v1h2v2h-2v1h-2v1H9v1H7v1H5v1H4z"/>
  <path fill="#ffcd74" d="M2 1h2v2H2zM5 7h3v1H5z"/></svg>`
}
function track(completed = i, walk = false) {
  const n = session.length
  const at = (100 * completed) / n,
    from = (100 * Math.max(completed - 1, 0)) / n
  const stride = Math.ceil(n / 12)
  let stones = ""
  for (let j = 0; j < n; j += stride) {
    stones += `<span style="left:${(100 * j) / n}%" class="stone ${j <= completed ? "visited" : ""}"></span>`
  }
  return `<div class="route ${walk ? "moving" : ""}" aria-hidden="true" style="--position:${at}%;--previous:${from}%">
    <div class="path"><div class="walked"></div>${stones}<span class="stone goal">${pennant()}</span>${ghost(false, "traveler")}</div>
  </div>`
}
function solve() {
  const p = session[i]
  return `<section class="session"><div class="sessiontop"><b>Problem ${i + 1} of ${session.length}</b>${track(i, !retry && i > 0)}${btn("end", "End set", "link")}</div>
 <div class="exercise card"><h1>${nameOf(p)}</h1>${promptHTML(p, true)}</div>
 <div id="response" tabindex="-1">${feedback(p)}</div></section>`
}
const obstacles = [
  "Understanding the question",
  "Knowing how to start",
  "Writing the C#",
  "Not sure",
]
function feedback(p) {
  const options = (list, a) =>
    `<div class="options">${list.map((t, j) => btn(a + ":" + j, t, "secondary")).join("")}</div>`
  const back = btn("back", icon("back", 16) + "Back", "link")
  if (stage === "rate")
    return (
      (hideHeader && signature(p) ? `<pre>${esc(signature(p))}</pre>` : "") +
      (p.extraChecks ? `<h2>Check your solution</h2><pre>${esc(p.extraChecks)}</pre>` : "") +
      "<h2>How hard was it?</h2>" +
      options(["Easy", "OK", "Hard"], "rate") +
      back
    )
  if (stage === "why")
    return (
      "<h2>" +
      (result === "Hard" ? "What made it hard?" : "What got in the way?") +
      "</h2>" +
      options(obstacles, "why") +
      back
    )
  if (stage === "hint") {
    const section = sections.find((s) => s.num === sec(p))
    const plan = names(p)
    const guided = {
      Digits:
        "Write the digits of 3829 on paper. How can you keep track of the largest digit you’ve seen so far?",
      "Cases over ranges":
        "Draw a number line. Mark each boundary, then test a value on either side.",
      "Boolean expressions":
        "List all the input combinations and mark the ones that should return true.",
      "Neighbor comparison":
        "Trace two neighboring elements at a time. What would make you stop early?",
    }
    const planHint =
      p.name === "LargestDigit" && p.variant === "recursion"
        ? "Start with a one-digit number. How could you compare the last digit with the answer for the remaining digits?"
        : p.name === "LargestDigit"
          ? guided.Digits
          : (plan !== "Digits" && guided[plan]) ||
            "The related topic is “" +
              plan +
              "”. Write down the steps you would take for the first example."
    const hint = p.exercise
      ? p.exercise.feedback
      : [
          "Trace the first example by hand. Which values go in, and which value should come out?",
          planHint,
          "Compare your method header with the one above. Check the parameter types and the value you return.",
          "Start with the smallest example. What is the first step you can do by hand?",
        ][answers[i].why]
    return `<div class="hint">${note ? `<p class="follow">${esc(note)}</p>` : ""}<h2>${result === "Hard" ? "Solved on the first try" : "Try a different approach"}</h2><p>${esc(hint)}</p>${p.exercise ? "" : `<a href="${baseURL + section.url}" target="_blank" rel="noopener">${icon("book", 17)} Read ${esc(secLabel(section.num))} ${icon("external", 16)}</a>`}</div>
 <div class="options">${result === "Hard" ? "" : btn("retry", "Retry " + nameOf(p), "primary")}${btn("advance", result !== "Hard" ? "Revisit later" : i === session.length - 1 ? "See results" : "Next problem", result === "Hard" ? "primary" : "secondary")}</div>`
  }
  return (
    "<h2>" +
    (retry
      ? "How did the retry go?"
      : p.exercise
        ? "Did your work match the model answer?"
        : "Did your solution pass the examples?") +
    "</h2>" +
    options(["Got it", "Not yet"], "report")
  )
}
// Freeze the eligible pool at the start. Later ratings can only draw from it.
function begin(list, resume = false) {
  if (!list.length) return
  closeModal()
  if (screen in pages) {
    site?.starting()
    originScreen = screen
    sessionWorld = practiceWorld(
      list === tray ? covered(config).length : uniq(list.flatMap((p) => p.plans)).length,
      topics.length,
    )
  }
  if (resume) {
    const done = new Set(session.slice(0, answers.length).map((p) => p.base))
    sessionPool = sessionPool.filter((p) => !done.has(p.base))
    session = list
  } else {
    sessionPool = (list === tray ? selected : list).slice()
    session = planner.choose(
      sessionPool,
      list === tray ? requested : (site?.stackLimit() ?? Infinity),
      learning,
    )
    extraCount = 0
  }
  note = ""
  i = 0
  answers = []
  stage = ""
  result = ""
  retry = false
  screen = "solve"
  render(true)
}
function applyRating() {
  const answer = answers[i]
  answer.primary = session[i].primary || session[i].plans[0]
  answer.exposed = session[i].plans.slice(1)
  planner.record(learning, answer)
  const extra = planner.followup(session, i, sessionPool, answer, extraCount)
  note = ""
  if (!extra) return
  session.push(...extra.fillers)
  session.splice(extra.at, 0, extra.next)
  extraCount++
  if (answer.rating === "Easy") notify("Added a new challenge at the end of the set.")
  else {
    const gap = extra.at - i - 1
    note = gap
      ? "A related problem follows after " + plural(gap) + "."
      : "A related problem is up next."
    $(".sessiontop b").textContent = "Problem " + (i + 1) + " of " + session.length
    $(".sessiontop b").nextElementSibling.outerHTML = track()
  }
}
function respond() {
  $("#response").innerHTML = feedback(session[i])
  const box = $("#response")
  box.focus({ preventScroll: true })
  if (box.getBoundingClientRect().bottom > innerHeight - 90)
    box.scrollIntoView({ block: "nearest" })
}
function advance() {
  if (i === session.length - 1) return finish()
  i++
  stage = ""
  retry = false
  result = ""
  render(true)
}
function finish() {
  closeModal()
  if (!answers.length) {
    return nav(originScreen)
  }
  historyLog = [
    { date: Date.now(), answers: answers.slice(), ...site?.historySource() },
    ...historyLog,
  ].slice(0, 100)
  saveProgress()
  replan()
  screen = "done"
  render(true)
}
function summary(a) {
  return [
    [a.filter((x) => x.out === "first").length, "First try"],
    [a.filter((x) => x.out === "retry").length, "On retry"],
    [a.filter((x) => x.out === "review").length, "To revisit"],
  ]
    .map(([n, t]) => `<div><strong>${n}</strong>${t}</div>`)
    .join("")
}
function historyRows(a, archived = false) {
  const oneSource = site && new Set(a.map((r) => P[r.idx].stack)).size === 1
  const grouped = oneSource && (archived || originScreen === "stack")
  return a
    .slice()
    .sort((x, y) => Number(y.out === "review") - Number(x.out === "review"))
    .map((r) => {
      const p = P[r.idx]
      return `<div class="historyrow"><span><b>${grouped ? nameOf(p) : (site?.resultTitle(p) ?? nameOf(p))}</b><small>${esc(p.exercise?.tag ?? names(p))}${variantLabel(p)}</small></span><span class="${r.out === "review" ? "review" : ""}">${r.out === "review" ? (archived ? "Saved for review" : "To revisit") : r.out === "retry" ? "Solved on retry" : "First try · " + r.rating}</span>${ib("again:" + p.index, "reset", "Practice " + p.name + " again")}</div>`
    })
    .join("")
}
function extras() {
  const used = new Set(session.map((p) => p.base))
  const related = new Set(session.flatMap((p) => p.plans))
  return planner.choose(
    sessionPool.filter((p) => !used.has(p.base) && p.plans.some((c) => related.has(c))),
    2,
    learning,
  )
}
function done() {
  const left = session.length - answers.length,
    review = answers.filter((a) => a.out === "review"),
    more = extras()
  return `<section class="narrow"><div class="card report"><div class="end-heading"><h1>${left ? answers.length + " of " + session.length + " attempted" : "Set complete"}</h1>${left ? "" : finishArt(sessionWorld)}</div>${left ? track(answers.length) : ""}
 <div class="stats">${summary(answers)}</div>
 <div class="options">${left ? btn("unfinished", "Practice remaining " + left, "primary") : review.length ? btn("revisit", "Retry " + plural(review.length), "primary") : more.length ? btn("extra", "Try " + more.length + " more", "primary") : ""}${btn(originScreen, "Back to " + pages[originScreen], "secondary")}</div>
 <div class="results">${historyRows(answers)}</div>
 <div class="under">${btn("restart", icon("reset", 16) + "Restart full set", "link")}<i></i>${btn("progress", "View progress" + icon("next", 16), "link")}</div></div></section>`
}
function revisitQueue() {
  const seen = new Set(),
    queue = []
  for (const entry of historyLog)
    for (const a of entry.answers) {
      if (seen.has(a.idx)) continue
      seen.add(a.idx)
      if (a.out === "review") queue.push(P[a.idx])
    }
  // FC1 stores the last rating without the prototype’s per-set log.
  for (const [k, last] of Object.entries(learning.seen)) {
    if (!seen.has(+k) && last.r && P[k] && !P[k].removed) queue.push(P[k])
  }
  return queue
}
function revisitAction() {
  const queue = revisitQueue()
  if (!queue.length) return ""
  const label = queue.length === 1 ? nameOf(queue[0]) : plural(sizeOf(queue))
  return btn("queue", "Revisit " + label + icon("next"), "primary queue")
}
function progress() {
  const due = topics.filter((c) => planner.status(learning.prog, c) === "ready").length
  return `<section class="narrow"><div class="row"><h1>Progress</h1>${btn("transfer", icon("copy", 16) + "Transfer progress", "secondary")}</div>
 ${due ? btn("due", plural(due, "topic") + " due for review" + icon("next", 16), "link") : Object.keys(learning.prog).length ? "<p>All caught up on reviews.</p>" : ""}
 ${revisitAction()}
 ${
   historyLog.length
     ? `<p>Recent sets on this device</p>${historyLog
         .map(
           (
             entry,
             j,
           ) => `<details class="card entry" ${j ? "" : "open"}><summary>${icon("right")}${new Date(entry.date).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}<small>${plural(entry.answers.length)}</small></summary>
 <div class="stats">${summary(entry.answers)}</div>${historyRows(entry.answers, true)}</details>`,
         )
         .join("")}`
     : `<div class="card empty">${ghost()}<h2>No sets recorded here yet</h2><p>Finish a set to see your results here.</p>${btn("home", "Build a set", "primary")}</div>`
 }</section>`
}
function openModal(type) {
  if (!dialog.open) previousFocus = document.activeElement
  modal = type
  if (type === "filters") draft = structuredClone(filter)
  if (["topics", "sections", "setup"].includes(type)) {
    draft = { ...structuredClone(config), count: tray.length || 4 }
    if (type === "sections") draft.topics = null
  }
  if (type === "share")
    shareCode =
      site?.stackCode(selected, tray.length) ??
      "POOL." + btoa(JSON.stringify([tray.length, selected.map((p) => p.index)]))
  if (type === "transfer") incoming = null
  drawModal()
  if (!dialog.open) dialog.showModal()
  dialog.querySelector(".inner").scrollTop = 0
  dialog.querySelector("h2").focus({ preventScroll: true })
}
function drawModal() {
  const settings = ["topics", "sections", "setup", "filters"].includes(modal)
  const titles = {
    topics: "Choose topics",
    sections: "Review through",
    setup: "Auto-fill your set",
    filters: "Filter problems",
    ordering: "How practice works",
    preview: preview?.name,
    tray: "Your stack",
    end: "End this set?",
    share: screen === "stacks" ? "Open stack" : "Share stack",
    transfer: "Transfer progress",
  }
  let content = "",
    footer = ""
  if (settings) {
    content =
      (modal !== "filters" && manual && tray.length
        ? "<p class=dim>Applying these settings will replace your handpicked problems.</p>"
        : "") + settingContent()
    footer = settingsFooter()
  }
  if (modal === "tray") content = trayBody()
  if (modal === "ordering")
    content = `<div class="explain"><h3>Build your stack</h3><p>Only checked problems can appear. Each problem appears once at most, even if several versions fit.</p>
  <h3>Start with a mix</h3><p>Due topics get priority, then new topics. Different problem types take turns, starting with a single topic when possible. Browsing order never changes practice order.</p>
  <h3>Adjust as you go</h3><p>Easy can add a challenge. Hard or Not yet can bring back a related problem after two others when possible. A set can grow by up to four follow-ups, plus problems to space them out. Choose All for a fixed set.</p>
  <h3>Come back later</h3><p>Ratings update each topic’s next review. The intervals are ${T.reviewIntervalsDays.join(", ")} days. A topic can move up only once a day.</p></div>`
  if (modal === "preview") {
    content = previewHTML()
    footer = chosenAction()
  }
  if (modal === "end") {
    content = answers.length
      ? plural(answers.length) + " will be saved in Progress."
      : "You haven’t recorded any answers yet."
    footer = btn("close", "Keep going", "primary") + btn("confirm", "End set", "secondary")
  }
  if (modal === "share" && screen === "stack") {
    content =
      `<p>Everyone gets the same problems. Practice order follows each student’s review history.</p>` +
      site.sharePanel(shareCode)
  } else if (modal === "share" && screen !== "stacks" && tray.length) {
    content =
      `<p>Share a stack of ${plural(maxCount())}, starting with ${tray.length}. Each student’s review history determines the order. Your progress stays private.</p>` +
      (site?.sharePanel(shareCode) ??
        `<label>Stack code<textarea readonly id="code">${shareCode}</textarea></label>${btn("copyCode", icon("copy", 16) + "Copy stack code", "secondary")}`)
  }
  if (modal === "transfer") {
    content = Object.keys(learning.prog).length
      ? `<label>Review schedule · ${site ? "this beta version" : "compatible with the live site"}<textarea readonly id="code">${progressCode()}</textarea></label>${btn("copyCode", icon("copy", 16) + "Copy review code", "secondary")}
       ${historyLog.length ? `<label class="import">Schedule and recent sets · prototype only<textarea readonly id="archive">${"HIST." + btoa(JSON.stringify({ history: historyLog, code: progressCode() }))}</textarea></label>${btn("copyArchive", "Copy full history", "secondary")}` : ""}`
      : "<p>You can export your progress after finishing a set.</p>"
  }
  if (["transfer", "share"].includes(modal) && screen !== "stack") {
    const kind = modal === "transfer" ? "progress" : "stack"
    const what = site && kind === "stack" ? "stack link or code" : kind + " code"
    content += `<label class="import">Open a ${what}<input id="incoming" placeholder="Paste a ${what}"></label><p id="status" role="status"></p>`
    footer = btn("load", "Preview " + kind, "primary")
  }
  dialog.className = modal === "tray" ? "pool-dialog" : modal
  dialog.innerHTML = `<div class="dheading"><h2 tabindex="-1" id="title">${esc(titles[modal])}</h2>${ib("close", "close", "Close")}</div><div class="inner">${content}</div>${footer ? '<div class="dfoot">' + footer + "</div>" : ""}`
  dialog.querySelectorAll(".topic-group").forEach(syncChapter)
}
function closeModal() {
  if (dialog.open) dialog.close()
  modal = ""
  if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true })
  previousFocus = null
}
function refreshModal(key) {
  const y = $(".inner").scrollTop,
    open = [...dialog.querySelectorAll("details[open]")].map((e) => e.dataset.key)
  drawModal()
  dialog.querySelectorAll("details").forEach((el) => (el.open = open.includes(el.dataset.key)))
  $(".inner").scrollTop = y
  restore(key)
}
function restore(key) {
  if (!key) return
  const match = [...document.querySelectorAll(dialog.open ? "dialog button" : "button")].find(
    (b) => b.dataset.do === key && b.getClientRects().length,
  )
  match?.focus({ preventScroll: true })
}
function progressCode() {
  const code = planner.encode({
    ...learning,
    upTo: T.sections.findIndex((s) => s.num === courseThrough),
  })
  return site ? code.replace(/^FC1\./, "BETA1.") : code
}
function saveProgress() {
  if (!save("schedule", { ...learning, through: courseThrough }) || !save("progress", historyLog))
    notify("Some results may be available only in this tab.")
}
function decodePicks(code) {
  if (site && !/^(POOL|SET)\./.test(code)) return site.decodeStack(code)
  if (!/^(POOL|SET)\./.test(code)) throw Error()
  const raw = atob(code.slice(code.indexOf(".") + 1))
  return code.startsWith("POOL.")
    ? JSON.parse(raw)
    : [Infinity, raw.split(",").filter(Boolean).map(Number)]
}
function loadCode() {
  const code = $("#incoming").value.trim(),
    isSet = modal === "share"
  try {
    if (isSet) {
      if (screen === "stacks" && !/^(POOL|SET)\./.test(code)) return site.sharedRoute(code)
      const [count, indices] = decodePicks(code)
      if (
        !Array.isArray(indices) ||
        !indices.length ||
        indices.length > P.length ||
        !indices.every((k) => Number.isInteger(k) && P[k] && !P[k].removed) ||
        uniq(indices).length !== indices.length
      )
        throw Error()
      const list = indices.map((k) => P[k])
      if (count !== Infinity && (!Number.isInteger(count) || count < 1 || count > sizeOf(list)))
        throw Error()
      incoming = { list, count }
      $("#status").textContent =
        "Replace your stack with " +
        plural(sizeOf(list)) +
        ", starting with " +
        Math.min(count, sizeOf(list)) +
        "?"
    } else {
      const raw = code.startsWith("HIST.") ? JSON.parse(atob(code.slice(5))) : { code, history: [] }
      const log = Array.isArray(raw) ? raw : raw.history
      if (
        !Array.isArray(log) ||
        log.length > 100 ||
        !log.every(
          (h) =>
            Number.isFinite(h.date) &&
            Array.isArray(h.answers) &&
            h.answers.length &&
            h.answers.length <= order.length &&
            h.answers.every(
              (a) =>
                Number.isInteger(a.idx) &&
                P[a.idx] &&
                !P[a.idx].removed &&
                ["first", "retry", "review"].includes(a.out) &&
                ["Easy", "OK", "Hard", "Not yet"].includes(a.rating) &&
                (a.why === undefined || [0, 1, 2, 3].includes(a.why)),
            ),
        )
      )
        throw Error()
      const learned =
        Array.isArray(raw) && log.length
          ? planner.recover(log)
          : planner.decode(site ? raw.code.replace(/^BETA1\./, "FC1.") : raw.code)
      if (!learned) throw Error()
      incoming = { log, learned }
      $("#status").textContent =
        "Replace this prototype’s review schedule with " +
        plural(Object.keys(learned.prog).length, "topic") +
        " and " +
        (log.length
          ? "replace recent sets with " + plural(log.length, "set")
          : "clear its recent sets") +
        "?"
    }
    $(".dfoot").innerHTML =
      btn("close", "Cancel", "secondary") +
      btn("replace", isSet ? "Replace stack" : "Replace progress", "primary")
    $("#status").scrollIntoView({ block: "nearest" })
  } catch {
    incoming = null
    $("#status").textContent = "Check the code and paste it again."
  }
}
async function copy(text, button) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const t = document.createElement("textarea")
    t.value = text
    ;(dialog.open ? dialog : document.body).append(t)
    t.select()
    const ok = document.execCommand("copy")
    t.remove()
    if (!ok) {
      window.prompt("Copy this text", text)
      return
    }
  }
  const html = button.innerHTML
  button.innerHTML = icon("check", 18) + '<span class="sr">Copied</span>'
  setTimeout(() => (button.innerHTML = html), 1500)
}
// The Workbench starts empty until someone edits Quick start there or
// checks a problem. Once linked, both screens use the same draft.
function showPage(to) {
  screen = to
  if (filter.state !== "selected") previousBrowse = null
  if (!linked) {
    if (to === "bank") selected = []
    if (to === "home") selected = pool()
  }
  replan()
}
function nav(to) {
  closeModal()
  showPage(to)
  if (location.hash !== pageHashes[to]) history.pushState(null, "", pageHashes[to])
  render(true)
}
function apply() {
  if (modal === "filters") {
    if (draft.state !== "selected") previousBrowse = null
    filter = draft
  } else {
    const { count, ...cfg } = draft
    if (cfg.topics?.length)
      cfg.through = cfg.topics
        .map((code) => leaves[code].section)
        .sort()
        .at(-1)
    if (cfg.topics?.length === topics.length) cfg.topics = null
    config = cfg
    if (!cfg.topics) courseThrough = cfg.through
    refill(count)
  }
  closeModal()
  render()
  if (screen === "home") window.scrollTo(0, 0)
  else if (screen === "bank") {
    revealCatalog()
    restore("filters")
  }
}
function act(key, b) {
  if (site?.action(key)) return
  const previousCount = maxCount()
  const [a, k] = key.split(":"),
    j = Number(k)
  switch (a) {
    case "theme":
      dark = !dark
      save("dark", dark)
      site?.syncTheme(dark)
      document.documentElement.dataset.theme = dark ? "dark" : "light"
      $("practice-map")?.paint()
      b.innerHTML = icon(dark ? "sun" : "moon")
      b.title = dark ? "Light mode" : "Dark mode"
      b.setAttribute("aria-label", b.title)
      return
    case "edit":
      linked = true
      filter = defaultFilters()
      query = ""
      return nav("bank")
    case "home":
    case "progress":
    case "bank":
      return nav(a)
    case "sections":
    case "topics":
    case "filters":
    case "setup":
    case "share":
    case "ordering":
    case "tray":
    case "end":
    case "transfer":
      return openModal(a)
    case "close":
      return closeModal()
    case "apply":
      return apply()
    case "less":
    case "more":
    case "allCount":
      requested = a === "allCount" ? Infinity : Math.max(1, tray.length + (a === "less" ? -1 : 1))
      replan()
      break
    case "allTopics":
      draft.topics = topics.slice()
      return refreshModal(key)
    case "none":
      draft.topics = []
      return refreshModal(key)
    case "covered":
      draft.topics = null
      return refreshModal(key)
    case "feature":
      draft.tools = draft.tools.includes(k)
        ? draft.tools.filter((t) => t !== k)
        : [...draft.tools, k]
      return refreshModal(key)
    case "resetTools":
      draft = defaultFilters()
      return refreshModal(key)
    case "chapter":
      filter.chapter = k === "intro" ? "intro" : j
      if (filter.section && !chapterFits(filter.chapter, filter.section)) filter.section = ""
      break
    case "unfilter":
      if (k === "state" && filter.state === "selected" && previousBrowse) return inspectSelection()
      if (k.startsWith("tool-")) filter.tools = filter.tools.filter((t) => t !== k.slice(5))
      else filter[k] = ""
      break
    case "clear":
      previousBrowse = null
      filter = defaultFilters()
      query = ""
      break
    case "due":
      filter = { ...defaultFilters(), state: "ready" }
      query = ""
      return nav("bank")
    case "selected":
      return inspectSelection()
    case "quickPool":
      linked = true
      if (!covered(config).length) config = initial()
      refill(requested)
      break
    case "only":
      setPicks(visibleBank)
      break
    case "clearPool":
      setPicks([])
      requested = 4
      break
    case "undo":
      if (undoSelection) {
        ;({ selected, config, manual, requested, linked } = undoSelection)
        undoSelection = null
        replan()
      }
      break
    case "preview":
      preview = P[j]
      return openModal("preview")
    case "version":
      preview = P[j]
      return refreshModal(key)
    case "pick":
      if (
        selected.includes(preview) &&
        selected.filter((p) => p.base === preview.base).length === 1
      )
        remove(preview)
      else setPicks([...selected.filter((p) => p.base !== preview.base), preview])
      closeModal()
      break
    case "remove":
      remove(P[j])
      break
    case "load":
      return loadCode()
    case "replace": {
      if (modal === "share") {
        setPicks(incoming.list)
        requested = incoming.count
        replan()
        filter = defaultFilters()
        query = ""
        return nav("bank")
      }
      historyLog = incoming.log
      const { prog, seen, upTo } = incoming.learned
      learning = { prog, seen }
      if (upTo !== undefined) courseThrough = T.sections[upTo].num
      if (!manual && upTo !== undefined) {
        config = { ...initial(), through: T.sections[upTo].num }
        refill(requested)
      } else replan()
      saveProgress()
      return nav("progress")
    }
    case "toggleHeader":
      hideHeader = !hideHeader
      return render()
    case "copySig":
      return copy(signature(modal === "preview" ? preview : session[i]), b)
    case "copyArchive":
      return copy($("#archive").value, b)
    case "copyCode":
      return copy($("#code").value, b)
    case "start":
      return begin(tray)
    case "solo":
      return begin([preview])
    case "queue":
      return begin(revisitQueue())
    case "again":
      return begin([P[j]])
    case "restart":
      return begin(session)
    case "extra":
      return begin(extras())
    case "unfinished":
      return begin(session.slice(answers.length), true)
    case "revisit":
      return begin(answers.filter((r) => r.out === "review").map((r) => P[r.idx]))
    case "confirm":
      return finish()
    case "back":
      stage = stage === "why" && result === "Hard" ? "rate" : ""
      return respond()
    case "report":
      if (retry) {
        answers[i].out = j ? "review" : "retry"
        return advance()
      }
      result = j ? "Not yet" : ""
      stage = j ? "why" : "rate"
      return respond()
    case "rate":
      result = ["Easy", "OK", "Hard"][j]
      if (j === 2) {
        stage = "why"
        return respond()
      }
      answers[i] = { idx: session[i].index, rating: result, out: "first" }
      applyRating()
      return advance()
    case "why":
      answers[i] = {
        idx: session[i].index,
        rating: result,
        out: result === "Hard" ? "first" : "review",
        why: j,
      }
      applyRating()
      stage = "hint"
      return respond()
    case "retry":
      retry = true
      stage = ""
      return render(true)
    case "advance":
      return advance()
  }
  if (screen === "home" && previousCount && (a === "more" || a === "less")) {
    // Leave the map and the focused stepper mounted as the trail grows.
    $(".step output").value = tray.length
    $(".step [data-do=less]").disabled = tray.length <= 1
    $(".step [data-do=more]").disabled = tray.length >= maxCount()
    $(".setup .full").outerHTML = startButton()
    $("practice-map").moveFlag(tray.length)
    return
  }
  render(false, maxCount() > previousCount && ["pick", "only"].includes(a))
  if (dialog.open) refreshModal(key)
  else restore(key)
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-do]")
  if (b && !b.disabled) act(b.dataset.do, b)
  if (e.target === dialog && e.clientX !== undefined) {
    const r = dialog.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      closeModal()
  }
})
dialog.addEventListener("cancel", (e) => {
  e.preventDefault()
  closeModal()
})
document.addEventListener("input", (e) => {
  const el = e.target
  if (el.id === "search") {
    revealCatalog()
    searchGrouping = false
    query = el.value
    updateList()
  }
  if (el.id === "incoming") {
    $("#status").textContent = ""
    $(".dfoot").innerHTML = btn(
      "load",
      modal === "share" ? "Preview stack" : "Preview progress",
      "primary",
    )
  }
  if (el.id === "qty") {
    draft.count = el.validity.valid ? Math.min(order.length, Math.max(0, Number(el.value))) : 0
    $(".dfoot").innerHTML = settingsFooter()
  }
})
document.addEventListener("change", (e) => {
  const el = e.target
  if (el.id === "cutoff") {
    draft.through = el.value
    draft.topics = null
    drawModal()
    $("#cutoff").focus()
  }
  if (el.id === "mixed") {
    draft.mixed = el.checked
    $(".dfoot").innerHTML = settingsFooter()
  }
  const group = el.closest(".topic-group")
  if (group) {
    if (el.closest(".chapter-check")) {
      for (const child of group.querySelectorAll("[data-code]")) child.checked = el.checked
    }
    syncChapter(group)
    draft.topics = [...dialog.querySelectorAll("[data-code]:checked")].map(
      (box) => box.dataset.code,
    )
    $(".dfoot").innerHTML = settingsFooter()
  }
})
async function init() {
  const keys = ["problems", "taxonomy", "tools", "signatures"]
  const data =
    window.bank ||
    Object.fromEntries(
      await Promise.all(
        keys.map(async (k) => [
          k,
          await (await fetch("../../content/beta/practice/data/" + k + ".json")).json(),
        ]),
      ),
    )
  P = data.problems
  groups = new Map()
  for (const p of P)
    if (!p.removed) {
      if (!groups.has(p.base)) groups.set(p.base, [])
      groups.get(p.base).push(p)
    }
  T = data.taxonomy
  signatures = data.signatures
  features = data.tools.tools
  leaves = Object.fromEntries(T.branches.flatMap((b) => b.leaves.map((l) => [l.code, l])))
  topics = Object.keys(leaves).sort((a, b) => leaves[a].section.localeCompare(leaves[b].section))
  sections = T.sections.filter((s) => topics.some((c) => leaves[c].section === s.num))
  order = [...groups.keys()]
  planner = practicePlanner(T, P)
  const stored = read("schedule", null)
  if (stored) {
    learning = { prog: stored.prog, seen: stored.seen }
    if (T.sections.some((s) => s.num === stored.through)) config.through = stored.through
  } else {
    let saved
    try {
      saved = planner.decode(localStorage.getItem("funcs-progress"))
    } catch {}
    if (!historyLog.length && saved) {
      config.through = T.sections[saved.upTo].num
      learning = { prog: saved.prog, seen: saved.seen }
    } else learning = planner.recover(historyLog)
  }
  courseThrough = config.through
  site?.init()
  indexBank()
  refill(4)
  showPage(locationPage())
  window.addEventListener("popstate", () => {
    if (location.hash === "#main") return
    if (screen === "solve") {
      history.pushState(null, "", pageHashes[originScreen])
      openModal("end")
      return
    }
    closeModal()
    showPage(locationPage())
    render(true)
  })
  render()
}
init().catch((e) => {
  console.error(e)
  $("#main").textContent =
    "The practice bank could not load. Open the standalone FunCS-Workbench.html file or serve the repository root."
})
