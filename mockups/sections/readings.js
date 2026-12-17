// The same translationParts / subgoalLabel convention as the worked Example.
// Key by source, not position, so editing a line can't give it another line's gloss.
const cityTokens = { city: "name", "city.Length": "name" }
const cityReadings = new Map()
function cityReading(source, translationParts, subgoalLabel) {
  cityReadings.set(source, { text: source, translationParts, subgoalLabel })
}
function writeLabel(literal, purpose) {
  cityReading(
    `Console.Write(${literal});`,
    [
      { token: "Console.Write", text: "Display" },
      " the string ",
      { token: literal },
      " on the console without starting a new line.",
    ],
    purpose,
  )
}
function writeResult(expression, meaning, purpose) {
  cityReading(
    `Console.WriteLine(${expression});`,
    [
      { token: "Console.WriteLine", text: "Display" },
      " ",
      ...meaning,
      ", then ",
      { token: "Console.WriteLine", text: "start a new line" },
      ".",
    ],
    purpose,
  )
}

writeLabel('"Type a city: "', "Ask the user for a city.")
cityReading(
  "string city = Console.ReadLine();",
  [
    "Create a ",
    { token: "string" },
    " variable named ",
    { token: "city" },
    ". ",
    { token: "Console.ReadLine", text: "Read a line from the console" },
    " and ",
    { token: "=", text: "store it in" },
    " ",
    { token: "city" },
    ".",
  ],
  "Remember the user’s city for later.",
)
writeLabel('"You entered "', "Introduce the user’s answer.")
writeResult("city", ["the value stored in ", { token: "city" }], "Show the city the user entered.")
writeLabel('"Letters: "', "Label the character count.")
writeResult(
  "city.Length",
  ["the ", { token: "city.Length", text: "number of characters in city" }],
  "Show how long the city name is.",
)
writeLabel('"Seven plus two: "', "Label the sum.")
writeResult(
  "7 + 2",
  ["the result of ", { token: "7" }, " ", { token: "+", text: "plus" }, " ", { token: "2" }],
  "Show the sum.",
)
