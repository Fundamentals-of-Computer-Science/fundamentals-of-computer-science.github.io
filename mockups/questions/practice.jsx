import { useState } from "preact/hooks"
import problems from "../../content/beta/practice/data/problems.json" with { type: "json" }
import signatures from "../../content/beta/practice/data/signatures.json" with { type: "json" }
import { revision } from "./policies.mjs"

const records = problems.filter((p) => !p.removed)
const bank = new Map(records.map((p) => [p.id, p]))
function brief(p) {
  return p.statement.map((block) => block.text).join("\n\n")
}
export function practiceCopy(p, include) {
  const signature = signatures[p.id] || signatures[p.base] || ""
  return {
    prompt: "Solve " + p.name + " in your editor.",
    level: "Apply",
    recipe: "task",
    target: p.primary || p.plans[0],
    support: p.plans.filter((id) => id !== (p.primary || p.plans[0])).join(", "),
    tags: { Plan: p.plans.join(", "), Restriction: p.variant || "" },
    context: include
      ? (p.requires || [])
          .map((id) => bank.get(id))
          .filter(Boolean)
          .map((b) => b.name + "\n" + brief(b))
          .join("\n\n")
      : "",
    code: "",
    why: "Check every example and any changes to the input.",
    practice: { id: p.id, rev: revision(p) },
    parts: [
      {
        kind: "task",
        label: "Compare your work with the examples.",
        spec: brief(p),
        examples: p.examples,
        cases: p.extraChecks || "",
        signature,
        scaffold: "derive",
      },
    ],
  }
}
export function PracticeLibrary({ tool, close }) {
  const [search, set] = useState(""),
    [selected, pick] = useState(null),
    [include, toggle] = useState(false)
  const results = records.filter((p) =>
    [p.name, p.id, p.variant, ...p.plans, ...p.needs, brief(p)]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase().trim()),
  )
  const p = results.find((p) => p.id === selected) || results[0]
  return (
    <>
      <p>Start with a self-contained copy from Practice Mode. Edits here affect only your draft.</p>
      <div class="qe-find">
        <input
          type="search"
          aria-label="Find an exercise"
          value={search}
          placeholder="Find a method, topic or restriction"
          onInput={(e) => {
            set(e.target.value)
            toggle(false)
          }}
        />
      </div>
      <div class="qw-practice">
        <div>
          <b>{results.length} exercises</b>
          <div class="qw-results">
            {results.map((r) => (
              <button
                key={r.id}
                aria-pressed={r === p}
                onClick={() => {
                  pick(r.id)
                  toggle(false)
                }}
              >
                {r.name} <small>{r.id}</small>
              </button>
            ))}
          </div>
        </div>
        {p && (
          <div class="qe-audit">
            <b>{p.name}</b>
            <p>{brief(p)}</p>
            <pre>{p.examples}</pre>
            {!!p.requires?.length && (
              <label class="qe-check">
                <input type="checkbox" checked={include} onChange={() => toggle(!include)} />
                Include prerequisite descriptions ·{" "}
                {p.requires.map((k) => bank.get(k)?.name).join(", ")}
              </label>
            )}
            <p>
              {p.extraChecks
                ? "Review the supplied checks before publishing."
                : "Add a held-back case before publishing."}
            </p>
            <button
              class="dark"
              onClick={() => {
                tool.commit((c, list) => (c.index = list.push(practiceCopy(p, include)) - 1))
                close()
              }}
            >
              Add independent task →
            </button>
          </div>
        )}
      </div>
    </>
  )
}
