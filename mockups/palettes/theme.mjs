import { colors, plateFor, roles } from "./model.mjs"

const rgb = (hex) =>
  hex
    .slice(1)
    .match(/../g)
    .map((x) => parseInt(x, 16))
function mix(a, b, t) {
  const other = rgb(b)
  return (
    "#" +
    rgb(a)
      .map((v, i) =>
        Math.round(v + (other[i] - v) * t)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  )
}
function luminance(hex) {
  return rgb(hex).reduce((v, c, i) => {
    const n = c / 255
    return (
      v + [0.2126, 0.7152, 0.0722][i] * (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4)
    )
  }, 0)
}
export function contrast(a, b) {
  const x = luminance(a) + 0.05,
    y = luminance(b) + 0.05
  return Math.max(x / y, y / x)
}
export const inkOn = (bg) =>
  contrast("#ffffff", bg) > contrast("#000000", bg) ? "#ffffff" : "#000000"
// Retain the pigment where possible. Darken or lighten lettering until it
// works on every surface it crosses, including both halves of the highlight.
function legible(color, backgrounds, end) {
  for (let i = 0; i <= 40; i++) {
    const candidate = mix(color, end, i / 40)
    if (backgrounds.every((bg) => contrast(bg, candidate) >= 4.5)) return candidate
  }
  return end
}

export function theme(ids, dark) {
  const [accent, highlight, terminal, paper = highlight] = ids.map((id) => colors[id].hex)
  const ink = dark ? "#ffffff" : "#000000"
  const panel = mix(dark ? "#171a20" : "#ffffff", paper, ids.length === 4 ? 0.065 : 0.012)
  const bg = mix(dark ? "#0d1015" : "#fafafa", paper, ids.length === 4 ? 0.2 : 0.065)
  const wash = mix(panel, highlight, dark ? 0.2 : 0.43)
  const goal = mix(wash, "#000000", dark ? 0.19 : 0.085)
  const backgrounds = [panel, bg, wash, goal]
  const text = legible(mix(ink, accent, 0.17), backgrounds, ink)
  const action = legible(accent, backgrounds, ink)
  const line = mix(panel, text, 0.145)
  const mute = legible(mix(text, panel, 0.43), [panel, bg], ink)
  const consoleBg = terminal || mix("#10151b", accent, 0.28)
  const onConsole = inkOn(consoleBg)
  const syntax = dark
    ? {
        "tok-kw": "#9fb0ff",
        "tok-call": "#e9c8ff",
        "tok-name": "#ffabbd",
        cyan: "#6fd3ea",
        amber: "#ffb547",
      }
    : {
        "tok-kw": "#3b49c4",
        "tok-call": "#8a3cb3",
        "tok-name": "#a52651",
        cyan: "#0b6f88",
        amber: "#a85208",
      }
  return {
    "palette-accent": accent,
    "palette-highlight": highlight,
    "palette-console": consoleBg,
    "palette-page": paper,
    "on-accent": inkOn(accent),
    "on-console": legible(mix(onConsole, highlight, 0.11), [consoleBg], onConsole),
    "console-new": legible(highlight, [consoleBg], onConsole),
    "goal-fill": goal,
    bg,
    panel,
    paper: panel,
    panel2: mix(panel, paper, 0.12),
    text,
    ink: text,
    body: legible(mix(text, panel, 0.15), backgrounds, ink),
    mute,
    dim: mute,
    line,
    edge: line,
    header: wash,
    accent: action,
    hot: action,
    wash,
    lime: action,
    "lime-ink": action,
    "lime-soft": wash,
    "lime-16": wash,
    "lime-55": mix(panel, action, 0.55),
    ...Object.fromEntries(
      Object.entries(syntax).map(([k, v]) => [k, legible(v, [panel, wash], ink)]),
    ),
  }
}

function describe(ids) {
  return ids.map((id, i) => roles[i] + " / " + colors[id].name + " " + colors[id].hex).join("\n   ")
}

// Export only namespaced custom properties for projects with their own CSS.
// Explicit data-theme wins over the operating system preference.
export function portableCSS(ids, mapping = "") {
  const tokens = (night) => {
    const colors = theme(ids, night)
    return [
      "palette-accent",
      "palette-highlight",
      "palette-console",
      "palette-page",
      "on-accent",
      "on-console",
      "console-new",
      "bg",
      "panel",
      "text",
      "body",
      "mute",
      "line",
      "wash",
      "goal-fill",
      "accent",
    ]
      .map((key) => {
        const name = key === "accent" ? "link" : key.replace(/^palette-/, "")
        return "  --palette-" + name + ": " + colors[key] + ";"
      })
      .join("\n")
  }
  const dark = tokens(true)
  return (
    `/* Sanzo Wada · Combination ${plateFor(ids).no}
   ${describe(ids)} */
:root, :root[data-theme="light"] {
${tokens(false)}
}

:root[data-theme="dark"] {
${dark}
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
${dark.replace(/^/gm, "  ")}
  }
}
` + (mapping ? "\n" + mapping + "\n" : "")
  )
}

export function themeCSS(ids) {
  const variants = [false, true].map((night) => {
    const declarations = Object.entries(theme(ids, night))
      .map(([k, v]) => "  --" + k + ": " + v + ";")
      .join("\n")
    return ':root[data-theme="' + (night ? "dark" : "light") + '"] {\n' + declarations + "\n}"
  })
  return `/* FunCS · Sanzo Wada · Combination ${plateFor(ids).no}
   ${describe(ids)}
   Apply after the base styles in the site and lesson documents. */
${variants.join("\n\n")}

:root .x-reading { --goal-bg: var(--goal-fill); }
:root .x-terminal, :root .x-terminal h3, :root .x-output {
  background-color: var(--palette-console);
  color: var(--on-console);
}
:root .x-terminal h3 span, :root .x-fresh { color: var(--console-new); }
:root .x-cursor { background: var(--console-new); }
:root .cover { background: var(--wash); color: var(--ink); }
:root .cover .eyebrow, :root .cover-copy > p { color: var(--body); }
:root .primary, :root .primary:not(:disabled):hover,
:root .x-example .x-primary, :root .x-example .x-primary:hover:not(:disabled),
:root .lesson-book .open-stack {
  color: var(--on-accent);
  background: var(--palette-accent);
  filter: none;
}
:root .primary:hover, :root .x-example .x-primary:hover:not(:disabled) {
  box-shadow: inset 0 0 0 2px var(--on-accent);
}
`
}
