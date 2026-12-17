// Build an offline Studio around a self-contained HTML page from another project.
import { readFileSync, writeFileSync } from "node:fs"
import { basename, extname, resolve } from "node:path"
import { parseArgs } from "node:util"
import { build } from "./build.mjs"
import { withSlot } from "./project.mjs"

const { positionals, values } = parseArgs({
  options: { type: { type: "boolean" }, map: { type: "string" }, out: { type: "string" } },
  allowPositionals: true,
})
if (positionals.length !== 1)
  throw Error(
    "Usage: npm run palette:preview -- page.html [--map colors.css] [--out studio.html] [--type]",
  )
const [input] = positionals
const name = basename(input, extname(input))
const out = values.out || "/tmp/" + name + "-Palette-Studio.html"
if ([input, values.map].some((file) => file && resolve(file) === resolve(out)))
  throw Error("Choose an output path separate from the source files.")
const mapping = values.map ? readFileSync(values.map, "utf8").trim() : ""
if (/<\/style\b/i.test(mapping)) throw Error("Supply CSS without style tags.")
const html = withSlot(readFileSync(input, "utf8"))
writeFileSync(out, build(html, { kind: "standalone", name, mapping }, values.type))
console.log(resolve(out))
