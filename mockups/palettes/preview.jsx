import { useLayoutEffect, useRef, useState } from "preact/hooks"
import { filters, matrixValues } from "./vision.mjs"
import { installFonts } from "./font-assets.mjs"
import { applyCSS, previewSource } from "./project.mjs"

const source = JSON.parse(document.querySelector("#site-source").textContent)
export const project = JSON.parse(document.querySelector("#palette-project").textContent)
export const funcs = project.kind === "funcs"
const preview = previewSource(source, project.kind)
export function brandedHTML(css, deck) {
  const html = applyCSS(source, css)
  return deck
    ? html.replace(
        /(<script id="question-bank" type="application\/json">)[^<]*(<\/script>)/,
        (_, start, end) => start + JSON.stringify(deck).replaceAll("<", "\\u003c") + end,
      )
    : html
}

// Keep the filter outside the site and its nested lesson. Switching filters
// only repaints the preview, leaving the lesson state and exported CSS intact.
function VisionFilters() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        {filters.map(({ name, rgb }) => (
          <filter key={name} id={"vision-" + name} color-interpolation-filters="linearRGB">
            <feColorMatrix type="matrix" values={matrixValues(rgb)} />
          </filter>
        ))}
      </defs>
    </svg>
  )
}

export function Preview({ css, phone, frame, onPage, page, vision, fonts, reading }) {
  const wrapper = useRef(null)
  const style = useRef(css)
  const available = useRef(fonts)
  const mode = useRef(page)
  const defaultTheme = useRef(null)
  const [failed, setFailed] = useState(false)
  const apply = () => {
    const doc = frame.current?.contentDocument
    if (!doc) return
    if (!funcs) {
      const theme = mode.current === "Default" ? defaultTheme.current : mode.current.toLowerCase()
      if (theme === null) doc.documentElement.removeAttribute("data-theme")
      else doc.documentElement.dataset.theme = theme
    }
    const reader = funcs ? doc.getElementById("reader") : null
    for (const part of [doc, reader?.contentDocument]) {
      installFonts(part, available.current)
      const slot = part?.getElementById("palette-theme")
      if (slot && slot.textContent !== style.current) slot.textContent = style.current
    }
  }
  // Retain the live page, its selected line, and its scroll position through edits.
  useLayoutEffect(() => {
    const node = frame.current
    let doc
    const trackPage = () => {
      const labels = {
        lesson:
          { pre: "Pre-quiz", quiz: "Quiz" }[doc.documentElement.dataset.questionStage] || "Example",
        book: "Book",
        home: "Practice",
        bank: "Workbench",
        progress: "Progress",
      }
      onPage(labels[doc.documentElement.dataset.view] ?? "Practice")
    }
    const pages = new MutationObserver(trackPage)
    const ready = () => {
      doc = node.contentDocument
      if (!doc) return setFailed(true)
      pages.disconnect()
      if (funcs) {
        pages.observe(doc.documentElement, {
          attributes: true,
          attributeFilter: ["data-view", "data-question-stage"],
        })
        trackPage()
        doc.addEventListener("load", apply, true)
      } else {
        defaultTheme.current = doc.documentElement.getAttribute("data-theme")
      }
      apply()
    }
    node.addEventListener("load", ready)
    node.srcdoc = preview
    return () => {
      pages.disconnect()
      node.removeEventListener("load", ready)
      doc?.removeEventListener("load", apply, true)
    }
  }, [])
  useLayoutEffect(() => {
    available.current = fonts
    style.current = css
    mode.current = page
    apply()
  }, [css, page, fonts])
  useLayoutEffect(() => {
    const area = wrapper.current,
      element = frame.current
    function fit() {
      const { clientWidth: w, clientHeight: h } = area
      if (!w || !h) return
      // Let a small screen use the lesson's native responsive layout for
      // interactions instead of shrinking desktop controls into a thumbnail.
      const native = reading && window.innerWidth <= 805 && !phone
      const scale = native
        ? 1
        : phone
          ? Math.min(w / 390, h / 820, 1)
          : Math.min(w / 1130, h / 765, 1)
      Object.assign(element.style, {
        width: (phone ? 390 : Math.floor(w / scale)) + "px",
        height: (phone ? 820 : Math.floor(h / scale)) + "px",
        transform: `translate(-50%,-50%) scale(${scale})`,
        borderRadius: (phone ? 24 : 12) / scale + "px",
      })
    }
    fit()
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(fit)
    observer?.observe(area)
    window.addEventListener("resize", fit)
    if (funcs) {
      const book = element.contentDocument?.getElementById("reader")?.contentDocument
      book?.querySelectorAll(".x-switch button")[phone ? 1 : 0]?.click()
    }
    return () => {
      observer?.disconnect()
      window.removeEventListener("resize", fit)
    }
  }, [phone, reading])
  return (
    <main class="stage">
      <VisionFilters />
      <div
        class="viewport"
        ref={wrapper}
        style={{ filter: vision ? "url(#vision-" + vision + ")" : "none" }}
      >
        <iframe
          title={funcs ? "Interactive FunCS preview" : project.name + " preview"}
          sandbox={funcs ? undefined : "allow-same-origin"}
          hidden={failed}
          ref={frame}
        />
        {failed && (
          <p class="startup">
            This viewer blocks the embedded site. Open the downloaded studio in a browser to see the
            live preview.
          </p>
        )}
      </div>
    </main>
  )
}
