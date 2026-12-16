// Keep authored examples separate from response controls. A format is a
// preset, not a renderer. The editor can compose any number of these parts.
export const program =
  'Console.Write("Type your name: ");\nstring name = Console.ReadLine();\nConsole.WriteLine(name);\nConsole.WriteLine(name.Length);\nConsole.WriteLine(5 + 3);'
const transfer = program.replaceAll("name", "color").replace("5 + 3", "4 + 2")
const read = "string name = Console.ReadLine();"
const part = (kind, label, data = {}) => ({ kind, label, ...data })
function item(prompt, context, code, parts, why, level = "Understand") {
  return { prompt, context, code, parts, why, level }
}
const pick = (label, options, answer, tags, kind = "choice") =>
  part(kind, label, { options, answer, tags })
const evidence = (answer, label = "Select the lines that prove your answer.") =>
  part("lines", label, { answer })
const order = (words, depths = words.map(() => 0)) =>
  part("order", "Put these steps in order.", { words, depths, nest: depths.some(Boolean) })
const nameInput = "The user types Ada and presses Enter."
const colorInput = "The user types blue and presses Enter."
const q1 = item(
  "What does line 4 display?",
  "The user types {{input}} and presses Enter.",
  program,
  [
    pick("Choose one answer.", ["{{input}}", "{{length}}", "4", "name.Length"], 1, [
      "Value vs. length",
      "",
      "Line number vs. output",
      "Expression vs. value",
    ]),
  ],
  "Line 2 stores {{input}} in name. The string has {{length}} letters, so line 4 displays {{length}}.",
)
q1.focus = 4
q1.inputs = ["Ada", "Grace", "Sophie", "Linus"]
const q2 = item(
  "Which line stores the user’s name?",
  "Select the instruction in Program.cs.",
  program,
  [evidence([2], "Select the line that stores the input.")],
  "ReadLine retrieves the input. The assignment on line 2 stores it in name.",
  "Recognize",
)
const q3 = item(
  "What does name contain after line 2?",
  nameInput,
  program,
  [
    pick("Choose the stored value.", ['"name"', '"Type your name: "', '"Ada"', "3"], 2, [
      "Variable name vs. value",
      "Prompt vs. input",
      "",
      "Text vs. length",
    ]),
  ],
  "The variable is called name. Its value is the text that the user entered.",
)
const q4 = item(
  "What happens first?",
  "Reconstruct the three jobs in the example.",
  "",
  [order(["Prompt the user for their name.", "Retrieve user input.", "Display the results."])],
  "The prompt comes first. The program needs the user’s input before it can display the name and its length.",
)
const f1 = item(
  "Where does the value on line 4 come from?",
  colorInput,
  transfer,
  [
    pick("Which value does line 4 display?", ["blue", "6", "4", "color.Length"], 2, [
      "Text vs. length",
      "Reading the next line",
      "",
      "Expression vs. value",
    ]),
    evidence([2, 4], "Select the line that stores the input and the line that uses its length."),
  ],
  "Line 2 stores blue in color. Line 4 reads its length and displays 4. Line 3 only displays the text.",
  "Analyze",
)
const f2 = item(
  "What changes after each line?",
  colorInput,
  transfer,
  [
    part("table", "Fill in the missing values.", {
      step: "after line",
      columns: ["color", "Last console entry"],
      rows: [
        ["1", "Not yet declared", "Type your color:"],
        ["2", "blue", "blue"],
        ["4", "blue", "4"],
      ],
      blanks: ["1.0", "2.0", "2.1"],
    }),
  ],
  "Line 2 stores blue. Line 4 displays the length without changing color.",
  "Trace",
)
const f3 = item(
  "Which instruction runs next?",
  "Line 1 just finished. Select the next instruction.",
  transfer,
  [evidence([2], "Select the next line.")],
  "Execution continues on line 2, where the program waits for input.",
  "Trace",
)
const f4 = item(
  "What does the last line display?",
  colorInput,
  transfer,
  [part("typed", "Enter just the output.", { answer: "6", check: "output" })],
  "The program adds 4 and 2 before calling WriteLine.",
  "Apply",
)
const f5 = item(
  "How do the three steps fit together?",
  colorInput,
  transfer,
  [order(["Prompt for a color.", "Read and store the response.", "Display the results."])],
  "The program prompts first, stores the response and then uses the stored value.",
  "Understand",
)
export const bank = { pre: [q1, q2, q3, q4], quiz: [f1, f2, f3, f4, f5] }
const skills = [
  "String length",
  "Input assignment",
  "Input assignment",
  "Program purpose",
  "String length",
  "Program state",
  "Execution order",
  "Printed expressions",
  "Program purpose",
]
for (const [i, q] of [...bank.pre, ...bank.quiz].entries()) {
  q.id = "console-" + (i + 1)
  q.target = skills[i]
  q.placementId = "c0-1-" + q.id
  q.parts.forEach((p, j) => {
    p.id = q.id + "-part-" + j
    if (p.kind === "table") p.eventIds = p.rows.map((_, k) => p.id + "-event-" + k)
    if (p.options) p.optionIds = p.options.map((_, k) => p.id + "-opt-" + k)
  })
}
const countCode =
  "int count = 0;\nforeach (int score in scores)\n{\n    if (score >= pass)\n        count++;\n}\nreturn count;"
const countGoal = "Count scores at or above the passing mark."
const countInput = "The scores are 60, 45 and 90. The passing mark is 60."
const anatomy = {
  goal: countGoal,
  before: "Scores of 60, 45 and 90 with a pass mark of 60",
  after: "Return 2",
  steps: [
    { goal: "Start the count.", before: "No count", after: "count = 0", code: "int count = 0;" },
    {
      goal: "Count each passing score.",
      before: "count = 0",
      after: "count = 2",
      code: countCode.split("\n").slice(1, 6).join("\n"),
    },
    { goal: "Report the count.", before: "count = 2", after: "Return 2", code: "return count;" },
  ],
}
const mask = part("solution", "Complete the missing parts.", {
  solution: anatomy,
  hidden: ["1.after", "2.before", "2.code"],
})
// The shared problem on the "FunCS interface primitives" canvas. Every prompt
// that asks about code shows the whole method, as agreed Dec 15.
const passing =
  "static int CountPassing(int[] scores, int pass)\n{\n    int count = 0;\n    for (int i = 0; i < scores.Length; i++)\n    {\n        if (scores[i] >= pass)\n        {\n            count++;\n        }\n    }\n    return count;\n}"
const spec = "The method returns how many scores are at or above the passing mark."
const version = (first, bound, test) =>
  "int count = 0;\nfor (int i = " +
  first +
  "; i " +
  bound +
  " scores.Length; i++)\n    if (scores[i] " +
  test +
  " pass)\n        count++;\nreturn count;"
const foreachBody =
  "int count = 0;\nforeach (int s in scores)\n    if (s >= pass) count++;\nreturn count;"
const buggy = passing.replace("scores[i] >= pass", "scores[i] > pass")
const caller = "int[] marks = { 60, 45, 90 };\nint n = CountPassing(marks, 60);"
const outlineCode =
  'static void Main()\n{\n    int[] scores = ReadScores();\n    int n = CountPassing(scores, 60);\n    PrintReport(n, scores.Length);\n}\n\nstatic int[] ReadScores() { ... }\n\nstatic int CountPassing(int[] scores, int pass) { ... }\n\nstatic void PrintReport(int passed, int total)\n{\n    Console.WriteLine($"{passed} of {total} passed");\n    Console.WriteLine(Percent(passed, total) + "%");\n}\n\nstatic int Percent(int part, int whole) { ... }'
const studentStyle =
  "static int CP(int[] s, int p)\n{\n    int c = 0;\n    for (int i = 0; i < s.Length; i++)\n        if (s[i] >= p) c++;\n    return c;\n}"
const oos = "Out of scope"
const table = (step, columns, rows, blanks, chunk) =>
  part("table", chunk ? "Fill in the state after the chunk runs." : "Fill in the missing values.", {
    step,
    ...(chunk ? { chunk } : {}),
    columns,
    rows,
    blanks,
  })
const withFocus = (q, focus) => Object.assign(q, { focus })

// status: agreed, proposed (drafted, not yet reviewed), mockup (agreed design,
// build waits on other work) or flagged (held off for review). kinds are the
// problem-kind numbers in content/docs/question-design.
const agreed = (kinds, extra = {}) => ({ status: "agreed", kinds, ...extra })
const kinds = [
  ["choice", "Single choice", "P1", q1, agreed([1, 12, 13])],
  [
    "multi",
    "Select all",
    "P1",
    item(
      "Which lines display a value?",
      "Select every statement that writes to the console.",
      program,
      [
        pick(
          "Select all that apply.",
          ["Line 1", "Line 2", "Line 3", "Line 4", "Line 5"],
          [0, 2, 3, 4],
          ["", "Reading vs. writing", "", "", ""],
          "multi",
        ),
      ],
      "Write and WriteLine display values. ReadLine collects input.",
    ),
    agreed([26, 34]),
  ],
  [
    "commit",
    "Commit or skip",
    "P1",
    item(
      "Which instruction reads a line of input?",
      "Accept one option at a time or skip it. You can’t go back.",
      "",
      [
        pick(
          "Does this instruction read input?",
          ['Console.Write("Name: ");', "Console.WriteLine(name);", read],
          2,
          ["Prompt vs. input", "Output vs. input", ""],
          "commit",
        ),
      ],
      "ReadLine waits for input and returns the text that was entered.",
    ),
    agreed([1]),
  ],
  ["typed", "Short answer", "P2", f4, agreed([2, 7, 10])],
  [
    "self",
    "Self-check",
    "P3",
    item(
      "What is the subgoal of line 2?",
      "Describe the job of the line in your own words.",
      program,
      [part("self", "Write a short subgoal.", { answer: "Retrieve user input." })],
      "Compare the purpose of the line with your description. The exact wording can differ.",
    ),
    agreed([2, 17, 18]),
  ],
  [
    "tokens",
    "Token bank",
    "P4",
    item(
      "How would you read the user’s name?",
      "Build a C# statement that stores the input in name.",
      "",
      [
        part("tokens", "Choose tokens in order.", {
          words: ["string", "name", "=", "Console.ReadLine()", ";"],
          extras: ["int", "Console.WriteLine()"],
        }),
      ],
      "Declare a string variable called name and assign the result of ReadLine.",
      "Apply",
    ),
    agreed([3, 4, 20]),
  ],
  ["lines", "Code selection", "P5", q2, agreed([16, 28, 31])],
  [
    "token",
    "Token selection",
    "P5",
    item(
      "Which expression gives the length?",
      "Select the part that evaluates to a number.",
      "Console.WriteLine(name.Length);",
      [part("token", "Select a token in the code.", { answer: ["1.2"] })],
      "name.Length produces a number. WriteLine displays it.",
    ),
    agreed([25]),
  ],
  [
    "table",
    "Trace, one line per row",
    "P6",
    item(
      "Trace CountPassing({60, 45}, 60).",
      "Each row starts from the row above it. Fill in the state after that one line runs.",
      passing,
      [
        table(
          "after line",
          ["i", "count", "scores[i] >= pass"],
          [
            ["start", "Not yet declared", "Not yet declared", "—"],
            ["3", "Not yet declared", "0", "—"],
            ["4", "0", "0", "—"],
            ["6", "0", "0", "true"],
            ["8", "0", "1", "—"],
            ["4", "1", "1", "—"],
            ["6", "1", "1", "false"],
            ["4", "2", "1", "—"],
            ["11", oos, "1", "—"],
          ],
          ["4.1", "5.0", "6.2", "7.0", "8.0"],
        ),
      ],
      "Only 60 passes, so count reaches 1. i goes out of scope once the loop ends.",
      "Trace",
    ),
    agreed([8], { note: "Early chapters: the chunk is one line." }),
  ],
  [
    "chunk",
    "Trace, before/after a loop",
    "P6",
    withFocus(
      item(
        "Fill in the state after the bracketed chunk runs.",
        "CountPassing({60, 45, 90}, 60). The chunk is the whole loop, lines 4 to 10.",
        passing,
        [
          table(
            "",
            ["i", "count"],
            [
              ["before", oos, "0"],
              ["after", oos, "2"],
            ],
            ["1.0", "1.1"],
            "Lines 4 to 10: the whole loop",
          ),
        ],
        "60 and 90 pass and 45 does not, so count is 2. i is out of scope after the loop.",
        "Trace",
      ),
      [4, 10],
    ),
    agreed([9], { note: "Later chapters: the chunk grows to a pass, a loop or a call." }),
  ],
  [
    "call",
    "Trace, before/after a call",
    "P6",
    withFocus(
      item(
        "Fill in the state after line 2 runs.",
        "The chunk is the call to CountPassing.",
        caller,
        [
          table(
            "",
            ["marks", "n"],
            [
              ["before", "{60, 45, 90}", "Not yet declared"],
              ["after", "{60, 45, 90}", "2"],
            ],
            ["1.0", "1.1"],
            "Line 2: the method call",
          ),
        ],
        "The call returns 2 and stores it in n. marks is not changed.",
        "Trace",
      ),
      2,
    ),
    agreed([9], { note: "Same table and cell states; out parameters get their own column." }),
  ],
  [
    "subgoals",
    "State per subgoal",
    "P6",
    item(
      "For each subgoal, give count before and after it.",
      "CountPassing({60, 45, 90}, 60).",
      passing,
      [
        table(
          "subgoal",
          ["count before", "count after"],
          [
            ["Set up the count", "Not yet declared", "0"],
            ["Visit each score", "0", "2"],
            ["Report the count", "2", "2"],
          ],
          ["0.1", "1.0", "1.1"],
        ),
      ],
      "The loop only adds one for passing scores. Reporting the count leaves it unchanged.",
      "Analyze",
    ),
    agreed([18]),
  ],
  [
    "memory",
    "Memory diagram",
    "P7",
    item(
      "Which values change?",
      "Select the variables that change when these two lines run.",
      "total = total + price;\nitems++;",
      [
        part("memory", "Program state before execution", {
          cells: [
            ["total", "int", "10"],
            ["price", "int", "4"],
            ["items", "int", "2"],
          ],
          answer: [0, 2],
        }),
      ],
      "total becomes 14 and items becomes 3. Reading price leaves it at 4.",
      "Trace",
    ),
    { status: "proposed", kinds: [6, 33], note: "Waits on the memory-diagram rework." },
  ],
  [
    "labels",
    "Label code",
    "P8",
    item(
      "What job does each line do?",
      "Assign a subgoal to each instruction.",
      program,
      [
        part("labels", "Choose a label, then select its lines.", {
          options: ["Prompt", "Read input", "Display results"],
          groups: [0, 1, 2, 2, 2],
        }),
      ],
      "Line 1 asks for input. Line 2 stores it. Lines 3 to 5 display results.",
    ),
    agreed([15, 18]),
  ],
  [
    "order",
    "Order and nest",
    "P9",
    item(
      "How does the counter work?",
      countInput,
      countCode,
      [
        order(
          [
            "Start the count.",
            "Visit each score.",
            "Check whether it passes.",
            "Add one to the count.",
            "Report the count.",
          ],
          [0, 0, 1, 2, 0],
        ),
      ],
      "The test occurs inside the loop. Only a passing score increases the count.",
      "Analyze",
    ),
    agreed([17, 20, 43]),
  ],
  [
    "input",
    "Input picker",
    "P10",
    item(
      "Which input makes the program display 2?",
      "Choose a name to test.",
      "string name = Console.ReadLine();\nConsole.WriteLine(name.Length);",
      [
        part("input", "Choose an input.", {
          runs: [
            ["Ada", "3"],
            ["Jo", "2"],
            ["Lin", "3"],
            ["Alex", "4"],
          ],
          answer: "2",
        }),
      ],
      "Jo has two letters. The result comes from the length of the input.",
      "Apply",
    ),
    agreed([23, 32]),
  ],
  [
    "counter",
    "Find a counterexample",
    "P10",
    item(
      "This version has a bug. Find a one-score input where it disagrees with the spec.",
      "Spec: " + spec + " The passing mark is 60.",
      buggy,
      [
        part("input", "Choose a score.", {
          runs: [
            ["{ 30 }", "Spec 0 · this version 0"],
            ["{ 59 }", "Spec 0 · this version 0"],
            ["{ 60 }", "Spec 1 · this version 0"],
            ["{ 61 }", "Spec 1 · this version 1"],
            ["{ 90 }", "Spec 1 · this version 1"],
          ],
          answer: "Spec 1 · this version 0",
        }),
      ],
      "A score equal to the passing mark is where > and >= differ.",
      "Evaluate",
    ),
    agreed([38]),
  ],
  [
    "compare",
    "Which version is correct?",
    "P11",
    item(
      "Only one of these meets the spec for every input. Which?",
      spec,
      "",
      [
        part("compare", "Choose a version.", {
          options: [
            version("1", "<", ">="),
            version("0", "<", ">"),
            version("0", "<", ">="),
            version("0", "<=", ">="),
          ],
          answer: 2,
          tags: [
            "Skips the first score",
            "Excludes a score equal to the mark",
            "",
            "Reads past the end of the array",
          ],
        }),
      ],
      "Version 3 starts at 0, stops before Length and uses >=. Each other version fails one input class.",
      "Evaluate",
    ),
    agreed([37], { note: "Each version is the whole method body." }),
  ],
  [
    "equivalent",
    "Are these equivalent?",
    "P11",
    item(
      "Does CountPassingB always return the same result as CountPassing?",
      "Both methods are shown in full.",
      passing +
        "\n\n" +
        "static int CountPassingB(int[] scores, int pass)\n{\n    int count = 0;\n    foreach (int s in scores)\n        if (s >= pass) count++;\n    return count;\n}",
      [
        pick("Choose one.", ["Yes, for every input", "No, some input tells them apart"], 0, [
          "",
          "foreach visits every score, like the index loop",
        ]),
      ],
      "Yes. foreach visits the same scores in the same order without an index.",
      "Evaluate",
    ),
    agreed([39], {
      note: "When the answer is No, add an input picker for the distinguishing input.",
    }),
  ],
  [
    "prefer",
    "Which do you prefer?",
    "P11",
    item(
      "Both are correct. Which would you rather read?",
      "There is no right answer. Your picks feed the style tournament.",
      "",
      [
        part("compare", "Pick one.", {
          options: [foreachBody, "return scores.Count(s => s >= pass);"],
          answer: 0,
          tags: ["", ""],
          ungraded: true,
        }),
      ],
      "No right answer. Later items can be written in the style you pick.",
      "Style",
    ),
    agreed([47], { note: "Ungraded: the prompt and pill say so." }),
  ],
  [
    "tests",
    "Pick tests that catch every bug",
    "P12",
    item(
      "Choose the fewest tests that catch all three buggy versions.",
      "Each buggy version changes one line: line 3 int count = 1; line 6 uses > pass; line 4 uses i <= scores.Length.",
      passing,
      [
        part("tests", "Choose tests that catch every bug.", {
          minimum: true,
          bugs: ["count = 1", "> pass", "i <= Length"],
          tests: [
            ["{ } pass = 60", true, false, true],
            ["{ 60 } pass = 60", true, true, true],
            ["{ 45 } pass = 60", true, false, true],
            ["{ 90 } pass = 60", true, false, true],
            ["{ 60, 45, 90 } pass = 60", true, true, true],
          ],
        }),
      ],
      "One test containing 60 catches all three bugs. Either boundary test works.",
      "Evaluate",
    ),
    agreed([40]),
  ],
  [
    "slips",
    "Which bug slips through?",
    "P12 + P1",
    item(
      "A student tested only { 90 } and { 45 }. Which buggy version would pass both tests?",
      "Each option is the correct method with that one line changed.",
      passing,
      [
        pick(
          "Choose the buggy version.",
          ["Line 3: int count = 1;", "Line 6: if (scores[i] > pass)", "Line 4: i <= scores.Length"],
          1,
          ["Every result is one too high", "", "Reading past the end throws on every input"],
        ),
      ],
      "Neither test sits on the boundary, so > and >= agree on both.",
      "Evaluate",
    ),
    agreed([40]),
  ],
  [
    "coverage",
    "Design tests for coverage",
    "P12",
    item(
      "Pick tests so that line 6 is both true and false at least once, and the loop also runs zero times.",
      "The pass mark is 60.",
      passing,
      [
        part("tests", "Choose tests that cover every target.", {
          coverage: true,
          bugs: ["line 6 true", "line 6 false", "loop runs 0 times"],
          tests: [
            ["{ } pass = 60", false, false, true],
            ["{ 60 } pass = 60", true, false, false],
            ["{ 45, 90 } pass = 60", true, true, false],
          ],
        }),
      ],
      "{ } skips the loop. { 45, 90 } makes line 6 false and then true.",
      "Create",
    ),
    agreed([45], { note: "Coverage comes from runs computed at build time." }),
  ],
  [
    "solution",
    "Solution anatomy",
    "P13",
    item(
      "How does CountPassing work?",
      countInput,
      "",
      [mask],
      "The scores 60 and 90 pass. The final statement returns the count.",
      "Apply",
    ),
    agreed([19, 41]),
  ],
  [
    "task",
    "Off-site task",
    "P14",
    item(
      "Write a method in your editor.",
      countGoal,
      "",
      [
        part("task", "Implement CountPassing.", {
          spec: "Accept an array of integer scores and an integer pass mark. Return the number of scores at or above that mark.",
          signature: "static int CountPassing(int[] scores, int pass)",
          partial: "static ___ CountPassing(int[] scores, ___ pass)",
          scaffold: "provided",
          examples: "[60, 45, 90], 60 → 2",
          cases: "[], 60 → 0\n[60], 60 → 1\n[59], 60 → 0",
        }),
      ],
      "Include a score equal to the passing mark. Test the empty array too.",
      "Create",
    ),
    { status: "flagged", kinds: [21, 22], note: "Live on the practice site; held off here." },
  ],
  ["proof", "Choice + evidence", "P1 + P5", f1, agreed([24, 46])],
  [
    "trace",
    "Trace + prediction",
    "P6 + P2",
    {
      ...f2,
      parts: [
        ...f2.parts,
        part("typed", "What does line 5 display?", { answer: "6", check: "output" }),
      ],
      why: f2.why + " The final sum is 6.",
    },
    agreed([8, 11]),
  ],
  [
    "step",
    "Evaluation step",
    "P5 + P2",
    withFocus(
      item(
        "Line 6 runs with i = 1, scores = {60, 45, 90} and pass = 60.",
        "Click the part the computer works out first, then type its value.",
        passing,
        [
          part("token", "Click the part worked out first.", { answer: ["6.6"] }),
          part("typed", "Type its value.", { answer: "1" }),
        ],
        "The index i is looked up first, giving 1. Then scores[1] is 45, and 45 >= 60 is false.",
        "Model",
      ),
      6,
    ),
    agreed([5], { note: "One reduction per item. The click is checked first, then the value." }),
  ],
  [
    "rules",
    "Rule check",
    "P5",
    item(
      "Click every line that breaks a rule.",
      "Book style: names say what they hold where they are declared, every if and loop has braces, one statement per line.",
      studentStyle,
      [
        part("lines", "Select the lines that break a rule.", {
          answer: [1, 3, 4, 5],
          notes: { 1: "names", 3: "names", 4: "braces", 5: "braces, one per line" },
        }),
      ],
      "Line 4 starts a loop with no braces, so it breaks the braces rule too. Name the rule set in every prompt, because the book has more than one.",
      "Evaluate",
    ),
    agreed([42], { note: "The other form uses P11: pick the version that breaks a named rule." }),
  ],
  [
    "k11",
    "Predict the output",
    "P2",
    item(
      "What does Console.WriteLine(CountPassing(new[] {60, 45, 90}, 60)) print?",
      "Enter just the output.",
      passing,
      [part("typed", "Enter the output.", { answer: "2", check: "output" })],
      "60 and 90 are at or above 60, so the method returns 2.",
      "Trace",
    ),
    agreed([11], { reuses: true }),
  ],
  [
    "k14",
    "Pick the method name",
    "P1",
    item(
      "What is the best name for this method?",
      "The method body is shown without its name.",
      passing.replace("CountPassing", "______"),
      [
        pick("Choose a name.", ["CountPassing", "SumScores", "FilterScores", "CheckPass"], 0, [
          "",
          "Sum vs. count",
          "Filter returns scores, not how many",
          "A name for a yes/no check",
        ]),
      ],
      "It returns how many scores pass, so CountPassing says what it gives back.",
      "Summarize",
    ),
    agreed([14], { reuses: true }),
  ],
  [
    "k25",
    "Resolve the name",
    "P5",
    item(
      "Click the declaration that count on line 8 refers to.",
      "Select one token.",
      passing,
      [part("token", "Select the declaration.", { answer: ["3.3"] })],
      "count is declared on line 3. Line 8 updates that same variable.",
      "Analyze",
    ),
    agreed([25], { reuses: true }),
  ],
  [
    "k27",
    "Problem shape",
    "P1",
    item(
      "How many scores are at or above the mark? What shape is this problem?",
      spec,
      passing,
      [
        pick("Choose the shape.", ["Filter then count", "Map", "Search", "Maximum"], 0, [
          "",
          "Map changes every item",
          "Search stops at the first match",
          "Maximum keeps one item",
        ]),
      ],
      "It keeps the passing scores and counts them.",
      "Analyze",
    ),
    agreed([27], { reuses: true }),
  ],
  [
    "k29",
    "Beacon",
    "P5",
    item(
      "Click the one line that gives away the counting plan.",
      "Select one line.",
      passing,
      [evidence([8], "Select the beacon line.")],
      "count++ on line 8 is the signature of a counting plan.",
      "Analyze",
    ),
    agreed([29], { reuses: true }),
  ],
  [
    "k34",
    "Change impact",
    "P1",
    item(
      "If line 6 used > instead of >=, which of these calls would return something different?",
      "The pass mark is 60.",
      passing,
      [
        pick(
          "Select all that apply.",
          [
            "CountPassing({60}, 60)",
            "CountPassing({59}, 60)",
            "CountPassing({61, 60}, 60)",
            "CountPassing({}, 60)",
          ],
          [0, 2],
          ["", "59 fails under both", "", "An empty array never reaches line 6"],
          "multi",
        ),
      ],
      "Only a score equal to 60 changes, so the calls that contain 60 differ.",
      "Analyze",
    ),
    agreed([34], { reuses: true }),
  ],
  [
    "k35",
    "Loop invariant",
    "P1",
    item(
      "Which statement is true at the top of every pass of the loop?",
      "Choose one.",
      passing,
      [
        pick(
          "Choose the invariant.",
          [
            "count is the number of passing scores in scores[0] to scores[i - 1]",
            "count equals i",
            "count is the number of passing scores in scores[0] to scores[i]",
            "count is at most scores.Length - i",
          ],
          0,
          ["", "Count vs. index", "scores[i] is not checked yet", "Wrong bound"],
        ),
      ],
      "At the top of a pass, the scores before index i have been checked and scores[i] has not.",
      "Analyze",
    ),
    agreed([35], { reuses: true }),
  ],
  [
    "k36",
    "Growth",
    "P2",
    item(
      "scores has 5 elements. If it doubles to 10, how many more times does line 6 run?",
      "Enter a whole number.",
      passing,
      [part("typed", "Enter the number.", { answer: "5" })],
      "Line 6 runs once per score, so 5 more scores means 5 more runs.",
      "Analyze",
    ),
    agreed([36], { reuses: true }),
  ],
  [
    "tournament",
    "Style tournament round",
    "P11",
    item(
      "Round 3 of 6. Both are correct. Which would you rather read?",
      "Each round changes one style choice and holds the rest still.",
      "",
      [
        part("compare", "Pick one.", {
          options: [
            "for (int i = 0; i < scores.Length; i++)\n{\n    if (scores[i] >= pass)\n    {\n        count++;\n    }\n}",
            "foreach (int s in scores)\n    if (s >= pass) count++;",
          ],
          answer: 0,
          tags: ["", ""],
          ungraded: true,
        }),
      ],
      "Picks are never graded. They choose which generated variant you read next.",
      "Style",
    ),
    {
      status: "mockup",
      kinds: [48],
      note: "The build waits on the lessons' style components and the variant generator.",
    },
  ],
  [
    "outline",
    "Program outline",
    "P9",
    item(
      "Put each method under the method that calls it.",
      "Order siblings by the order of the calls.",
      outlineCode,
      [order(["Main", "ReadScores", "CountPassing", "PrintReport", "Percent"], [0, 1, 1, 1, 2])],
      "Percent is called from PrintReport, not from Main, so it sits one level down.",
      "Analyze",
    ),
    { status: "proposed", kinds: [51], note: "Fills the Block Model's whole-program cell." },
  ],
]
export const statuses = {
  agreed: "Agreed",
  proposed: "Proposed",
  mockup: "Mockup only",
  flagged: "Flagged for review",
}
export const formats = kinds.map(([kind, name, id, example, meta]) => ({
  kind,
  name,
  id,
  example,
  ...meta,
}))
// Add part offers one starter per control. Kind configurations stay in New.
export const controls = formats.filter((f) => f.example.parts.length === 1 && !f.reuses)
// Response parts are named by control. A few starters carry a kind's name instead.
const partNames = { table: "State table", compare: "Compare programs", tests: "Test menu" }
export const title = (kind) => partNames[kind] ?? formats.find((f) => f.kind === kind)?.name
