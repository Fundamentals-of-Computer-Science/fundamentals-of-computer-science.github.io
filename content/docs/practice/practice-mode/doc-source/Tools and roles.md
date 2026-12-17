# Tools and roles

The practice site lets students pick the tools they want to practice, and it offers problems where those tools have real work to do. This tab is what it reads to decide that. A problem needs a set of roles, a tool can fill some roles, and a problem fits a tool when the tool can fill one of the roles the problem needs.

## Roles

| Role | Key | What the solution has to do |
| --- | --- | --- |
| Repeat | repeat | Do the same step many times |
| Choose | choose | Take one path or another depending on a value |
| Many values | many | Keep a sequence of values: an array, a list or a string |
| Digits | digits | Take a number apart into digits, or build one from them |
| Console input and output | console | Read what the user types, or print to the screen |
| Objects | objects | Define a type with its own fields and methods |
| Behavior | behavior | Pass a computation around as a value |

## Tools

| Tool | Key | Roles | How it fills them |
| --- | --- | --- | --- |
| if / else | if | choose | The usual way to choose |
| switch | switch | choose | One case per value, or a switch expression |
| ?: | ternary | choose | Chooses between two values inside an expression |
| && and \|\| | logic | choose | Short-circuiting skips the right side, so a condition can guard a step |
| for | for | repeat, choose | A loop that runs at most once acts as an if |
| while | while | repeat, choose | `while (c) { ...; break; }` acts as an if |
| do-while | dowhile | repeat | Runs the body before the first check |
| foreach | foreach | repeat | Walks every value, with no index |
| Recursion | recursion | repeat | A method that calls itself; its base case still needs a way to choose |
| Map | map | repeat | One result per value |
| Filter | filter | repeat, choose | Keeps the values that pass a test |
| Fold | fold | repeat | Combines every value into one result |
| Lambdas | lambda | behavior | A function written where it's used |
| Arrays | array | many | Fixed size, indexed |
| Linked lists | list | many | Nodes walked from the head |
| Strings | string | many, digits | `n.ToString()` turns a number into its digits as characters |
| % and / | divmod | digits | `n % 10` is the last digit, and `n / 10` drops it |
| Console input and output | console | console | `Console.ReadLine` and `Console.WriteLine` |
| Classes and structs | class | objects | Fields, constructors, properties and methods |

## Plans

Each plan's needs, written as roles joined with &. Every problem on a plan needs what the plan needs. A composite needs everything its plans need.

| Plan | Needs |
| --- | --- |
| 1.0 | choose |
| 1.1 | none |
| 1.2a | choose |
| 1.2b | choose |
| 1.3a | repeat |
| 1.3b | repeat & choose |
| 1.3c | repeat & choose |
| 1.4a | repeat & digits |
| 1.4b | digits |
| 1.5 | repeat |
| 1.6 | repeat & choose |
| 2.1 | repeat & many |
| 2.2 | repeat & choose & many |
| 2.3 | repeat & choose & many |
| 2.4 | repeat & choose & many |
| 2.5 | repeat & choose & many |
| 2.6 | repeat & choose & many |
| 2.7 | repeat & many |
| 3.1 | repeat & many |
| 3.2 | repeat & many |
| 3.3 | repeat & many |
| 3.4 | repeat & many |
| 4.1 | repeat & choose & many |
| 4.2 | repeat & many |
| 4.3 | repeat & choose & many |
| 4.4 | repeat & choose & many |
| 4.5 | repeat & choose & many |
| 5.1 | repeat & many |
| 5.2 | repeat & choose & many |
| 5.3 | repeat & choose & many |
| 5.4 | repeat & many |
| 5.5 | repeat & many |
| 6.1 | repeat & many |
| 6.2 | repeat & choose & many |
| 6.3 | repeat & choose & many |
| 6.4 | repeat & choose & many |
| 7.1 | repeat & many |
| 7.2 | repeat & choose & many |
| 7.3 | repeat & many |
| 8.1 | repeat & many |
| 8.2 | repeat & many |
| 8.3 | repeat & choose & many |
| 9.1 | repeat & choose & many |
| 9.2 | repeat & choose & many |
| 9.3 | repeat & many |
| 10.1 | objects |
| 10.2 | objects & choose |
| 10.3 | objects & repeat & many |
| 10.4 | objects & repeat & many |
| 11.1 | many |
| 11.2 | repeat & many |
| 12.1 | repeat & many |
| 12.2 | repeat & choose & many |
| 13.1 | console |
| 13.2 | console & repeat & choose |
| 13.3 | console & repeat |
| 13.4 | console & repeat & choose |
| 13.5 | console & repeat |
| 14.1 | objects & choose |
| 14.2 | objects |
| 14.3 | objects & choose |
| 14.4 | objects & choose |
| 14.5 | objects |
| 14.6 | objects |
| 15.1 | repeat & many |
| 15.2 | repeat & choose & many |
| 15.3 | repeat & choose & many |
| 15.4 | repeat & many |
| 15.5 | objects & many |
| 15.6 | repeat & many |
| 15.7 | repeat & many |
| 16.1 | repeat & choose |
| 16.2 | repeat |
| 17.1 | behavior & repeat & many |
| 17.2 | behavior & repeat & many |
| 17.3 | behavior & repeat & many |
| 17.4 | behavior & repeat & choose & many |
| 17.5 | behavior & repeat & many |
| 17.6 | objects |
| 17.7 | objects |

## Problems that differ from their plan

A problem can override its plan's needs with a line in its instructor note, `Needs: repeat & choose & many`. Use it when a problem needs a role its plan doesn't, like a count that only counts some values.

A problem's Restriction line also pins tools. The site reads the part before any "not", "no" or "don't": "use recursion" pins recursion, "use a `foreach` loop" pins foreach, "use a loop" accepts any loop, and "use `Filter` and `Map`" pins both. A pinned problem is offered only to students who picked a pinned tool, or no tools at all.
