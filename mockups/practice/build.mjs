// Bundle the merged prototype with the current practice bank for offline use.
import { readFileSync, writeFileSync } from "node:fs"
const read = (name) => readFileSync(new URL(name, import.meta.url), "utf8")
const bank = Object.fromEntries(
  ["problems", "tools", "taxonomy", "signatures"].map((k) => [
    k,
    JSON.parse(read("../../content/beta/practice/data/" + k + ".json")),
  ]),
)
// Use --workbench for a focused review of the bank. In-app navigation is shared.
const html = read("index.html")
  .replace(
    'data-view="home"',
    process.argv.includes("--workbench") ? 'data-view="bank"' : 'data-view="home"',
  )
  .replace(
    '<link rel="stylesheet" href="practice.css" />',
    () => "<style>" + read("practice.css") + "</style>",
  )
  .replace(/<script src="(\w+\.js)"><\/script>/g, (_, file) => {
    const data =
      file === "practice.js"
        ? "window.bank=" + JSON.stringify(bank).replaceAll("<", "\\u003c") + ";\n"
        : ""
    return "<script>" + data + read(file) + "</script>"
  })
writeFileSync(process.argv[2] || "/tmp/FunCS-Workbench.html", html)
