// Local development only. Build the requested standalone document on refresh.
import { execFile, spawn } from "node:child_process"
import {
  closeSync,
  mkdirSync,
  openSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  unwatchFile,
  watchFile,
  writeFileSync,
} from "node:fs"
import { createServer } from "node:http"
import { BlockList } from "node:net"
import { hostname, networkInterfaces } from "node:os"
import { fileURLToPath } from "node:url"
import { promisify } from "node:util"

const port = 8139
const builder = fileURLToPath(new URL("./beta/build.mjs", import.meta.url))
const selection = new URL("../.quartz-cache/funcs-preview", import.meta.url)
const running = new URL("funcs-preview.pid", selection)
const variants = new Map([
  ["studio", ["--questions"]],
  ["graph", []],
  ["sections", ["--sections"]],
  ["examples", ["--examples"]],
  ["book", []],
])

function current() {
  try {
    return readFileSync(selection, "utf8").trim()
  } catch (err) {
    if (err.code === "ENOENT") return "studio"
    throw err
  }
}

// Only a successful --show replaces this file. Include the revision in the
// document so a browser can also catch up after losing its connection.
const revision = () => statSync(selection, { throwIfNoEntry: false })?.mtimeMs ?? 0

function followPreview(loaded) {
  let stream
  function refresh() {
    let field = document.activeElement
    while (field?.tagName === "IFRAME" && field.contentDocument)
      field = field.contentDocument.activeElement
    if (field?.matches("input,textarea,select") || field?.isContentEditable) {
      field.addEventListener("blur", () => setTimeout(refresh, 0), { once: true })
      return
    }
    location.reload()
  }
  function connect() {
    stream?.close()
    if (document.hidden) return
    stream = new EventSource("/updates")
    stream.onmessage = ({ data }) => {
      if (Number(data) === loaded) return
      stream.close()
      refresh()
    }
  }
  document.addEventListener("visibilitychange", connect)
  connect()
}

function livePreview(html, loaded) {
  return html.replace(
    /<\/body>\s*<\/html>\s*$/i,
    (end) => `<script>(${followPreview})(${loaded})</script>` + end,
  )
}

// A fresh process picks up changed JS modules as well as CSS and lesson data.
// Share simultaneous refreshes, but never cache a build across edits.
const pending = new Map()
export function build(name) {
  if (!variants.has(name)) throw Error("Choose " + [...variants.keys()].join(", "))
  if (!pending.has(name)) {
    const entry =
      name === "graph"
        ? fileURLToPath(
            new URL("../content/docs/curriculum/course-graph/build.mjs", import.meta.url),
          )
        : builder
    const job = promisify(execFile)(process.execPath, [entry, ...variants.get(name), "-"], {
      encoding: "buffer",
      maxBuffer: 64 * 1024 * 1024,
      timeout: 30000,
    }).then(({ stdout }) => stdout)
    pending.set(
      name,
      job.finally(() => pending.delete(name)),
    )
  }
  return pending.get(name)
}

function notifications(res) {
  res.writeHead(200, {
    "Cache-Control": "no-store",
    "Content-Type": "text/event-stream",
    "Cross-Origin-Resource-Policy": "same-origin",
  })
  const send = () => res.write("data: " + revision() + "\n\n")
  watchFile(selection, { interval: 500 }, send)
  res.once("close", () => unwatchFile(selection, send))
  send()
}

export function handler({ address, cidr }, host, render = build, selected = current) {
  const peers = new BlockList()
  peers.addSubnet(address, Number(cidr.split("/")[1]))
  const hosts = [address, host, "localhost"].map((h) => `${h.toLowerCase()}:${port}`)
  return async (req, res) => {
    res.setHeader("Cache-Control", "no-store")
    if (!peers.check(req.socket.remoteAddress) || !hosts.includes(req.headers.host?.toLowerCase()))
      return res.writeHead(403).end()
    if (!["GET", "HEAD"].includes(req.method)) return res.writeHead(405).end()
    const path = req.url.split("?")[0]
    try {
      if (path === "/updates" && req.method === "GET") return notifications(res)
      const shared = path === "/"
      const loaded = shared && revision()
      const name = shared ? selected() : path.slice(1).replace(/\/$/, "")
      if (!variants.has(name)) return res.writeHead(404).end()
      const html = await render(name)
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "X-FunCS-Preview": name })
      if (req.method === "HEAD") return res.end()
      res.end(shared ? livePreview(html.toString(), loaded) : html)
    } catch (err) {
      console.error(err)
      res.writeHead(503).end("Preview build failed. Check the MacBook terminal and refresh.")
    }
  }
}

function background() {
  mkdirSync(new URL(".", selection), { recursive: true })
  const log = openSync(new URL("funcs-preview.log", selection), "a")
  const child = spawn(process.execPath, [fileURLToPath(import.meta.url), "--detached"], {
    detached: true,
    stdio: ["ignore", log, log, "ipc"],
  })
  closeSync(log)
  const failed = () => {
    console.error("Cannot start the preview. See .quartz-cache/funcs-preview.log")
    process.exitCode = 1
  }
  child.once("error", failed)
  child.once("exit", failed)
  child.once("message", (bookmark) => {
    child.off("exit", failed)
    child.disconnect()
    child.unref()
    console.log("Bookmark on both Macs:", bookmark)
  })
}

function serve(detached) {
  const lan = Object.entries(networkInterfaces())
    .filter(([name]) => /^(en|eth|wl)/.test(name))
    .flatMap(([, entries]) => entries)
    .find(
      (ip) =>
        ip.family === "IPv4" && /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip.address),
    )
  if (!lan) throw Error("Connect to a private Wi-Fi or Ethernet network and try again.")
  const host = hostname()
  const interfaces = [lan, { address: "127.0.0.1", cidr: "127.0.0.1/8" }]
  const servers = interfaces.map((ip) => createServer(handler(ip, host)))
  let ready = 0
  servers.forEach((server, i) => {
    const { address } = interfaces[i]
    server.on("error", (err) => {
      console.error(`Cannot serve ${address}:${port}: ${err.message}`)
      servers.forEach((s) => s.close())
      process.exitCode = 1
    })
    server.listen(port, address, () => {
      if (i === 0) console.log(`Bookmark on both Macs: http://${host}:${port}/`)
      console.log(`http://${address}:${port}/`)
      if (++ready !== servers.length || !detached) return
      // Only the process that acquired both sockets owns this file. Stopping
      // never sends a signal to a possibly recycled process ID.
      writeFileSync(running, String(process.pid))
      watchFile(running, { interval: 500 }, (file) => {
        if (!file.nlink || readFileSync(running, "utf8") !== String(process.pid)) process.exit(0)
      })
      process.send(`http://${host}:${port}/`)
    })
  })
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === "--show") {
    const name = process.argv[3]
    await build(name) // Leave the previous selection in place if this build fails.
    mkdirSync(new URL(".", selection), { recursive: true })
    const temp = fileURLToPath(selection) + "." + process.pid
    writeFileSync(temp, name)
    renameSync(temp, selection)
    console.log(`Selected ${name} for http://${hostname()}:${port}/`)
  } else if (process.argv[2] === "--background") {
    background()
  } else if (process.argv[2] === "--stop") {
    rmSync(running, { force: true })
  } else {
    serve(process.argv[2] === "--detached" && process.send)
  }
}
