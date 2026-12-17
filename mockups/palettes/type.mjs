import families from "./fonts/catalog.json" with { type: "json" }
export { families }
export const typeRoles = ["Heading", "Body", "Code"]

// Each entry is an ordered heading/body pair, followed by its allowed code faces.
// Published pairs are credited separately from the code choices made here.
const themes = ["Published trio", "Themes.dev", "https://www.themes.dev/tools/font-pairing/"]
const colors = ["Published pair", "Colors & Fonts", "https://www.colorsandfonts.com/font-pairing/"]
const lil = ["Published pair", "lilType", "https://lilagents.com/tools/type/"]
const local = ["Studio pick"]
const source = "Source Code Pro",
  jet = "JetBrains Mono",
  fira = "Fira Code",
  narrow = "Inconsolata",
  typewriter = "Courier Prime"
const recipes = [
  [
    "Lora",
    "Source Sans 3",
    [source, narrow, jet],
    "Curved serifs distinguish the lesson title from the instructions.",
    colors,
  ],
  [
    "Inter",
    "Inter",
    [jet],
    "Weight separates headings from labels. A taller mono keeps small code clear.",
    themes,
  ],
  [
    "DM Serif Display",
    "DM Sans",
    [jet, fira],
    "High contrast in the title, round open forms in the explanation.",
    colors,
  ],
  [
    "Source Serif 4",
    "Source Sans 3",
    [source, fira],
    "Try the Adobe Source family across all three roles.",
    local,
  ],
  [
    "Montserrat",
    "Merriweather",
    [narrow, source],
    "Wide geometric titles frame a compact, bookish reading face.",
    lil,
  ],
  [
    "Newsreader",
    "Inter",
    [jet, typewriter],
    "A newspaper headline over a restrained interface.",
    ["Published pair", "FontVisual", "https://fontvisual.com/font-pairings/newsreader/inter"],
  ],
  [
    "Source Sans 3",
    "Source Sans 3",
    [source],
    "Compare the same forms in proportional text and fixed-width code.",
    themes,
  ],
  [
    "Cormorant Garamond",
    "Montserrat",
    [narrow, typewriter],
    "Fine strokes in the title contrast with broad, geometric body text.",
    ["Published pair", "Stacky Tools", "https://stackytools.com/design/font-pairing/"],
  ],
  [
    "Lora",
    "Inter",
    [fira, jet],
    "A softer title with tightly spaced controls and sturdy code.",
    lil,
  ],
  [
    "Bitter",
    "Atkinson Hyperlegible",
    [jet, source, fira],
    "Heavy slab serifs mark the title. Compare I, l and 1 in the text.",
    local,
  ],
  [
    "Montserrat",
    "Lora",
    [typewriter, narrow],
    "A geometric title with a more calligraphic reading rhythm.",
    ["Published pair", "Fontduet", "https://fontduet.com/"],
  ],
  [
    "Atkinson Hyperlegible",
    "Atkinson Hyperlegible",
    [narrow, jet],
    "Check how O, 0, B and 8 differ in the lesson and the console.",
    local,
  ],
  [
    "DM Sans",
    "DM Sans",
    [fira, narrow],
    "Use size and weight for hierarchy, then compare the code widths.",
    local,
  ],
  [
    "Source Sans 3",
    "Source Serif 4",
    [source, typewriter],
    "Reverse the Source pairing to put the serifs in the reading text.",
    local,
  ],
  [
    "JetBrains Mono",
    "Inter",
    [jet, fira],
    "Repeat the shapes of the code in the title.",
    ["Published pair", "Stacky Tools", "https://stackytools.com/design/font-pairing/"],
  ],
  [
    "Bitter",
    "DM Sans",
    [typewriter, source],
    "Square terminals in the heading echo the typewriter details.",
    local,
  ],
]
// Show one of each pair before the alternates for its code font.
export const sets = recipes
  .flatMap(([heading, body, codes, note, [basis, credit, url]]) =>
    codes.map((code, variant) => ({
      ids: [heading, body, code],
      note,
      basis,
      credit,
      url,
      variant,
    })),
  )
  .sort((a, b) => a.variant - b.variant)
export const sameType = (a, b) => a.every((id, i) => id === b[i])
export const initialType = {
  ids: ["Bitter", "DM Sans", "Courier Prime"],
  pins: [false, false, false],
  guided: true,
  enabled: false,
}
export const typeMatches = (state, options = sets) =>
  options.filter(({ ids }) => state.pins.every((pin, i) => !pin || ids[i] === state.ids[i]))
export const typeSet = (ids) => sets.find((set) => sameType(set.ids, ids))

export function validType(s) {
  return (
    Array.isArray(s?.ids) &&
    s.ids.length === 3 &&
    s.ids.every((name) => families.some((font) => font.name === name)) &&
    Array.isArray(s.pins) &&
    s.pins.length === 3 &&
    s.pins.every((pin) => typeof pin === "boolean") &&
    typeof s.enabled === "boolean" &&
    typeof s.guided === "boolean" &&
    (!s.guided || Boolean(typeSet(s.ids)))
  )
}

// Prefer the completion that preserves the most open roles as well as every lock.
export function closest(state, options) {
  const score = (set) => set.ids.filter((id, i) => state.ids[i] === id).length
  return options.reduce((best, set) => (!best || score(set) > score(best) ? set : best), null)
}
export function choices(state, target, fonts = families) {
  if (state.pins[target]) return []
  const possible = typeMatches(state)
  return fonts.flatMap(({ name, kind }) => {
    const next = [...state.ids]
    next[target] = name
    const ids = state.guided
      ? closest(
          state,
          possible.filter((set) => set.ids[target] === name),
        )?.ids
      : next
    return ids ? [{ name, kind, ids }] : []
  })
}
export function shuffleType(state, fonts = families, random = Math.random) {
  const pick = (list) => list[Math.floor(random() * list.length)]
  if (state.guided) {
    const options = typeMatches(state).filter((set) => !sameType(state.ids, set.ids))
    return options.length ? pick(options).ids : state.ids
  }
  return state.ids.map((id, i) =>
    state.pins[i] ? id : pick(fonts.filter((font) => font.name !== id)).name,
  )
}

export function stack(font) {
  const generic = {
    sans: "system-ui, sans-serif",
    serif: "Georgia, serif",
    mono: "ui-monospace, monospace",
  }
  return '"' + font.name + '", ' + (generic[font.kind] || "sans-serif")
}
export function typeCSS(ids, { portable = false, funcs = true, fonts = families } = {}) {
  const properties = ids
    .map(
      (id, i) =>
        "  --type-" +
        typeRoles[i].toLowerCase() +
        ": " +
        stack(fonts.find((f) => f.name === id)) +
        ";",
    )
    .join("\n")
  const vars = "/* Heading, body and code */\n:root {\n" + properties + "\n}\n"
  if (portable) return vars
  const common = `:root, :root body { font-family: var(--type-body); }
:root :is(h1,h2,h3,h4,h5,h6) { font-family: var(--type-heading); }
:root :is(code,pre,kbd,samp) { font-family: var(--type-code); }
`
  if (!funcs) return vars + common
  return (
    vars +
    common +
    `:root {
  --bk-sans: var(--type-body);
  --bk-mono: var(--type-code);
  --mono: var(--type-code);
}
:root .lesson-book .x-heading h1, :root .cover h1 { font-family: var(--type-heading); }
:root .x-example .x-file h2 { font-family: var(--type-code); }
:root .x-example .x-evidence h3 { font-family: var(--type-body); }
`
  )
}
