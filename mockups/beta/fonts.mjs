import { readFileSync } from "node:fs"
import { families } from "../palettes/type.mjs"
export const approvedType = ["Bitter", "DM Sans", "Courier Prime"]
const read = (file) => readFileSync(new URL("../palettes/fonts/" + file, import.meta.url))
export function baseline(typeCSS) {
  const fonts = families.filter((f) => approvedType.includes(f.name))
  const faces = fonts
    .flatMap((font) =>
      Object.entries(font.files).map(
        ([weight, file]) =>
          '@font-face {font-family:"' +
          font.name +
          '";font-weight:' +
          weight +
          ';font-display:swap;src:url("data:font/ttf;base64,' +
          read(file).toString("base64") +
          '")}',
      ),
    )
    .join("\n")
  return (
    '<style id="book-fonts">/*\n' +
    fonts.map((f) => f.credit).join("\n") +
    "\n" +
    read("OFL.txt") +
    "*/\n" +
    faces +
    "\n" +
    typeCSS +
    "</style>"
  )
}
