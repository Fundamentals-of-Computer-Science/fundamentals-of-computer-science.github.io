---
title: Tools problems and examples in the beta book
draft: true
---

# Tools problems and examples in the beta book

Exploration dated 3 November 2026. This proposes a small authoring and navigation experiment; it does not approve a curriculum reorganization or change the beta release.

Obsidian Bases is worth trying as an instructor interface over linked Markdown records. The stronger investment is a reusable catalog of tools, problem families, and worked solutions that remains useful with or without Obsidian. Start by indexing existing examples and making them directly addressable. Extract shared example content only when there is a second real place that needs to render it.

The format investigation is in [Obsidian Bases technical research](obsidian-bases-technical-research.md). The recommendations below come from a learner/instructor scenario review and source inspection, not observed student testing.

## What the current book already provides

- The [Tool Map](../../../beta/Funcs/lesson-book/lesson-book.jsx) derives labels from manifest tools, chapter-overview concepts, or chapter-example tags. It removes the `Console.` prefix and treats the first occurrence of a label as its introduction. This supports navigation by lesson, but does not express applicability, explanation quality, or a particular worked solution.
- The [fixture adapter](../../../beta/Funcs/lesson-book/fixture-adapter.js) and existing lesson renderers already preserve programs, traces, memory, goals, and explanation. An example library should reuse that work.
- The lesson shell initializes its page from local progress. Its current initialization does not resolve an example or activity from the URL. A link to a lesson can therefore restore Quiz or Exercises rather than open Example.
- Backlog doc-1 and doc-2 through doc-6 already inventory examples with IDs, source locations, student tasks, givens, and prerequisites. Doc-14 through doc-19 inventory concepts and instructional roles. These are discovery aids over the canonical book, not an automatically publishable registry of beta examples.
- [The lesson proposal](README.md) already distinguishes problem families, approaches, tools, supplied code, prerequisites, and independent construction. Its IDs are proposal references rather than production lesson routes.
- The [release manifest](../../../beta/Funcs/beta-release-manifest.json) currently releases Chapter 0 and marks Chapter 1 onward Coming soon. A useful private trial can include draft examples; a public catalog must respect the same release decisions as the book.

## What Bases would contribute

In Obsidian, the records live in Markdown files and their properties. A `.base` file defines views, filters, formulas, and presentation. It is therefore an authoring view over the catalog rather than the catalog itself. [Obsidian introduction](https://help.obsidian.md/bases)

Link-valued properties and lists support records connected to several tools. Contextual filters can show records related to the containing tool or problem note. A simple authoring view could list a tool's examples with their problem, lesson, and instructional role. [Bases syntax](https://help.obsidian.md/bases/syntax)

Prefer flat link properties and short fields. Obsidian's property editor does not support nested properties, and property values are unsuitable for substantial formatted explanations. Put the reason an approach fits, its limits, and teaching notes in the note body. [Properties](https://help.obsidian.md/properties)

My recommended division of responsibility is:

1. Markdown notes own catalog metadata and explanatory reference prose.
2. `.base` files provide optional instructor views of those notes.
3. Existing fixtures continue to own executable teaching examples initially.
4. A small build step validates references and emits the public catalog and reverse indexes.
5. The static book renders those indexes and uses its existing example components.

The book need not interpret the Bases formula language. A change to an instructor's table layout need not change the student's interface. This deliberately gives up identical Bases rendering on the website in exchange for a smaller integration surface.

## Model the reason a tool helps

“This lesson mentions `while`” and “this solution uses repeated accumulation to compute a total” are different claims. The latter helps a learner select an approach. Merely linking every syntax token to every problem in a lesson would swamp that distinction.

Use four practical categories at first:

| Record | What it explains | Example |
| --- | --- | --- |
| Tool | An operation or construct the learner can use | `if / else`, `Fold`, `Console.ReadLine` |
| Problem family | A recognizable result the learner wants | Choose one response; compute a summary across values |
| Worked solution | One concrete problem contract and one approach, with its code and explanation | Respond to a readiness answer by comparing input and choosing a branch |
| Lesson placement | Where and how the solution is taught | Opening walkthrough in Simple Decisions from Input |

Existing lessons can supply placement metadata; there need not be a separate note for every placement in the first trial. Concepts such as aliasing can remain named explanatory links rather than forcing them into the tool category. Only make approaches separate records when several examples need a shared explanation of the procedure.

A worked solution should record its principal problem family, primary tools, supporting tools, source reference, and teaching location. Describe the input/result contract and relevant limits in prose. For the readiness example, `if / else` is central to choosing an output; `ReadLine` supplies input and `WriteLine` displays it. They should not all appear as interchangeable solutions to “choose a response.”

Maintain each relationship in one place. The solution names the tools it uses; the tool's example list is computed. Do not maintain matching lists manually on both notes. Likewise, two solutions to the same problem should be separate variants with their own tools and conditions. Unioning their tools into one list would lose which tools work together and which are alternatives.

The canonical Chapter 3 material already supplies a useful comparison: [Sum and Fold](../../../ch3/ch3-4.md). One solution constructs a traversal and accumulator; another calls an available `Fold` with an initial value and combiner. Both can compute a sum, but they impose different prerequisites and demonstrate different student work. They are good private modeling cases, not released beta examples.

Start with “Demonstrated uses” on tool pages. A collection of examples establishes those uses, not an exhaustive set of all valid uses. If the book later needs a general applicability claim independent of any example, add a small application note linking the tool, family, conditions, and supporting examples. This avoids adding an extra relationship record to every trivial association from the beginning.

Do not equate these four statuses:

- A tool occurs in supplied code.
- A lesson explains the tool.
- A student is asked to construct a solution using the tool.
- A student has demonstrated that ability.

The catalog can author the first three. The current progress flag does not establish the fourth. Teaching roles belong to occurrences, because the same example can be demonstrated in one lesson and used for recall in another.

## What learners and instructors could do

| Scenario | Learner benefit | Instructor benefit | Weight and caveat |
| --- | --- | --- | --- |
| Open examples from a tool or problem | Recover a relevant example without remembering its chapter | Give a precise review link | High value; moderate work for IDs, lookup, routing, and accessible results |
| See two approaches to the same problem | Compare what changes and why one fits | Discuss alternatives without rewriting the problem | Moderate authoring effort; compare contracts, not merely similar titles |
| Browse examples available through a selected lesson | Avoid examples whose tools have not been introduced | Prepare a review using the course's actual scope | Moderate; an explicit lesson cutoff is simpler than inferred mastery |
| See what to review first | Repair one missing prerequisite at the point of need | Find dependency gaps when reordering lessons | Moderate; curate direct prerequisites instead of assuming every earlier lesson is required |
| Find independent practice related to a walkthrough | Move from studying a solution to producing one | Spot families with demonstrations but no construction task | Moderate; keep hints and solutions behind deliberate reveals |
| Follow a procedure across representations | Relate a numeric accumulation to arrays and linked lists | Make transfer and differences explicit | High teaching value, substantial editorial work; common syntax alone is insufficient |
| Inspect catalog gaps | Indirect benefit from clearer coverage | Find tools lacking examples, stale links, and unsupported applicability claims | Low marginal engineering cost once structured records exist |
| Save examples for later review | Build a personal reference list | No direct analytics required | Low/moderate; optional local bookmarks, with no implied cross-device sync |

For students, offer two obvious entry points: **I have a problem to solve** and **I want to review a tool**. Each should lead to a short explanation and a small set of examples. Keep the chapter sequence available as the teaching path. A large tool-by-lesson matrix can remain an overview, but it is a poor place to put conditions, alternatives, prerequisites, and code.

Let a learner choose “through this lesson,” defaulting to the current context, with an option to browse all released material. Keep this separate from public release eligibility and from mastery. Local completion can be a convenience cue, but cannot determine whether the learner understands the prerequisites.

An instructor's useful overview is different: “Where do we first explain this?”, “Where do students use it unaided?”, “Which examples depend on the lesson I am moving?”, and “Do all these examples merely vary the story?” Those views can be implemented over the same records without appearing in the student interface.

## Central examples without an immediate migration

There are three levels of centralization, with substantially different costs.

**Central discovery:** A record points to a fixture and an authored example within it. Tool and problem pages link straight there. The program still has one source. This captures much of the navigation benefit with little content migration.

**Central rendering:** A standalone reference view resolves that same fixture content and renders it with the shared components. Include the task, assumptions, supplied tools, input, expected behavior, and a link back to its teaching context. A bare snippet can lose the very conditions that made it a useful example. Reference viewing should not silently advance lesson progress or overwrite the student's current activity.

**Central source:** Reusable example bundles own code, traces, memory, checked outcomes, and core explanations. Lessons refer to them and add local framing. This reduces duplication when real reuse exists, but requires refactoring fixtures, preserving IDs and progress, validating dependency loading, and handling variants. Keep materially different inputs or contracts as named variants rather than adding many conditional options to one universal example.

The second and third levels should remain separable. A reference page can initially adapt the existing fixture without relocating its content. Extracting all examples first would spend the most effort before establishing whether students use the library.

## Engineering and upkeep

These are relative estimates from source inspection, not delivery commitments.

| Option | Initial engineering | Ongoing author work | Assessment |
| --- | --- | --- | --- |
| Keep current lesson labels | Low | Low, but semantics remain weak | Insufficient for the proposed use cases |
| Markdown catalog and instructor Bases views | Low to moderate | One small record per indexed solution; curate labels and limits | Best authoring experiment |
| Generated catalog, reverse links, and precise lesson destinations | Moderate | Update metadata when an example changes | Best first student feature |
| Standalone example viewer using existing fixtures | Moderate to high | Check that examples make sense outside their lesson | Add after navigation proves useful |
| Extract all examples into reusable bundles | High | Shared changes require review across placements | Incremental extraction only |
| Interpret arbitrary `.base` files in the custom beta shell | High | Track query/view compatibility | Avoid unless identical rendering becomes a requirement |
| Adaptive recommendations or instructor progress dashboards | High | Data interpretation, persistence, and support obligations | Outside this exploration's useful first scope |

The hidden expense is editorial: deciding whether a tool is central or incidental, writing the conditions under which an approach fits, and distinguishing independent work from a supplied demonstration. Bases makes those decisions easier to inspect; it cannot make them automatically.

Useful validation would check unique IDs, resolved links, existing fixture/example targets, missing problem/tool references, and public destinations allowed by the release manifest. A generated public index must omit unreleased or instructor-only payloads, not merely hide their links in the interface. Keep metadata sources repository-only and publish an intentional projection.

Do not copy all current labels blindly into permanent identifiers. For example, normalizing `Console.WriteLine` for display is reasonable, but collapsing different types' `Length` properties into one identity may erase a teaching distinction. Stable IDs, display names, and aliases serve different purposes.

## A bounded experiment and a stopping rule

Trial a handful of existing examples: the readiness decision, its equivalent forms, a case where one tool supports several problem families, and the Chapter 3 Sum/Fold alternative. This is enough to exercise both navigation directions, supporting versus primary tools, and construction versus supplied-tool use. Keep draft cases private.

First make the notes and two instructor views: examples for a tool, and solutions for a problem family. Then test whether editing a single relationship makes both views correct. A small static index and exact example destination are the next experiment; a full example extraction is not required.

Evaluate with concrete tasks:

1. A learner who remembers the problem but not its chapter finds the matching example.
2. A learner opening a tool can explain why the listed examples use it, and can distinguish an alternative from a supporting operation.
3. An instructor adds or revises an example without synchronizing several manual lists.
4. Moving or renaming a lesson does not break the example identity; a stale target is caught before publishing.
5. Opening a reference example preserves lesson work, and the catalog obeys release eligibility.

Compare task completion and author effort with the current Contents workflow. If most entries merely repeat lesson labels, or relationship maintenance takes longer than the navigation it saves, stop expanding the catalog. If the catalog is useful but Bases is awkward, retain the Markdown records and change the editing interface. If direct links solve the main need, stop there before extracting shared content.

The first useful outcome is a trustworthy path from problem or tool to a relevant example. Everything beyond that should earn its complexity through a demonstrated authoring or learning need.
