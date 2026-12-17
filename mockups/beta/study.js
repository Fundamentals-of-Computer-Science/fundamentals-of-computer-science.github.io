// The reading room reuses the map palette, book spines and ghost silhouette.
// All edges are on the illustration's integer grid.
function studyArt() {
  const outline = "#223737",
    paper = "#fff4d9",
    gold = "#ffb466",
    leaf = "#428871",
    mint = "#7ec798"
  const timber = dark ? "#694457" : "#a86655",
    top = dark ? "#bc8060" : "#f5b879"
  const sky = dark ? landscapes.storm : landscapes.meadow
  const frame = dark ? "#547674" : "#77ad96",
    shine = dark ? "#69928a" : "#b9e1c6"
  let svg = ""
  const rect = (x, y, w, h, c) =>
    (svg += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`)
  const square = (x, y, w, h, color, edge = outline) => {
    rect(x + 1, y, w - 2, h, edge)
    rect(x, y + 1, w, h - 2, edge)
    rect(x + 1, y + 1, w - 2, h - 2, color)
  }
  const star = (x, y, c) => {
    rect(x - 2, y, 5, 1, c)
    rect(x, y - 2, 1, 5, c)
    rect(x - 1, y - 1, 3, 3, c)
    rect(x, y, 1, 1, paper)
  }
  const round = (x, y, r, c) => {
    for (let j = -r; j <= r; j++) {
      const d = Math.floor(Math.sqrt((r + 0.3) ** 2 - j * j))
      rect(x - d, y + j, d * 2 + 1, 1, c)
    }
  }
  const windowX = 90
  // A stepped arch with distant ridges and a line of pines.
  for (let x = -36; x <= 36; x++) {
    const y = 43 - Math.floor(Math.sqrt(36 ** 2 - x * x))
    rect(windowX + x, y, 1, 57 - y, frame)
    if (Math.abs(x) > 33) continue
    const top = 43 - Math.floor(Math.sqrt(33 ** 2 - x * x))
    rect(windowX + x, top, 1, 57 - top, sky.sky[0])
    for (let i = 0; i < 3; i++) {
      const h = Math.round(36 + i * 6 + 4 * Math.sin(x * 0.13 + i * 2) + 2 * Math.sin(x * 0.32 - i))
      if (h > top) rect(windowX + x, h, 1, 57 - h, sky.ridge[i])
    }
  }
  round(105, 22, 6, dark ? "#fff6c9" : "#fff7bf")
  if (dark) round(103, 20, 5, sky.sky[0])
  for (const [x, y] of [
    [68, 28],
    [93, 29],
    [105, 34],
  ]) {
    if (dark) {
      star(x, y, "#d2ddff")
      continue
    }
    rect(x, y, 14, 2, "#eafcf2")
    rect(x + 3, y - 2, 7, 2, "#eafcf2")
    rect(x + 5, y - 3, 4, 1, "#eafcf2")
  }
  for (let x = 60; x <= 120; x += 6) {
    const base = 47 + Math.round(Math.sin(x * 0.3) * 4)
    for (let j = 0; j < 5; j++)
      rect(x - Math.floor(j / 2), base + j, 1 + 2 * Math.floor(j / 2), 1, sky.ridge[2])
  }
  rect(88, 10, 4, 47, frame)
  rect(88, 10, 1, 47, shine)
  rect(57, 35, 65, 3, frame)
  rect(57, 35, 65, 1, shine)
  rect(50, 56, 80, 3, frame)
  rect(49, 55, 82, 2, shine)
  // Shelf, books and a trailing plant.
  rect(132, 33, 41, 3, timber)
  rect(131, 32, 43, 2, top)
  for (let i = 0; i < 6; i++) {
    const h = [14, 10, 16, 12, 11, 14][i],
      x = 137 + i * 5
    square(x, 32 - h, 5, h, covers[(i + 1) % 6])
    rect(x + 1, 34 - h, 3, 1, paper)
    rect(x + 1, 29, 3, 1, paper)
  }
  const vine = (x, y, turn) => {
    for (let i = 0; i < 6; i++) {
      rect(x, y, 1, 5, leaf)
      const dx = i % 2 ? 1 : -1
      rect(x + (dx < 0 ? -3 : 1), y + 1, 3, 3, dx < 0 ? mint : leaf)
      rect(x + (dx < 0 ? -2 : 1), y + 4, 2, 1, leaf)
      y += 4
      x += turn * (i % 2)
    }
  }
  vine(169, 29, -1)
  vine(133, 33, 1)
  // Desktop and cast shadow.
  rect(8, 85, 167, 2, frame)
  rect(23, 87, 143, 1, shine)
  rect(27, 78, 135, 7, timber)
  rect(27, 78, 135, 2, outline)
  square(20, 72, 149, 7, top)
  rect(22, 73, 145, 1, paper)
  rect(21, 76, 147, 2, timber)
  for (let i = 0; i < 3; i++)
    svg += bookSprite(i, 29, 5).replace(
      /translate\([^)]+\)/,
      `translate(${39 + (i % 2) * 2} ${67 - i * 5})`,
    )
  // Ghost reading over a terminal.
  svg += ghost(true).replace(
    "<svg ",
    '<svg x="58" y="35" width="40" height="40" color="' + outline + '" ',
  )
  square(58, 64, 9, 7, "white")
  square(85, 63, 9, 7, "white")
  square(68, 68, 27, 4, "#f3e7ce")
  rect(70, 69, 23, 1, "#9298a5")
  square(95, 42, 40, 25, "#f8e7c2")
  rect(97, 43, 36, 1, "#fff8e4")
  rect(131, 44, 3, 21, "#d4ac90")
  square(98, 45, 31, 18, "#173e3b")
  rect(99, 46, 29, 1, "#102b29")
  rect(125, 64, 3, 1, leaf)
  for (let i = 0; i < 3; i++) {
    rect(102 + i, 51 + i, 1, 1, "#97edb9")
    rect(102 + i, 55 - i, 1, 1, "#97edb9")
  }
  svg += '<g class="cursor-pixel">'
  rect(107, 55, 5, 1, "#97edb9")
  svg += "</g>"
  rect(109, 67, 12, 4, outline)
  rect(110, 67, 10, 4, "#cda58d")
  square(105, 70, 20, 3, paper)
  square(138, 64, 9, 6, gold)
  square(139, 65, 7, 4, top, top)
  square(136, 62, 8, 10, "#ff9966")
  rect(137, 63, 6, 1, paper)
  rect(137, 69, 6, 2, "#db6951")
  rect(139, 57, 1, 3, frame)
  rect(140, 55, 1, 2, frame)
  const plant = (x, y) => {
    for (const [dx, dy] of [
      [-7, -9],
      [5, -10],
      [-2, -16],
      [-3, -7],
      [3, -6],
    ]) {
      for (let i = 0; i <= -dy; i++) rect(x + Math.round((dx * i) / -dy), y - i, 1, 1, leaf)
      round(x + dx, y + dy, 3, leaf)
      rect(x + dx - 1, y + dy - 2, 3, 2, mint)
    }
    square(x - 5, y, 11, 9, "#ed8f61")
    square(x - 6, y - 1, 13, 4, gold)
  }
  plant(29, 63)
  plant(153, 63)
  star(39, 34, "#eea249")
  star(50, 42, "#9389db")
  star(142, 49, "#f8b960")
  return `<svg class="study-art" viewBox="0 0 184 94" shape-rendering="crispEdges" aria-hidden="true">${svg}</svg>`
}
