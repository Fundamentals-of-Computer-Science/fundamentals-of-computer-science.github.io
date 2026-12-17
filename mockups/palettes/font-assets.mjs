import { families } from "./type.mjs"

const assets = JSON.parse(document.getElementById("font-files").textContent)
const license = document.getElementById("font-license").textContent
const installed = new WeakMap()
const faces = (font) =>
  font.local
    ? [["400", font.data]]
    : Object.entries(font.files).map(([weight, file]) => [
        weight,
        "data:font/ttf;base64," + assets[file],
      ])

// Keep font binaries out of the styles that change on every swatch hover.
// Each iframe has its own FontFaceSet. FontFace URLs load on first use.
export function installFonts(doc, fonts) {
  if (!doc?.fonts || !doc.defaultView?.FontFace) return
  if (!installed.has(doc)) installed.set(doc, new Set())
  const done = installed.get(doc)
  for (const font of fonts) {
    if (done.has(font.name)) continue
    for (const [weight, src] of faces(font)) {
      doc.fonts.add(
        new doc.defaultView.FontFace(font.name, 'url("' + src + '")', { weight, display: "swap" }),
      )
    }
    done.add(font.name)
  }
}

export function credits(fonts = families) {
  const original = fonts.filter((font) => !font.local)
  return original.length
    ? original.map((font) => font.name + "\n" + font.credit).join("\n\n") + "\n\n" + license
    : ""
}

export function embedFonts(ids, fonts) {
  const selected = fonts.filter((font) => ids.includes(font.name))
  const notice = credits(selected)
  return (
    (notice ? "/*\n" + notice + "*/\n" : "") +
    selected
      .flatMap((font) =>
        faces(font).map(
          ([weight, src]) =>
            '@font-face { font-family: "' +
            font.name +
            '"; font-weight: ' +
            weight +
            '; font-display: swap; src: url("' +
            src +
            '"); }\n',
        ),
      )
      .join("")
  )
}

export async function localFont(file, fonts) {
  const name =
    file.name
      .replace(/\.[^.]+$/, "")
      .replace(/[^\p{L}\p{N} _-]/gu, "")
      .trim() || "Local font"
  let alias = name
  for (let i = 2; fonts.some((font) => font.name.toLowerCase() === alias.toLowerCase()); i++)
    alias = name + " " + i
  const bytes = await file.arrayBuffer()
  await new FontFace(alias, bytes).load()
  const data = await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(new Blob([bytes], { type: "application/octet-stream" }))
  })
  return { name: alias, kind: "local", local: true, data }
}
