// Hand-checked examples. The verification harness compiles only these trusted fixtures.
const step = (id, goal, before, after, code) => ({ id, goal, before, after, code })
const fixture = (input, expected, held = false, effect = "") => ({ input, expected, held, effect })
const examples = [
  {
    id: "passing",
    title: "CountPassing",
    target: "Conditional counting",
    plan: "2.1",
    spec: "Count the scores greater than or equal to pass. Leave the array unchanged.",
    signature: "static int CountPassing(int[] scores, int pass)",
    cases: [
      fixture("new[] {60, 45, 90}, 60", "2"),
      fixture("new int[] {}, 60", "0"),
      fixture("new[] {60}, 60", "1", true),
    ],
    solutions: [
      {
        id: "indexed",
        name: "Index loop",
        steps: [
          step("init", "Start the count.", "Not yet declared", "count = 0", "int count = 0;"),
          step(
            "visit",
            "Count passing scores.",
            "count = 0",
            "count = 2",
            "for (int i = 0; i < scores.Length; i++)\n    if (scores[i] >= pass) count++;",
          ),
          step("return", "Report the count.", "count = 2", "Return 2", "return count;"),
        ],
        events: [
          [3, "start", "0"],
          [5, "i = 0", "1"],
          [5, "i = 1", "1"],
          [5, "i = 2", "2"],
        ],
        binding: "count",
      },
      {
        id: "each",
        name: "For each score",
        steps: [
          step("init", "Start the count.", "Not yet declared", "count = 0", "int count = 0;"),
          step(
            "visit",
            "Count passing scores.",
            "count = 0",
            "count = 2",
            "foreach (int score in scores)\n    if (score >= pass) count++;",
          ),
          step("return", "Report the count.", "count = 2", "Return 2", "return count;"),
        ],
        events: [
          [3, "start", "0"],
          [5, "score = 60", "1"],
          [5, "score = 45", "1"],
          [5, "score = 90", "2"],
        ],
        binding: "count",
      },
    ],
  },
  {
    id: "doubled",
    title: "Doubled",
    target: "Copy versus mutation",
    plan: "3.1",
    spec: "Return a new array with each integer doubled. Leave the input unchanged. Assume every product fits in int.",
    signature: "static int[] Doubled(int[] values)",
    cases: [
      fixture("new[] {1, -2, 3}", "[2, -4, 6]", false, "Input stays [1, -2, 3]."),
      fixture("new[] {1}", "[2]"),
      fixture("new int[] {}", "[]", true, "Result is a different array even when empty."),
      fixture("new[] {0, 4}", "[0, 8]", true, "Input stays [0, 4]."),
    ],
    solutions: [
      {
        id: "copy",
        name: "Build a new array",
        binding: "result",
        steps: [
          step(
            "allocate",
            "Allocate a separate result.",
            "Not yet declared",
            "[0, 0, 0]",
            "int[] result = new int[values.Length];",
          ),
          step(
            "write",
            "Double each element.",
            "[0, 0, 0]",
            "[2, -4, 6]",
            "for (int i = 0; i < values.Length; i++)\n    result[i] = 2 * values[i];",
          ),
          step(
            "return",
            "Return the new array.",
            "[2, -4, 6]",
            "Input unchanged",
            "return result;",
          ),
        ],
        events: [
          [3, "allocate", "[0, 0, 0]"],
          [5, "i = 0", "[2, 0, 0]"],
          [5, "i = 1", "[2, -4, 0]"],
          [5, "i = 2", "[2, -4, 6]"],
        ],
      },
    ],
  },
  {
    id: "prime",
    title: "IsPrime",
    target: "Early return",
    plan: "1.3b",
    spec: "Return true exactly when n is greater than 1 and has no divisor from 2 through n − 1.",
    signature: "static bool IsPrime(int n)",
    cases: [
      fixture("9", "false"),
      fixture("5", "true"),
      fixture("1", "false", true),
      fixture("2", "true", true),
    ],
    solutions: [
      {
        id: "scan",
        name: "Stop at a divisor",
        binding: "d",
        steps: [
          step(
            "boundary",
            "Exclude values below 2.",
            "n = 9",
            "Continue",
            "if (n < 2) return false;",
          ),
          step(
            "search",
            "Look for a divisor.",
            "d not yet declared",
            "Return false at d = 3",
            "for (int d = 2; d < n; d++)\n    if (n % d == 0) return false;",
          ),
          step(
            "success",
            "Accept if no divisor was found.",
            "Not reached",
            "Not reached",
            "return true;",
          ),
        ],
        events: [
          [3, "guard", "Not yet declared"],
          [4, "first divisor", "2"],
          [4, "next divisor", "3"],
        ],
      },
    ],
  },
  {
    id: "nodes",
    title: "Length",
    target: "Recursive calls",
    plan: "15.1",
    spec: "Count the nodes in a finite, acyclic linked list. An empty list has length zero. Leave every link unchanged.",
    setup: "record Node(int Value, Node? Next);",
    signature: "static int Length(Node? node)",
    cases: [
      fixture("new Node(8, new Node(5, null))", "2"),
      fixture("null", "0"),
      fixture("new Node(4, null)", "1", true),
    ],
    solutions: [
      {
        id: "recursive",
        name: "Recursive traversal",
        binding: "return value",
        steps: [
          step(
            "base",
            "Stop at an empty list.",
            "node is null",
            "Return 0",
            "if (node is null) return 0;",
          ),
          step(
            "recurse",
            "Count this node and the rest.",
            "Tail has length 1",
            "Return 2",
            "return 1 + Length(node.Next);",
          ),
        ],
        events: [
          [3, "frame 3 · null", "0"],
          [4, "frame 2 · node 5", "1"],
          [4, "frame 1 · node 8", "2"],
        ],
      },
    ],
  },
]
export const pilots = examples.map((p) => ({
  ...p,
  cases: p.cases.map((c, i) => ({ ...c, id: p.id + "-case-" + i })),
  solutions: p.solutions.map((s) => ({
    ...s,
    events: s.events.map(([line, context, value], i) => ({
      id: s.id + "-evt-" + i,
      line,
      context,
      value,
    })),
  })),
}))
