# Data files

Edit the authoring document, export its tabs, and run [the sync script](sync_bank.py) to update the problem and tool data. Maintain the taxonomy as the book mapping evolves.

| File | What it is |
|---|---|
| `problems.json` | The problem bank with named fields. Use this one. |
| `bank-ids.json` | Problem ids in their fixed order. Append-only (see below). |
| `tools.json` | Roles, tools and which roles each tool fills. From the doc's "Tools and roles" tab. |
| `taxonomy.json` | Trunks, branches, plans (leaves), book sections, chapters, C# reference links. |

## problems.json

An array of 321 entries. Position matters: `index` equals the entry's position, and progress codes refer to problems by that number.

```jsonc
{
  "index": 300,                 // position in the array; never changes for a given id
  "id": "15.7-A/loop",          // unique. Leaf problems: "<plan>-<letter>". Composites: "K1", "C4", "P2"...
                                // Restriction variants add "/<tag>" to their original's id.
  "base": "15.7-A",             // id without the variant tag. Never put two problems with the same base in one set.
  "variant": "a loop",          // human label of the restriction, or null for originals
  "isVariant": true,
  "kind": "leaf",               // "leaf" (one plan) or "composite" (combines several plans; harder)
  "where": "Variant 15.7-A/loop",  // display label used by the prototype
  "name": "CountGreaterThan",   // method name, also the problem title
  "statement": [                // what the student sees, in order
    { "kind": "p",    "text": "Add a method `CountGreaterThan` ..." },   // paragraph; backticks mark inline code
    { "kind": "li",   "text": "..." },                                   // bullet item (consecutive li form one list)
    { "kind": "code", "text": "class Item { ... }" },                    // code block given to the student
    { "kind": "math", "text": "f(n) = \\begin{cases} ... \\end{cases}" } // LaTeX, used for piecewise recurrences
  ],
  "examples": "[5, 12, 3, 8].CountGreaterThan(7);  // returns 2\n...",  // C# calls with expected results, one string
  "plans": ["15.7"],            // leaf codes from taxonomy.json. First is the main plan.
  "needs": ["repeat"],          // roles from tools.json the solution must fill
  "refs": [],                   // keys into taxonomy.json csharpRefs (Microsoft Learn links)
  "extraChecks": "...",         // hidden test shown only after the student says "Got it", or null
  "pins": [["for", "while", "dowhile", "foreach"]]   // tool requirements, see below
}
```

A removed problem stays in the array as `{ "index": n, "removed": true }` so later positions don't shift. There are none right now.

### pins and tool matching

`pins` is a list of groups. Each group is a list of tool keys, and the problem requires at least one tool from every group (an AND of ORs). Pins come from the problem's `Restriction:` line: "use recursion" pins `[["recursion"]]`, "use a loop" pins any loop, and so on. Most originals have no pins.

When a student picks tools to practice, a problem is offered only if both hold:

1. every pin group contains at least one picked tool, and
2. at least one picked tool fills a role in the problem's `needs`.

With no tools picked, every problem qualifies. Rule 2 is what keeps "practice switch" from offering problems where `switch` would be decoration: the tool has to fill a role the solution actually needs.

## tools.json

```jsonc
{
  "roles": [["repeat", "Repeat", "Do the same step many times"], ...],   // [key, label, description]
  "tools": [["if", "if / else", ["choose"], "The usual way to choose"], ...]  // [key, label, roles it can fill, note]
}
```

The order of `tools` is append-only, because share links store picked tools as a bitset in that order.

## taxonomy.json

- `trunks`: 7 top-level groups by what goes into the method (one value, one array, several arrays, text, objects, programs, methods as values), each with a colour. The prototype colours ghosts and rows with these.
- `branches`: 17 kinds of problem. Each has `num`, `trunk` (index), `name`, `signature` (a shape hint like `[a b c] → x`), `firstSection`, and `leaves`.
- `leaves`: the plans (solution shapes) a problem's `plans` field refers to, e.g. `2.2` "Select-best". Each leaf has a `section`, the book section where it's taught.
- `leafOrder`: leaf codes in the order share links and progress codes use. Append-only.
- `sections`, `chapters`: book structure and lesson URLs.
- `csharpRefs`: reference links for the `refs` field.
- `reviewIntervalsDays`: `[0, 1, 3, 7, 14, 30]`, days before a plan in each review box comes due.

Review links resolve to Primary book sections. Plan-to-section assignments are provisional. The review links and “Class is through” selector both read this mapping.

## bank-ids.json and why order is fixed

Progress codes and share links store numbers, not ids: problem positions, leaf positions in `leafOrder`, and tool positions in `tools`. Reordering any of those lists would make saved codes point at the wrong things. The sync script enforces this for problems and tools. Keep the existing entries of `leafOrder` and `sections` in order when editing the taxonomy.
