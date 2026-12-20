// Small line icons, plus pixel artwork drawn on an integer grid.
const lines = {
  book: "M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14",
  stack: "m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5",
  topic: "M4 3h6v7H3V4a1 1 0 0 1 1-1ZM14 3h6l1 1v6h-7zM3 14h7v7H4l-1-1ZM14 14h7v6l-1 1h-6z",
  right: "m9 6 6 6-6 6",
  down: "m6 9 6 6 6-6",
  next: "M4 12h16m-6-6 6 6-6 6",
  back: "M20 12H4m6 6-6-6 6-6",
  plus: "M5 12h14m-7-7v14",
  minus: "M5 12h14",
  close: "m6 6 12 12M18 6 6 18",
  moon: "M20.6 14A9 9 0 0 1 10 3.4 9 9 0 1 0 20.6 14Z",
  sun: "M12 7a5 5 0 1 0 .01 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5",
  external: "M7 17 18 6M8 6h10v10",
  share: "M9 14a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M15 10a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2",
  copy: "M9 8h10q2 0 2 2v10q0 2-2 2H9q-2 0-2-2V10q0-2 2-2Zm-6 8V4q0-2 2-2h10",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5",
  filter:
    "M3 7h4m4 0h10M7 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0Zm-4 10h10m4 0h4m-8 0a2 2 0 1 1 4 0 2 2 0 1 1-4 0Z",
  shuffle: "M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-3m4-6c2-2 3-3 5-3h2m-3-3 3 3-3 3",
  check: "m4 12 5 5L20 6",
  reset: "M4 10a8 8 0 1 1 1.5 7M4 4v6h6",
  play: "M6 4v16l14-8z",
  code: "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
  hash: "m10 3-3 18M17 3l-3 18M4 9h16M3 15h16",
  array: "M8 4H4v16h4m8-16h4v16h-4M9 12h.1m2.9 0h.1m2.9 0h.1",
  box: "M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10",
  bool: "M9 6h6a6 6 0 0 1 0 12H9A6 6 0 0 1 9 6Zm6 4a2 2 0 1 0 .01 0",
  time: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-9-5v5l3 2",
  infinite:
    "M12 12c-3-4-4-5-6-5a4.5 4.5 0 1 0 0 10c2 0 3-1 6-5s4-5 6-5a4.5 4.5 0 1 1 0 10c-2 0-3-1-6-5Z",
}
function icon(name, n = 18) {
  return `<svg width="${n}" height="${n}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${lines[name]}"/></svg>`
}
// Shared between the inline SVGs and the runtime canvas illustrations.
function ghostLayers(happy) {
  return [
    ["currentColor", "M7 1h6v1h2v1h2v2h1v2h1v12h-4v-2h-2v1h-2v1H9v-1H7v-1H5v2H1V7h1V5h1V3h2V2h2z"],
    ["white", "M7 2h6v1h2v1h1v1h1v2h1v11h-2v-2h-4v1h-2v1h-1v-1H8v-1H4v2H2V7h1V5h1V4h1V3h2z"],
    ["#d7e9e6", "M2 10h1v4h2v1h3v1h4v-1h4v-3h2v6h-2v-2h-4v1H8v-1H4v2H2z"],
    [
      "currentColor",
      happy
        ? "M5 10V8h1V7h2v1h1v2H8V9H6v1zm7 0V8h1V7h2v1h1v2h-1V9h-2v1zM9 11h3v2H9z"
        : "M6 7h2v3H6zm7 0h2v3h-2zM10 10h2v1h-2z",
    ],
    ["#ffac9b", "M4 11h3v1H4zm10 0h3v1h-3z"],
  ]
}
function ghost(happy = false, cls = "") {
  const paths = ghostLayers(happy)
    .map(([color, d]) => `<path fill="${color}" d="${d}"/>`)
    .join("")
  return `<svg class="ghost ${cls}" viewBox="0 0 20 20" aria-hidden="true" shape-rendering="crispEdges">${paths}</svg>`
}
function readingGhost() {
  let s = ""
  const rect = (x, y, a, b, c) =>
    (s += `<rect x="${x}" y="${y}" width="${a}" height="${b}" fill="${c}"/>`)
  const star = (x, y, c) => {
    rect(x, y - 2, 1, 5, c)
    rect(x - 2, y, 5, 1, c)
    rect(x - 1, y - 1, 3, 3, c)
    rect(x, y, 1, 1, "#fffcdb")
  }
  const ink = "#223830"
  rect(6, 36, 51, 1, "#bcbbea")
  rect(10, 37, 42, 1, "#d4d3f6")
  s += '<g class="book-pile"></g>'
  star(31, 7, "#8773dd")
  star(53, 15, "#ed995c")
  s += ghost(false).replace(
    "<svg ",
    '<svg x="29" y="9" width="24" height="24" color="' + ink + '" ',
  )
  rect(31, 26, 21, 9, ink)
  rect(32, 27, 9, 7, "#9885ed")
  rect(42, 27, 9, 7, "#7568cf")
  rect(33, 28, 7, 1, "#fbfaff")
  rect(43, 28, 7, 1, "#fbfaff")
  rect(39, 34, 5, 2, ink)
  rect(30, 28, 4, 3, ink)
  rect(31, 28, 2, 2, "white")
  rect(49, 28, 4, 3, ink)
  rect(50, 28, 2, 2, "white")
  return `<svg class="art" viewBox="0 0 60 40" aria-hidden="true" shape-rendering="crispEdges">${s}</svg>`
}

// Each new problem gets a landing time. The workbench redraws its HTML on every
// click, so keep the timing here to let earlier drops finish during fast clicks.
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")
const covers = ["#ffaf78", "#9b8cef", "#91d9bf", "#f7c963", "#84bdf2", "#f39094"]
const thickness = [5, 5, 5, 3, 3, 2, 2, 2, 2, 2]
const floorY = 36
const bookX = (index) => [7, 10, 6, 8, 7, 9][index % 6]
const dustDuration = 230
let drops = []
let pileFrame

function bookSprite(index, bottom, height, tilt = 0) {
  const cover = covers[index % covers.length]
  return `<g class="volume" transform="translate(${bookX(index)} ${bottom}) rotate(${tilt} 9 -2) scale(1 ${height / 5})">
    <rect y="-5" width="19" height="5" fill="#223830"/>
    <rect x="1" y="-4" width="17" height="3" fill="${cover}"/>
    <rect x="3" y="-3" width="15" height="1" fill="#fffdfa"/>
  </g>`
}

function bookDust(index, bottom, t) {
  let pixels = ""
  for (const side of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      const u = Math.min(1, t * (1 + j * 0.2))
      const x = Math.round(bookX(index) + 9 + side * (8 + (8 - j * 2) * u))
      const y = Math.round(bottom - (j + 3) * 4 * u * (1 - u) + 2 * u)
      const size = j === 0 && u < 0.45 ? 2 : 1
      pixels += `<rect x="${x}" y="${y}" width="${size}" height="${size}" opacity="${1 - u * u}" fill="${j === 1 ? "#e6a46d" : "#a197c5"}"/>`
    }
  }
  return pixels
}

function pileDrawing(count, now) {
  const landed = count - drops.filter((d) => d.at > now).length
  const elapsed = now - (drops.find((d) => d.number === landed)?.at ?? -Infinity)
  // Compress older spines over the first few frames of impact.
  const settling = Math.max(0, 1 - elapsed / 40)
  const squash = 1 - 0.06 * Math.max(0, 1 - elapsed / 85)
  const t = Math.min(1, elapsed / 120)
  let y = floorY,
    markup = ""
  for (let depth = Math.min(landed - 1, thickness.length); depth >= 0; depth--) {
    const h = thickness[depth] ?? 0
    const height = (h + ((thickness[depth - 1] ?? h) - h) * settling) * squash
    const bounce = depth === 0 ? 2.4 * 4 * t * (1 - t) : 0
    if (height) markup += bookSprite(landed - depth - 1, y - bounce, height)
    y -= height
  }
  for (const { at, number, duration } of drops) {
    const age = now - at
    if (age < 0 && age >= -duration) {
      const bottom = floorY - thickness.slice(0, number - 1).reduce((a, b) => a + b, 0)
      const progress = 1 + age / duration
      markup += bookSprite(
        number - 1,
        -1 + (bottom + 1) * progress * progress,
        5,
        -6 * (1 - progress),
      )
    } else if (age >= 0) {
      const seam = floorY - thickness.slice(1, number).reduce((a, b) => a + b, 0)
      markup += bookDust(number - 1, seam, age / dustDuration)
    }
  }
  return markup
}

function syncBookPile(count, added) {
  cancelAnimationFrame(pileFrame)
  const piles = document.querySelectorAll(".book-pile")
  if (!piles.length || reducedMotion.matches || (!added && drops.at(-1)?.number !== count))
    drops = []
  if (!piles.length) return
  if (added && !reducedMotion.matches) {
    const duration = Math.max(145, 225 - 10 * (count - 1))
    drops.push({
      number: count,
      duration,
      at: Math.max(performance.now() + duration, (drops.at(-1)?.at ?? 0) + 130),
    })
  }
  function draw(now) {
    drops = reducedMotion.matches ? [] : drops.filter((d) => now - d.at < dustDuration)
    const svg = pileDrawing(count, now)
    for (const pile of piles) pile.innerHTML = svg
    if (drops.length) pileFrame = requestAnimationFrame(draw)
  }
  draw(performance.now())
}
