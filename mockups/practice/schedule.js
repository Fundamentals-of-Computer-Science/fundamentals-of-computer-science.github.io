// The published scheduler works on plans (topic codes) and stable bank indices.
// The order of search results and the order of clicks never enter these decisions.
function practicePlanner(taxonomy, bank) {
  const { reviewIntervalsDays: INT, leafOrder: LEAVES, sections: SECS } = taxonomy
  const P = bank.map((p) => (p.removed ? null : p))
  const branch = Object.fromEntries(
    taxonomy.branches.flatMap((b, j) => b.leaves.map((l) => [l.code, j])),
  )
  const main = (p) => branch[p.plans[0]]
  const mixed = (p) => p.kind === "composite"
  const today = () => Math.floor((Date.now() - Date.UTC(2026, 0, 1)) / 864e5)
  const empty = () => ({ prog: {}, seen: {} })
  function status(prog, code, day = today()) {
    const entry = prog[code]
    return !entry ? "new" : day - entry.d >= INT[entry.b] ? "ready" : "later"
  }
  function record(state, answer, day = today()) {
    const { idx, rating, why } = answer
    const p = P[idx]
    if (!p) return
    const c = answer.primary || p.primary || p.plans[0]
    if (LEAVES.includes(c)) {
      const old = state.prog[c] || { b: 0, d: -1 }
      const jump = rating === "Easy" ? 2 : rating === "OK" ? 1 : 0
      const b = jump
        ? Math.min(INT.length - 1, old.b + (old.d === day ? 0 : jump))
        : rating === "Hard"
          ? Math.min(1, old.b)
          : 0
      state.prog[c] = { b, f: [1, 2, 4][why] || 0, d: day }
    }
    // Retrying the same example doesn't award a second promotion.
    state.seen[idx] = { d: day, r: rating === "Not yet" ? 1 : 0 }
  }
  function recover(log) {
    const state = empty()
    for (const entry of log.slice().reverse()) {
      const day = Math.floor((entry.date - Date.UTC(2026, 0, 1)) / 864e5)
      for (const a of entry.answers) record(state, a, day)
    }
    return state
  }

  function choose(candidates, limit, state, day = today()) {
    const { prog, seen } = state
    const ranked = candidates
      .map((p) => {
        const primary = p.primary || p.plans[0]
        const state = status(prog, primary, day)
        const tier = state === "ready" ? 0 : state === "new" ? 1 : 2
        const e = prog[primary]
        const urgency = e ? day - e.d - INT[e.b] + (e.f ? 2 : 0) : 0
        const age = seen[p.index] ? day - seen[p.index].d : 999
        let hash = 2166136261 ^ day
        for (let i = 0; i < p.id.length; i++) hash = Math.imul(hash ^ p.id.charCodeAt(i), 16777619)
        return { p, tier, urgency, age, tie: hash >>> 0 }
      })
      .sort(
        (a, b) =>
          a.tier - b.tier ||
          b.urgency - a.urgency ||
          b.age - a.age ||
          a.tie - b.tie ||
          a.p.index - b.p.index,
      )
    // Limit one family to half the initial selection when alternatives exist.
    const byFamily = new Map(),
      used = new Set()
    for (const cap of [Math.ceil(limit / 2), Infinity]) {
      for (const { p } of ranked) {
        if (used.size >= limit) break
        if (used.has(p.base)) continue
        const key = main(p),
          q = byFamily.get(key) || []
        if (q.length >= cap) continue
        q.push(p)
        byFamily.set(key, q)
        used.add(p.base)
      }
    }
    // The original integer-keyed buckets iterate in taxonomy order.
    const queues = [...byFamily.keys()]
      .sort((a, b) => a - b)
      .map((key) => {
        const q = byFamily.get(key)
        return [...q.filter((p) => !mixed(p)), ...q.filter(mixed)]
      })
    const out = []
    for (let r = 0; out.length < used.size; r++) for (const q of queues) if (q[r]) out.push(q[r])
    const first = out.findIndex((p) => !mixed(p))
    if (first > 0) [out[0], out[first]] = [out[first], out[0]]
    return out
  }

  // Up to four adaptive problems, plus spacing fillers. Only the frozen pool
  // may contribute problems, and every base can appear at most once.
  function followup(session, index, available, answer, extras) {
    if (extras >= 4 || answer.rating === "OK") return null
    const current = session[index],
      used = new Set(session.map((p) => p.base))
    const free = available.filter((p) => !used.has(p.base)).sort((a, b) => a.index - b.index)
    if (answer.rating === "Easy") {
      const families = new Set(session.map(main))
      const next =
        free.find((p) => mixed(p) && p.plans.some((c) => current.plans.includes(c))) ||
        free.find((p) => !families.has(main(p)))
      return next ? { at: session.length, next, fillers: [] } : null
    }
    const next =
      (answer.why === 2 &&
        free.find((p) => p.refs.some((t) => t !== "loops" && current.refs.includes(t)))) ||
      free.find((p) => !mixed(p) && p.plans[0] === current.plans[0]) ||
      free.find((p) => !mixed(p) && main(p) === main(current))
    if (!next) return null
    const fillers = []
    used.add(next.base)
    for (const p of free) {
      if (session.length + fillers.length >= index + 3) break
      if (used.has(p.base) || mixed(p) || main(p) === main(current)) continue
      fillers.push(p)
      used.add(p.base)
    }
    return { at: Math.min(index + 3, session.length + fillers.length), next, fillers }
  }
  // Keep the published FC1 format, including the append-only leaf and problem order.
  const sum16 = (bytes) => {
    let h = 0x9dc5
    bytes.forEach((b) => {
      h ^= b
      h = (h * 0x0193) & 0xffff
    })
    return h
  }
  const encode = (st) => {
    const t = today(),
      bytes = [2, st.upTo & 255, (t >> 8) & 255, t & 255]
    const ls = Object.keys(st.prog).filter((c) => LEAVES.indexOf(c) >= 0)
    bytes.push(ls.length)
    ls.forEach((c) => {
      const e = st.prog[c]
      bytes.push(
        LEAVES.indexOf(c),
        ((e.b & 15) << 4) | (e.f & 15),
        Math.min(255, Math.max(0, t - e.d)),
      )
    })
    const ps = Object.keys(st.seen).filter((k) => P[+k])
    bytes.push((ps.length >> 8) & 255, ps.length & 255)
    ps.forEach((k) => {
      const e = st.seen[k]
      bytes.push((+k >> 8) & 255, +k & 255, (Math.min(127, Math.max(0, t - e.d)) << 1) | (e.r & 1))
    })
    const h = sum16(bytes)
    bytes.push(h >> 8, h & 255)
    const b64 = btoa(String.fromCharCode.apply(null, bytes))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "")
    return "FC1." + b64
  }
  const decode = (str) => {
    try {
      const raw = String(str || "").replace(/\s+/g, "")
      if (raw.indexOf("FC1.") !== 0) return null
      let b64 = raw.slice(4).replace(/-/g, "+").replace(/_/g, "/")
      while (b64.length % 4) b64 += "="
      const bin = atob(b64),
        bytes = []
      for (let i = 0; i < bin.length; i++) bytes.push(bin.charCodeAt(i))
      if (bytes.length < 8) return null
      const body = bytes.slice(0, -2),
        h = sum16(body)
      if (
        bytes[bytes.length - 2] !== h >> 8 ||
        bytes[bytes.length - 1] !== (h & 255) ||
        body[0] !== 2
      )
        return null
      let i = 1
      const upTo = body[i++],
        day = (body[i++] << 8) | body[i++]
      const prog = {},
        seen = {}
      const nl = body[i++]
      if (body.length < i + 3 * nl + 2) return null
      for (let j = 0; j < nl; j++) {
        const c = LEAVES[body[i]],
          bf = body[i + 1],
          ago = body[i + 2]
        i += 3
        if (c && bf >> 4 < INT.length) prog[c] = { b: bf >> 4, f: bf & 15, d: day - ago }
      }
      const np = (body[i] << 8) | body[i + 1]
      i += 2
      if (body.length !== i + 3 * np) return null
      for (let j = 0; j < np; j++) {
        const k = (body[i] << 8) | body[i + 1],
          x = body[i + 2]
        i += 3
        if (P[k]) seen[k] = { d: day - (x >> 1), r: x & 1 }
      }
      if (i !== body.length) return null
      return { upTo: Math.min(upTo, SECS.length - 1), prog, seen }
    } catch (e) {
      return null
    }
  }
  return { today, status, empty, record, recover, choose, followup, decode, encode }
}
