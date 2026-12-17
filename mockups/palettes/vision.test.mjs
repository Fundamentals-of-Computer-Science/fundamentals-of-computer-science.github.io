import { test } from "node:test"
import assert from "node:assert/strict"
import sharp from "sharp"
import { filters, matrixValues } from "./vision.mjs"

test("vision filters preserve neutral colors and transparency", () => {
  for (const { name, rgb } of filters) {
    const matrix = matrixValues(rgb).split(" ").map(Number)
    assert.equal(matrix.length, 20)
    assert.deepEqual(matrix.slice(15), [0, 0, 0, 1, 0])
    for (const i of [0, 5, 10]) {
      assert.deepEqual(matrix.slice(i + 3, i + 5), [0, 0])
      assert.ok(Math.abs(matrix[i] + matrix[i + 1] + matrix[i + 2] - 1) < 0.000002, name)
    }
  }
})

test("the linear RGB simulations map red, green and blue to distinct reference samples", async () => {
  // Round-off differs slightly among SVG renderers.
  const samples = {
    Protanopia: "6d5f00 ffe600 0058ff",
    Deuteranopia: "a39000 eed63b 003dfb",
    Tritanopia: "ff000d 00f7d8 006c95",
    Protanomaly: "b45600 d7ed00 0047ff",
    Deuteranomaly: "c47600 cde52e 0035fd",
    Tritanomaly: "ff0016 2efa88 003de0",
    Grayscale: "7f7f7f dcdcdc 4b4b4b",
  }
  assert.deepEqual(filters.map((f) => f.name).sort(), Object.keys(samples).sort())
  for (const { name, rgb } of filters) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="3" height="1">
      <defs><filter id="sim" color-interpolation-filters="linearRGB">
        <feColorMatrix type="matrix" values="${matrixValues(rgb)}"/>
      </filter></defs>
      <g filter="url(#sim)">
        <rect width="1" height="1" fill="#f00"/>
        <rect x="1" width="1" height="1" fill="#0f0"/>
        <rect x="2" width="1" height="1" fill="#00f"/>
      </g>
    </svg>`
    const result = await sharp(Buffer.from(svg)).removeAlpha().raw().toBuffer()
    const expected = Buffer.from(samples[name].replaceAll(" ", ""), "hex")
    assert.equal(result.length, expected.length)
    assert.ok(
      result.every((v, i) => Math.abs(v - expected[i]) <= 2),
      name,
    )
  }
})
