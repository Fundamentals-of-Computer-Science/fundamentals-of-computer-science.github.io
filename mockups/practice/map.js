// The landscape reflects the breadth of the selection. The trail reflects its length.
function practiceWorld(selected, total) {
  const share = selected / total
  if (share === 1) return "void"
  if (share > 0.825) return "volcano"
  if (share > 0.6) return "storm"
  if (share > 0.3) return "alpine"
  if (share > 0.15) return "forest"
  return "meadow"
}

const mapHeight = 108
const landscapes = {
  meadow: {
    sky: ["#9ce4ef", "#d6f7ec", "#fff6be"],
    ridge: ["#a6d9a3", "#79be8b", "#418e6b"],
    turf: ["#c5e879", "#99d96d", "#6abe67", "#3b9459", "#23604b"],
  },
  forest: {
    sky: ["#8edecb", "#c2f1c5", "#fff59c"],
    ridge: ["#7ec794", "#429e7f", "#205f58"],
    turf: ["#95d665", "#63b461", "#338b61", "#206851", "#154747"],
  },
  alpine: {
    sky: ["#96d6fa", "#d4eef6", "#ffecbe"],
    ridge: ["#8ec1d8", "#639dc0", "#306b88"],
    turf: ["#aeeb98", "#7ed5a2", "#51b99b", "#25867a", "#175866"],
  },
  storm: {
    sky: ["#28245f", "#6755a0", "#f4aec3"],
    ridge: ["#9075b1", "#5e538f", "#332e66"],
    turf: ["#bba1ec", "#8875c8", "#6556a9", "#44397d", "#2d2450"],
  },
  volcano: {
    sky: ["#390f30", "#972137", "#ff953c"],
    ridge: ["#c34231", "#822038", "#481935"],
    turf: ["#ff7640", "#963042", "#66223d", "#401934", "#24132c"],
  },
  void: {
    sky: ["#0b0926", "#20104a", "#582a87"],
    ridge: ["#573690", "#352170", "#160e39"],
    turf: ["#55f4f2", "#51309b", "#34236a", "#251645", "#110c2c"],
  },
}

// All geometry lives on a small integer grid, including the sloped pixel edges.
function pixelBrush(ctx) {
  function rect(x, y, w, h, color) {
    ctx.fillStyle = color
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
  }
  function oval(x, y, rx, ry, color) {
    for (let j = -ry; j <= ry; j++) {
      const dx = Math.floor((rx + 0.35) * Math.sqrt(1 - (j / (ry + 0.35)) ** 2))
      rect(x - dx, y + j, 2 * dx + 1, 1, color)
    }
  }
  function line(x, y, x2, y2, color, size = 1) {
    const steps = Math.max(Math.abs(x2 - x), Math.abs(y2 - y), 1)
    for (let i = 0; i <= steps; i++)
      rect(x + ((x2 - x) * i) / steps, y + ((y2 - y) * i) / steps, size, size, color)
  }
  function glint(x, y, color, r = 2) {
    rect(x - r, y, 2 * r + 1, 1, color)
    rect(x, y - r, 1, 2 * r + 1, color)
    rect(x, y, 1, 1, "#fffef0")
  }
  return { rect, oval, line, glint }
}

// Sample the accretion disk and the lensed light above and below the shadow
// once. Only the scanlines change during a burst.
function blackHole(ctx, cx, cy, r) {
  const { rect, glint } = pixelBrush(ctx)
  const W = ctx.canvas.width
  const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 2.25)
  glow.addColorStop(0, "#fff6e7")
  glow.addColorStop(0.41, "#ff63b1")
  glow.addColorStop(0.59, "#9538ed99")
  glow.addColorStop(1, "#7042ff00")
  rect(0, 0, W, 72, glow)
  for (let ix = 0; ix < W; ix++) {
    const x = (ix - cx) / r
    const reach = x < 0 ? Math.min(3.2, (cx - W * 0.54) / r) : 3.2
    if (Math.abs(x) > reach) continue
    for (let iy = 0; iy < 73; iy++) {
      const y = (iy - cy) / r + 0.18 * x
      const d = Math.hypot(x, y)
      const ring = d + 0.015 * Math.sin(12 * x + 5 * y)
      const edge = Math.abs(y) - 0.05 * Math.sin(4 * x) - 0.04
      const arc = Math.hypot(x * 0.88, y * (y > 0 ? 1.38 : 0.92))
      const bands = Math.sin(arc * 56 + 2 * Math.sin(x * 5))
      let color
      if (ring < 0.84) color = "#08051c"
      else if (ring < 0.91) color = "#fffad8"
      else if (ring < 1) color = y < 0 ? "#ff85b9" : "#9274ff"
      else if (arc < 1.17 && bands > 0.15) color = bands > 0.82 ? "#ffc1bd" : "#ff4cae"
      else if (Math.abs(ring - 1.26) < 0.032) color = "#af6af6"
      if (edge < 0.078 * (1 - Math.abs(x) / reach))
        color = Math.abs(x) < 1.65 ? "#fffada" : "#ff8bc6"
      else if (Math.abs(x) < reach * 0.85 && edge < 0.21 && (y > 0 || Math.abs(x) > 0.86))
        color = bands > 0.24 ? "#ff48a7" : "#e743a5"
      else if (
        Math.abs(x) > 0.72 &&
        Math.abs(y + 0.13 * Math.sin(2 * x)) < 0.31 * (1 - Math.abs(x) / reach)
      )
        color = "#8afaff"
      if (color) rect(ix, iy, 1, 1, color)
    }
  }
  glint(cx - r - 2, cy + 3, "#fff3bd", 3)
  glint(cx + r + 4, cy - 5, "#ffdede")
}

// Seed the small details so changing the problem count never reshuffles the scenery.
function paintLandscape(canvas, world, night) {
  const ctx = canvas.getContext("2d")
  const { rect, oval, line, glint } = pixelBrush(ctx)
  const w = canvas.width
  const { sky, ridge, turf } = landscapes[world]
  const abyss = world === "void",
    lava = world === "volcano",
    storm = world === "storm"
  const twilight = night && !abyss && !lava && !storm
  const right = Math.round(w * 0.79)
  let seed = 512
  function random(max) {
    seed = (seed * 16807) % 2147483647
    return Math.floor((seed / 2147483647) * max)
  }
  const skyPaint = ctx.createLinearGradient(0, 0, 0, 65)
  const colors = twilight ? ["#122348", "#254671", "#819fbf"] : sky
  colors.forEach((c, i) => skyPaint.addColorStop([0, 0.52, 1][i], c))
  rect(0, 0, w, mapHeight, skyPaint)

  function cloud(x, y, s, color) {
    rect(x - 3 * s, y, 8 * s, 2, color)
    rect(x - 2 * s, y - 2, 6 * s, 2, color)
    rect(x - s, y - 4, 3 * s, 2, color)
    rect(x, y - 6, 1.5 * s, 2, color)
    rect(x + 6 * s, y, 2 * s, 1, color)
  }
  if (twilight || storm || abyss) {
    for (let i = 0; i < w * 0.48; i++) {
      const x = random(w),
        y = random(67)
      if (x < w * 0.62 && y < 45) continue
      if (i % 18 === 0) glint(x, y, "#fff8e5", 1)
      else rect(x, y, 1, 1, i % 3 ? "#fff4cd" : "#aaccff8c")
    }
  }
  if (abyss) {
    blackHole(ctx, right, 32, Math.min(20, Math.round(w / 10)))
  } else {
    const sun = Math.round(w * (w < 230 ? 0.69 : 0.63))
    if (!lava) {
      oval(sun, 27, 15, 15, "#fff8df30")
      oval(sun, 27, 11, 11, twilight || storm ? "#fff4d3" : "#fffcce")
      if (twilight || storm) oval(sun + 4, 24, 10, 10, storm ? "#524285" : "#24426b")
    }
    const cloudColor = storm ? "#463770" : lava ? "#561532" : twilight ? "#496598" : "#fffef2"
    cloud(w * 0.48, 49, 4, cloudColor)
    cloud(w * 0.93, 16, 5, cloudColor)
    cloud(w * 0.55, 36, 3, cloudColor)
    cloud(w * 0.67, 10, 2, cloudColor)
    cloud(w * 0.16, 53, 4, cloudColor)
  }

  function pine(x, y, h, c, shade) {
    rect(x - 1, y - h, 2, h, c)
    for (let j = 1; j < h - 2; j++) {
      const a = Math.round((0.9 + j * 0.21) * (j % 6 === 0 ? 0.58 : 1))
      rect(x - a, y - h + j, 2 * a + 1, 1, c)
      if (shade) rect(x - a, y - h + j, Math.ceil(a * 0.8), 1, shade)
    }
  }
  function hill(layer, base, amp, color) {
    for (let x = 0; x < w; x++) {
      const y = base - amp * Math.sin(x * 0.048 + layer * 3) - 3 * Math.cos(x * 0.095 + layer)
      rect(x, y, 1, 90, color)
    }
  }
  function peak(x, y, base, snow, shade, side) {
    const h = base - y
    for (let j = 0; j < h; j++) {
      const a = Math.floor(j * 1.02 + Math.sin(j * 0.6) * 1.5)
      const b = Math.floor(j * 1.2 + Math.sin(j * 0.91))
      const crest = Math.floor(0.21 * j + 1.5 * Math.sin(j / 3))
      rect(x - a, y + j, a + crest + 1, 1, shade)
      rect(x + crest + 1, y + j, b - crest, 1, side)
      if (snow && j < h * 0.54) {
        const edge = Math.max(0, j - Math.round(h * 0.26))
        rect(x - a + edge * 3, y + j, Math.max(0, a + crest - 3 * edge + 1), 1, snow)
        rect(x + crest + 1, y + j, Math.max(0, b - crest - edge * 4), 1, "#c0deee")
        if (j > h * 0.18 && j < h * 0.42)
          rect(x - Math.floor(j * 0.52), y + j, Math.max(1, j * 0.24), 1, shade)
      }
    }
  }
  hill(1, 57, 5, ridge[0])
  if (world === "alpine") {
    peak(right - 35, 40, 66, false, ridge[0], ridge[1])
    peak(w - 7, 31, 66, "#f4fcff", "#93bfd6", "#5986b3")
    peak(right, 17, 65, "#fffef5", "#72b2d2", "#4976ab")
    peak(right + 28, 37, 67, "#e9f9ff", "#588db6", "#3e6697")
    for (let x = 0; x < w; x += 3) {
      const y = 64 - 4 * Math.sin(x / 12)
      pine(x, y, 3 + random(7), ridge[2])
    }
    rect(0, 62, w, 18, "#66c5cc")
    rect(0, 62, w, 2, "#9ce3e3")
    for (let i = 0; i < w / 3; i++)
      rect(random(w), 62 + random(9), 2 + random(8), 1, i % 2 ? "#afeaea" : "#3fa4b7")
  } else if (world === "meadow") {
    hill(2, 63, 6, ridge[1])
    // A little white windmill on the crest.
    oval(right, 73, 53, 18, "#69ae67")
    for (let j = 0; j < 25; j++) {
      const radius = 5 + Math.floor(j / 8)
      rect(right - radius, 32 + j, radius * 2, 1, "#fff2cf")
      rect(right + 2, 32 + j, radius - 2, 1, "#e8bf91")
    }
    for (let j = 0; j < 10; j++) rect(right - j, 23 + j, 2 * j + 1, 1, "#c05b42")
    rect(right - 2, 49, 4, 8, "#674534")
    for (let dx of [-1, 1])
      for (let dy of [-1, 1]) {
        line(right, 32, right + 15 * dx, 32 + 15 * dy, "#834736")
        line(right + 5 * dx - 1, 31 + 5 * dy, right + 14 * dx - 1, 31 + 14 * dy, "#934f3b", 3)
        line(right + 6 * dx, 32 + 6 * dy, right + 13 * dx, 32 + 13 * dy, "#fff2c5")
      }
    oval(right, 32, 2, 2, "#623b39")
    rect(right - 1, 31, 2, 2, "#ffcb77")
  } else if (world === "forest") {
    for (let i = 0; i < 2; i++)
      for (let x = 0; x < w; x += 5)
        pine(x, 72, 8 + random(13) + (x > w * 0.61 ? random(24) : 0), ridge[i + 1])
    for (let x of [Math.max(w * 0.68, right - 20), right + 23, w - 2])
      pine(x, 71, 43 + random(22), "#18544e", "#287864")
    for (let i = 0; i < 18; i++) {
      rect(right - 3, 43 + i, 8, 1, "#ffe5b7")
      rect(right + 3, 43 + i, 3, 1, "#c68861")
    }
    oval(right, 45, 17, 5, "#ffcd8e")
    for (let i = 0; i <= 17; i++) {
      const a = Math.floor(18 * Math.sqrt(1 - (i / 17.1) ** 2))
      rect(right - a, 43 - i, 2 * a + 1, 1, i > 4 ? "#f75d49" : "#c63542")
    }
    for (let [x, y] of [
      [-10, 38],
      [-3, 31],
      [9, 36],
      [1, 40],
    ])
      oval(right + x, y, 2, 2, "#fff0c4")
    for (let i = 0; i < 28; i++) glint(random(w), 51 + random(18), "#e0fd9a", 1)
  } else if (storm) {
    for (const x of [Math.max(Math.ceil(w * 0.675), right - 32), right + 39]) {
      line(x, 18, x - 7, 33, "#ecdafa")
      line(x - 7, 33, x, 31, "#ecdafa")
      line(x, 31, x - 11, 50, "#ecdafa")
    }
    peak(right - 4, 46, 75, false, ridge[1], ridge[2])
    rect(right - 16, 42, 33, 14, "#392851")
    for (let [dx, y] of [
      [-14, 37],
      [13, 33],
      [4, 23],
      [-5, 28],
    ]) {
      const x = right + dx
      rect(x - 4, y, 9, 25, "#261d44")
      rect(x - 4, y, 3, 24, "#48305f")
      for (let i = 0; i <= 11; i++) {
        const a = Math.floor(i * 0.55)
        rect(x - a, y + i - 11, 2 * a + 1, 1, "#241b44")
      }
      rect(x - 1, y + 3, 2, 4, "#ffd6a3")
      rect(x - 1, y + 10, 2, 3, "#ff927e")
    }
    hill(3, 68, 6, ridge[2])
  } else if (lava) {
    peak(right - 35, 43, 76, false, ridge[1], ridge[2])
    peak(right + 42, 34, 78, false, ridge[1], ridge[2])
    for (let i = 0; i < 13; i++)
      oval(right + random(17) - 8, 23 - random(20), 5 + random(9), 4 + random(6), "#52102a")
    for (let j = 0; j < 38; j++) {
      const a = 9 + Math.floor(j * 1.13 + 2 * Math.sin(j / 4))
      rect(right - a, 29 + j, 2 * a, 1, "#41142e")
      rect(right - a, 29 + j, a * 0.86, 1, "#782036")
      for (let side of [-1, 1]) {
        const x = right + side * (5 + Math.floor(j * 0.7 + 2 * Math.sin(j / 3)))
        rect(x - 2, 29 + j, 5, 1, "#ff5427")
        rect(x, 29 + j, 2, 1, "#ffb435")
      }
    }
    oval(right, 29, 12, 3, "#ff462d")
    rect(right - 10, 28, 21, 2, "#ffe785")
    const plume = Math.min(32, Math.floor(w * 0.15))
    for (let i = 0; i < 55; i++)
      rect(
        right + random(plume * 2) - plume,
        10 + random(38),
        1,
        1 + random(2),
        i % 3 ? "#ff9c31" : "#ffdd61",
      )
    rect(0, 65, w, 12, "#ff5826")
    for (let i = 0; i < w / 5; i++) rect(random(w), 65 + random(7), random(17), 1, "#ffc93c")
  } else {
    for (let i = 0; i < 32; i++) {
      const x = random(w),
        y = 47 + random(24),
        size = 1 + random(5)
      rect(x + 1, y, size, size, "#00dedc")
      rect(x, y, size, size, "#251044")
      rect(x - 2, y, size, 1, "#ff4fcc")
    }
  }

  // Shoreline and near bank. Keep the upper left quiet for the heading.
  if (!lava && !abyss) {
    for (let j = 0; j < 39; j++) {
      const x = j % 2 ? w - random(Math.floor(w * 0.24)) : random(Math.floor(w * 0.23))
      const h = Math.min(
        x < w / 2 ? 22 : 32,
        Math.max(3, 16 + random(16) - Math.min(x, w - x) * 0.42),
      )
      if (world === "meadow") oval(x, 75, 10, Math.round(h * 0.55), ridge[(j % 2) + 1])
      else pine(x, 74, h, ridge[2], ridge[1])
    }
  }
  for (let x = 0; x < w; x++) {
    const y = Math.round(72 + 3 * Math.sin(x / 21) - 2 * Math.cos(x / 9) - (5 * x) / w)
    rect(x, y, 1, mapHeight - y, turf[1])
    rect(x, y, 1, 2, turf[0])
    rect(x, y + 4 + random(3), 1, 1, turf[2])
    const base = 98 + 4 * Math.sin(x / 9) - (5 * x) / w
    rect(x, base, 1, 16, turf[2])
    rect(x, base + 5 + random(4), 1, 16, turf[3])
  }
  for (let i = 0; i < w * 0.62; i++) {
    const x = random(w),
      y = 76 + random(32)
    rect(x, y, 1 + random(4), 1, turf[random(3)])
  }
  for (let x = 2; x < w; x += 8 + random(15)) {
    const y = 95 + random(11)
    if (lava || abyss) {
      const c = abyss ? "#da5bff" : "#ff6938"
      line(x - 3, y, x + 4, y + 2, c)
      line(x + 4, y + 2, x - 1, y + 6, c)
      rect(x, y + 1, 2, 1, abyss ? "#65f7ff" : "#ffde8b")
    } else {
      rect(x, y - 3, 1, 5, turf[4])
      rect(x - 2, y, 2, 1, turf[3])
      glint(x, y - 3, storm ? "#ffe2ff" : "#fffcef", 1)
      rect(x, y - 3, 1, 1, "#ff9e49")
    }
  }
  if (twilight) rect(0, 0, w, mapHeight, "#0d1d4c48")
  if (storm || lava || abyss) {
    // Fade the brightest parts of the sky behind the two lines of text.
    const shade = ctx.createRadialGradient(w * 0.15, 14, 0, w * 0.15, 14, w * 0.54)
    shade.addColorStop(0, sky[0] + "ad")
    shade.addColorStop(0.69, sky[0] + "88")
    shade.addColorStop(1, sky[0] + "00")
    for (let y = 0; y < 58; y++) {
      ctx.globalAlpha = Math.min(1, (58 - y) / 14)
      rect(0, y, w, 1, shade)
    }
    ctx.globalAlpha = 1
  }
}

// Two sine waves control the line offset. A narrow moving band breaks up
// the signal. Each strip is a copy of the cached landscape, never a pixel readback.
function signalSlip(ctx, backdrop, time) {
  const w = backdrop.width
  const strength = Math.sin(time * Math.PI) ** 2
  const frame = Math.floor(time * 16)
  const band = 16 + Math.round(42 * time)
  for (let y = 2; y < 79; y += 2) {
    const wave = Math.sin(y * 0.28 + frame * 1.8) + Math.sin(y * 0.61 - frame)
    const tear = Math.abs(y - band) < 4 ? 5 : 1
    const shift = Math.round(strength * wave * tear)
    if (!shift) continue
    const left = y < 49 ? Math.round(w * (w < 210 ? 0.61 : 0.52)) : 0
    ctx.drawImage(backdrop, left, y, w - left, 2, left + shift, y, w - left, 2)
    if (tear > 1) {
      ctx.fillStyle = shift < 0 ? "#fd3dbe" : "#40f8ff"
      ctx.fillRect(Math.round(w * 0.8) + shift * 3, y, Math.abs(shift) * 2, 1)
      // A short run of dropped pixels travels with the tear.
      ctx.globalAlpha = 0.6 * strength
      for (let i = 0; i < 20; i++) {
        const sample = (i * 67 + frame * 17 + y * 11) % 137
        ctx.fillStyle = ["#09faff", "#ff69bf", "#ffc6f8", "#100830"][sample % 4]
        ctx.fillRect(
          left + Math.floor(((w - left) * sample) / 137),
          y + (i % 2),
          1 + (sample % 3),
          1,
        )
      }
      ctx.globalAlpha = 1
    }
  }
}

function drawTrail(ctx, start, count, bounce, world) {
  const { rect, oval, glint } = pixelBrush(ctx)
  const shadow = landscapes[world].turf[4]
  const span = ctx.canvas.width - start - 23
  const elevation = (x) => {
    const u = (x - start) / span
    return Math.round(90 - 13 * u - 6 * Math.sin(u * 4 * Math.PI))
  }
  const end = start + Math.round(span * trailDistance(count))
  if (count) {
    const neon = world === "void"
    const edge = neon ? "#d970ff" : "#ae7049"
    const fill = neon ? "#7ef2ff" : "#ffe3a3"
    for (let x = start; x <= end; x++) {
      const y = elevation(x)
      rect(x, y - 4, 1, 10, shadow)
      rect(x, y - 4, 1, 9, edge)
      rect(x, y - 3, 1, 6, fill)
      if (x % 9 === 1) rect(x, y + 1, 1, 1, edge)
    }
    // Keep one stone per problem on shorter runs. At larger scales,
    // group distant stops into milestones, retaining the moving finish.
    const spacing = (end - start - 15) / count
    const stride = [1, 2, 5, 10, 20, 50].find((step) => step * spacing >= 5) || 50
    const radius = Math.min(4, Math.floor((spacing * stride - 1) / 2))
    for (let i = stride; i < count; i += stride) {
      const x = Math.round(start + 10 + i * spacing)
      if (end - x < radius + 5) continue
      const y = elevation(x)
      oval(x, y + 1, radius, radius, shadow)
      oval(x, y, radius, radius, shadow)
      oval(x, y, radius - 1, radius - 1, "#fffbea")
      if (radius === 4) oval(x, y, 1, 1, shadow)
    }
    // Pennant rises as the last bit of trail unrolls.
    const y = elevation(end)
    const top = y - 20 - Math.round(bounce * 4)
    const ink = "#252338"
    oval(end, y + 1, 6, 4, ink)
    oval(end, y, 5, 3, "#fff4cf")
    rect(end - 1, top, 2, y - top + 1, ink)
    rect(end - 2, top - 2, 4, 4, ink)
    rect(end - 1, top - 1, 2, 2, "#ffda62")
    for (let i = 0; i < 7; i++) {
      rect(end + 1 + i * 2, top + 2 + i, 2, 14 - 2 * i, ink)
      if (i < 6) rect(end + 1 + i * 2, top + 3 + i, 2, 11 - 2 * i, neon ? "#ff4aaa" : "#ff663d")
    }
    rect(end + 2, top + 4, 3, 1, "#ffcf8a")
    if (bounce > 0.3) {
      glint(end - 6 - bounce * 4, top + 10 - bounce * 6, "#fff7a4")
      glint(end + 10 + bounce * 5, top + 4 - bounce * 4, "#fff7a4", 1)
    }
  }
  oval(start, 90, 11, 2, shadow)
  glint(start + 14, 68, "#fff4a9", 2)
  glint(start - 13, 75, "#fff4a9", 1)
}

// Expand quickly for the first few problems, then zoom out for long sets.
const trailDistance = (count) => Math.pow(count / (count + 4), 0.84)

class PracticeMap extends HTMLElement {
  connectedCallback() {
    this.innerHTML = "<canvas></canvas>" + ghost(true)
    this.canvas = this.querySelector("canvas")
    this.ctx = this.canvas.getContext("2d")
    this.backdrop = document.createElement("canvas")
    this.world = this.dataset.world
    this.position = +this.dataset.count
    this.resize = new ResizeObserver(() => this.paint())
    this.resize.observe(this)
    this.paint()
    if (this.world === "void") this.moveFlag(+this.dataset.count)
  }
  disconnectedCallback() {
    this.resize.disconnect()
    cancelAnimationFrame(this.frame)
  }
  paint() {
    if (!this.clientHeight) return
    const w = Math.round((this.clientWidth * mapHeight) / this.clientHeight)
    const night = document.documentElement.dataset.theme === "dark"
    if (w === this.backdrop.width && this.night === night) return
    this.night = night
    this.start = Math.round(w * 0.055) + 11
    this.style.setProperty("--start", (100 * this.start) / w + "%")
    this.canvas.width = this.backdrop.width = w
    this.canvas.height = this.backdrop.height = mapHeight
    paintLandscape(this.backdrop, this.world, night)
    this.draw()
  }
  draw(bounce = 0, glitch = 0) {
    this.ctx.drawImage(this.backdrop, 0, 0)
    if (glitch) signalSlip(this.ctx, this.backdrop, glitch)
    drawTrail(this.ctx, this.start, this.position, bounce, this.world)
  }
  moveFlag(count) {
    cancelAnimationFrame(this.frame)
    const previous = this.position
    this.dataset.count = count
    const began = performance.now()
    const glitch = this.world === "void"
    let lastFrame = -1
    const animate = (now) => {
      const elapsed = reducedMotion.matches ? 1000 : Math.max(0, now - began)
      const t = Math.min(1, elapsed / 280)
      this.position = count + (previous - count) * (1 - t) ** 3
      const pulse = glitch && elapsed < 620 ? elapsed / 620 : 0
      // The trail moves at display speed. After it settles, draw only new interference frames.
      const frame = Math.floor(pulse * 16)
      if (t < 1 || !pulse || frame !== lastFrame) this.draw(Math.sin(Math.PI * t), pulse)
      if (t === 1) lastFrame = frame
      if (t < 1 || pulse) this.frame = requestAnimationFrame(animate)
    }
    animate(began)
  }
}
customElements.define("practice-map", PracticeMap)
