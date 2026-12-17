import { buildSync } from "esbuild"
import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { families } from "./type.mjs"
import { marker } from "./project.mjs"
export { slot } from "./project.mjs"

const read = (file) => readFileSync(new URL(file, import.meta.url), "utf8")

export function build(app, project, startType = false, startQuestions = false) {
  const funcs = project.kind === "funcs"
  if (app.split(marker).length !== (funcs ? 3 : 2))
    throw Error("Unexpected number of palette stylesheets in the preview.")
  const files = families.flatMap((font) => Object.values(font.files))
  const assets = Object.fromEntries(
    files.map((file) => [
      file,
      readFileSync(new URL("fonts/" + file, import.meta.url)).toString("base64"),
    ]),
  )
  const script = buildSync({
    entryPoints: [fileURLToPath(new URL("studio.jsx", import.meta.url))],
    bundle: true,
    write: false,
    minify: true,
    format: "iife",
    target: "es2022",
    jsx: "automatic",
    jsxImportSource: "preact",
  }).outputFiles[0].text
  const json = (value) => JSON.stringify(value).replaceAll("<", "\\u003c")
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${funcs ? "FunCS · " : ""}Palette studio</title>
<style>${read("studio.css")}
${read("type.css")}
${funcs ? read("../questions/editor.css") : ""}</style></head>
<body data-start="${startQuestions ? "questions" : startType ? "type" : "colors"}">
<div id="studio"><div class="startup"><h1>Palette studio</h1><p>Open this HTML file in a browser with JavaScript enabled to try palettes on the preview page.</p></div></div>
<script id="site-source" type="application/json">${json(app)}</script>
<script id="palette-project" type="application/json">${json(project)}</script>
<script id="font-files" type="application/json">${json(assets)}</script>
<script type="text/plain" id="font-license">${read("fonts/OFL.txt")}</script>
<script type="text/plain" id="credits">${read("LICENSE-WADA.txt")}</script>
<script>${script.replaceAll("</script", "<\\/script")}</script></body></html>`
}
