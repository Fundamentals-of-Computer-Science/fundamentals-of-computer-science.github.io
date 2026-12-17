import assert from "node:assert/strict"
import { test } from "node:test"
import { build, handler } from "./preview.mjs"

const lan = { address: "192.168.4.10", cidr: "192.168.4.10/22" }
const local = { address: "127.0.0.1", cidr: "127.0.0.1/8" }
const host = "Laptop.local"

async function request(
  serve,
  url,
  { ip = "192.168.6.10", site = "laptop.local", method = "GET" } = {},
) {
  const response = {
    headers: {},
    setHeader(key, value) {
      this.headers[key] = value
    },
    writeHead(status, headers) {
      this.status = status
      Object.assign(this.headers, headers)
      return this
    },
    end(body) {
      this.body = body
    },
    write(chunk) {
      this.body = chunk
    },
    once(event, listener) {
      assert.equal(event, "close")
      this.close = listener
    },
  }
  await serve(
    { url, method, socket: { remoteAddress: ip }, headers: { host: site + ":8139" } },
    response,
  )
  return response
}

test("one bookmark follows the selected preview and rebuilds on refresh", async () => {
  let selected = "studio"
  let revision = 1
  const serve = handler(
    lan,
    host,
    (name) => name + revision,
    () => selected,
  )
  const first = await request(serve, "/")
  assert.equal(first.headers["Cache-Control"], "no-store")
  assert.equal(first.body, "studio1")
  revision++
  assert.equal((await request(serve, "/", { site: lan.address })).body, "studio2")
  selected = "sections"
  assert.equal((await request(serve, "/")).body, "sections2")
  assert.equal((await request(serve, "/examples/?layout=book")).body, "examples2")
  assert.equal((await request(serve, "/book", { method: "HEAD" })).body, undefined)
  const laptop = handler(local, host, (name) => name)
  assert.equal(
    (await request(laptop, "/studio", { ip: local.address, site: local.address })).body,
    "studio",
  )
})

test("only the shared bookmark subscribes to updates, outside the lesson frame", async () => {
  const html = '<html><body><script>let frame = "</body></html>"</script></body></html>'
  const serve = handler(
    lan,
    host,
    () => Buffer.from(html),
    () => "sections",
  )
  const shared = await request(serve, "/")
  assert.ok(shared.body.startsWith(html.slice(0, html.lastIndexOf("</body>"))))
  assert.match(shared.body, /new EventSource\("\/updates"\)/)
  assert.equal((await request(serve, "/sections")).body.toString(), html)
})

test("the update stream sends just a revision and respects the preview access checks", async () => {
  const serve = handler(lan, host, () => assert.fail("updates should never trigger a build"))
  assert.equal((await request(serve, "/updates", { ip: "192.168.8.10" })).status, 403)
  assert.equal((await request(serve, "/updates", { site: "other.local" })).status, 403)
  assert.equal((await request(serve, "/updates", { method: "POST" })).status, 405)
  const stream = await request(serve, "/updates")
  try {
    assert.equal(stream.headers["Content-Type"], "text/event-stream")
    assert.match(stream.body, /^data: \d+(\.\d+)?\n\n$/)
  } finally {
    stream.close?.()
  }
})

test("only read-only preview routes on the local subnet reach the builder", async () => {
  let builds = 0
  const serve = handler(lan, host, () => builds++)
  for (const url of ["/.git/config", "/package.json", "/../studio", "/--serve", "/toString"]) {
    assert.equal((await request(serve, url)).status, 404)
  }
  assert.equal((await request(serve, "/studio", { method: "POST" })).status, 405)
  assert.equal((await request(serve, "/studio", { ip: "192.168.8.10" })).status, 403)
  assert.equal((await request(serve, "/studio", { site: "other.local" })).status, 403)
  assert.equal(builds, 0)
})

test("concurrent refreshes share a complete build, later refreshes rebuild", async () => {
  const first = build("studio")
  assert.equal(first, build("studio"))
  const html = (await first).toString()
  assert.match(html, /^<!doctype html>/i)
  assert.ok(html.includes('data-start="questions"'))
  assert.match(html, /<\/html>\s*$/)
  const next = build("studio")
  assert.notEqual(first, next)
  await next
})

test("course review opens every proposed lesson and keeps alternative teaching orders feasible", async () => {
  const { JSDOM } = await import("jsdom")
  const html = (await build("graph")).toString()
  const { window } = new JSDOM(html, {
    url: "http://localhost/graph",
    runScripts: "dangerously",
    beforeParse(w) {
      w.scrollTo = () => {}
      w.HTMLElement.prototype.scrollIntoView = () => {}
    },
  })
  const d = window.document
  const open = (id) => {
    window.history.replaceState(null, "", "#" + id)
    window.dispatchEvent(new window.HashChangeEvent("hashchange"))
  }
  try {
    const ids = [...d.querySelectorAll(".list button")].map((b) => b.dataset.id)
    assert.ok(ids.length > 0)
    for (const id of ids) {
      open(id)
      assert.equal(d.getElementById("pick").value, id)
      assert.ok(d.querySelectorAll(".act").length >= 3)
      assert.ok(d.querySelectorAll(".source").length)
    }
    const path = (id) => {
      open(id)
      return [...d.querySelectorAll("details .path")[0].querySelectorAll("button")].map(
        (b) => b.dataset.id,
      )
    }
    assert.deepEqual(path("WHILE"), path("CALL"))
    assert.deepEqual(path("USE"), path("BUILD"))
    assert.ok(path("CLASS").includes("ALIAS"))
    assert.ok(!path("CLASS").includes("VISIT"))
    assert.ok(!path("COUNT").includes("REAL"))
    assert.ok(!path("ARR").includes("RECUR"))
    assert.ok(!path("GEN").includes("FOLD"))
    assert.ok(path("INFER").includes("LFOLD"))
    open("CALL")
    const more = d.querySelector(".after button.expand")
    more.click()
    assert.equal(more.getAttribute("aria-expanded"), "true")
    open("choices")
    assert.equal(d.querySelectorAll(".deck article").length, 8)
  } finally {
    window.close()
  }
})

test("graph preserves every hard prerequisite when simplified and can restore direct links", async () => {
  const { JSDOM } = await import("jsdom")
  const { readFileSync } = await import("node:fs")
  const { lessons } = JSON.parse(
    readFileSync(
      new URL("../content/docs/curriculum/course-graph/plan.json", import.meta.url),
      "utf8",
    ),
  )
  const ids = lessons.map((l) => l.id)
  const needs = new Map(
    lessons.map((l) => [
      l.id,
      new Set(
        l.objectives
          .flatMap((o) => o.requires.map((k) => k.split("-")[0]))
          .filter((k) => k !== l.id),
      ),
    ]),
  )
  function ancestors(parents) {
    const result = new Map()
    for (const id of ids)
      result.set(id, new Set([...parents.get(id)].flatMap((k) => [k, ...result.get(k)])))
    return result
  }
  const { window: w } = new JSDOM((await build("graph")).toString(), {
    url: "http://localhost/graph#graph",
    runScripts: "dangerously",
    beforeParse(w) {
      w.scrollTo = () => {}
    },
  })
  const d = w.document
  const get = (s) => d.querySelector(s)
  const many = (s) => [...d.querySelectorAll(s)]
  const nodes = () => many("[data-node]").map((b) => b.dataset.node)
  const edges = () => {
    const parents = new Map(ids.map((id) => [id, new Set()]))
    for (const line of many("[data-from]")) {
      const { from, to } = line.dataset
      assert.ok(needs.get(to).has(from))
      assert.doesNotMatch(line.getAttribute("d"), /undefined|NaN/)
      parents.get(to).add(from)
    }
    return parents
  }
  const open = async (selector) => {
    const ready = new Promise((resolve) =>
      w.addEventListener("hashchange", resolve, { once: true }),
    )
    get(selector).click()
    await ready
  }
  try {
    assert.deepEqual(nodes(), ids)
    const reduced = edges(),
      full = ancestors(needs)
    assert.deepEqual(ancestors(reduced), full)
    for (const parents of reduced.values()) {
      for (const first of parents)
        for (const other of parents) assert.ok(!full.get(other).has(first))
    }
    get("#all-links").click()
    assert.deepEqual(edges(), needs)
    get('[data-node="CLASS"]').click()
    assert.equal(w.location.hash, "#graph-CLASS")
    await open('[data-scope="before"]')
    assert.deepEqual(new Set(nodes()), new Set(["CLASS", ...full.get("CLASS")]))
    await open('[data-scope="after"]')
    assert.deepEqual(
      nodes(),
      ids.filter((id) => id === "CLASS" || full.get(id).has("CLASS")),
    )
    await open('[data-scope="near"]')
    assert.deepEqual(
      new Set(nodes()),
      new Set([...needs.get("CLASS"), ...ids.filter((k) => needs.get(k).has("CLASS"))]),
    )
    await open('.net-card[data-node="ALIAS"]')
    await open(".net-card[data-id]")
    assert.equal(get("#pick").value, "ALIAS")
    await open('nav [data-page="graph"]')
    assert.equal(w.location.hash, "#graph-ALIAS-near")
    await open('[data-chapter="1"]')
    assert.deepEqual(
      nodes(),
      lessons.filter((l) => l.chapter === 1).map((l) => l.id),
    )
    assert.ok(
      many("[data-from]").every(
        (p) => nodes().includes(p.dataset.from) && nodes().includes(p.dataset.to),
      ),
    )
    await open('[data-chapter="0"]')
    assert.deepEqual(nodes(), ["RUN"])
    assert.equal(many("[data-from]").length, 0)
  } finally {
    w.close()
  }
})
