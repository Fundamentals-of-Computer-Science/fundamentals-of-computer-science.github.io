// Check the linked records and run sheet without requiring a Studio export.
// Pass --run to compile the instructor's C# fences locally with the .NET 9 SDK.
import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { bar, frontMatter } from "../../../../mockups/questions/course.mjs"

const here = (path) => new URL(path, import.meta.url)
const read = (path) => readFileSync(here(path), "utf8")
const notes = (folder) => {
  const path = "../../catalog/" + folder + "/"
  return readdirSync(here(path))
    .filter((name) => name.endsWith(".md"))
    .map((name) => frontMatter(read(path + encodeURIComponent(name))))
}
const spec = read("keep-a-result.md")
const grid = (heading) => {
  const start = spec.indexOf("| " + heading + " |")
  assert(start >= 0, "Missing table " + heading)
  return spec
    .slice(start)
    .split("\n\n")[0]
    .split("\n")
    .slice(2)
    .map((row) =>
      row
        .split("|")
        .slice(1, -1)
        .map((cell) => cell.trim()),
    )
}
const page = notes("lessons").find((l) => l.id === frontMatter(spec).lesson)
assert(page && spec.includes("# " + page.page + "\n"))
const { lessons } = JSON.parse(read("../course-graph/plan.json"))
const acts = lessons.filter((l) => l.unit === page.id)
assert.deepEqual(
  acts.map((l) => l.id),
  page.acts,
)
const local = new Map(acts.flatMap((l) => l.objectives.map((o) => [o.id, o])))
const external = new Map()
for (const [where, keys, names] of grid("Retrieval")) {
  const ids = keys.split(", ")
  const labels = names.split(", ")
  assert.equal(ids.length, labels.length, where)
  assert(spec.includes("| " + where + " / "), where)
  ids.forEach((id, i) => {
    assert(
      lessons.some((l) => l.objectives.some((o) => o.id === id)),
      id,
    )
    external.set(labels[i], id)
  })
}
const retrieved = new Set(external.values())
for (const o of local.values())
  for (const req of o.requires)
    assert(local.has(req) || retrieved.has(req), "Missing retrieval " + req)

const objectives = notes("objectives").filter((o) => o.lesson === page.title)
const kinds = new Map(notes("problem-kinds").map((k) => [k.number, k.status]))
const matrix = grid("Catalog objective")
const seen = new Set()
const used = new Map()
const cards = new Set([...spec.matchAll(/^\| ([GPQE]\d+)\b/gm)].map((m) => m[1]))
const checks = new Set([...spec.matchAll(/^### (C\d+) ·/gm)].map((m) => m[1]))
const count = (prefix) => [...cards].filter((k) => k.startsWith(prefix)).length
assert(count("G") - 1 >= 3 && count("G") - 1 <= 6 && count("P") >= 3 && count("P") <= 6)
assert(count("Q") >= 8 && count("Q") <= 15)
const catalogIds = new Set(objectives.map((o) => o.id))
assert.equal(catalogIds.size, objectives.length)
assert.deepEqual(new Set(matrix.map((row) => row[0])), catalogIds)
assert.deepEqual(new Set(matrix.map((row) => row[1])), new Set(local.keys()))
for (const [id, anchor, build, quiz, exercises] of matrix) {
  assert(!seen.has(id), id)
  const note = objectives.find((o) => o.id === id)
  assert.equal(note.graph_id, anchor, id)
  assert(note.object && note.strand && note.scale && note.level && note.direction, id)
  for (const key of note.requires) assert(seen.has(key) || external.has(key), id + " needs " + key)
  seen.add(id)
  function parts(cell, stage) {
    if (cell === "—") return []
    return cell.split(" ").map((tag) => {
      const m = /^(([CGQE]\d+)[ab]?)\/(\d+)$/.exec(tag)
      assert(m && stage.includes(tag[0]), tag)
      const [, part, card, num] = m
      assert((card[0] === "C" ? checks : cards).has(card), tag)
      assert(kinds.has(+num), tag)
      assert(!used.has(part), "Duplicate owner " + part)
      used.set(part, +num)
      return +num
    })
  }
  assert(parts(build, "CG").length, id)
  const q = parts(quiz, "Q")
  const e = parts(exercises, "E")
  if (note.assessed) {
    const evidence = [...q, ...e]
    assert(q.length && evidence.length >= bar && new Set(evidence).size >= 2, id)
    assert(
      evidence.some((k) => kinds.get(k) === "agreed"),
      id,
    )
    if (note.direction !== "reading") assert(/\bE(?:[3-9]|1\d)/.test(exercises), id)
  } else assert(!q.length, id)
}
// Check every assessed response part appears once, including both halves of a paired card.
for (const section of ["Card", "Task"]) {
  for (const [name, stem] of grid(section)) {
    const card = name.split(" ")[0]
    if (["Q6", "Q12", "E1"].includes(card)) continue // interleaved retrieval and the initial mask
    const expected = stem.includes("**b**") ? [card + "a", card + "b"] : [card]
    for (const part of expected) assert(used.has(part), "No objective for " + part)
  }
}
const committed = [...used].filter(([part]) => /^[QE]/.test(part))
const flagged = committed.filter(([, k]) => kinds.get(k) !== "agreed")
assert(flagged.length * 4 <= committed.length, "More than a quarter flagged or proposed")
const runs = grid("Method")
const source = [...spec.matchAll(/^\x60{3}csharp\n([\s\S]*?)^\x60{3}/gm)]
  .map((m) => m[1])
  .join("\n")
const methods = [...source.matchAll(/^static \w+ (\w+)\(/gm)].map((m) => m[1])
assert.deepEqual(
  new Set(runs.filter((row) => row[1] === "held").map((row) => row[0])),
  new Set(methods),
)
const constructs = new Set(lessons.flatMap((l) => l.constructs || []))
const ledger = spec.split("### Ledger")[1].split("| Object |")[0]
for (const [, id] of ledger.matchAll(/\x60([a-z-]+)\x60/g)) assert(constructs.has(id), id)
for (const example of notes("examples").filter((e) => e.lesson === page.title)) {
  assert(page.objects.includes(example.plan) && kinds.has(example["problem-kind"]), example.id)
  for (const id of example.tools) assert(constructs.has(id), id)
}
console.log(
  "Pilot:",
  local.size,
  "graph objectives,",
  seen.size,
  "catalog objectives,",
  objectives.filter((o) => o.assessed).length,
  "assessed,",
  count("Q"),
  "quiz cards,",
  flagged.length + "/" + committed.length,
  "flagged or proposed mapped parts",
)

if (process.argv.includes("--run")) {
  const dir = mkdtempSync(join(tmpdir(), "funcs-pilot-"))
  try {
    const calls = runs.map(([method, visibility, args]) => {
      assert(methods.includes(method) && ["visible", "held"].includes(visibility), method)
      const inputs = JSON.parse("[" + args + "]")
      assert(inputs.flat().every(Number.isSafeInteger), args)
      if (method === "RangeSum") return "Console.WriteLine(RangeSum(" + inputs[0] + "));"
      const [values, limit] = inputs
      const call = method + "(a" + (limit === undefined ? "" : ", " + limit) + ")"
      return [
        "{ int[] a = { " + values.join(", ") + " };",
        "var before = (int[])a.Clone();",
        method === "Report" ? call + ";" : "Console.WriteLine(" + call + ");",
        'if (!a.SequenceEqual(before)) throw new Exception("Input modified by ' + method + '"); }',
      ].join("\n")
    })
    writeFileSync(
      join(dir, "Program.cs"),
      [
        "using System;",
        "using System.Linq;",
        "using System.Globalization;",
        "CultureInfo.CurrentCulture = CultureInfo.InvariantCulture;",
        source,
        ...calls,
      ].join("\n"),
    )
    writeFileSync(
      join(dir, "Pilot.csproj"),
      '<Project Sdk="Microsoft.NET.Sdk"><PropertyGroup><OutputType>Exe</OutputType><TargetFramework>net9.0</TargetFramework></PropertyGroup></Project>',
    )
    writeFileSync(
      join(dir, "NuGet.Config"),
      "<configuration><packageSources><clear /></packageSources></configuration>",
    )
    const dotnet = (...args) =>
      execFileSync("dotnet", args, {
        cwd: dir,
        encoding: "utf8",
        timeout: 60000,
        env: { ...process.env, DOTNET_CLI_TELEMETRY_OPTOUT: "1", DOTNET_NOLOGO: "1" },
      })
    dotnet("build", "--nologo", "--verbosity", "quiet", "-p:UseSharedCompilation=false")
    const lines = dotnet("bin/Debug/net9.0/Pilot.dll").trimEnd().split(/\r?\n/)
    for (const [method, , args, expected] of runs) {
      const target = expected.split("/")
      assert.deepEqual(lines.splice(0, target.length), target, method + "(" + args + ")")
    }
    assert.equal(lines.length, 0)
    console.log("Passed", runs.length, "C# cases across", methods.length, "methods.")
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}
