// Review controls live outside the student frame, in place of the site navigation.
const sectionStudy = (() => {
  const choices = [
    ["current", "Current"],
    ["book", "Book & workbook"],
    ["margin", "Margins"],
    ["handoff", "Handoff"],
    ["combined", "Combined"],
  ]
  const menu = [...choices, ["samples", "Later chapters"]]
  const styles = [
    ["adaptive", "Adaptive", "M2 6h18M8 6v10M8 11h12"],
    ["flow", "Flow split", "M2 9h5c4 0 3-4 7-4h6M7 9c4 0 3 4 7 4h6"],
    ["caption", "Caption", "M13 2v9M2 11h18"],
    ["columns", "Columns", "M2 7h18M11 7v9"],
  ]
  let layout = "combined"
  let block = "flow"
  try {
    const stored = localStorage.getItem("funcs.section-layout.v1")
    if (choices.some(([id]) => id === stored)) layout = stored
    const saved = localStorage.getItem("funcs.reading-style.v1")
    if (styles.some(([id]) => id === saved)) block = saved
  } catch {
    /* Keep the switcher usable in a file viewer. */
  }
  if (new URLSearchParams(location.search).get("samples") === "long") layout = "samples"
  function choose(id) {
    if (layout === "samples" || id === "samples") {
      const url = new URL(location.href)
      if (id === "samples") url.searchParams.set("samples", "long")
      else url.searchParams.delete("samples")
      if (location.protocol.startsWith("http")) history.replaceState(history.state, "", url)
      document.querySelector("#reader")?.contentWindow?.scrollTo(0, 0)
    }
    layout = id
    try {
      if (id !== "samples") localStorage.setItem("funcs.section-layout.v1", layout)
    } catch {}
    document
      .querySelectorAll("[data-layout]")
      .forEach((b) => b.setAttribute("aria-pressed", b.dataset.layout === id))
    const picker = document.querySelector(".study-layout")
    if (picker) picker.value = id
    document.querySelector("#reader")?.contentWindow?.showStudy?.(id)
  }
  function compare(id) {
    if (id === block || !styles.some(([key]) => id === key)) return
    block = id
    try {
      localStorage.setItem("funcs.reading-style.v1", block)
    } catch {}
    document
      .querySelectorAll("[data-reading-style]")
      .forEach((b) => b.setAttribute("aria-pressed", b.dataset.readingStyle === block))
    document.querySelector(".study-block-select").value = block
    document.querySelector("#reader")?.contentWindow?.showReadingStyle?.(block)
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-layout]")
    if (b) choose(b.dataset.layout)
    const option = e.target.closest("button[data-reading-style]")
    if (option) compare(option.dataset.readingStyle)
  })
  document.addEventListener("change", (e) => {
    if (e.target.matches(".study-layout")) choose(e.target.value)
    if (e.target.matches(".study-block-select")) compare(e.target.value)
  })
  return {
    choose,
    get layout() {
      return layout
    },
    get block() {
      return block
    },
    header(dark) {
      return `<div class="study-bar">
        <a class="brand" href="#book" aria-label="FunCS book"><span class="logo"><b>&gt;_</b>FunCS</span></a>
        <span class="study-name">Layout study</span>
        <div role="group" aria-label="Compare layouts">${choices.map(([id, name]) => `<button data-layout="${id}" aria-pressed="${layout === id}">${name}</button>`).join("")}</div>
        <select class="study-layout" aria-label="Compare layouts">${menu.map(([id, name]) => `<option value="${id}" ${layout === id ? "selected" : ""}>${name}</option>`).join("")}</select>
        <div class="study-blocks">
          <span>Code blocks</span>
          <div role="group" aria-label="Compare code blocks">
            ${styles.map(([id, name, path]) => `<button data-reading-style="${id}" aria-pressed="${block === id}"><svg width="22" height="18" viewBox="0 0 22 18" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><rect x="1.5" y="1.5" width="19" height="15" rx="2.5"/><path d="${path}"/></svg>${name}</button>`).join("")}
          </div>
          <select class="study-block-select" aria-label="Compare code blocks">${styles.map(([id, name]) => `<option value="${id}" ${block === id ? "selected" : ""}>${name}</option>`).join("")}</select>
        </div>
        ${ib("theme", dark ? "sun" : "moon", dark ? "Light mode" : "Dark mode")}
      </div>`
    },
  }
})()
window.sectionStudy = sectionStudy
