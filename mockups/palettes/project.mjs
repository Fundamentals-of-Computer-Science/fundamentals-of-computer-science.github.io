// A standalone project needs one stylesheet. FunCS also has a lesson document
// stored as a JSON string, so its second copy must be escaped for that string.
export const marker = "/*WADA_THEME*/"
export const slot = '<style id="palette-theme">' + marker + "</style>"

export function withSlot(html) {
  if (!/<\/head\s*>/i.test(html)) throw Error("The preview needs a closing </head> tag.")
  if (html.includes(marker) || /\bid\s*=\s*["']?palette-theme\b/i.test(html))
    throw Error("The preview already contains a Palette Studio stylesheet.")
  return html.replace(/<\/head\s*>/i, (end) => slot + end)
}

export function applyCSS(source, css) {
  const [site, rest, lesson] = source.split(marker)
  if (lesson === undefined) return site + css + rest
  return site + css + rest + JSON.stringify(css).slice(1, -1) + lesson
}

export function previewSource(source, kind) {
  if (kind !== "funcs") return source
  // srcdoc cannot change the browser's address. Keep progress and storage
  // independent of the ordinary beta without rewriting other projects.
  return source
    .replaceAll('history.pushState(null, "", ', "void (")
    .replaceAll("funcs.example-preview.v1", "funcs.studio.example.v1")
    .replaceAll("funcs.beta-study.", "funcs.studio.practice.")
    .replaceAll("funcs.theme", "funcs.studio.theme")
    .replaceAll('"funcs-progress"', '"funcs-studio-progress"')
}
