import { attempt, correct, isSelf, misconceptions } from "./model.mjs"
import { modeOf, assistance, labelFor, revision } from "./policies.mjs"
export function evidence(item, entry, stage, round) {
  const mode = modeOf(item, stage)
  return {
    at: Date.now(),
    id: item.id || revision(item),
    placement: item.placementId,
    revision: item.rev || revision(item),
    source: item.source,
    round,
    stage,
    mode,
    context:
      item.source?.problem ||
      item.practice?.id?.split("/")[0] ||
      revision(item.code || item.context || item.prompt),
    target: labelFor(item),
    support: item.support,
    rating: entry.rating,
    confidence: entry.confidence,
    parts: item.parts.map((p, i) => {
      const v = entry.values[i]
      const kind = p.ungraded
        ? "preference"
        : isSelf(p)
          ? "self"
          : mode === "explore"
            ? "explore"
            : "checked"
      const selection =
        p.optionIds &&
        (p.kind === "commit" ? v.picks : Array.isArray(v) ? v : [v]).map((i) => p.optionIds[i])
      return {
        id: p.id,
        skill: p.skill || labelFor(item),
        kind,
        assistance: assistance(p),
        selection,
        response: v,
        ...(kind === "checked" ? { correct: correct(p, v), signals: misconceptions(p, v) } : {}),
      }
    }),
  }
}
// Keep observations local, with no attempt data in the exported lesson or shared links.
const key = "funcs.question-evidence.v1"
export function record(items, entries, stage, indices, roundFor) {
  try {
    const rows = JSON.parse(localStorage.getItem(key) || "[]")
    for (const i of indices) {
      const e = entries[i],
        item = items[i]
      if (!attempt(item, e).complete) continue
      const row = evidence(item, e, stage, roundFor(i))
      if (e.attemptId) {
        const old = rows.findIndex((r) => r.attemptId === e.attemptId)
        if (old >= 0) rows.splice(old, 1)
        row.attemptId = e.attemptId
      }
      rows.push(row)
    }
    localStorage.setItem(key, JSON.stringify(rows.slice(-300)))
  } catch {
    /* Private browsing can disable storage. Keep the lesson usable. */
  }
}
export function recurring(rows) {
  const bySignal = new Map()
  for (const row of rows)
    for (const part of row.parts) {
      for (const signal of part.signals || []) {
        const k = part.skill + " · " + signal
        if (!bySignal.has(k)) bySignal.set(k, new Set())
        bySignal.get(k).add(row.context)
      }
    }
  return [...bySignal].filter(([, contexts]) => contexts.size >= 2).map(([k]) => k)
}
export function related(item, entry, stage, round) {
  try {
    const row = evidence(item, entry, stage, round)
    const candidates = new Set(
      row.parts.flatMap((p) => (p.signals || []).map((s) => p.skill + " · " + s)),
    )
    return recurring([...JSON.parse(localStorage.getItem(key) || "[]"), row]).filter((k) =>
      candidates.has(k),
    )
  } catch {
    return []
  }
}
