// Use the real five-part lesson and preserve its native viewport and scroll behavior.
window.lessonQuestions = JSON.parse(parent.document.getElementById("question-bank").textContent)
document
  .getElementById("palette-theme")
  .before(parent.document.getElementById("book-fonts").cloneNode(true))
const host = parent.betaSite
const entry = host.lessonEntry()
const root = document.getElementById("root")
const html = document.documentElement
window.applyMode = (mode) => {
  html.dataset.theme = mode
}
window.applyMode(entry.theme)
React.render(<window.LessonBookSequence lesson={entry.lesson} />, root)

// An add-on next to the existing ungraded exercise directions in both layouts.
// The lesson renderer retains ownership of exercises, checks, recall and hints.
function connect() {
  for (const work of root.querySelectorAll(".lb-work-location")) {
    if (work.querySelector(".open-stack")) continue
    const a = document.createElement("a")
    a.className = "open-stack"
    a.href = entry.stackURL
    a.target = "_top"
    a.innerHTML = entry.stackIcon + "Practice all " + entry.count + " exercises"
    work.appendChild(a)
  }
  const stage = root.querySelector(".q-page")?.dataset.stage
  if (stage) parent.document.documentElement.dataset.questionStage = stage
  else delete parent.document.documentElement.dataset.questionStage
  host.modalOpen(!!root.querySelector('[role="dialog"]'))
}
new MutationObserver(connect).observe(root, {
  subtree: true,
  childList: true,
  attributes: true,
  attributeFilter: ["role"],
})
connect()
document.addEventListener("click", (e) => {
  const a = e.target.closest("a")
  if (!a) return
  const url = a.getAttribute("href")
  if (a.classList.contains("open-stack") || url === "/beta/") {
    e.preventDefault()
    host.follow(a.classList.contains("open-stack") ? "#stack/" + entry.id : "#book")
  } else if (url.startsWith("/")) {
    e.preventDefault()
    window.open(entry.primary + url, "_blank", "noopener")
  }
})
new MutationObserver(() => host.modeFromLesson(html.dataset.theme)).observe(html, {
  attributes: true,
  attributeFilter: ["data-theme"],
})
