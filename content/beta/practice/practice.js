import { View, mount } from "./template.js"

class Practice extends View {
  static data() {
    if (Practice._d) return Practice._d
    const { taxonomy, tools: toolMetadata, problems } = this.bank
    const { sections, chapters, trunks, branches, leafOrder, reviewIntervalsDays, csharpRefs } =
      taxonomy
    const SECS = sections.map((section) => [section.num, section.name])
    const CHAPS = chapters.map((chapter) => [chapter.num, chapter.name])
    const TR = trunks.map((trunk) => [trunk.name, trunk.color])
    const BR = branches.map((branch) => [
      branch.num,
      branch.trunk,
      branch.name,
      branch.signature,
      branch.leaves.map((leaf) => [leaf.code, leaf.name]),
    ])
    const LEAF = Object.fromEntries(
      branches.flatMap((branch, bi) =>
        branch.leaves.map((leaf) => [leaf.code, { name: leaf.name, sec: leaf.section, bi }]),
      ),
    )
    const REF = Object.fromEntries(
      Object.entries(csharpRefs).map(([key, ref]) => [key, [ref.label, ref.url]]),
    )
    const secIdx = (num) => sections.findIndex((section) => section.num === num)
    const secUrl = (num) => sections[secIdx(num)].url
    // Tombstones reserve their original positions in saved progress codes.
    const P = problems.map((problem) => (problem.removed ? null : problem))
    const TOOLMETA = toolMetadata
    const coveredSet = (upTo) =>
      Object.fromEntries(
        leafOrder.filter((code) => secIdx(LEAF[code].sec) <= upTo).map((code) => [code, true]),
      )
    // ---- progress code. Append-only lists: never reorder BR leaves or P, or old codes decode to the wrong plans.
    const LEAVES = leafOrder
    const INT = reviewIntervalsDays // days before a plan in box b comes back
    const today = () => Math.floor((Date.now() - Date.UTC(2026, 0, 1)) / 864e5)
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
        bytes.push(
          (+k >> 8) & 255,
          +k & 255,
          (Math.min(127, Math.max(0, t - e.d)) << 1) | (e.r & 1),
        )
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
    // ---- share links: a practice set is only its picks, its size and the harder-problems switch
    const b64u = (bytes) =>
      btoa(String.fromCharCode.apply(null, bytes))
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "")
    const unb64u = (str) => {
      let b = String(str).replace(/-/g, "+").replace(/_/g, "/")
      while (b.length % 4) b += "="
      const bin = atob(b),
        out = []
      for (let i = 0; i < bin.length; i++) out.push(bin.charCodeAt(i))
      return out
    }
    const TOOLKEYS = TOOLMETA.tools.map((t) => t[0]) // append-only order, like LEAVES
    const bits = (keys, on) => {
      const out = []
      for (let i = 0; i < keys.length; i += 8) {
        let v = 0
        for (let j = 0; j < 8; j++) if (on[keys[i + j]]) v |= 1 << j
        out.push(v)
      }
      return out
    }
    const encodeSet = (sel, count, combine, tools) => {
      const bytes = [1, count & 255, combine ? 1 : 0].concat(
        bits(LEAVES, sel),
        bits(TOOLKEYS, tools || {}),
      )
      return b64u(bytes)
    }
    const decodeSet = (str) => {
      try {
        const bytes = unb64u(str)
        if (bytes[0] !== 1 || bytes.length < 3 || bytes[1] < 1 || bytes[1] > 16 || bytes[2] > 1)
          return null
        const sel = {}
        LEAVES.forEach((c, i) => {
          const v = bytes[3 + (i >> 3)]
          if (v !== undefined && (v >> (i & 7)) & 1) sel[c] = true
        })
        const tb = 3 + Math.ceil(LEAVES.length / 8),
          tools = {}
        TOOLKEYS.forEach((t, i) => {
          const v = bytes[tb + (i >> 3)]
          if (v !== undefined && (v >> (i & 7)) & 1) tools[t] = true
        })
        return { sel, count: bytes[1] || 4, combine: bytes[2] === 1, tools }
      } catch (e) {
        return null
      }
    }
    Practice._d = {
      REF,
      SECS,
      CHAPS,
      secUrl,
      TR,
      BR,
      LEAF,
      secIdx,
      P,
      TOOLMETA,
      coveredSet,
      LEAVES,
      INT,
      today,
      encode,
      decode,
      encodeSet,
      decodeSet,
    }
    return Practice._d
  }
  constructor() {
    super()
    const { SECS, coveredSet, decode, decodeSet } = Practice.data()
    let upTo = SECS.findIndex(([num]) => num === "3.3"),
      prog = {},
      seen = {}
    try {
      const d = decode(window.localStorage.getItem("funcs-progress"))
      if (d) {
        prog = d.prog
        seen = d.seen
        upTo = d.upTo
      }
    } catch (e) {}
    try {
      const c = window.localStorage.getItem("funcs-course-section")
      if (c !== null && SECS[+c]) upTo = +c
    } catch (e) {}
    let shared = null,
      setsDone = 0
    try {
      const m = /[#&]set=([A-Za-z0-9_-]+)/.exec(window.location.hash || "")
      if (m) shared = decodeSet(m[1])
    } catch (e) {}
    try {
      setsDone = +(window.localStorage.getItem("funcs-sets") || 0) || 0
    } catch (e) {}
    try {
      window.addEventListener("pointerup", () => {
        this.drag = null
      })
    } catch (e) {}
    this.state = {
      screen: "start",
      mode: "set",
      advancedOpen: false,
      progressOpen: false,
      openP: null,
      count: shared ? shared.count : 4,
      tools: shared ? shared.tools : {},
      sel: shared ? shared.sel : coveredSet(upTo),
      combine: shared ? shared.combine : true,
      shared: !!shared,
      shareUrl: "",
      setsDone,
      upTo,
      prog,
      seen,
      review: true,
      focus: null,
      codeIn: "",
      codeMsg: "",
      copied: false,
      frozen: null,
      i: 0,
      res: {},
      stage: "solve",
      added: {},
      addNote: "",
      second: false,
    }
  }
  renderVals() {
    const {
      REF,
      SECS,
      CHAPS,
      secUrl,
      TR,
      BR,
      LEAF,
      secIdx,
      P,
      TOOLMETA,
      coveredSet,
      LEAVES,
      INT,
      today,
      encode,
      decode,
      encodeSet,
      decodeSet,
    } = Practice.data()
    const s = this.state
    // finished ghosts wear their rating: happy (easy/ok), worried with a sweat drop (hard), teary (not yet)
    // statement blocks from the doc: paragraphs and items keep `inline code`; ```latex blocks become math
    const partsOf = (t) =>
      t
        .split("`")
        .map((text, i) => ({ text, code: i % 2 === 1 }))
        .filter((part) => part.text)
    const texText = (t) =>
      String(t)
        .replace(/\\(mathrm|text|operatorname)\{([^}]*)\}/g, "$2")
        .replace(/\\gcd/g, "gcd")
        .replace(/\\bmod/g, " mod ")
        .replace(/\\geq?/g, "≥")
        .replace(/\\leq?/g, "≤")
        .replace(/\\neq?/g, "≠")
        .replace(/\\cdot/g, "·")
        .replace(/\\times/g, "×")
        .replace(/\\[,;: ]/g, " ")
        .replace(/[{}]/g, "")
        .replace(/([\w)])\s*-\s*/g, "$1 − ")
        .replace(/\s+/g, " ")
        .trim()
    const segsOf = (t) => {
      const out = []
      let rest = String(t)
      const re = /\\binom\{([^}]*)\}\{([^}]*)\}/
      for (let m = re.exec(rest); m; m = re.exec(rest)) {
        const before = texText(rest.slice(0, m.index))
        if (before) out.push({ isText: true, isBinom: false, t: before + " " })
        out.push({ isText: false, isBinom: true, top: texText(m[1]), bot: texText(m[2]) })
        rest = rest.slice(m.index + m[0].length)
      }
      const tail = texText(rest)
      if (tail) out.push({ isText: true, isBinom: false, t: " " + tail })
      return out
    }
    const spoken = (t) =>
      texText(
        String(t)
          .replace(/\\binom\{([^}]*)\}\{([^}]*)\}/g, "($1 choose $2)")
          .replace(/&/g, ", "),
      )
    const mathOf = (tex) => {
      const m = /^([\s\S]*?)=\s*\\begin\{cases\}([\s\S]*)\\end\{cases\}\s*$/.exec(
        String(tex).trim(),
      )
      if (!m) return { isCases: false, lhs: segsOf(tex), rows: [], aria: spoken(tex) }
      const parts = m[2].split("\\\\")
      const rows = parts
        .map((r) => r.split("&"))
        .filter((r) => r[0].trim())
        .map((r) => ({ val: segsOf(r[0]), cond: segsOf(r[1] || "") }))
      return {
        isCases: true,
        lhs: segsOf(m[1]),
        rows,
        aria: spoken(m[1]) + " is defined by cases: " + parts.map(spoken).join("; "),
      }
    }
    const blocksOf = (statement) => {
      const blocks = []
      for (const { kind, text } of statement) {
        if (kind === "li") {
          if (!blocks.at(-1)?.list) blocks.push({ list: [] })
          blocks.at(-1).list.push({ parts: partsOf(text) })
        } else if (kind === "math") {
          blocks.push({ math: mathOf(text) })
        } else if (kind === "code") {
          blocks.push({ code: text })
        } else {
          blocks.push({ parts: partsOf(text) })
        }
      }
      return blocks
    }
    const face = (rating) =>
      rating?.r === "hard"
        ? "#ghost-hard"
        : rating?.r === "not"
          ? "#ghost-not-yet"
          : "#ghost-solved"
    const isComp = (k) => P[k].kind === "composite"
    const baseOf = (k) => P[k].base // a restriction variant shares its original's base id
    const T0 = today()
    const mainB = (k) => LEAF[P[k].plans[0]].bi
    // where a plan stands: new (never rated), ready (its wait is over), or later
    const status = (c) => {
      const e = s.prog[c]
      if (!e) return "new"
      return T0 - e.d >= INT[e.b] ? "ready" : "later"
    }
    const overdue = (c) => {
      const e = s.prog[c]
      return e ? T0 - e.d - INT[e.b] : 0
    }
    const tracked = Object.keys(s.prog).length
    const readyCount = Object.keys(s.prog).filter((c) => status(c) === "ready").length

    // tools: a problem fits when every tool its Restriction pins was picked, and some picked tool fills a role it needs
    const TOOL = {}
    TOOLMETA.tools.forEach((t) => {
      TOOL[t[0]] = { name: t[1], roles: t[2], how: t[3] }
    })
    const ROLE = {}
    TOOLMETA.roles.forEach((r) => {
      ROLE[r[0]] = r[1].toLowerCase()
    })
    const VERB = {
      repeat: "repeat",
      choose: "choose",
      many: "hold the values",
      digits: "take the digits apart",
      console: "talk to the user",
      objects: "build the type",
      behavior: "pass behavior around",
    }
    const picked = Object.keys(s.tools || {}).filter((t) => s.tools[t] && TOOL[t])
    const toolUses = (k) =>
      picked.filter((t) => TOOL[t].roles.some((r) => (P[k].needs || []).indexOf(r) >= 0))
    const fitsTools = (k) =>
      !picked.length ||
      ((P[k].pins || []).every((g) => g.some((t) => picked.indexOf(t) >= 0)) &&
        toolUses(k).length > 0)
    const inPool = (k) =>
      !!P[k] && fitsTools(k) && P[k].plans.every((c) => s.sel[c]) && (s.combine || !isComp(k))
    const N = s.count >= 16 ? Infinity : s.count // 16 on the slider means no limit
    const build = () => {
      const pool = P.map((p, k) => k).filter((k) => P[k] && inPool(k))
      const tier = (k) => {
        const st = P[k].plans.map(status)
        if (s.review && st.indexOf("ready") >= 0) return 0
        if (st.indexOf("new") >= 0) return 1
        return 2
      }
      const urgency = (k) => Math.max(...P[k].plans.map((c) => overdue(c) + (s.prog[c]?.f ? 2 : 0)))
      const lastSeen = (k) => (s.seen[k] ? T0 - s.seen[k].d : 999)
      // ties break on a per-day shuffle, so originals and their restriction variants take turns across days
      const shuffle = (k) => {
        let h = 2166136261 ^ T0
        const id = P[k].id
        for (let i = 0; i < id.length; i++) {
          h ^= id.charCodeAt(i)
          h = Math.imul(h, 16777619)
        }
        return h >>> 0
      }
      pool.sort(
        (a, b) =>
          tier(a) - tier(b) ||
          urgency(b) - urgency(a) ||
          lastSeen(b) - lastSeen(a) ||
          shuffle(a) - shuffle(b),
      )
      // take the top of the queue, but at most half from one group so the set stays mixed
      const cap = N === Infinity ? Infinity : Math.max(1, Math.ceil(N / 2)),
        perB = {},
        picked = []
      const bases = {} // never two versions of the same problem in one set
      pool.forEach((k) => {
        if (picked.length >= N || bases[baseOf(k)]) return
        const b = mainB(k)
        if ((perB[b] || 0) >= cap) return
        perB[b] = (perB[b] || 0) + 1
        bases[baseOf(k)] = 1
        picked.push(k)
      })
      pool.forEach((k) => {
        if (picked.length < N && picked.indexOf(k) < 0 && !bases[baseOf(k)]) {
          bases[baseOf(k)] = 1
          picked.push(k)
        }
      })
      // topics take turns
      const byB = {}
      picked.forEach((k) => {
        ;(byB[mainB(k)] = byB[mainB(k)] || []).push(k)
      })
      const qs = Object.values(byB).map((q) => q.filter((k) => !isComp(k)).concat(q.filter(isComp)))
      const out = []
      for (let r = 0; qs.some((q) => q[r] !== undefined); r++)
        qs.forEach((q) => {
          if (q[r] !== undefined) out.push(q[r])
        })
      if (out.length > 1 && isComp(out[0])) {
        const j = out.findIndex((k) => !isComp(k))
        if (j > 0) {
          const t = out[0]
          out[0] = out[j]
          out[j] = t
        }
      }
      return out
    }
    const session = s.frozen || build()
    const unlimited = s.count >= 16
    const ck = session[Math.min(s.i, session.length - 1)]
    const cur = ck === undefined ? null : P[ck]

    // what to add to the end of the set after a rating
    const pickExtra = (k, r, comp) => {
      const usedBases = new Set(session.map(baseOf))
      const free = P.map((p, j) => j).filter(
        (j) => P[j] && session.indexOf(j) < 0 && !usedBases.has(baseOf(j)),
      )
      const leaves = P[k].plans,
        main = leaves[0]
      const first = (list) => list.find((j) => inPool(j)) // added problems stay inside the picked plans
      let j, why
      if (r === "easy") {
        j = s.combine
          ? first(free.filter((j) => isComp(j) && P[j].plans.some((c) => leaves.indexOf(c) >= 0)))
          : undefined
        why = "a harder one"
        if (j === undefined) {
          const used = new Set(session.map(mainB))
          j = free.find((x) => inPool(x) && !used.has(mainB(x)))
          why = "something from a different group"
        }
      } else if (r === "hard" || r === "not") {
        if (comp === "t") {
          j = first(
            free.filter((x) => P[x].refs.some((t) => P[k].refs.indexOf(t) >= 0 && t !== "loops")),
          )
          why = "another that uses the same C# tools"
        }
        if (j === undefined) {
          j = first(free.filter((x) => P[x].plans[0] === main && !isComp(x)))
          why = "another one like it"
        }
        if (j === undefined) {
          j = first(free.filter((x) => mainB(x) === mainB(k) && !isComp(x)))
          why = "another one like it"
        }
      }
      return j === undefined ? null : { j, why }
    }
    const extrasSoFar = Object.values(s.added).filter((w) => w !== "spacing").length
    const maxExtras = 4

    const finish = (updates = {}) => {
      const setsDone = s.setsDone + 1
      const code = encode({ ...s, ...updates })
      try {
        window.localStorage.setItem("funcs-progress", code)
        window.localStorage.setItem("funcs-sets", String(setsDone))
      } catch {}
      this.setState({ ...updates, setsDone, screen: "done", stage: "solve", copied: false })
    }
    const GAP = 2 // unrelated problems between reading the lesson and trying a fresh one on the same plan
    const fillerFor = (k, taken) => {
      const usedBases = new Set(taken.map(baseOf))
      return P.findIndex(
        (problem, j) =>
          problem &&
          !usedBases.has(problem.base) &&
          inPool(j) &&
          !isComp(j) &&
          mainB(j) !== mainB(k),
      )
    }
    const moveOn = (st) => {
      if (s.i + 1 >= (st.frozen ?? s.frozen).length) finish(st)
      else this.setState({ ...st, i: s.i + 1, stage: "solve", second: false })
    }
    const rate = (r, comp) => {
      const prog = { ...s.prog },
        seen = { ...s.seen }
      cur.plans.forEach((c) => {
        const e = prog[c] || { b: 0, f: 0, d: -1 }
        const movedToday = e.d === T0
        // a plan moves up at most once a day, so two easy problems on the same plan don't jump it weeks ahead
        const up = r === "easy" ? Math.min(5, e.b + 2) : r === "ok" ? Math.min(5, e.b + 1) : null
        const b = up !== null ? (movedToday ? e.b : up) : r === "hard" ? Math.min(e.b, 1) : 0
        prog[c] = { b, f: comp === "u" ? 1 : comp === "p" ? 2 : comp === "t" ? 4 : 0, d: T0 }
      })
      seen[ck] = { d: T0, r: r === "not" ? 1 : 0 }
      const res = { ...s.res, [s.i]: { r, c: comp || "" } }
      let frozen = session.slice(),
        added = { ...s.added },
        addNote = ""
      const x = extrasSoFar < maxExtras ? pickExtra(ck, r, comp) : null
      if (x && r === "easy") {
        frozen.push(x.j)
        added[x.j] = x.why
        addNote = "Added to the end of this set: " + x.why + "."
      } else if (x) {
        // space it out: a couple of unrelated problems first, then the fresh one on the same plan
        const after = frozen.length - (s.i + 1)
        for (let g = after; g < GAP; g++) {
          const f = fillerFor(ck, frozen.concat([x.j]))
          if (f < 0) break
          frozen.push(f)
          added[f] = "spacing"
        }
        const at = Math.min(s.i + 1 + GAP, frozen.length)
        frozen.splice(at, 0, x.j)
        added[x.j] = x.why
        const gap = at - (s.i + 1)
        addNote =
          gap === 0
            ? "Next up: " + x.why + "."
            : "Coming back after " +
              gap +
              (gap === 1 ? " other problem: " : " other problems: ") +
              x.why +
              "."
      }
      const next = { prog, seen, res, frozen, added, addNote }
      if (r === "hard" || r === "not") this.setState({ ...next, stage: "read" })
      else moveOn(next)
    }
    const res = s.res
    const nSel = Object.values(s.sel).filter(Boolean).length
    const coveredTopics = Object.keys(coveredSet(s.upTo))
    const usingCoveredTopics =
      coveredTopics.length === nSel && coveredTopics.every((code) => s.sel[code])
    const setCoverage = (upTo, applyToSet) => {
      if (!SECS[upTo]) return
      try {
        localStorage.setItem("funcs-course-section", String(upTo))
      } catch {}
      const sel = applyToSet ? coveredSet(upTo) : s.sel
      this.setState({ upTo, sel, focus: null, shareUrl: "" })
    }
    const scopes = [
      usingCoveredTopics ? "" : "Move the review slider to use book sections.",
      picked.length ? "Using " + picked.map((key) => TOOL[key].name).join(", ") + "." : "",
    ].filter(Boolean)

    // ---- the picking matrix: rows are branches (grouped by trunk), columns are book sections with plans in them
    const COLS = SECS.map((x, k) => k).filter((k) =>
      Object.keys(LEAF).some((c) => LEAF[c].sec === SECS[k][0]),
    )
    // Advanced can save a cutoff in a section that does not add new topics.
    const reviewStops = COLS.includes(s.upTo) ? COLS : [...COLS, s.upTo].sort((a, b) => a - b)
    const sectionLabel = (index) => SECS[index].join(" · ")
    const countLabel = (count) =>
      count === 16 ? "Unlimited" : count + (count === 1 ? " problem" : " problems")
    const previewRange = (labelFor) => (event) => {
      const input = event.currentTarget
      const label = labelFor(input.valueAsNumber)
      document.getElementById(input.id + "-label").textContent = label
      input.setAttribute("aria-valuetext", label)
    }
    const RW = BR.map((b, bi) => bi)
    const cellCodes = (r, c) =>
      BR[RW[r]][4].map((l) => l[0]).filter((code) => LEAF[code].sec === SECS[COLS[c]][0])
    const trunkRows = (ti) => RW.map((bi, r) => r).filter((r) => BR[RW[r]][1] === ti)
    const chapCols = (ch) =>
      COLS.map((k, c) => c).filter((c) => SECS[COLS[c]][0].split(".")[0] === CHAPS[ch][0])
    const span = (a, b) => {
      const out = []
      for (let x = Math.min(a, b); x <= Math.max(a, b); x++) out.push(x)
      return out
    }
    const allRows = RW.map((x, r) => r),
      allCols = COLS.map((x, c) => c)
    const rangeCodes = (kind, a, b) => {
      let rows = allRows,
        cols = allCols
      if (kind === "cell") {
        rows = span(a[0], b[0])
        cols = span(a[1], b[1])
      } else if (kind === "col") cols = span(a, b)
      else if (kind === "row") rows = span(a, b)
      else if (kind === "trunk") {
        rows = []
        span(a, b).forEach((ti) => (rows = rows.concat(trunkRows(ti))))
      } else if (kind === "chap") {
        cols = []
        span(a, b).forEach((ch) => (cols = cols.concat(chapCols(ch))))
      }
      const out = []
      rows.forEach((r) => cols.forEach((c) => cellCodes(r, c).forEach((x) => out.push(x))))
      return out
    }
    const readT = (t) => {
      const d = t.dataset
      if (d.cell !== undefined) {
        const p = d.cell.split(",")
        return { kind: "cell", v: [+p[0], +p[1]], key: "cell:" + d.cell }
      }
      if (d.col !== undefined) return { kind: "col", v: +d.col, key: "col:" + d.col }
      if (d.row !== undefined) return { kind: "row", v: +d.row, key: "row:" + d.row }
      if (d.trunk !== undefined) return { kind: "trunk", v: +d.trunk, key: "trunk:" + d.trunk }
      if (d.chap !== undefined) return { kind: "chap", v: +d.chap, key: "chap:" + d.chap }
      return null
    }
    const SELQ = "[data-cell],[data-col],[data-row],[data-trunk],[data-chap]"
    const applyDrag = (b) => {
      const dr = this.drag
      const sel = { ...dr.base }
      rangeCodes(dr.kind, dr.a, b).forEach((c) => {
        sel[c] = dr.mode
      })
      this.setState({ sel, shareUrl: "" })
    }
    const toggleCodes = (codes, extra) => {
      const on = codes.length > 0 && codes.every((c) => s.sel[c])
      const sel = { ...s.sel }
      codes.forEach((c) => {
        sel[c] = !on
      })
      this.setState({ sel, shareUrl: "", ...(extra || {}) })
    }
    const stateOf = (codes) => {
      const n = codes.filter((c) => s.sel[c]).length
      return n === 0 ? "none" : n === codes.length ? "all" : "some"
    }
    const covC = (c) => COLS[c] <= s.upTo
    const pressState = (state) => (state === "some" ? "mixed" : state === "all")
    const clickToggle = (codes, extra) => (event) => {
      // A mouse click already took effect on pointerdown. Touch and keyboard use click.
      if (event.detail === 0 || event.pointerType === "touch" || event.pointerType === "pen") {
        toggleCodes(codes, extra)
      }
    }
    const mrows = TR.flatMap((trunk, ti) => {
      const trunkCodes = rangeCodes("trunk", ti, ti)
      return [
        {
          trunk: true,
          index: ti,
          name: trunk[0],
          style: "--group-color:" + trunk[1],
          on: pressState(stateOf(trunkCodes)),
          pick: clickToggle(trunkCodes),
        },
        ...trunkRows(ti).map((r) => {
          const branch = BR[RW[r]]
          const rowCodes = rangeCodes("row", r, r)
          return {
            index: r,
            name: branch[2],
            signature: branch[3],
            style: "--group-color:" + trunk[1],
            on: pressState(stateOf(rowCodes)),
            pick: clickToggle(rowCodes),
            cells: COLS.map((k, c) => {
              const codes = cellCodes(r, c)
              const covered = covC(c)
              if (!codes.length) return { empty: true, covered }
              return {
                active: true,
                covered,
                key: r + "," + c,
                on: pressState(stateOf(codes)),
                focused: s.focus?.[0] === r && s.focus?.[1] === c,
                aria:
                  branch[2] +
                  ", " +
                  SECS[k][0] +
                  ": " +
                  codes.map((code) => LEAF[code].name).join(", ") +
                  (covered ? "" : " (beyond your class section)"),
                pick: clickToggle(codes, { focus: [r, c] }),
                dots: codes.map((code) => ({ picked: !!s.sel[code] })),
              }
            }),
          }
        }),
      ]
    })
    const fr = s.focus ? s.focus[0] : null,
      fc = s.focus ? s.focus[1] : null
    const focusCodes =
      s.focus && RW[fr] !== undefined && COLS[fc] !== undefined ? cellCodes(fr, fc) : []
    const focusB = focusCodes.length ? BR[RW[fr]] : null

    return {
      isStart: s.screen === "start",
      isSession: s.screen === "session",
      isDone: s.screen === "done",
      advancedOpen: s.advancedOpen,
      toggleAdvanced: () => this.setState({ advancedOpen: !s.advancedOpen }),
      progressOpen: s.progressOpen,
      toggleProgress: () => this.setState({ progressOpen: !s.progressOpen }),
      scopeDetail: scopes.join(" "),
      reviewThroughMax: reviewStops.length - 1,
      reviewThroughIndex: reviewStops.indexOf(s.upTo),
      reviewThroughLabel: usingCoveredTopics
        ? sectionLabel(s.upTo)
        : nSel
          ? nSel + (nSel === 1 ? " custom topic" : " custom topics")
          : "No topics selected",
      previewReviewThrough: previewRange((index) => sectionLabel(reviewStops[index])),
      setReviewThrough: (event) =>
        setCoverage(reviewStops[event.currentTarget.valueAsNumber], true),
      count: s.count,
      countLabel: countLabel(s.count),
      previewCount: previewRange(countLabel),
      setCount: (event) =>
        this.setState({ count: event.currentTarget.valueAsNumber, shareUrl: "" }),

      courseSections: SECS.map((_, index) => ({
        index,
        label: sectionLabel(index),
        selected: index === s.upTo,
      })),
      setUpTo: (event) => setCoverage(Number(event.currentTarget.value), usingCoveredTopics),
      clearTopics: () => this.setState({ sel: {}, focus: null, shareUrl: "" }),
      pickCovered: () => this.setState({ sel: coveredSet(s.upTo), shareUrl: "" }),
      gridStyle: "--topic-columns:" + COLS.length,
      chaps: CHAPS.flatMap((chapter, index) => {
        const count = chapCols(index).length
        if (!count) return []
        const codes = rangeCodes("chap", index, index)
        return [
          {
            index,
            name: count === 1 ? "Ch " + chapter[0] : chapter[1],
            label: chapter[1],
            on: pressState(stateOf(codes)),
            style: "grid-column: span " + count,
            pick: clickToggle(codes),
          },
        ]
      }),
      cols: COLS.map((k, index) => {
        const codes = rangeCodes("col", index, index)
        return {
          index,
          num: SECS[k][0],
          on: pressState(stateOf(codes)),
          covered: k <= s.upTo,
          aria: SECS[k].join(" "),
          pick: clickToggle(codes),
        }
      }),
      mrows,
      hasFocus: focusCodes.length > 0,
      focusTitle: focusB ? focusB[2] + " · " + SECS[COLS[fc]].join(" ") : "",
      focusUrl: focusB ? secUrl(SECS[COLS[fc]][0]) : "",
      focusLeaves: focusCodes.map((code) => ({
        code,
        name: LEAF[code].name,
        on: !!s.sel[code],
        pick: () => this.setState({ sel: { ...s.sel, [code]: !s.sel[code] }, shareUrl: "" }),
      })),
      gridDown: (e) => {
        if (e.pointerType !== "mouse" || e.button !== 0) return
        const t = e.target.closest(SELQ)
        if (!t) return
        t.focus({ preventScroll: true })
        const h = readT(t)
        if (!h) return
        const codes = rangeCodes(h.kind, h.v, h.v)
        if (!codes.length) return
        const base = { ...this.state.sel }
        this.drag = {
          kind: h.kind,
          a: h.v,
          mode: !codes.every((c) => base[c]),
          base,
          last: h.key,
          moved: false,
        }
        applyDrag(h.v)
      },
      gridMove: (e) => {
        const dr = this.drag
        if (!dr) return
        const el = document.elementFromPoint(e.clientX, e.clientY)
        const t = el && el.closest ? el.closest(SELQ) : null
        if (!t) return
        const h = readT(t)
        if (!h || h.kind !== dr.kind || h.key === dr.last) return
        dr.last = h.key
        dr.moved = true
        applyDrag(h.v)
      },
      gridUp: () => {
        const dr = this.drag
        this.drag = null
        if (dr && dr.kind === "cell" && !dr.moved) this.setState({ focus: dr.a })
      },
      gridCancel: () => {
        this.drag = null
      },
      combine: s.combine,
      toggleCombine: () => this.setState({ combine: !s.combine, shareUrl: "" }),
      hasProgress: tracked > 0,
      noProgress: tracked === 0,
      progressLine:
        "Tracking " +
        tracked +
        (tracked === 1 ? " plan" : " plans") +
        ". " +
        (readyCount === 0
          ? "Nothing is waiting for review today."
          : readyCount + (readyCount === 1 ? " is" : " are") + " ready to review today."),
      review: s.review,
      toggleReview: () => this.setState({ review: !s.review }),
      codeIn: s.codeIn,
      setCodeIn: (e) => this.setState({ codeIn: e.target.value, codeMsg: "" }),
      loadCode: () => {
        const d = decode(s.codeIn)
        if (!d) {
          this.setState({
            codeMsg: "That code didn’t check out. Copy it again from the end of your last set.",
          })
          return
        }
        try {
          window.localStorage.setItem("funcs-progress", s.codeIn.trim())
          window.localStorage.setItem("funcs-course-section", String(d.upTo))
        } catch (e) {}
        const loadedPlans = Object.keys(d.prog).length
        this.setState({
          prog: d.prog,
          seen: d.seen,
          upTo: d.upTo,
          sel: coveredSet(d.upTo),
          shareUrl: "",
          codeIn: "",
          codeMsg:
            "Loaded " + loadedPlans + (loadedPlans === 1 ? " plan" : " plans") + " from your code.",
        })
      },
      codeMsg: s.codeMsg,
      hasCodeMsg: !!s.codeMsg,
      noProblems: !session.length,
      startLine: !nSel
        ? "Choose topics to start."
        : !session.length
          ? "No problems match these settings."
          : unlimited
            ? "Unlimited set"
            : session.length < s.count
              ? session.length + " of " + s.count + " problems available"
              : session.length + (session.length === 1 ? " problem ready" : " problems ready"),
      start: () => {
        if (session.length)
          this.setState({
            screen: "session",
            shareUrl: "",
            frozen: session.slice(),
            i: 0,
            res: {},
            stage: "solve",
            added: {},
            addNote: "",
            second: false,
          })
      },
      quit: () => finish(),

      // the queue: finished problems join a crowd in their category colour, waiting ones stand in line (grey, so they give nothing away)
      ...(() => {
        const colOf = (k) => TR[BR[LEAF[P[k].plans[0]].bi][1]][1]
        const doneN = s.i,
          waiting = session.slice(s.i)
        return {
          doneFigs: session.slice(Math.max(0, s.i - 6), s.i).map((k, i, recent) => ({
            face: face(s.res[s.i - recent.length + i]),
            style:
              "color: " +
              colOf(k) +
              (i === recent.length - 1 ? "; animation: funcsHop 0.5s ease-out" : ""),
          })),
          waitFigs: waiting
            .slice(0, 8)
            .map(
              (k, j) =>
                "display: block; color: " +
                (j === 0 ? "var(--text)" : "var(--dim)") +
                (j === 0
                  ? "; transform: scale(1.25); transform-origin: bottom center; margin-right: 6px; animation: funcsBob 2.6s ease-in-out infinite"
                  : s.added[k]
                    ? "; animation: funcsWalkIn 0.6s ease-out"
                    : ""),
            ),
          progressLabel:
            doneN + " finished, " + waiting.length + " in line, including the current problem",
          stepLine:
            doneN +
            " done · " +
            (unlimited ? "stop whenever you like" : waiting.length - 1 + " waiting"),
          moreWaiting: waiting.length > 8 && !unlimited ? "+" + (waiting.length - 8) : "",
          hasMoreWaiting: waiting.length > 8 && !unlimited,
          isUnlimited: unlimited,
        }
      })(),
      addNote: s.addNote,
      hasAddNote: !!s.addNote,
      p: cur
        ? { name: cur.name, blocks: blocksOf(cur.statement), ex: cur.examples }
        : { blocks: [] },
      sessionTitle: "Problem " + (s.i + 1),
      isSolve: s.stage === "solve",
      isRate: s.stage === "rate",
      isWhy: s.stage === "hard" || s.stage === "not",
      isRead: s.stage === "read",
      whyQ: s.stage === "not" ? "What got in the way?" : "What made it hard?",
      gotIt: () => {
        if (s.second)
          moveOn({ res: { ...s.res, [s.i]: { ...s.res[s.i], second: "got" } }, addNote: "" })
        else this.setState({ stage: "rate", addNote: "" })
      },
      notYet: () => {
        if (s.second)
          moveOn({ res: { ...s.res, [s.i]: { ...s.res[s.i], second: "not" } }, addNote: "" })
        else this.setState({ stage: "not", addNote: "" })
      },
      solveHint: s.second ? "Second try, after the lesson." : "",
      hasSolveHint: !!s.second,
      readLine: (() => {
        if (!cur) return ""
        const plan = LEAF[cur.plans[0]].name
        return (
          "This problem uses the “" +
          plan +
          "” plan. Review the related section, then try it again."
        )
      })(),
      read: cur
        ? {
            bookUrl: secUrl(LEAF[cur.plans[0]].sec),
            bookName: LEAF[cur.plans[0]].sec + " " + SECS[secIdx(LEAF[cur.plans[0]].sec)][1],
            refs: cur.refs.map((r) => ({ label: REF[r][0], url: REF[r][1] })),
          }
        : { refs: [] },
      // solved but hard: moving on is the main action; not solved: trying again is
      ...(() => {
        const solved = (s.res[s.i] || {}).r === "hard"
        const retry = () => this.setState({ stage: "solve", second: true }),
          on = () => moveOn({ addNote: s.addNote })
        return solved
          ? {
              readPrimary: on,
              readPrimaryLabel: "Got it, move on",
              readSecondary: retry,
              readSecondaryLabel: "Try this one again",
            }
          : {
              readPrimary: retry,
              readPrimaryLabel: "Try this one again",
              readSecondary: on,
              readSecondaryLabel: "Move on",
            }
      })(),
      hasMore: !!(cur && cur.extraChecks),
      moreEx: cur ? cur.extraChecks : "",
      moreFails: () => this.setState({ stage: "not" }),
      isSetMode: s.mode !== "browse",
      isBrowse: s.mode === "browse",
      viewMode: s.mode,
      startTitle: s.mode === "browse" ? "Browse problems" : "Build a practice set",
      showSet: () => this.setState({ mode: "set" }),
      showBrowse: () => this.setState({ mode: "browse" }),
      browse:
        s.mode !== "browse"
          ? []
          : TR.map((t, ti) => ({
              name: t[0],
              style: "--group-color:" + t[1],
              branches: BR.map((b, bi) => ({ b, bi }))
                .filter((o) => o.b[1] === ti)
                .map((o) => {
                  const order = o.b[4].map((l) => l[0])
                  // no tools picked: each original once, its variants inside it. Tools picked: every version that fits, as its own row
                  const ks = P.map((p, k) => k)
                    .filter(
                      (k) =>
                        P[k] &&
                        LEAF[P[k].plans[0]].bi === o.bi &&
                        (picked.length ? fitsTools(k) : !P[k].isVariant),
                    )
                    .sort(
                      (a, b) =>
                        isComp(a) - isComp(b) ||
                        order.indexOf(P[a].plans[0]) - order.indexOf(P[b].plans[0]) ||
                        (baseOf(a) < baseOf(b) ? -1 : baseOf(a) > baseOf(b) ? 1 : 0) ||
                        (P[a].variant ? 1 : 0) - (P[b].variant ? 1 : 0) ||
                        a - b,
                    )
                  return {
                    name: o.b[2],
                    sig: o.b[3],
                    items: ks.map((k) => {
                      const vers = picked.length
                        ? [k]
                        : [k].concat(
                            P.map((p, j) => j).filter(
                              (j) => P[j] && j !== k && P[j].isVariant && baseOf(j) === P[k].id,
                            ),
                          )
                      const shown = vers.indexOf((s.openVer || {})[k]) >= 0 ? s.openVer[k] : k
                      const pr = P[shown],
                        open = s.openP === k,
                        sec = LEAF[pr.plans[0]].sec
                      return {
                        index: k,
                        name: P[k].name,
                        open,
                        plans:
                          P[k].plans.map((c) => c + " " + LEAF[c].name).join(" + ") +
                          (isComp(k) ? " · combines plans" : "") +
                          (P[k].variant ? " · restriction: " + P[k].variant : "") +
                          (vers.length > 1
                            ? " · " +
                              (vers.length - 1) +
                              (vers.length === 2 ? " variation" : " variations")
                            : ""),
                        hasVersions: vers.length > 1,
                        versions: vers.map((j) => {
                          const on = j === shown
                          return {
                            index: j,
                            name:
                              j === k
                                ? "As written"
                                : (P[j].variant || P[j].id) +
                                  (P[j].name !== P[k].name ? ": " + P[j].name : ""),
                            on,
                            pick: () =>
                              this.setState({ openVer: { ...(s.openVer || {}), [k]: j } }),
                          }
                        }),
                        sec: sec,
                        caret: open ? "M2.5 7.5L6 4l3.5 3.5" : "M2.5 4.5L6 8l3.5-3.5",
                        toggle: () => this.setState({ openP: open ? null : k }),
                        blocks: blocksOf(pr.statement),
                        ex: pr.examples,
                        hasMoreCases: !!pr.extraChecks,
                        more: pr.extraChecks || "",
                        bookUrl: secUrl(sec),
                        bookName: sec + " " + SECS[secIdx(sec)][1],
                        refs: pr.refs.map((r) => ({ label: REF[r][0], url: REF[r][1] })),
                      }
                    }),
                  }
                })
                .filter((bb) => bb.items.length),
            })).filter((bt) => bt.branches.length),
      toolGroups: [
        ["Choose", ["if", "switch", "ternary", "logic"]],
        ["Repeat", ["for", "while", "dowhile", "foreach", "recursion"]],
        ["Map, Filter, Fold", ["map", "filter", "fold", "lambda"]],
        ["Data", ["array", "list", "string"]],
        ["Other", ["divmod", "console", "class"]],
      ]
        .map((g) => ({
          name: g[0],
          tools: g[1]
            .filter((k) => TOOL[k])
            .map((k) => {
              const on = !!(s.tools || {})[k]
              return {
                key: k,
                name: TOOL[k].name,
                on,
                title:
                  "Fills: " +
                  TOOL[k].roles.map((r) => ROLE[r] || r).join(", ") +
                  (TOOL[k].how ? ". " + TOOL[k].how : ""),
                pick: () =>
                  this.setState({ tools: { ...(s.tools || {}), [k]: !on }, shareUrl: "" }),
              }
            }),
        }))
        .filter((g) => g.tools.length),
      clearTools: () => this.setState({ tools: {}, shareUrl: "" }),
      browseEmpty: s.mode === "browse" && !P.some((problem, k) => problem && fitsTools(k)),
      toolLine: !picked.length
        ? "Any tools: every problem in your picks can come up."
        : (() => {
            const all = P.map((p, k) => k).filter((k) => P[k] && fitsTools(k)),
              inPicks = all.filter((k) => inPool(k))
            return (
              all.length +
              (all.length === 1 ? " problem fits " : " problems fit ") +
              (picked.length === 1 ? "this tool" : "these tools") +
              ", " +
              inPicks.length +
              " of them in the plans you picked."
            )
          })(),
      hasToolNote: !!(cur && picked.length && toolUses(ck).length),
      toolNote:
        cur && picked.length
          ? "Your tools here: " +
            toolUses(ck)
              .map(
                (t) =>
                  TOOL[t].name +
                  " to " +
                  TOOL[t].roles
                    .filter((r) => (cur.needs || []).indexOf(r) >= 0)
                    .map((r) => VERB[r] || ROLE[r] || r)
                    .join(" or "),
              )
              .join(", ") +
            "."
          : "",
      showMixNote: (s.setsDone || 0) <= 3,
      hasShared: !!s.shared,
      sharedLine:
        "Set from a shared link: " +
        nSel +
        (nSel === 1 ? " plan, " : " plans, ") +
        (s.count >= 16
          ? "no limit on problems"
          : s.count + (s.count === 1 ? " problem" : " problems")) +
        (s.combine ? ", harder problems included" : "") +
        ".",
      useOwn: () => {
        try {
          window.history.replaceState(null, "", window.location.pathname + window.location.search)
        } catch (e) {}
        this.setState({
          shared: false,
          sel: coveredSet(s.upTo),
          count: 4,
          combine: true,
          tools: {},
          shareUrl: "",
        })
      },
      share: () => {
        let base = ""
        try {
          base = window.location.href.split("#")[0]
        } catch (e) {}
        const url = base + "#set=" + encodeSet(s.sel, s.count, s.combine, s.tools)
        try {
          navigator.clipboard.writeText(url).then(
            () => this.setState({ shareCopied: true }),
            () => {},
          )
        } catch (e) {}
        this.setState({ shareUrl: url, shareCopied: false })
      },
      hasShareUrl: !!s.shareUrl,
      shareUrl: s.shareUrl,
      shareMsg: s.shareCopied
        ? "Copied. Anyone who opens it starts from these picks."
        : "Copy this link to share these picks.",
      rateEasy: () => rate("easy"),
      rateOk: () => rate("ok"),
      rateHard: () => this.setState({ stage: "hard" }),
      whys: [
        ["u", "Understanding what it asks"],
        ["p", "Finding a plan"],
        ["t", "Writing it in C#"],
        ["", "Not sure"],
      ].map((w) => ({
        key: w[0],
        label: w[1],
        pick: () => rate(s.stage === "not" ? "not" : "hard", w[0]),
      })),
      backToSolve: () => this.setState({ stage: "solve" }),

      ...(() => {
        const colOf = (k) => TR[BR[LEAF[P[k].plans[0]].bi][1]][1]
        const mine = session.map((k, i) => ({ k, i })).filter((o) => s.res[o.i])
        const past = Object.keys(s.seen).filter(
          (k) => session.indexOf(+k) < 0 || !mine.some((o) => o.k === +k),
        )
        return {
          crowd: mine.map((o) => ({
            face: face(s.res[o.i]),
            style:
              "display: block; color: " +
              colOf(o.k) +
              "; animation: funcsHop 0.5s ease-out both; animation-delay: " +
              o.i * 0.08 +
              "s",
          })),
          pastCrowd: past.slice(0, 60).map((k) => ({
            face: face({ r: s.seen[k].r ? "not" : "ok" }),
            style: "display: block; opacity: 0.55; color: " + colOf(+k),
          })),
          crowdLabel:
            mine.length +
            " problems in this set" +
            (past.length ? ", " + past.length + " from earlier sets" : ""),
        }
      })(),
      gotCount: Object.values(res).filter((r) => r.r !== "not").length,
      notCount: Object.values(res).filter((r) => r.r === "not").length,
      addedCount: Object.keys(s.added).filter((k) => session.indexOf(+k) >= 0).length,
      rows: session
        .map((k, i) => ({ k, i }))
        .filter((o) => res[o.i])
        .map((o) => {
          const pr = P[o.k],
            lf = pr.plans[0],
            b = BR[LEAF[lf].bi],
            sec = LEAF[lf].sec,
            rr = res[o.i]
          const comp = {
            u: "understanding what it asks",
            p: "finding a plan",
            t: "writing it in C#",
          }[rr.c]
          const out =
            (rr.r === "easy"
              ? "Easy"
              : rr.r === "ok"
                ? "OK"
                : rr.r === "hard"
                  ? "Hard" + (comp ? ": " + comp : "")
                  : "Not yet" + (comp ? ": " + comp : "")) +
            (rr.second
              ? " · after the lesson: " + (rr.second === "got" ? "got it" : "not yet")
              : "")
          return {
            name:
              pr.name +
              (s.added[o.k]
                ? s.added[o.k] === "spacing"
                  ? "  (added for spacing)"
                  : "  (added)"
                : ""),
            plan:
              TR[b[1]][0] +
              " › " +
              b[2] +
              " › " +
              pr.plans.map((c) => c + " " + LEAF[c].name).join(" + ") +
              (pr.variant ? " · restriction: " + pr.variant : ""),
            out,
            rating: rr.r,
            bookUrl: secUrl(sec),
            bookName: sec + " " + SECS[secIdx(sec)][1],
            refs: pr.refs.map((r) => ({ label: REF[r][0], url: REF[r][1] })),
            style: "--group-color:" + TR[b[1]][1],
          }
        }),
      code: s.screen === "done" ? encode(s) : "",
      copyLabel: s.copied ? "Copied" : "Copy code",
      copyCode: () => {
        const c = encode(this.state)
        try {
          navigator.clipboard.writeText(c).then(
            () => this.setState({ copied: true }),
            () => {},
          )
        } catch (e) {}
      },
      selectAll: (e) => {
        try {
          e.target.select()
        } catch (x) {}
      },
      again: () =>
        this.setState({
          screen: "start",
          shareUrl: "",
          frozen: null,
          i: 0,
          res: {},
          stage: "solve",
          added: {},
          addNote: "",
        }),
    }
  }
}

async function loadBank() {
  const load = async (name) => {
    const response = await fetch(new URL("./data/" + name + ".json", import.meta.url))
    if (!response.ok) throw new Error("Practice data failed to load: " + name)
    return response.json()
  }
  const [problems, taxonomy, tools] = await Promise.all([
    load("problems"),
    load("taxonomy"),
    load("tools"),
  ])
  Practice.bank = { problems, taxonomy, tools }
  mount(
    document.getElementById("practice-app"),
    document.getElementById("practice-view"),
    new Practice(),
  )
}

loadBank().catch((error) => {
  console.error(error)
  const status = document.getElementById("practice-status")
  status.setAttribute("role", "alert")
  status.textContent = "Practice problems could not load. Reload the page to try again."
})
