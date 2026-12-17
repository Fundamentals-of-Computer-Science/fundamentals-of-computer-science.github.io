// Book routes resolve stable IDs against the same bank that powers the Workbench.
window.betaSite = (() => {
  const course = window.bank.course
  const byId = new Map(window.bank.problems.filter((p) => !p.removed).map((p) => [p.id, p]))
  const stacks = new Map(course.stacks.map((s) => [s.id, s]))
  const first = course.stacks.find((s) => s.lesson)
  const pages = {
    book: "Book",
    home: "Practice",
    bank: "Workbench",
    progress: "Progress",
    stacks: "Stacks",
    stack: "stack",
    lesson: "lesson",
    missing: "Book",
  }
  const hashes = {
    book: "#book",
    home: "#quick-start",
    bank: "#workbench",
    progress: "#progress",
    stacks: "#stacks",
  }
  const getProblems = (s) => s.ids.map((id) => byId.get(id))
  const label = (s) => (s.lesson ? "Lesson " : "Section ") + s.num
  const stackHref = (s) => "#stack/" + s.id
  const lessonHref = (s) => "#lesson/" + s.id
  const link = (url, html, cls = "link") => `<a class="${cls}" href="${esc(url)}">${html}</a>`
  const urlFor = (hash) => {
    const url = new URL(location.href)
    url.search = ""
    url.hash = hash
    return url.href
  }
  const isWeb = location.protocol === "https:" || location.protocol === "http:"
  const countFor = (s) => sizeOf(getProblems(s))
  const savedBook = () => {
    try {
      return JSON.parse(localStorage.getItem("funcs.progress.v1"))?.lessons || {}
    } catch {
      return {}
    }
  }
  let current,
    sourceStack,
    featured = first
  function init() {
    sections.sort((a, b) => a.num.localeCompare(b.num))
    try {
      localStorage.setItem("funcs.theme", dark ? "dark" : "light")
    } catch {}
  }
  function route(hash) {
    const exact = ["book", "home", "bank", "progress", "stacks"].find((k) => hashes[k] === hash)
    if (exact) return exact
    if (!hash || hash === "#main") return "book"
    const [, page, id] = /^#(lesson|stack)\/([\w.-]+)$/.exec(hash) || []
    const hit = stacks.get(id)
    if (hit && (page === "stack" || hit.lesson)) {
      current = hit
      hashes[page] = hash
      return page
    }
    if (hash.startsWith("#stack/STACK.")) {
      try {
        const [count, indices] = decodeStack(hash.slice(7))
        current = {
          id: hash.slice(7),
          name: "Shared stack",
          count,
          ids: indices.map((k) => P[k].id),
        }
        hashes.stack = hash
        return "stack"
      } catch {}
    }
    return "missing"
  }
  function follow(hash) {
    closeModal()
    if (hash !== location.hash) history.pushState(null, "", hash)
    showPage(route(hash))
    render(true)
  }
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
    const a = e.target.closest('a[href^="#"]')
    if (!a || a.hash === "#main") return
    e.preventDefault()
    follow(a.hash)
  })
  function theme() {
    try {
      const t = localStorage.getItem("funcs.theme")
      if (t) return t === "dark"
    } catch {}
    return matchMedia("(prefers-color-scheme:dark)").matches
  }
  function syncTheme(night) {
    const value = night ? "dark" : "light"
    try {
      localStorage.setItem("funcs.theme", value)
    } catch {}
    const child = $("#reader")?.contentWindow
    if (child && child.document.documentElement.dataset.theme !== value) child.applyMode?.(value)
  }
  function modeFromLesson(value) {
    if (screen !== "lesson" || value === document.documentElement.dataset.theme) return
    dark = value === "dark"
    document.documentElement.dataset.theme = value
    $("header").innerHTML = header()
  }
  function modalOpen(open) {
    if (screen === "lesson") $("header").inert = open
  }
  function header() {
    const doing = screen === "solve"
    const brand = '<span class="logo"><b>&gt;_</b>FunCS</span>'
    const active =
      screen === "lesson" ? "book" : ["stacks", "stack"].includes(screen) ? "home" : screen
    const nav = ["book", "home", "bank", "progress"]
      .map(
        (k) =>
          `<a class="navlink" href="${hashes[k]}" ${k === active ? 'aria-current="page"' : ""}>${pages[k]}</a>`,
      )
      .join("")
    return `<div class="top">${doing ? brand : link(hashes.book, brand, "brand")}${doing ? "" : '<nav aria-label="Main">' + nav + "</nav>"}<div class="actions"><a class="book" href="${baseURL}/" target="_blank" rel="noopener">Primary edition ${icon("external", 14)}</a> ${ib("theme", dark ? "sun" : "moon", dark ? "Light mode" : "Dark mode")}</div></div>`
  }
  function book() {
    const saved = savedBook()
    const last =
      course.stacks.find(
        (s) =>
          s.lesson &&
          saved[course.lessons[s.lesson].id]?.page &&
          !saved[course.lessons[s.lesson].id].done,
      ) ||
      course.stacks.find((s) => s.lesson && !saved[course.lessons[s.lesson].id]?.done) ||
      first
    featured = last
    const inBook = (s) => saved[course.lessons[s.lesson].id]
    const state = inBook(last)
    const resume = state?.done ? "Review lesson" : state ? "Continue lesson" : "Start lesson"
    const chapters = course.chapters
      .map(
        (ch) => `<section class="chapter ${ch.lessons.length ? "" : "unavailable"}">
     <div class="chapter-head"><span class="chapter-num">${ch.n}</span><h3>${esc(ch.title)}</h3>${ch.lessons.length ? "" : "<span>Coming soon</span>"}</div>
     ${ch.lessons
       .map((id) => {
         const s = stacks.get(id),
           lesson = course.lessons[id]
         return link(
           lessonHref(s),
           `<span class="lesson-no">${s.num}</span><span>${esc(lesson.title)}</span>${inBook(s)?.done ? icon("check") : icon("right")}`,
           "lesson-line",
         )
       })
       .join("")}</section>`,
      )
      .join("")
    return `<section class="course">
      <div class="cover"><div class="cover-copy"><div class="eyebrow">C# · Interactive beta</div>
      <h1>Fundamentals of<br>Computer Science</h1>
      <div class="cover-actions">${link(lessonHref(last), resume + " " + last.num + icon("next"), "primary")}${link(stackHref(last), icon("stack", 16) + "Practice " + last.num, "link phone-stack")}</div></div>${studyArt()}</div>
      <div class="course-grid">
        <section><h2>Chapters</h2><div class="card chapter-list">${chapters}</div></section>
        <section><h2>Practice</h2><div class="card study-card">
        <div class="study-strip"><div><div class="eyebrow">${label(last)} · Stack</div><h3>${esc(last.name)}</h3></div>${readingGhost()}</div>
        <div class="study-buttons">${link(stackHref(last), "Open " + plural(countFor(last), "exercise") + icon("next"), "primary full")}
        ${link(hashes.stacks, icon("stack", 17) + "Browse all stacks" + icon("right", 16), "study-link")}
        ${link(hashes.home, icon("play", 17) + "Quick practice" + icon("right", 16), "study-link")}</div>
        </div></section>
      </div></section>`
  }
  function stackRow(s) {
    const list = getProblems(s)
    const attempted = sizeOf(list.filter((p) => learning.seen[p.index]))
    return link(
      stackHref(s),
      `<span class="number">${s.num}</span><span>${esc(s.name)}</span><small>${attempted ? attempted + " / " : ""}${countFor(s)}${attempted ? " tried" : s.lesson ? " exercises" : " problems"}</small>${icon("right", 16)}`,
      "stack-row",
    )
  }
  function directory() {
    const each = course.stacks.filter((s) => s.lesson)
    return `<section class="directory narrow"><div class="row"><h1>Practice stacks</h1>${btn("share", icon("share", 16) + "Open stack", "secondary")}</div>
   <h2>From the beta lessons</h2><div class="card">${each.map(stackRow).join("")}</div>
   <h2>From the primary book</h2>${course.chapters
     .slice(1)
     .map(
       (ch) =>
         `<div class="stack-group"><h3>${ch.n}. ${esc(ch.title)}</h3><div class="card">${course.stacks
           .filter((s) => !s.lesson && +s.num[0] === ch.n)
           .map(stackRow)
           .join("")}</div></div>`,
     )
     .join("")}</section>`
  }
  function stackPage() {
    const list = getProblems(current)
    const total = sizeOf(list)
    const order = planner.choose(list, current.count || Infinity, learning)
    const intro = current.lesson
    const isCustom = !!current.count
    const n = order.length
    const step = isCustom ? "Workbench · Stack" : label(current) + " · Stack"
    const countText = plural(total, intro ? "exercise" : "problem")
    const source = intro
      ? link(lessonHref(current), icon("book", 16) + "Lesson " + current.num)
      : !isCustom
        ? link(
            baseURL + T.sections.find((s) => s.num === current.num).url,
            icon("book", 16) + "Section " + current.num + icon("external", 14),
          )
        : ""
    const members = new Map()
    for (const p of list) {
      if (!members.has(p.base)) members.set(p.base, [])
      members.get(p.base).push(p)
    }
    const preview = [...members.values()].map((group) => group[0])
    return `<section class="stack-detail narrow">
   <div class="row stack-breadcrumb">${link("#stacks", icon("back", 16) + "All stacks")}${source}</div>
   <div class="card"><div class="study-strip">
    <div><div class="eyebrow">${step}</div><h1>${esc(current.name)}</h1></div>${readingGhost()}</div>
    <div class="stack-body">
    <div class="stack-cta">${btn("startStack", (n < total ? "Start with " + n : "Start " + countText) + icon("next"), "primary")}${btn("stackEdit", icon("stack", 16) + "Edit in Workbench", "secondary")}
    ${btn("share", icon("share", 16) + "Share", "secondary")}</div>
    <div class="row"><h2>${countText}</h2>${btn("ordering", "How practice works", "link")}</div>
    <ol class="stack-items">${preview.map((p, j) => `<li>${btn("preview:" + p.index, `<span class="idx">${String(j + 1).padStart(2, "0")}</span><span>${nameOf(p)}<small>${esc(p.exercise?.tag || names(p))}${members.get(p.base).length > 1 ? " · multiple versions" : variantLabel(p)}</small></span>${members.get(p.base).some((v) => learning.seen[v.index]) ? '<span class="tried">Tried</span>' : ""}${icon("right", 17)}`, "", "")}</li>`).join("")}</ol>
    </div></div></section>`
  }
  function exercise(p) {
    const x = p.exercise
    const lines = (v) => `<pre>${esc(Array.isArray(v) ? v.join("\n") : v)}</pre>`
    return `<div class="lesson-problem"><p class="exercise-credit">Lesson ${sec(p)} · ${esc(x.tag)}</p>
   <p>${rich(x.statement)}</p>${x.given ? lines(x.given) : ""}
   ${x.constraints?.length ? "<ul>" + x.constraints.map((c) => "<li>" + rich(c) + "</li>").join("") + "</ul>" : ""}
   ${x.example ? "<h3>Example</h3>" + lines([x.example.input ?? x.example.in, x.example.output ?? x.example.out]) : ""}
   <p class="dim">Work in your C# editor, then compare your answer.</p>
   ${x.hints ? `<details><summary>${icon("right", 15)}Hints</summary>${x.hints.map((h) => "<p>" + rich(h) + "</p>").join("")}</details>` : ""}
   <details><summary>${icon("right", 15)}Model answer</summary>${lines(x.model)}<p>${rich(x.feedback)}</p></details></div>`
  }
  function sourceLink(p) {
    const stack = stacks.get(p.stack)
    const source = stack.lesson ? link(lessonHref(stack), icon("book", 16) + label(stack)) : ""
    return `<div class="problem-source">${source}${screen === "stack" && current === stack ? "" : link(stackHref(stack), icon("stack", 16) + (stack.lesson ? "Lesson" : "Section") + " " + stack.num + " stack")}</div>`
  }
  function lessonEntry() {
    const lesson = course.lessons[current.id]
    return {
      id: current.id,
      lesson: {
        ...lesson,
        flow: {
          ...lesson.flow,
          exercises: {
            ...lesson.flow.exercises,
            problems: getProblems(current).map((p) => p.exercise),
          },
        },
      },
      theme: dark ? "dark" : "light",
      primary: baseURL,
      stackURL: urlFor(stackHref(current)),
      count: countFor(current),
      stackIcon: icon("stack"),
    }
  }
  function page() {
    $("header").inert = false
    switch (screen) {
      case "book":
        return book()
      case "stacks":
        return directory()
      case "stack":
        return stackPage()
      case "lesson":
        return `<iframe id="reader" title="${esc(course.lessons[current.id].title)}"></iframe>`
      case "missing":
        return `<div class="narrow empty"><h1>Unavailable</h1><p>Check the link or choose another stack.</p>${link("#stacks", "Browse stacks", "primary")}</div>`
    }
  }
  function mounted() {
    if (screen === "lesson") $("#reader").srcdoc = window.lessonFrame
    $(".skip").textContent = "Skip to content"
    if (screen === "home")
      $(".quick").insertAdjacentHTML(
        "beforeend",
        `<div class="browse-stacks">${link("#stacks", icon("book", 16) + "Practice by lesson or section" + icon("right", 16))}</div>`,
      )
    if (screen === "progress") {
      const saved = savedBook()
      const recent = course.stacks.filter((s) => s.lesson && saved[course.lessons[s.lesson].id])
      if (recent.length)
        $(".narrow .row").insertAdjacentHTML(
          "afterend",
          `<div class="card reading-record">${recent
            .map((s) => {
              const progress = saved[course.lessons[s.lesson].id]
              return link(
                lessonHref(s),
                icon("book", 18) +
                  "<span>" +
                  label(s) +
                  " · " +
                  esc(s.name) +
                  "</span><small>" +
                  (progress.done ? "Review" : "Continue") +
                  "</small>" +
                  icon("right", 16),
                "stack-row",
              )
            })
            .join("")}</div>`,
        )

      const history = [...document.querySelectorAll(".entry")]
      history.forEach((el, j) => {
        const stack = historyStack(historyLog[j])
        if (stack)
          el.querySelector("summary").insertAdjacentHTML(
            "afterend",
            link(stackHref(stack), icon("stack", 16) + esc(stack.name)),
          )
      })
    }
    if (screen === "done" && sourceStack?.lesson)
      $(".report .results").insertAdjacentHTML(
        "beforebegin",
        link(
          lessonHref(sourceStack),
          icon("book", 16) + "Back to lesson " + sourceStack.num,
          "link to-lesson",
        ),
      )
  }
  function historyStack(entry) {
    if (stacks.has(entry.stack)) return stacks.get(entry.stack)
    if (typeof entry.stack === "string" && entry.stack.startsWith("STACK.")) {
      try {
        decodeStack(entry.stack)
        return { id: entry.stack, name: "Shared stack" }
      } catch {}
    }
    const ids = uniq(entry.answers.map((a) => P[a.idx].stack))
    return ids.length === 1 ? stacks.get(ids[0]) : null
  }
  function stackCode(list, n) {
    if (screen === "stack") return current.count ? current.id : "STACK." + current.id
    const matching = course.stacks.find(
      (s) =>
        s.ids.length === list.length && n === sizeOf(list) && list.every((p) => p.stack === s.id),
    )
    if (matching) return "STACK." + matching.id
    return (
      "STACK." +
      btoa(JSON.stringify([n, list.map((p) => p.id)]))
        .replaceAll("+", "-")
        .replaceAll("/", "_")
        .replace(/=+$/, "")
    )
  }
  function decodeStack(input) {
    const raw = input.includes("#stack/")
      ? input.split("#stack/").pop()
      : input.replace(/^STACK\./, "")
    if (stacks.has(raw)) {
      const s = stacks.get(raw)
      return [countFor(s), getProblems(s).map((p) => p.index)]
    }
    const [n, ids] = JSON.parse(
      atob(
        raw
          .replace(/^STACK\./, "")
          .replaceAll("-", "+")
          .replaceAll("_", "/"),
      ),
    )
    if (
      !Number.isInteger(n) ||
      n < 1 ||
      !Array.isArray(ids) ||
      ids.length > byId.size ||
      new Set(ids).size !== ids.length
    )
      throw Error()
    const list = ids.map((id) => byId.get(id))
    if (list.some((p) => !p) || n > sizeOf(list)) throw Error()
    return [n, list.map((p) => p.index)]
  }
  function sharePanel(code) {
    const id = code.substring(6)
    const address = isWeb ? urlFor("#stack/" + (stacks.has(id) ? id : code)) : code
    return `<label>${isWeb ? "Stack link" : "Stack code"}<textarea readonly id="code">${esc(address)}</textarea></label>
     ${btn("copyCode", icon("copy", 16) + (isWeb ? "Copy link" : "Copy stack code"), "secondary")}
     ${!isWeb ? "<p>Choose Open stack in Practice stacks to use this code in another copy of FunCS.</p>" : ""}`
  }
  function sharedRoute(input) {
    const [n, indices] = decodeStack(input)
    const code = stackCode(
      indices.map((idx) => P[idx]),
      n,
    )
    const id = code.substring(6)
    follow("#stack/" + (stacks.has(id) ? id : code))
  }
  function action(key) {
    if (key === "startStack") {
      begin(getProblems(current))
    } else if (key === "stackEdit") {
      setPicks(getProblems(current))
      requested = current.count || Infinity
      previousBrowse = null
      filter = { ...defaultFilters(), state: "selected" }
      query = ""
      groupBy = "list"
      nav("bank")
    } else if (key === "stack") {
      nav("stack")
    } else return false
    return true
  }
  function previewVersions(p) {
    return getProblems(current).filter((v) => v.base === p.base)
  }
  function resultTitle(p) {
    const s = stacks.get(p.stack)
    return `<a class="result-stack" href="${stackHref(s)}" title="Open ${label(s)} stack">${nameOf(p)} ${icon("stack", 14)}</a>`
  }
  // Local history uses problem IDs. A future import of more method problems
  // can shift the numeric positions of the lesson exercises in the planner.
  function storeProgress(k, data) {
    if (k === "schedule")
      return {
        ...data,
        seenById: Object.fromEntries(Object.entries(data.seen).map(([i, v]) => [byIndex(i).id, v])),
        seen: undefined,
      }
    if (k === "progress")
      return data.map((h) => ({
        ...h,
        answers: h.answers.map(({ idx, ...rest }) => ({ ...rest, id: byIndex(idx).id })),
      }))
    return data
  }
  const byIndex = (i) => window.bank.problems[i]
  function readProgress(k, data) {
    if (k === "schedule" && data.seenById) {
      const { seenById, ...rest } = data
      return {
        ...rest,
        seen: Object.fromEntries(
          Object.entries(seenById)
            .filter(([id]) => byId.has(id))
            .map(([id, v]) => [byId.get(id).index, v]),
        ),
      }
    }
    if (k === "progress")
      return data
        .map((h) => ({
          ...h,
          answers: h.answers
            .map(({ id, ...rest }) => (id ? { ...rest, idx: byId.get(id)?.index } : rest))
            .filter((a) => byIndex(a.idx) && !byIndex(a.idx).removed),
        }))
        .filter((h) => h.answers.length)
    return data
  }
  function starting() {
    sourceStack = screen === "stack" ? current : null
  }
  return {
    pages,
    hashes,
    storeProgress,
    readProgress,
    sharePanel,
    sharedRoute,
    previewVersions,
    resultTitle,
    route,
    header,
    init,
    page,
    mounted,
    follow,
    exercise,
    sourceLink,
    lessonEntry,
    modalOpen,
    modeFromLesson,
    syncTheme,
    action,
    starting,
    stackCode,
    decodeStack,
    dark: theme,
    firstSection: first.num,
    stackLimit: () => (screen === "stack" ? current?.count || Infinity : Infinity),
    historySource: () => (sourceStack ? { stack: sourceStack.id } : {}),
    pageTitle: () => (screen === "lesson" ? current.name : "FunCS"),
    bankTitle: () =>
      `<div class="row bank-title"><h1>Problem bank</h1>${link("#stacks", icon("stack", 16) + "Stacks")}</div>`,
    bookCount: () =>
      screen === "book" ? countFor(featured) : screen === "stack" ? countFor(current) : undefined,
  }
})()
