// Every lesson follows all its prerequisites in the plan. Lay out the visible
// subgraph in that same topological order, then shorten and untangle its links.
export function layout(lessons, allLinks) {
  const rows = [],
    nodes = new Map(),
    edges = []
  const add = (rank, id) => {
    const v = { rank, id, up: [], down: [], w: id ? 86 : 3 }
    ;(rows[rank] ??= []).push(v)
    return v
  }
  let count = 0
  for (const l of lessons) {
    const needs = l.needs.map((k) => nodes.get(k)).filter(Boolean)
    count += needs.length
    const rank = Math.max(0, ...needs.map((p) => p.rank + 1))
    const v = add(rank, l.id)
    nodes.set(l.id, v)
    v.ancestors = new Set(needs.flatMap((p) => [p, ...p.ancestors]))
    for (const p of needs) {
      // A longer path between the same two lessons already enforces this order.
      if (!allLinks && needs.some((other) => other.ancestors.has(p))) continue
      // Route through a narrow, reserved lane at each intermediate rank.
      const path = [p]
      for (let r = p.rank + 1; r < rank; r++) path.push(add(r))
      path.push(v)
      for (let i = 1; i < path.length; i++) {
        path[i - 1].down.push(path[i])
        path[i].up.push(path[i - 1])
      }
      edges.push({ from: p.id, to: l.id, path })
    }
  }
  const gap = (a, b) => (a.id && b.id ? 16 : a.id || b.id ? 9 : 4)
  const extent = (row) => row.reduce((x, v, i) => x + v.w + (i ? gap(row[i - 1], v) : 0), 0)
  const width = Math.max(...rows.map(extent)) + 44
  const place = (row) => {
    let x = (width - extent(row)) / 2
    for (const [i, v] of row.entries()) {
      if (i) x += gap(row[i - 1], v)
      v.x = x + v.w / 2
      v.y = 43 + v.rank * 89
      x += v.w
    }
  }
  const mean = (v, side) =>
    v[side].length ? v[side].reduce((s, n) => s + n.x, 0) / v[side].length : v.x
  rows.forEach(place)
  const reverse = rows.slice().reverse()
  // Alternating sweeps keep nearby dependencies together. Retain the order
  // with the fewest crossings, including edges through the reserved lanes.
  let best,
    score = Infinity
  for (let pass = 0; pass < 12; pass++) {
    const side = pass % 2 ? "down" : "up"
    for (const row of pass % 2 ? reverse : rows) {
      row.sort((a, b) => mean(a, side) - mean(b, side))
      place(row)
    }
    let crossings = 0
    for (const row of rows) {
      const seen = []
      for (const v of row) {
        for (const n of v.down) for (const x of seen) if (x > n.x) crossings++
        for (const n of v.down) seen.push(n.x)
      }
    }
    if (crossings < score) {
      score = crossings
      best = rows.map((row) => row.slice())
    }
  }
  // Pull nodes toward their neighbors while keeping the chosen order and
  // at least the specified gap. Pool overlapping groups at their average.
  best.forEach(place)
  for (let pass = 0; pass < 8; pass++) {
    for (const row of pass % 2 ? best.slice().reverse() : best) {
      const space = width - extent(row) - 44
      const groups = []
      let start = 22
      for (const [i, v] of row.entries()) {
        if (i) start += gap(row[i - 1], v)
        v.base = start + v.w / 2
        start += v.w
        const near = pass % 2 ? "down" : "up"
        const target = (mean(v, near) * 2 + mean(v, near === "up" ? "down" : "up")) / 3
        let group = { items: [v], offset: target - v.base }
        while (groups.length && groups.at(-1).offset > group.offset) {
          const prev = groups.pop()
          const items = prev.items.concat(group.items)
          group = {
            items,
            offset:
              (prev.offset * prev.items.length + group.offset * group.items.length) / items.length,
          }
        }
        groups.push(group)
      }
      for (const g of groups)
        for (const v of g.items) v.x = Math.round(v.base + Math.max(0, Math.min(space, g.offset)))
    }
  }
  // Spread multiple arrows along a card's edge, preserving their order.
  function port(v, side, other) {
    if (!v.id) return v.x
    const ports = v[side].sort((a, b) => a.x - b.x)
    return Math.round(
      v.x + (ports.indexOf(other) - (ports.length - 1) / 2) * Math.min(12, 64 / ports.length),
    )
  }
  const links = edges.map(({ from, to, path }) => {
    let d = "M" + port(path[0], "down", path[1]) + " " + (path[0].y + 18)
    for (let i = 1; i < path.length; i++) {
      const v = path[i],
        p = path[i - 1]
      const x = port(v, "up", p),
        mid = (p.y + v.y) / 2
      d +=
        " C" +
        port(p, "down", v) +
        " " +
        mid +
        " " +
        x +
        " " +
        mid +
        " " +
        x +
        " " +
        (v.y - (v.id ? 21 : 18))
      if (!v.id) d += " V" + (v.y + 18)
    }
    return { from, to, d }
  })
  return {
    width,
    height: rows.length * 89,
    links,
    count,
    points: Array.from(nodes.values(), ({ id, x, y }) => ({ id, x, y })),
  }
}
