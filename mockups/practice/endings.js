// Small scenes painted on demand on a 112 × 72 grid. Keep the map's palette
// and the ghost's exact SVG silhouette, but give each place its own ending.
const endings = {
  meadow: [meadowEnding, "The ghost wears a daisy crown and spins a pinwheel in the meadow."],
  forest: [forestEnding, "Under a giant mushroom cap, the ghost meets a tiny mushroom friend."],
  alpine: [alpineEnding, "Wrapped in a red scarf, the ghost warms up with cocoa on the pier."],
  storm: [stormEnding, "Safe in the castle library, the crowned ghost reads by candlelight."],
  volcano: [volcanoEnding, "The ghost toasts a marshmallow over a lava pool."],
  void: [voidEnding, "The ghost catches a miniature black hole between its hands."],
}
function finishArt(world) {
  return `<finish-scene class="arrival" data-world="${world}" role="img" aria-label="${endings[world][1]}"></finish-scene>`
}

function endingBrush(ctx) {
  const { rect, oval, line, glint } = pixelBrush(ctx)
  const ink = "#203536"
  const sprite = ghostLayers(true).map(([c, d]) => [c === "currentColor" ? ink : c, new Path2D(d)])
  function friend(x, y) {
    ctx.save()
    ctx.translate(Math.round(x) - 20, Math.round(y))
    ctx.scale(2, 2)
    for (const [color, path] of sprite) {
      ctx.fillStyle = color
      ctx.fill(path)
    }
    ctx.restore()
  }
  function hand(x, y) {
    oval(x, y, 4, 4, ink)
    oval(x, y, 3, 3, "#d7e9e6")
    oval(x, y - 1, 3, 2, "white")
  }
  function gradient(colors, end = 72) {
    const wash = ctx.createLinearGradient(0, 0, 0, end)
    colors.forEach((c, i) => wash.addColorStop(i / (colors.length - 1), c))
    rect(0, 0, 112, 72, wash)
  }
  function glow(x, y, r, c) {
    const light = ctx.createRadialGradient(x, y, 0, x, y, r)
    light.addColorStop(0, c)
    light.addColorStop(1, c.slice(0, 7) + "00")
    rect(x - r, y - r, r * 2, r * 2, light)
  }
  // Scanline fill keeps diagonal edges on the same grid as the sprites.
  function polygon(points, color) {
    const ys = points.map(([, y]) => y)
    for (let y = Math.floor(Math.min(...ys)); y < Math.max(...ys); y++) {
      const spans = []
      points.forEach(([x1, y1], i) => {
        const [x2, y2] = points[(i + 1) % points.length]
        if (y1 > y !== y2 > y) spans.push(Math.round(x1 + ((x2 - x1) * (y - y1)) / (y2 - y1)))
      })
      spans.sort((a, b) => a - b)
      for (let i = 0; i < spans.length; i += 2) rect(spans[i], y, spans[i + 1] - spans[i], 1, color)
    }
  }
  function pine(x, base, h, c) {
    for (let j = 0; j < h; j++) {
      const r = Math.floor(j * 0.2 * (j % 5 === 4 ? 0.5 : 1))
      rect(x - r, base - h + j, 2 * r + 1, 1, c)
    }
  }
  return { rect, oval, line, glint, gradient, glow, polygon, pine, friend, hand, ink }
}

function meadowEnding({ rect, oval, glint, gradient, polygon, line, friend, hand }, t) {
  const { sky, ridge, turf } = landscapes.meadow
  gradient(sky, 38)
  oval(81, 12, 9, 9, "#fff9b0")
  for (const [x, y] of [
    [5, 11],
    [61, 17],
    [96, 8],
  ]) {
    rect(x, y, 17, 2, "#fffef4")
    rect(x + 4, y - 2, 8, 2, "#fffef4")
  }
  for (let layer = 0; layer < 3; layer++)
    for (let x = 0; x < 112; x++)
      rect(x, 34 + layer * 6 + 4 * Math.sin((x + layer * 11) / 11), 1, 40, ridge[layer])
  // The big mill on the route is now just a little shape on the horizon.
  polygon(
    [
      [93, 28],
      [99, 28],
      [101, 42],
      [91, 42],
    ],
    "#fff5cd",
  )
  polygon(
    [
      [96, 22],
      [103, 29],
      [89, 29],
    ],
    "#c46943",
  )
  rect(95, 37, 2, 5, "#864334")
  for (const dir of [-1, 1]) line(88, 26 - dir * 8, 104, 26 + dir * 8, "#955339", 2)
  oval(96, 27, 1, 1, "#ffd84b")
  for (let x = 0; x < 112; x++) {
    const y = 49 + 3 * Math.cos(x / 8)
    rect(x, y, 1, 30, turf[1])
    rect(x, y, 1, 2, turf[0])
    rect(x, 63 + 4 * Math.sin(x / 9), 1, 18, turf[2])
  }
  for (let i = 0; i < 47; i++) rect((i * 43) % 112, 52 + ((i * 13) % 20), 3, 1, turf[i % 4])
  function daisy(x, y, c = "white") {
    rect(x - 1, y - 3, 3, 7, c)
    rect(x - 3, y - 1, 7, 3, c)
    oval(x, y, 1, 1, "#ff9739")
  }
  for (const [x, y] of [
    [4, 54],
    [14, 63],
    [25, 56],
    [78, 60],
    [92, 54],
    [106, 62],
  ]) {
    rect(x, y, 1, 10, turf[4])
    rect(x - 3, y + 5, 3, 2, turf[3])
    daisy(x, y, x % 2 ? "#ffddb3" : "white")
  }
  oval(43, 60, 17, 3, turf[3])
  friend(43, 20)
  oval(43, 25, 16, 4, "#307c50")
  for (let j = -2; j <= 2; j++) daisy(43 + j * 7, 22 + j * j, j % 2 ? "#ffb0a7" : "#fffef6")
  line(58, 52, 71, 33, "#873f34", 2)
  // Spin the four folded paper blades once and coast to rest.
  const angle = -0.3 - 2 * Math.PI * (1 - t) ** 2
  for (let j = 0; j < 4; j++) {
    const a = angle + (Math.PI * j) / 2
    const point = (x, y) => [
      72 + x * Math.cos(a) - y * Math.sin(a),
      33 + x * Math.sin(a) + y * Math.cos(a),
    ]
    polygon([point(0, 0), point(7, -12), point(-4, -12)], j % 2 ? "#fc543d" : "#ff902b")
    polygon([point(0, 0), point(-4, -12), point(-6, -6)], j % 2 ? "#b83639" : "#dd5322")
  }
  oval(72, 33, 2, 2, "#9f3435")
  oval(72, 33, 1, 1, "#fff68c")
  hand(60, 49)
  glint(18, 34, "#fff8a1")
}

function forestEnding({ rect, oval, gradient, glint, glow, pine, friend, hand }, t) {
  gradient(["#1c635e", "#a2d47d", "#134230"])
  for (let j = 0; j < 2; j++)
    for (let x = 0; x < 115; x += 7)
      pine(x, 57, 14 + ((x * 33 + j * 23) % 38), landscapes.forest.ridge[j + 1])
  for (let x of [3, 13, 98, 108]) {
    rect(x - 3, 0, 6, 64, "#143c39")
    rect(x, 0, 2, 64, "#22604a")
    for (let j = 0; j < 4; j++) oval(x + (j % 2) * 6, j * 5, 12 - j, 5, "#1b5144")
  }
  for (let x = 0; x < 112; x++) {
    const y = 57 + 3 * Math.sin(x / 8)
    rect(x, y, 1, 22, "#145146")
    rect(x, y, 1, 6, "#419759")
    rect(x, y, 1, 2, "#9ed460")
  }
  for (let j = 0; j < 27; j++)
    rect((j * 33) % 112, 61 + ((j * 7) % 11), 4, 1, j % 2 ? "#2a7451" : "#183f3c")
  function cap(x, y, r) {
    oval(x, y, r, Math.floor(r / 4), "#622e31")
    oval(x, y - 1, r - 1, Math.floor(r / 4), "#ffbc74")
    for (let j = 0; j < r * 0.72; j++) {
      const dx = Math.floor(r * Math.sqrt(1 - (j / (r * 0.72)) ** 2))
      rect(x - dx, y - j - 1, 2 * dx + 1, 1, j < r * 0.15 ? "#bf3441" : "#fc5b43")
    }
    for (const [u, v, size] of [
      [-0.59, 0.29, 0.125],
      [-0.12, 0.55, 0.105],
      [0.46, 0.36, 0.15],
      [0.03, 0.21, 0.08],
    ]) {
      const s = Math.round(r * size)
      oval(x + r * u, y - r * v, s, s, "#fff4cb")
    }
  }
  oval(42, 59, 18, 3, "#154132")
  oval(83, 61, 10, 2, "#154132")
  friend(42, 20)
  cap(42, 25, 27)
  hand(60, 45 + Math.round(2 * Math.sin(4 * Math.PI * t)))
  const y = 53 - Math.round(6 * Math.sin(Math.PI * t))
  oval(83, y, 7, 7, "#542f31")
  oval(83, y, 6, 6, "#fff1c4")
  rect(80, y, 1, 3, "#2d3637")
  rect(85, y, 1, 3, "#2d3637")
  rect(82, y + 3, 2, 1, "#983f34")
  cap(83, y - 3, 11)
  for (const [x, y] of [
    [12, 38],
    [21, 48],
    [78, 20],
    [92, 31],
    [100, 46],
    [70, 37],
  ]) {
    const dy = Math.round(2 * Math.sin(2 * Math.PI * t + x))
    glow(x, y + dy, 7, "#e5ff6266")
    glint(x, y + dy, "#fbff81", x % 3 ? 1 : 2)
  }
}

function alpineEnding({ rect, oval, gradient, glint, polygon, pine, friend, hand }, t) {
  gradient(["#78bdea", "#ffd2a4", "#ffedc1"], 37)
  oval(31, 14, 9, 9, "#fff6bc")
  for (const [x, y] of [
    [-4, 14],
    [42, 10],
    [105, 9],
    [21, 16],
    [82, 12],
  ]) {
    polygon(
      [
        [x - 32, 40],
        [x, y],
        [x + 32, 40],
      ],
      "#86b1d3",
    )
    polygon(
      [
        [x, y],
        [x + 32, 40],
        [x + 6, 40],
      ],
      "#5078ad",
    )
    polygon(
      [
        [x - 11, y + 10],
        [x, y],
        [x + 12, y + 11],
        [x + 4, y + 9],
        [x + 1, y + 13],
        [x - 4, y + 8],
      ],
      "#f5ffff",
    )
  }
  for (let x = 0; x < 112; x += 3) pine(x, 40, 4 + ((x * 13) % 9), "#25567b")
  rect(0, 39, 112, 33, "#328baf")
  rect(0, 39, 112, 3, "#8de2de")
  for (let j = 0; j < 38; j++)
    rect((j * 43) % 112, 41 + ((j * 7) % 24), 2 + (j % 9), 1, j % 3 ? "#56c4cd" : "#fef8c4")
  for (let j = 0; j < 3; j++) {
    const x = 22 - j * 6,
      y = 55 + j * 6
    rect(x, y, 102 - 2 * x, 7, "#512d3a")
    rect(x, y + 1, 102 - 2 * x, 4, "#be7553")
    rect(x, y + 1, 102 - 2 * x, 1, "#ffc285")
    rect(x + 3, y + 3, 12, 1, "#975043")
  }
  oval(50, 59, 19, 3, "#734143")
  friend(50, 20)
  // A woolly red cap and matching scarf.
  oval(50, 18, 15, 8, "#b73040")
  oval(47, 18, 11, 7, "#fb5d4d")
  oval(52, 9, 5, 5, "#cb6c58")
  oval(52, 9, 4, 4, "#fffcda")
  rect(32, 20, 36, 7, "#962e44")
  rect(33, 21, 34, 4, "#f45548")
  for (let j = 35; j < 68; j += 5) rect(j, 21, 2, 4, "#ff9781")
  polygon(
    [
      [33, 47],
      [41, 48],
      [26, 59],
      [21, 53],
    ],
    "#d43c3d",
  )
  rect(31, 46, 38, 6, "#9d2636")
  rect(31, 46, 38, 4, "#fd6650")
  oval(66, 53, 7, 5, "#632638")
  oval(66, 53, 6, 4, "#ff9464")
  oval(66, 53, 3, 2, "#fffbce")
  rect(48, 47, 16, 13, "#722139")
  rect(49, 48, 14, 11, "#df413e")
  rect(49, 48, 3, 10, "#ff8264")
  rect(50, 48, 12, 2, "#763721")
  glint(56, 54, "#fff9dd", 2)
  hand(46, 53)
  hand(66, 57)
  for (let j = 0; j < 2; j++)
    for (let k = 0; k < 11; k++) {
      const x = 57 + j * 5 + k * 0.25 + 1.35 * Math.sin(k * 0.62 - 2 * Math.PI * t)
      rect(x, 47 - k, 2, 1, "#a3c4d0")
      rect(x + 1, 47 - k, 1, 1, "#ffffff")
    }
  glint(87, 45, "#fff8d0", 1)
}

function stormEnding({ rect, oval, gradient, glint, glow, polygon, line, friend, hand }, t) {
  gradient(["#241431", "#57315c"])
  for (let y = 0; y < 58; y += 9)
    for (let x = -(y % 2) * 8; x < 112; x += 18) rect(x, y, 17, 8, "#74457b4d")
  // Looking out from the library, with all the rain on the other side.
  for (const [x, r, c] of [
    [27, 21, "#281835"],
    [27, 19, "#976090"],
    [27, 17, "#241533"],
    [27, 15, "#484394"],
  ]) {
    oval(x, 26, r, r, c)
    rect(x - r, 26, r * 2 + 1, 28, c)
  }
  oval(21, 21, 7, 7, "#fff1ae")
  oval(24, 19, 6, 6, "#484394")
  for (let j = 0; j < 18; j++) {
    const x = 14 + ((j * 13) % 27),
      y = 19 + ((j * 17 + Math.round(t * 32)) % 32)
    line(x, y, x - 1, y + 2, "#b0c2fe80")
  }
  rect(26, 10, 2, 44, "#281d4f")
  rect(12, 32, 31, 2, "#281d4f")
  rect(7, 51, 38, 3, "#9b7290")
  for (let y = 0; y < 54; y += 17) {
    rect(85, y, 27, 16, "#22152d")
    for (let j = 0; j < 5; j++) {
      const x = 86 + 5 * j,
        h = 9 + ((j + y) % 5)
      rect(x, y + 15 - h, 4, h, ["#814f7e", "#446579", "#9e4952", "#93729a"][(j + y) % 4])
      rect(x, y + 12, 4, 1, "#df9566")
    }
    rect(83, y + 15, 29, 2, "#b06951")
  }
  rect(0, 55, 112, 17, "#502440")
  rect(0, 55, 112, 2, "#df8d59")
  rect(0, 57, 112, 7, "#99504b")
  for (let i = 0; i < 11; i++) rect(i * 11, ((i * 7) % 6) + 56, 7, 1, "#c87754")
  friend(65, 17)
  polygon(
    [
      [51, 10],
      [59, 16],
      [65, 7],
      [71, 16],
      [79, 10],
      [76, 23],
      [54, 23],
    ],
    "#fcad36",
  )
  rect(53, 20, 24, 4, "#ffe378")
  oval(65, 19, 2, 2, "#e44158")
  for (const [x, y] of [
    [51, 10],
    [65, 7],
    [79, 10],
  ])
    oval(x, y, 1, 1, "#ffe78b")
  glint(80, 9, "#ffe895")
  // The same purple book as the one in the Workbench.
  rect(44, 44, 42, 18, "#261b3d")
  rect(46, 46, 18, 14, "#9784f1")
  rect(66, 46, 18, 14, "#7863cd")
  rect(48, 47, 14, 2, "#fff5ce")
  rect(68, 47, 14, 2, "#fff5ce")
  rect(62, 60, 6, 3, "#261b3d")
  hand(45, 52)
  hand(85, 52)
  const wave = Math.round(Math.sin(t * 6 * Math.PI))
  oval(31, 59, 10, 2, "#592441")
  rect(25, 56, 12, 3, "#ffc156")
  rect(27, 45, 8, 12, "#ffbd65")
  rect(27, 45, 5, 11, "#fff3b2")
  glow(31, 39, 21 + wave, "#ffad2885")
  oval(31, 40, 3, 5, "#ff9637")
  line(30, 39, 30 + wave, 33, "#ffac43", 2)
  oval(31, 41, 1, 3, "#fffdc5")
}

function volcanoEnding({ rect, oval, line, gradient, glint, polygon, glow, friend, hand }, t) {
  gradient([...landscapes.volcano.sky, "#ffda54"], 52)
  for (let x = 0; x < 112; x++) {
    const horizon = 29 + 4 * Math.sin(x * 0.17) + 4 * Math.cos(x * 0.28)
    rect(x, horizon, 1, 24, "#8f2036")
  }
  polygon(
    [
      [48, 46],
      [79, 15],
      [91, 15],
      [112, 38],
      [112, 50],
    ],
    "#561938",
  )
  polygon(
    [
      [44, 44],
      [79, 15],
      [83, 15],
      [64, 45],
    ],
    "#a83134",
  )
  line(77, 15, 92, 15, "#ff7534", 2)
  line(80, 15, 89, 15, "#ffefa3")
  for (const s of [-1, 1])
    for (let j = 0; j < 22; j++) {
      const x = 84 + s * (j * 0.78 + 3 + Math.sin(j * 0.63))
      rect(x, 17 + j, 2, 1, "#ff6930")
    }
  rect(0, 46, 112, 26, "#ff5b1f")
  rect(0, 46, 112, 2, "#ffe467")
  for (let j = 0; j < 53; j++)
    rect(
      (j * 31) % 112,
      48 + ((j * 13) % 24),
      3 + (j % 15),
      1,
      ["#ff9d1e", "#dd3531", "#ffdd44"][j % 3],
    )
  for (let x = 0; x < 63; x++) {
    const y = 54 + (x < 40 ? 2 * Math.sin(x / 5) : (x - 40) * 0.8) + Math.sin(x)
    rect(x, y, 1, 26, "#28142f")
    rect(x, y, 1, 4, "#873044")
    rect(x, y, 1, 1, "#ff9450")
  }
  for (let j = 0; j < 29; j++) {
    const x = (j * 73) % 112,
      y = (j * 13 + 44 - Math.round(t * 44)) % 44
    rect(x, y, 1, 1 + (j % 2), j % 3 ? "#ff7731" : "#fff59b")
  }
  oval(32, 56, 17, 3, "#351632")
  friend(32, 16)
  // A pair of dark shades with little molten reflections.
  rect(13, 28, 38, 3, "#261733")
  for (const x of [17, 35]) {
    rect(x, 30, 13, 6, "#261733")
    rect(x + 2, 36, 9, 2, "#261733")
    line(x + 3, 34, x + 6, 31, "#ff9162")
    line(x + 6, 34, x + 9, 31, "#ff9162")
  }
  const y = 39 + Math.round(4 * Math.sin(Math.PI * t))
  line(43, 49, 82, y, "#46172b", 3)
  line(43, 49, 82, y, "#e09458")
  hand(48, 49)
  glow(77, y + 9, 14, "#ffc34550")
  rect(70, y - 6, 13, 13, "#561f33")
  rect(69, y - 4, 15, 9, "#561f33")
  rect(71, y - 5, 11, 11, "#fff3ca")
  rect(70, y - 3, 13, 7, "#fff3ca")
  rect(71, y + 3, 11, 3, t > 0.45 ? "#e38e42" : "#ffcd73")
  rect(69, y + 1, 2, 2, "#923e26")
  rect(71, y - 4, 2, 5, "#ffe297")
  if (t > 0.45) {
    rect(72, y + 2, 2, 2, "#cb7339")
    rect(78, y + 1, 2, 2, "#cb7339")
  }
  glint(87, 34, "#fff89a")
}

function voidEnding({ rect, oval, glint, glow, gradient, friend, hand }, t) {
  gradient(["#0a0921", "#251252", "#431878"])
  glow(56, 36, 48, "#865eff8c")
  // Two arms of a spiral wrap around the traveler.
  for (let j = 0; j < 170; j++) {
    const r = 14 + ((j * 37) % 53),
      a = 0.095 * r + Math.PI * (j % 2) + 0.14 * Math.sin(j) + t * 0.34
    const x = 56 + r * Math.cos(a),
      y = 37 + r * 0.48 * Math.sin(a) - 0.29 * (x - 56)
    rect(x, y, 1 + (j % 4), 1, ["#bb79ff", "#9156f2", "#fd8fda", "#67e3ff"][j % 4])
  }
  for (let j = 0; j < 56; j++) rect((j * 83) % 112, (j * j * 13 + 9) % 71, 1, 1, "#dfceff")
  for (const [x, y] of [
    [9, 16],
    [98, 52],
    [76, 9],
    [28, 55],
    [90, 23],
  ])
    glint(x, y, "#91f5ff")
  const lift = Math.round(3 * Math.sin(Math.PI * t))
  friend(56, 10 - lift)
  const y = 48 - lift
  glow(56, y, 22, "#ee5dd48a")
  oval(56, y, 13, 13, "#8b4eff")
  oval(56, y, 11, 11, "#ff76cc")
  oval(56, y, 10, 10, "#ffebac")
  oval(56, y, 9, 9, "#08061a")
  const tilt = 0.22 + 0.16 * Math.sin(t * 2 * Math.PI)
  for (let j = -25; j <= 25; j++) {
    const bend = Math.sqrt(1 - (j / 25) ** 2)
    const row = y - j * tilt
    if (Math.abs(j) > 10) rect(56 + j, row - 4 * bend, 1, 2, "#55ecff")
    rect(56 + j, row + 4 * bend - 1, 1, 2, "#f94cbe")
    rect(56 + j, row + 4 * bend, 1, 1, Math.abs(j) > 17 ? "#fb96fc" : "#fff9db")
  }
  hand(42, y + 8)
  hand(70, y + 4)
  glint(73, y - 5, "#ffb8fb", 2)
  for (let j = 0; j < 9; j++) {
    const x = j % 2 ? 11 : 88
    const shift = 5 * Math.sin(j * 2 + t * 10)
    rect(x + shift, j * 7 + 5, 3 + (j % 5), 1, j % 3 ? "#46e8e8" : "#eb46b6")
  }
}

class FinishScene extends HTMLElement {
  connectedCallback() {
    const canvas = document.createElement("canvas")
    canvas.width = 112
    canvas.height = 72
    this.replaceChildren(canvas)
    const brush = endingBrush(canvas.getContext("2d"))
    const draw = endings[this.dataset.world][0]
    // One brief movement, then a still illustration. No idle loop.
    const start = performance.now()
    let last = -1
    const tick = (now) => {
      const frame = reducedMotion.matches
        ? 18
        : Math.min(18, Math.floor(Math.max(0, now - start) / 80))
      if (frame !== last) draw(brush, frame / 18)
      last = frame
      if (frame < 18) this.frame = requestAnimationFrame(tick)
    }
    tick(start)
  }
  disconnectedCallback() {
    cancelAnimationFrame(this.frame)
  }
}
customElements.define("finish-scene", FinishScene)
