import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { slug } from "github-slugger"

const directory = path.dirname(fileURLToPath(import.meta.url))
const families = {
  compute: ["Compute or convert a value", "Use a formula, a numeric representation, or a conversion rule to produce a value."],
  decide: ["Decide or classify", "Determine whether a rule holds, which case applies, or which outcomes are possible."],
  simulate: ["Simulate a process", "Apply commands or transition rules and determine the resulting state or stopping time."],
  find: ["Find a match or choose the best", "Locate a qualifying value, position, or object, or choose the best feasible candidate."],
  summarize: ["Count or summarize", "Combine observations or possibilities into totals, counts, statistics, or summaries for groups."],
  build: ["Construct or emit a result", "Assemble a record, sequence, or sequence of actions from the inputs."],
  order: ["Order, rank, or group elements", "Change order, assign ranks, or group existing elements according to a rule."],
  copy: ["Distinguish, copy, or share data", "Identify shared storage or deliberately choose which parts of a result are new and which are shared."],
  edit: ["Update an object or edit its links", "Change an existing object's private state, chain membership, or links and maintain the object's contract."],
}

const techniques = {
  "Modeling problems": {
    reconciliation: "Reconciling two collections", "canonical-intervals": "Combining overlapping intervals",
    "grid-neighbors": "Two-dimensional neighborhoods", "nested-instructions": "Interpreting nested instructions",
    "action-plan": "Planning a sequence of actions",
  },
  "Decisions and execution": {
    boolean: "Boolean logic", cases: "Case analysis", comparison: "Equality and comparison",
    "short-circuit": "Short-circuit evaluation", composition: "Method composition",
    effects: "Observable calls and output", parse: "Parsing numeric text", state: "State transitions",
    stopping: "Stopping conditions", stream: "Reading an input stream", text: "Text conversion",
  },
  "Numbers and summaries": {
    arithmetic: "Arithmetic formulas", accumulation: "Running totals and products",
    best: "Keeping the best value", digits: "Decimal digit processing", divisibility: "Divisibility",
    division: "Division and rounding", enumerate: "Enumerating candidates", histogram: "Frequency tables",
    remainder: "Remainder and wraparound", tally: "Counting",
  },
  "Search, order, and traversal": {
    "binary-search": "Binary search", indexing: "Index arithmetic and lookup",
    "insertion-sort": "Insertion sort", linear: "Linear search", merge: "Sorted merge",
    neighbors: "Comparing neighbors", nested: "Nested traversal", paired: "Traversing two sequences together",
    runs: "Consecutive runs", "selection-sort": "Selection sort", "stable-sort": "Stable ordering by key", "two-pointers": "Two pointers within a sequence",
    window: "Sliding window",
  },
  "Data and reusable behavior": {
    callbacks: "Callbacks", encapsulation: "Encapsulated state", fold: "Folds",
    generic: "Writing generic methods", identity: "Identity and aliasing", "in-place": "In-place updates",
    links: "Following or rewiring links", "map-filter": "Map and filter", recursion: "Required recursion",
    structs: "Struct fields",
  },
}
const tags = Object.assign({}, ...Object.values(techniques))

function readChapter(file) {
  const source = fs.readFileSync(path.join(directory, file), "utf8")
  const chapter = Number(file.match(/\d+/)[0])
  // Within a topic group, level-three headings introduce individual problems.
  return source.split(/^## /m).flatMap(group => {
    const [introduction, ...sections] = group.split(/^### /m)
    const [groupName, ...context] = introduction.trim().split("\n")
    const transfer = groupName === "Transfer problems"
    const transferIntro = transfer ? context.join("\n").trim() : ""
    return sections.map(section => {
      const endOfHeading = section.indexOf("\n")
      const heading = section.slice(0, endOfHeading)
      const body = section.slice(endOfHeading)
      const match = /^(\d+\.\d+) — (.+)$/.exec(heading)
      if (!match || Number(match[1].split(".")[0]) !== chapter) throw Error(`Invalid problem heading: ${heading}`)
      const markers = [...body.matchAll(/^<!-- practice-index: ([\w -]+) -->$/gm)]
      if (markers.length !== 1) throw Error(`Expected one classification for ${heading}`)
      const [family, ...skills] = markers[0][1].trim().split(/\s+/)
      if (!Object.hasOwn(families, family) || !skills.length || skills.some(t => !Object.hasOwn(tags, t)) || new Set(skills).size !== skills.length) {
        throw Error(`Invalid classification for ${heading}: ${markers[0][1]}`)
      }
      return { id: match[1], title: match[2], chapter, family, skills, transfer, transferIntro, href: `${file}#${slug(heading)}` }
    })
  })
}

const files = fs.readdirSync(directory).filter(f => /^chapter-\d+\.md$/.test(f)).sort((a,b) => a.localeCompare(b, "en", {numeric:true}))
const problems = files.flatMap(readChapter)
if (!problems.length || new Set(problems.map(p => p.id)).size !== problems.length) throw Error("Empty bank or duplicate problem ID")
const chapters = files.map(f => Number(f.match(/\d+/)[0]))
const link = p => `[${p.id} ${p.title}](${p.href})`
const front = title => [`---\ntitle: "${title}"\ndraft: true\n---`, `# ${title}`]
const familyRows = Object.entries(families).map(([key, [label, description]]) => ({label, description, members: problems.filter(p => p.family === key)}))
const nav = "[By chapter](index.md) · [Transfer problems](transfer.md) · [By problem family](by-family.md) · [By technique](by-technique.md) · [Coverage notes](coverage.md)"
function familyPage() {
  const lines = [...front("Practice by problem family"), nav,
    `Choose the job you want the method to do. Each of the ${problems.length} problems appears in one family. Read across a row to see where that kind of work occurs in the book.`]
  const header = ["Problem family", ...chapters.map(c => `Ch. ${c}`), "Total"]
  const row = cells => "| " + cells.join(" | ") + " |"
  const chapterCounts = members => chapters.map(c => members.filter(p => p.chapter === c).length)
  lines.push([row(header), row(["---", ...header.slice(1).map(() => "---:")]),
    ...familyRows.map(({label, members}) => row([`[${label}](#${slug(label)})`, ...chapterCounts(members), members.length])),
    row(["**All problems**", ...chapterCounts(problems), `**${problems.length}**`])].join("\n"))
  for (const {label, description, members} of familyRows) {
    lines.push(`## ${label}`, description)
    lines.push(["| Problem | Also practices |", "| --- | --- |", ...members.map(p =>
      row([link(p), p.skills.map(t => `[${tags[t]}](by-technique.md#${slug(tags[t])})`).join(" · ")]))].join("\n"))
  }
  return lines.join("\n\n") + "\n"
}
function techniquePage() {
  const lines = [...front("Practice by technique"), nav,
    "Choose a technique for targeted practice. These tags can give away part of a solution. A problem can appear under several techniques. Required recursion lists only prompts that explicitly call for recursion."]
  for (const [group, entries] of Object.entries(techniques)) {
    const groupLinks = Object.entries(entries).sort((a,b) => a[1].localeCompare(b[1])).map(([key, label]) => {
      const count = problems.filter(p => p.skills.includes(key)).length
      return `[${label} (${count})](#${slug(label)})`
    })
    lines.push(`**${group}** · ${groupLinks.join(" · ")}`)
  }
  for (const [group, entries] of Object.entries(techniques)) {
    lines.push(`## ${group}`)
    for (const [key, label] of Object.entries(entries).sort((a,b) => a[1].localeCompare(b[1]))) {
      const members = problems.filter(p => p.skills.includes(key))
      lines.push(`### ${label}`, members.length ? members.map(p => "- " + link(p)).join("\n") : "No problems currently carry this tag.")
    }
  }
  return lines.join("\n\n") + "\n"
}
function transferPage() {
  const members = problems.filter(problem => problem.transfer)
  const lines = [...front("Transfer problems"), nav,
    `These ${members.length} problems start with a job to do. Each gives you the rules, a C# method signature, and examples. Choose one from a chapter you have completed. You can try any problem in a setting independently.`]
  for (const chapter of chapters) {
    const entries = members.filter(problem => problem.chapter === chapter)
    if (!entries.length) continue
    lines.push(`## Chapter ${chapter}`, entries[0].transferIntro, entries.map(p => "- " + link(p)).join("\n"))
  }
  return lines.join("\n\n") + "\n"
}
const check = process.argv.includes("--check")
for (const [file, content] of [["by-family.md", familyPage()], ["by-technique.md", techniquePage()], ["transfer.md", transferPage()]]) {
  const target = path.join(directory, file)
  if (check) {
    if (fs.readFileSync(target, "utf8") !== content) throw Error(`Stale index: ${file}`)
  } else {
    fs.writeFileSync(target, content)
  }
}
console.log(`${problems.length} problems in ${familyRows.length} families across ${files.length} chapters.`)
