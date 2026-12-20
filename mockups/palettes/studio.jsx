import { QuestionPanel, useQuestions } from "../questions/editor.jsx"
import { render } from "preact"
import { useEffect, useLayoutEffect, useRef, useState } from "preact/hooks"
import {
  arrange,
  candidates,
  choose,
  colors,
  initial,
  matches,
  plateFor,
  roles,
  rotate,
  shuffle,
  togglePin,
  unlock,
  valid,
} from "./model.mjs"
import { inkOn, portableCSS, themeCSS } from "./theme.mjs"
import { brandedHTML, funcs, Preview, project } from "./preview.jsx"
import { Icon, Action } from "./icons.jsx"
import { typeCSS, typeRoles } from "./type.mjs"
import { embedFonts, credits } from "./font-assets.mjs"
import { TypePanel, useType } from "./type-panel.jsx"
import { filters } from "./vision.mjs"

const projectCSS = (ids) => (funcs ? themeCSS(ids) : portableCSS(ids, project.mapping))
const views = funcs
  ? ["Example", "Pre-quiz", "Quiz", "Book", "Practice", "Workbench", "Progress"]
  : ["Default", "Light", "Dark"]

function VisionPicker({ value, change }) {
  const select = useRef(null)
  return (
    <div class="vision" data-active={Boolean(value)}>
      <label title={value ? "Simulating " + value : "Simulate color vision"}>
        <Icon name="eye" />
        <span>{value || "Color vision"}</span>
        <Icon name="down" size={13} />
        <select
          ref={select}
          aria-label="Color vision simulation"
          value={value}
          onChange={(e) => change(e.currentTarget.value)}
        >
          <option value="">No filter</option>
          {filters.map(({ name, description }) => (
            <option key={name} value={name}>
              {name} · {description}
            </option>
          ))}
        </select>
      </label>
      {value && (
        <Action
          name="close"
          label="Clear color vision filter"
          onClick={() => {
            change("")
            select.current.focus()
          }}
        />
      )}
    </div>
  )
}
function download(text, name, type) {
  const link = document.createElement("a")
  link.href = URL.createObjectURL(new Blob([text], { type }))
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1500)
}
function Inspector({ ids, type, about, close, questions }) {
  const dialog = useRef(null),
    code = useRef(null)
  const [note, notify] = useState("")
  const [portable, setPortable] = useState(false)
  const [scope, setScope] = useState(type.state.enabled ? "both" : "colors")
  const hasType = scope !== "colors"
  const hasColor = scope !== "type"
  const typeIds = type.state.ids
  const css =
    (hasColor ? (portable ? portableCSS(ids) : projectCSS(ids)) : "") +
    (hasType ? "\n" + typeCSS(typeIds, { portable, funcs, fonts: type.fonts }) : "")
  function fileCSS(html = false) {
    const base = html && !hasColor ? project.original || "" : ""
    return base + css + (hasType ? embedFonts(typeIds, type.fonts) : "")
  }
  const name =
    (portable ? "" : (funcs ? "FunCS" : project.name) + "-") +
    (hasColor ? "Wada-" + plateFor(ids).no : "Type")
  useLayoutEffect(() => {
    dialog.current.showModal()
  }, [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(css)
      notify("Copied")
    } catch {
      code.current.focus()
      code.current.select()
      notify(document.execCommand?.("copy") ? "Copied" : "CSS selected. Use your copy shortcut.")
    }
  }
  return (
    <dialog
      ref={dialog}
      onClose={close}
      aria-labelledby="dialog-title"
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close()
      }}
    >
      <div class="sheet">
        <div class="row">
          <h2 id="dialog-title">{about ? "Palette studio" : "Export"}</h2>
          <Action name="close" label="Close" onClick={() => dialog.current.close()} />
        </div>
        {about ? (
          <div class="guide">
            <h3>Type</h3>
            <p>
              In Guided, choose a set or click a role to lock a font. Only combinations that fit all
              locks stay in the list. A published pair covers the heading and body. The studio adds
              code options to those pairs. Published trios cover all three roles.
            </p>
            <p>
              Free mix lets you put any face in any role. Add font loads one file locally for this
              session. Turn off Apply type to compare with the page’s fonts while keeping your
              colors.
            </p>
            <details>
              <summary>Font credits and licenses</summary>
              <pre>{credits()}</pre>
            </details>
            <h3>Colors</h3>
            <p>
              Pick a swatch to lock it to the active role. Each next choice belongs to a numbered
              combination with all your locked colors. Click a role to edit it or use the lock to
              keep its current color.
            </p>
            <p>
              <b>Shuffle</b> tries another matching combination. <b>Rotate</b> moves the free colors
              between roles. Undo and redo work with the usual keyboard shortcuts.
            </p>
            <p>
              {funcs
                ? "The highlight tints the selected code and explanation, with a darker tint for the subgoal. Original shows the approved site colors."
                : "This static preview uses the page’s CSS variables. Choose Default, Light or Dark to check its theme. Scripts run only in the exported HTML."}{" "}
              A pair derives the console from its accent. A fourth color tints the page. Text shades
              adapt for contrast.
            </p>
            <p>
              <b>Color vision</b> simulates how the preview may look with different types of color
              vision deficiency. Try grayscale to check whether the code is still clear without
              color. The filter leaves swatches and exports unchanged.
            </p>
            <p>
              Saved palettes stay in this browser when storage is available. The preview and its
              exports are separate from the published site.
            </p>
            <h3>Sanzo Wada · A Dictionary of Colour Combinations</h3>
            <p>
              159 colors across 348 combinations.{" "}
              <a
                href="https://github.com/mattdesl/dictionary-of-colour-combinations"
                target="_blank"
                rel="noreferrer"
              >
                Source data and license
              </a>
            </p>
            <details>
              <summary>Credits and license</summary>
              <pre>{document.querySelector("#credits").textContent}</pre>
            </details>
          </div>
        ) : (
          <>
            {type.state.enabled && (
              <div role="group" aria-label="Styles to export" class="seg formats">
                {["both", "colors", "type"].map((value, i) => (
                  <button
                    key={value}
                    aria-pressed={scope === value}
                    onClick={() => {
                      setScope(value)
                      notify("")
                    }}
                  >
                    {["Both", "Colors", "Type"][i]}
                  </button>
                ))}
              </div>
            )}
            {hasColor && (
              <div class="summary">
                {ids.map((id, i) => (
                  <div key={i}>
                    <i style={{ background: colors[id].hex }} />
                    <b>{roles[i]}</b>
                    <span>{colors[id].name}</span>
                    <code>{colors[id].hex}</code>
                  </div>
                ))}
              </div>
            )}
            {hasType && (
              <div class="type-summary">
                {typeIds.map((font, i) => (
                  <div key={i}>
                    <span>{typeRoles[i]}</span>
                    <span style={{ fontFamily: '"' + font + '"' }}>{font}</span>
                  </div>
                ))}
              </div>
            )}
            {(funcs || project.mapping || hasType) && (
              <div class="seg formats" role="group" aria-label="Export format">
                {[funcs ? "FunCS" : "Project", "Portable CSS"].map((label, i) => (
                  <button
                    key={label}
                    aria-pressed={portable === Boolean(i)}
                    onClick={() => {
                      setPortable(Boolean(i))
                      notify("")
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
            <p>
              {hasType ? (
                <>
                  Copy CSS uses font names{portable ? " and portable variables" : ""}. Downloads
                  embed the selected fonts.{" "}
                  {type.fonts.some((f) => f.local && typeIds.includes(f.name)) &&
                    "Only share added fonts if their license allows it."}
                </>
              ) : portable || (!funcs && !project.mapping) ? (
                "Use the --palette-* variables in any project. Light and dark follow the system unless you set data-theme on the root element."
              ) : funcs ? (
                "Load this CSS after the site and lesson styles. The HTML includes the interactive lesson and your edited questions."
              ) : (
                "Load this CSS after your project styles. The HTML includes your page, the palette and your CSS mapping."
              )}
            </p>
            <textarea ref={code} aria-label="Theme CSS" readOnly value={css} spellcheck={false} />
            {funcs && !portable && (
              <div class="qe-export">
                <div>
                  <b>Lesson questions</b>
                  <p>
                    {questions.error ||
                      questions.deck.pre.length +
                        " pre-quiz · " +
                        questions.deck.quiz.length +
                        " quiz · Included in HTML"}
                  </p>
                </div>
                <button
                  onClick={() =>
                    download(
                      JSON.stringify(questions.deck, null, 2),
                      "FunCS-questions.json",
                      "application/json",
                    )
                  }
                >
                  JSON
                </button>
              </div>
            )}
            <div class="deliver">
              <button class="dark" onClick={copy}>
                <Icon name="copy" />
                Copy CSS
              </button>
              <button onClick={() => download(fileCSS(), name + ".css", "text/css")}>
                <Icon name="download" />
                CSS
              </button>
              {!portable && (
                <button
                  disabled={funcs && !!questions.error}
                  onClick={() =>
                    download(
                      brandedHTML(fileCSS(true), funcs ? questions.student : null),
                      name + ".html",
                      "text/html",
                    )
                  }
                >
                  <Icon name="download" />
                  HTML
                </button>
              )}
            </div>
            <span role="status">{note}</span>
          </>
        )}
      </div>
    </dialog>
  )
}

const key = funcs ? "funcs.palette-studio.v1" : "palette-studio.v1." + project.name
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(key))
    if (valid(data?.palette) && Array.isArray(data.saved))
      return {
        palette: data.palette,
        saved: data.saved.filter((ids) => Array.isArray(ids) && plateFor(ids)),
      }
  } catch {}
  return { palette: initial, saved: [] }
}
const restored = load()
const numbered = (no) => String(no).padStart(3, "0")
const same = (a, b) => a.join() === b.join()
function Studio() {
  const [s, set] = useState(restored.palette)
  const [past, remember] = useState([]),
    [future, ahead] = useState([])
  const [saved, save] = useState(restored.saved),
    [persist, canPersist] = useState(true)
  const [tab, show] = useState("Colors"),
    [query, search] = useState("")
  const [hover, inspect] = useState(null)
  const [vision, setVision] = useState("")
  const [phone, device] = useState(false),
    [original, compare] = useState(false),
    [expanded, expand] = useState(false)
  const [modal, open] = useState(null),
    [page, onPage] = useState(views[0])
  const [tool, switchTool] = useState(document.body.dataset.start)
  const typing = tool === "type",
    building = tool === "questions"
  const type = useType(key + ".type", typing, compare)
  const [hint, tell] = useState("")
  const frame = useRef(null),
    grid = useRef(null),
    timer = useRef(null)
  const questions = useQuestions(frame, building)
  const testing = building && questions.mode !== "edit"
  useLayoutEffect(() => {
    if (questions.focus) expand(false)
  }, [questions.focus])
  const { ids, pins, target } = s
  const plate = plateFor(ids)
  const options = candidates(s),
    sets = matches(s)
  const free = pins.filter((x) => !x).length
  const canShuffle = free > 1 || (free === 1 && sets.length > 1)
  const favorite = saved.some((a) => same(a, ids))
  const shown = hover?.ids || ids
  const displayed = tab === "Saved" || original ? ids : shown
  const activeType = typing && type.hover ? type.hover : type.state.enabled ? type.state.ids : null
  const css = original
    ? (project.original ?? "")
    : projectCSS(shown) +
      (activeType ? "\n" + typeCSS(activeType, { funcs, fonts: type.fonts }) : "")
  const undoAction = building ? questions.undo : typing ? type.undo : past.length ? undo : null
  const redoAction = building ? questions.redo : typing ? type.redo : future.length ? redo : null
  function changeTool(next) {
    if (tool === next) return
    switchTool(next)
    inspect(null)
    type.inspect(null)
    compare(false)
  }
  function message(text) {
    tell(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => tell(""), 2800)
  }
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify({ palette: s, saved }))
    } catch {
      canPersist(false)
    }
  }, [s, saved])
  function clean() {
    inspect(null)
    search("")
    tell("")
  }
  function commit(next) {
    if (next === s) return
    remember([...past.slice(-69), s])
    ahead([])
    set(next)
    clean()
    compare(false)
  }
  function undo() {
    if (!past.length) return
    ahead([s, ...future])
    set(past.at(-1))
    remember(past.slice(0, -1))
    clean()
    compare(false)
  }
  function redo() {
    if (!future.length) return
    remember([...past, s])
    set(future[0])
    ahead(future.slice(1))
    clean()
    compare(false)
  }
  useEffect(() => {
    const keys = (e) => {
      if (modal) return
      if (e.key === "Escape") {
        expand(false)
        compare(false)
        inspect(null)
        type.inspect(null)
      }
      if (e.target.matches?.("input,textarea,select")) return
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault()
        if (e.shiftKey) redoAction?.()
        else undoAction?.()
      }
      if (
        !building &&
        e.code === "Space" &&
        e.target === document.body &&
        (typing ? type.canShuffle : canShuffle)
      ) {
        e.preventDefault()
        if (typing) type.shuffle()
        else commit(shuffle(s))
      }
    }
    document.addEventListener("keydown", keys)
    return () => document.removeEventListener("keydown", keys)
  })
  const fixed = ids.map((id, i) => (pins[i] ? id : "-")).join(".")
  useLayoutEffect(() => {
    if (grid.current) grid.current.scrollTop = 0
  }, [fixed, tab, query])
  const switchTab = (t) => {
    show(t)
    clean()
  }
  function edit(i) {
    if (pins[i]) commit(togglePin(s, i))
    else set({ ...s, target: i })
    switchTab("Colors")
    compare(false)
  }
  function size(n) {
    if (n === ids.length) return
    const possible = matches(s, n)
    if (!possible.length) {
      message("Unlock a color to try this palette size.")
      return
    }
    const best = possible.sort(
      (a, b) =>
        b.ids.filter((id) => ids.includes(id)).length -
        a.ids.filter((id) => ids.includes(id)).length,
    )[0]
    commit(arrange(s, best))
    switchTab("Colors")
  }
  function bookmark(a) {
    const remove = saved.some((b) => same(a, b))
    save(remove ? saved.filter((b) => !same(a, b)) : [a, ...saved])
    message(
      remove
        ? "Removed from saved palettes."
        : persist
          ? "Saved in this browser."
          : "Saved for this session only.",
    )
  }
  const q = query.trim().toLowerCase()
  const find = (id) =>
    colors[id].name.toLowerCase().includes(q) || colors[id].hex.toLowerCase().includes(q)
  const tiles = options.filter((o) => find(o.id))
  const rows = (tab === "Saved" ? saved.map((a) => ({ no: plateFor(a).no, ids: a })) : sets).filter(
    (p) => numbered(p.no).includes(q.replace(/^#/, "")) || p.ids.some(find),
  )
  const info = hover?.id != null ? colors[hover.id] : null
  const explain = !free
    ? "All colors locked. Click a role to change it."
    : roles[target] + " · Pick a color to lock it"
  const pageChange = (value) => {
    if (value === "Pre-quiz" || value === "Quiz") {
      changeTool("questions")
      questions.navigate(value === "Quiz" ? "quiz" : "pre", 0)
      return
    }
    if (building) changeTool("colors")
    const doc = frame.current?.contentDocument
    const showExample = () =>
      doc?.getElementById("reader")?.contentWindow?.setQuestionPreview?.({ stage: "example" })
    if (value === "Example" && doc?.getElementById("reader")) {
      showExample()
      return
    }
    if (funcs)
      frame.current?.contentDocument?.defaultView?.betaSite?.follow(
        {
          Example: "#lesson/c0-1",
          Book: "#book",
          Practice: "#quick-start",
          Workbench: "#workbench",
          Progress: "#progress",
        }[value],
      )
    if (value === "Example")
      doc?.getElementById("reader")?.addEventListener("load", showExample, { once: true })
    onPage(value)
  }
  return (
    <div
      class={
        "studio" + (expanded && !questions.focus ? " expanded" : "") + (testing ? " testing" : "")
      }
    >
      <aside class={building ? "qe-aside" : typing ? "type-panel" : ""}>
        <header class="brand">
          <span class="mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <h1>Palette studio</h1>
          <div class="seg toolswitch" role="group" aria-label="Design tool">
            <button aria-pressed={tool === "colors"} onClick={() => changeTool("colors")}>
              Color
            </button>
            <button aria-pressed={typing} onClick={() => changeTool("type")}>
              Type
            </button>
            {funcs && (
              <button
                class="qe-tab"
                aria-pressed={building}
                onClick={() => {
                  changeTool("questions")
                  questions.run("edit")
                }}
              >
                Questions
              </button>
            )}
          </div>
          <Action
            name="undo"
            label="Undo"
            disabled={!undoAction}
            onClick={undoAction || undefined}
          />
          <Action
            name="redo"
            label="Redo"
            disabled={!redoAction}
            onClick={redoAction || undefined}
          />
        </header>
        {building ? (
          <QuestionPanel tool={questions} download={download} />
        ) : typing ? (
          <TypePanel tool={type} about={() => open("info")} />
        ) : (
          <>
            <div class="editor">
              <div class="row plate">
                <span class="size-label">Colors</span>
                <div class="seg" role="group" aria-label="Colors in combination">
                  {[2, 3, 4].map((n) => (
                    <button
                      key={n}
                      aria-pressed={ids.length === n}
                      aria-label={n + " colors"}
                      onClick={() => size(n)}
                    >
                      {n}
                    </button>
                  ))}
                </div>
                <span class="number">No. {numbered(plateFor(displayed).no)}</span>
                <Action
                  name="saved"
                  label={favorite ? "Remove saved palette" : "Save palette"}
                  filled={favorite}
                  aria-pressed={favorite}
                  onClick={() => bookmark(ids)}
                />
              </div>
              <div class="roles">
                {displayed.map((id, i) => {
                  const c = colors[id],
                    locked = pins[i]
                  return (
                    <div
                      key={i}
                      class={"role" + (i === target ? " target" : "")}
                      style={{ "--pigment": c.hex, "--on": inkOn(c.hex) }}
                    >
                      <button
                        class="role-pick"
                        title={c.name + " · " + c.hex}
                        aria-pressed={target === i}
                        aria-label={"Edit " + roles[i] + ", " + c.name}
                        onClick={() => edit(i)}
                      >
                        <span class="paint">
                          <code>{c.hex}</code>
                        </span>
                        <span class="role-label">{roles[i]}</span>
                      </button>
                      <Action
                        name={locked ? "lock" : "open"}
                        label={(locked ? "Unlock " : "Lock ") + roles[i]}
                        aria-pressed={locked}
                        onClick={() => {
                          commit(togglePin(s, i))
                          switchTab("Colors")
                        }}
                      />
                    </div>
                  )
                })}
              </div>
              <div class="actions">
                <button
                  class="dark"
                  disabled={!canShuffle}
                  title={
                    canShuffle
                      ? "Try another valid assignment"
                      : "No other assignment fits the locks"
                  }
                  onClick={() => commit(shuffle(s))}
                >
                  <Icon name="shuffle" />
                  {pins.some(Boolean) ? "Shuffle unlocked" : "Shuffle"}
                </button>
                <button
                  title="Rotate unlocked colors between roles"
                  disabled={free < 2}
                  onClick={() => commit(rotate(s))}
                >
                  <Icon name="rotate" />
                  Rotate
                </button>
              </div>
              <div class="help row">
                <span aria-live="polite">
                  {hint ||
                    (!canShuffle && free === 1
                      ? "Only one match left. Lock it or edit a role."
                      : explain)}
                </span>
                {pins.some(Boolean) && (
                  <button
                    class="text"
                    onClick={() => {
                      commit(unlock(ids))
                      switchTab("Colors")
                    }}
                  >
                    Unlock all
                  </button>
                )}
              </div>
            </div>
            <nav aria-label="Browse the dictionary">
              {[
                ["Colors", options.length],
                ["Sets", sets.length],
                ["Saved", saved.length],
              ].map(([t, n]) => (
                <button key={t} aria-pressed={tab === t} onClick={() => switchTab(t)}>
                  {t} <small>{n}</small>
                </button>
              ))}
            </nav>
            <div class="finder">
              <Icon name="search" size={16} />
              <input
                aria-label="Search dictionary"
                placeholder={
                  tab === "Colors" ? "Search by color or hex" : "Search by color or set number"
                }
                value={query}
                onInput={(e) => {
                  search(e.target.value)
                  inspect(null)
                }}
              />
              {query && <Action name="close" label="Clear search" onClick={() => search("")} />}
            </div>
            <div
              class="catalog"
              ref={grid}
              onPointerLeave={() => inspect(null)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) inspect(null)
              }}
            >
              {tab === "Colors" ? (
                <div
                  class={
                    "tiles" + (tiles.length <= 7 ? " list" : tiles.length <= 24 ? " medium" : "")
                  }
                  onKeyDown={(e) => {
                    const grid = e.currentTarget
                    const cols = getComputedStyle(grid).gridTemplateColumns.split(" ").length
                    const delta = { ArrowUp: -cols, ArrowDown: cols, ArrowLeft: -1, ArrowRight: 1 }[
                      e.key
                    ]
                    if (!delta) return
                    e.preventDefault()
                    const index = Array.from(grid.children).indexOf(e.target)
                    grid.children[index + delta]?.focus()
                  }}
                >
                  {tiles.map((o) => {
                    const c = colors[o.id],
                      next = choose(s, o)
                    const preview = () => inspect({ ...next, id: o.id })
                    return (
                      <button
                        key={o.id}
                        aria-label={c.name + " " + c.hex}
                        title={c.name + " · " + c.hex}
                        style={{ "--pigment": c.hex, "--on": inkOn(c.hex) }}
                        onPointerMove={(e) => {
                          if (e.pointerType !== "touch" && hover?.id !== o.id) preview()
                        }}
                        onFocus={(e) => {
                          if (e.target.matches(":focus-visible")) preview()
                        }}
                        onClick={() => commit(next)}
                      >
                        <i>{ids.includes(o.id) && <span />}</i>
                        {tiles.length <= 7 && (
                          <>
                            <span>{c.name}</span>
                            <code>{c.hex}</code>
                          </>
                        )}
                      </button>
                    )
                  })}
                </div>
              ) : (
                rows.map((p) => {
                  const next = tab === "Saved" ? unlock(p.ids) : arrange(s, p)
                  return (
                    <div class="set" key={next.ids.join()}>
                      <button
                        aria-label={"Use set " + p.no}
                        onPointerMove={(e) => {
                          if (e.pointerType !== "touch" && (!hover || !same(hover.ids, next.ids)))
                            inspect({ ...next, no: p.no })
                        }}
                        onClick={() => {
                          commit(next)
                          switchTab("Colors")
                        }}
                      >
                        <code>{numbered(p.no)}</code>
                        <span>
                          {next.ids.map((id) => (
                            <i
                              key={id}
                              title={colors[id].name}
                              style={{ background: colors[id].hex }}
                            />
                          ))}
                        </span>
                        {same(ids, next.ids) && <Icon name="check" size={16} />}
                      </button>
                      {tab === "Saved" && (
                        <Action
                          name="close"
                          label={"Remove saved set " + p.no}
                          onClick={() => {
                            inspect(null)
                            bookmark(next.ids)
                          }}
                        />
                      )}
                    </div>
                  )
                })
              )}
              {(tab === "Colors" ? !tiles.length : !rows.length) && (
                <div class="empty">
                  {tab === "Saved" && !saved.length ? (
                    <>
                      <Icon name="saved" size={24} />
                      <b>No saved palettes yet</b>
                      <p>Use the bookmark beside the set number to keep a palette here.</p>
                    </>
                  ) : tab === "Colors" && !free ? (
                    <>
                      <Icon name="lock" size={22} />
                      <b>Combination {numbered(plate.no)} complete</b>
                      <button onClick={() => bookmark(ids)}>
                        {favorite ? "Remove bookmark" : "Save palette"}
                      </button>
                    </>
                  ) : (
                    <>
                      <b>No matches</b>
                      <button onClick={() => search("")}>Clear search</button>
                    </>
                  )}
                </div>
              )}
            </div>
            <footer>
              {info ? (
                <>
                  <i style={{ background: info.hex }} />
                  <b>{info.name}</b>
                  <code>{info.hex}</code>
                </>
              ) : (
                <>
                  <span>Sanzo Wada</span>
                  <span>·</span>
                  <span>348 combinations</span>
                </>
              )}
              <Action name="info" label="How it works and credits" onClick={() => open("info")} />
            </footer>
          </>
        )}
      </aside>
      <section class="canvas">
        <div class="toolbar">
          <div class="row views">
            <label class="page">
              {page}
              <Icon name="down" size={14} />
              <select
                aria-label={funcs ? "Preview page" : "Preview theme"}
                value={page}
                onChange={(e) => pageChange(e.target.value)}
              >
                {views.map((label) => (
                  <option key={label}>{label}</option>
                ))}
              </select>
            </label>
            <div class="devices seg">
              <Action
                name="desktop"
                label="Desktop preview"
                aria-pressed={!phone}
                onClick={() => device(false)}
              />
              <Action
                name="phone"
                label="Phone preview"
                aria-pressed={phone}
                onClick={() => device(true)}
              />
            </div>
            <Action
              name={expanded ? "shrink" : "expand"}
              label={expanded ? "Show controls" : "Expand preview"}
              onClick={() => expand(!expanded)}
            />
          </div>
          <div class="row tools">
            <VisionPicker value={vision} change={setVision} />
            <button
              class="original"
              aria-pressed={original}
              aria-label={original ? "Show palette" : "Show original site colors"}
              title={original ? "Show palette" : "Show original site colors"}
              onClick={() => compare(!original)}
            >
              <Icon name="compare" />
              <span>{original ? "Show palette" : "Original"}</span>
            </button>
            <button
              class="dark"
              aria-label="Export palette"
              title="Export palette"
              onClick={() => open("export")}
            >
              <Icon name="download" />
              <span>Export</span>
            </button>
          </div>
        </div>
        <Preview
          fonts={type.fonts}
          css={css}
          frame={frame}
          reading={building && (expanded || testing)}
          phone={phone}
          page={page}
          onPage={onPage}
          vision={vision}
        />
      </section>
      {modal && (
        <Inspector
          questions={questions}
          about={modal === "info"}
          type={type}
          ids={ids}
          close={() => open(null)}
        />
      )}
    </div>
  )
}
render(<Studio />, document.getElementById("studio"))
