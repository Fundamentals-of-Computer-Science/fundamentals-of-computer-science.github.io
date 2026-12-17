import { useEffect, useLayoutEffect, useRef, useState } from "preact/hooks"
import { Action, Icon } from "./icons.jsx"
import { installFonts, localFont } from "./font-assets.mjs"
import {
  families,
  typeRoles,
  initialType,
  validType,
  sameType,
  typeMatches,
  typeSet,
  closest,
  choices,
  shuffleType,
  stack,
} from "./type.mjs"

function restore(key, active) {
  try {
    const { current, saved } = JSON.parse(localStorage.getItem(key) || "{}")
    if (validType(current) && Array.isArray(saved))
      return {
        current,
        saved: saved.filter((ids) => validType({ ...initialType, guided: false, ids })),
      }
  } catch {}
  return { current: { ...initialType, enabled: active }, saved: [] }
}

export function useType(key, active, compare) {
  const [restored] = useState(() => restore(key, active))
  const [state, set] = useState(restored.current)
  const [past, back] = useState([]),
    [future, forward] = useState([])
  const [fonts, load] = useState(families),
    [saved, save] = useState(restored.saved)
  const [hover, inspect] = useState(null),
    [persist, store] = useState(true)
  useLayoutEffect(() => installFonts(document, fonts), [fonts])
  useEffect(() => {
    try {
      const current = validType(state) ? state : restored.current
      localStorage.setItem(key, JSON.stringify({ current, saved }))
    } catch {
      store(false)
    }
  }, [state, saved])

  function change(next) {
    set(next)
    inspect(null)
    compare(false)
  }
  function commit(patch) {
    back([...past.slice(-49), state])
    forward([])
    change({ ...state, enabled: true, ...patch })
  }
  function undo() {
    if (!past.length) return
    forward([state, ...future])
    back(past.slice(0, -1))
    change(past.at(-1))
  }
  function redo() {
    if (!future.length) return
    back([...past, state])
    forward(future.slice(1))
    change(future[0])
  }
  const matches = typeMatches(state)
  const canShuffle = state.guided ? matches.length > 1 : !state.pins.every(Boolean)
  function shuffle() {
    if (canShuffle) commit({ ids: shuffleType(state, fonts) })
  }
  return {
    state,
    fonts,
    load,
    saved,
    save,
    hover,
    inspect,
    persist,
    commit,
    matches,
    canShuffle,
    shuffle,
    undo: past.length ? undo : null,
    redo: future.length ? redo : null,
  }
}

export function TypePanel({ tool, about }) {
  const { state, fonts, saved, save, inspect, commit, matches } = tool
  const { ids, pins, guided, enabled } = state
  const [role, select] = useState(0)
  const [section, view] = useState(guided ? "Sets" : "Fonts")
  const tab = !guided && section === "Sets" ? "Fonts" : section
  const [specimen, setSpecimen] = useState(false),
    [sample, editSample] = useState("")
  const testing = tab === "Fonts" && specimen
  const [query, search] = useState(""),
    [message, note] = useState("")
  const list = useRef(null),
    upload = useRef(null),
    timer = useRef(null)
  const face = (name) => fonts.find((font) => font.name === name)
  const favorite = saved.some((a) => sameType(a, ids))
  const custom = ids.some((name) => face(name).local)
  const suggested = typeSet(tool.hover || ids)
  const target = pins[role] && pins.includes(false) ? pins.indexOf(false) : role
  const available = choices(state, target, fonts)
  const options =
    tab === "Saved" ? saved.map((ids) => ({ ids })) : tab === "Fonts" ? available : matches
  const filtered = options.filter((item) =>
    (item.name ? item.name + " " + item.kind : item.ids.join(" "))
      .toLowerCase()
      .includes(query.toLowerCase().trim()),
  )
  const tabs = guided ? ["Sets", "Fonts", "Saved"] : ["Fonts", "Saved"]
  useEffect(() => () => clearTimeout(timer.current), [])
  useLayoutEffect(() => {
    list.current.scrollTop = 0
  }, [query, tab, target, guided, pins.join("")])
  function hint(text) {
    note(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => note(""), 3200)
  }
  function show(name) {
    view(name)
    search("")
    inspect(null)
    note("")
  }
  function lock(i) {
    const next = pins.map((pin, index) => (index === i ? !pin : pin))
    commit({ pins: next })
    if (!next[i]) select(i)
  }
  function mode(next) {
    if (next === guided) return
    const match = next && closest(state, matches)
    if (next && !match) return hint("Unlock a font to find a guided set.")
    commit({ guided: next, ids: next ? match.ids : ids })
    show(next ? "Sets" : "Fonts")
  }
  function choose(item) {
    if (tab === "Saved") {
      const guided = Boolean(typeSet(item.ids))
      commit({ ids: item.ids, guided, pins: initialType.pins })
      show(guided ? "Sets" : "Fonts")
    } else if (tab === "Sets") commit({ ids: item.ids })
    else {
      const next = pins.map((pin, i) => i === target || pin)
      commit({ ids: item.ids, pins: next })
      const open = [1, 2].map((n) => (target + n) % 3).find((i) => !next[i])
      if (open !== undefined) select(open)
      search("")
    }
  }
  async function add(event) {
    const file = event.target.files[0]
    event.target.value = ""
    if (!file) return
    try {
      const font = await localFont(file, fonts)
      tool.load([font, ...fonts])
      list.current.scrollTop = 0
      show("Fonts")
      hint("Added " + font.name + " for this session.")
    } catch {
      hint("Couldn’t read that font. Try TTF, OTF or WOFF.")
    }
  }
  function preview(item) {
    return {
      onPointerEnter: (e) => {
        if (e.pointerType === "mouse") inspect(item.ids)
      },
      onPointerLeave: () => inspect(null),
      onFocus: (e) => {
        if (e.target.matches(":focus-visible")) inspect(item.ids)
      },
      onBlur: () => inspect(null),
      onClick: () => choose(item),
    }
  }
  return (
    <>
      <div class="type-controls">
        <div class="row">
          <div class="seg modes" role="group" aria-label="Font pairing mode">
            <button aria-pressed={guided} onClick={() => mode(true)}>
              Guided
            </button>
            <button aria-pressed={!guided} onClick={() => mode(false)}>
              Free mix
            </button>
          </div>
          <label class="enable">
            <input
              type="checkbox"
              checked={enabled}
              onChange={() => commit({ enabled: !enabled })}
            />
            Apply type
          </label>
          <Action
            name="saved"
            label={favorite ? "Remove saved fonts" : "Save fonts"}
            filled={favorite}
            aria-pressed={favorite}
            onClick={() => {
              if (custom) return hint("Added files stay in memory. Download CSS to keep this set.")
              save(favorite ? saved.filter((a) => !sameType(a, ids)) : [ids, ...saved])
              hint(
                favorite
                  ? "Removed from saved fonts."
                  : tool.persist
                    ? "Saved in this browser."
                    : "Saved for this session.",
              )
            }}
          />
        </div>
        <div class="type-roles">
          {ids.map((name, i) => (
            <div class="type-row" data-active={tab === "Fonts" && target === i} key={i}>
              <button
                class="role-font"
                aria-label={"Edit " + typeRoles[i] + " font, " + name}
                onClick={() => {
                  if (pins[i]) lock(i)
                  select(i)
                  show("Fonts")
                }}
              >
                <span>{typeRoles[i]}</span>
                <b style={{ fontFamily: stack(face(name)) }}>{name}</b>
              </button>
              <Action
                name={pins[i] ? "lock" : "open"}
                aria-pressed={pins[i]}
                label={(pins[i] ? "Unlock " : "Lock ") + typeRoles[i] + " font"}
                onClick={() => lock(i)}
              />
            </div>
          ))}
        </div>
        <div class="row type-actions">
          <button class="dark" disabled={!tool.canShuffle} onClick={tool.shuffle}>
            <Icon name="shuffle" />
            Shuffle
          </button>
          <button disabled={!pins.some(Boolean)} onClick={() => commit({ pins: initialType.pins })}>
            Unlock all
          </button>
        </div>
        <div class="type-hint" role="status">
          {message ||
            (!enabled
              ? "Site fonts active. Pick a font or set to preview."
              : pins.every(Boolean)
                ? "All roles locked. Click a role to edit it."
                : tab === "Fonts"
                  ? "Pick a font to lock " + typeRoles[target].toLowerCase() + "."
                  : tab === "Saved"
                    ? "Choose a saved set to restore all three roles."
                    : matches.length +
                      " matching " +
                      (matches.length === 1 ? "set" : "sets") +
                      " · Click a role to choose a font.")}
        </div>
      </div>
      <div class="type-browser">
        <div class="type-tabs" role="group" aria-label="Browse type">
          {tabs.map((t) => (
            <button key={t} aria-pressed={tab === t} onClick={() => show(t)}>
              {t}{" "}
              <small>
                {t === "Saved" ? saved.length : t === "Sets" ? matches.length : available.length}
              </small>
            </button>
          ))}
          {!guided && (
            <button class="add-font" onClick={() => upload.current.click()}>
              + Add font
            </button>
          )}
          <input
            type="file"
            hidden
            ref={upload}
            aria-label="Load local font"
            accept=".ttf,.otf,.woff,.woff2"
            onChange={add}
          />
        </div>
        <div class="type-filter">
          <label class="type-search">
            <Icon name="search" size={16} />
            <input
              type="search"
              value={query}
              placeholder={tab === "Fonts" ? "Search name or style" : "Search by font name"}
              aria-label="Search fonts"
              onInput={(e) => search(e.target.value)}
            />
          </label>
          {tab === "Fonts" && (
            <button
              class="test-type"
              title="Try your own text"
              aria-label="Try your own text"
              aria-pressed={testing}
              onClick={() => setSpecimen(!specimen)}
            >
              Aa
            </button>
          )}
        </div>
        {testing && (
          <input
            class="type-sample"
            aria-label="Sample text"
            placeholder="Type a sample to compare"
            value={sample}
            onInput={(e) => editSample(e.target.value)}
          />
        )}
        <div ref={list} class="type-list">
          {filtered.map((item) =>
            item.name ? (
              <button
                class="font-choice"
                key={item.name}
                aria-pressed={item.name === ids[target]}
                {...preview(item)}
              >
                <span style={{ fontFamily: stack(face(item.name)) }}>{item.name}</span>
                <small>{item.kind}</small>
                {(target === 2 || testing) && (
                  <b
                    style={{
                      fontFamily: stack(face(item.name)),
                      fontWeight: target === 0 ? 700 : 400,
                    }}
                  >
                    {(testing && sample) ||
                      ["Ask for a name", "Prompt the user for their name.", "Il1 · 0O · != · =>"][
                        target
                      ]}
                  </b>
                )}
              </button>
            ) : (
              <button
                class="type-choice"
                key={item.ids.join()}
                aria-pressed={sameType(item.ids, ids)}
                {...preview(item)}
              >
                <strong style={{ fontFamily: stack(face(item.ids[0])) }}>{item.ids[0]}</strong>
                <span style={{ fontFamily: stack(face(item.ids[1])) }}>{item.ids[1]}</span>
                <code style={{ fontFamily: stack(face(item.ids[2])) }}>{item.ids[2]}</code>
                {sameType(item.ids, ids) && <Icon name="check" />}
              </button>
            ),
          )}
          {!filtered.length && (
            <p class="type-empty">
              {query
                ? "No fonts match your search."
                : tab === "Saved"
                  ? "Use the bookmark above to save your first set."
                  : "Unlock a role to choose another font."}
            </p>
          )}
        </div>
      </div>
      <footer class="type-foot">
        <span>
          {suggested ? (
            <>
              {suggested.url ? (
                <a href={suggested.url} target="_blank" rel="noreferrer">
                  {suggested.basis} · {suggested.credit}
                </a>
              ) : (
                <b>{suggested.basis}</b>
              )}
              <span>{suggested.note}</span>
            </>
          ) : (
            "Free mix · Any font can fill any role."
          )}
        </span>
        <Action name="info" label="Font pairing guide and licenses" onClick={about} />
      </footer>
    </>
  )
}
