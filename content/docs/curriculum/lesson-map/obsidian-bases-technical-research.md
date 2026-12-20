---
title: Obsidian Bases as a backing for the beta reference library
draft: true
---

# Obsidian Bases as a backing for the beta reference library

Research snapshot: 3 November 2026. Exploratory findings, not an approved migration. No book content, runtime, dependencies, or release settings were changed. The examples below are proposed data and documented syntax; they were not executed in Obsidian or Quartz.

The useful fit is **Markdown records with structured properties, browsed through Bases during authoring**. A `.base` file supplies views over those records; it does not contain the records themselves. The student site can use the same records without making its renderer implement all of Bases. [Obsidian introduction](https://obsidian.md/help/bases)

## What the format provides

- A `.base` is YAML describing filters, formulas, property display settings, summaries, and views. Rows correspond to vault files. Note properties come from Markdown frontmatter. Link-valued list properties support queries such as finding examples whose tools include a given tool. Filters run against files rather than SQL-style source tables. [Bases syntax](https://obsidian.md/help/bases/syntax)
- Frontmatter supports scalar and list properties, including quoted wikilinks. Obsidian's property editor does not support nested properties or Markdown formatting within values. Keep explanatory prose in the note body; do not hide rich teaching material in nested frontmatter objects. Property types are shared by property name across the vault. [Properties](https://obsidian.md/help/properties)
- A base can be embedded using `![[Examples.base]]`, select a named view with `![[Examples.base#By tool]]`, or live inside a `base` code block. [Create a base](https://obsidian.md/help/bases/create-base)
- Functions include list filtering/mapping, link resolution through `asFile()`, and file-property inspection. These permit related-note lookups. They do not remove the need to decide which records and relationships mean what. [Functions](https://obsidian.md/help/bases/functions)

Engineering interpretation: this is adequate for a small catalog with explicit relationships. Treat it as file-backed structured content, not as a relational database that enforces keys, types, foreign references, or reciprocal relationships for the project. A validator remains project code.

## A concrete shape to try

An example note could contain the following frontmatter. Names and paths are illustrative, not existing migrated records.

```yaml
---
id: example-select-passing-scores-filter
kind: example
title: Select passing scores with Filter
problem: "[[Problems/Select matching values]]"
tools:
  - "[[Tools/Filter]]"
requires:
  - "[[Concepts/Predicate]]"
mode: worked
source_lesson: "[[Lessons/Array behavior calls]]"
---
```

Initially the body would describe the problem contract, assumptions, and connection back to the lesson, with a verified pointer to the existing fixture's code and reasoning. If examples are later extracted into shared source, that source can own the code and reasoning instead; do not copy them into a second editable home. A different solution to the same problem gets a separate example/solution record. This prevents a shared list of tools from implying that each tool independently solves the entire problem.

An `Examples-for-this-tool.base` file embedded in a tool note could use:

```yaml
filters:
  and:
    - 'note.kind == "example"'
    - 'list(note.tools).contains(this)'
views:
  - type: table
    name: Examples for this tool
    order:
      - file.name
      - note.problem
      - note.mode
      - note.source_lesson
```

Here `this` refers to the containing note when embedded. Opened by itself, it refers to the base file; consequently this contextual view belongs inside a tool note. Link values can be compared with files, including through list membership. [Bases syntax](https://obsidian.md/help/bases/syntax)

For a problem page, a corresponding filter is `note.problem == this`. Store example-to-tool and example-to-problem relations once, then derive reverse listings. Do not manually maintain an example list on every tool and a tool list on every example.

Applicability needs more care than membership. “Filter can select matching values” may depend on whether Filter is supplied, what result shape is required, and whether an exercise asks students to build the traversal. A relation with its own conditions, role, and supporting examples can become a small Markdown application note. Avoid inventing this extra record type for every incidental syntax feature; introduce it when the conditions cannot be stated accurately on the tool or example alone.

## Publication is a separate choice

The installed project is Quartz **4.4.0**, confirmed in `/Users/markholcomb/classes/FunCS/package.json`. A search of the installed Quartz source/configuration found no `BasesPage`, `bases-page`, or `.base` integration. This is a local inspection result, not a claim about all Quartz versions.

Current upstream **Quartz v5 does support Bases**, through its `BasesPage` plugin. Therefore “Quartz cannot render Bases” would be inaccurate. [Quartz Bases documentation](https://github.com/jackyzha0/quartz/blob/v5/docs/features/Bases.md)

The plugin describes build-time HTML output, multiple views, filtering, formulas, links, sorting, and grouping. Its expression engine is a separate implementation. A migration would need tests for the exact expressions and link conventions selected here; documented support is not proof that every Obsidian behavior matches. [BasesPage plugin](https://github.com/quartz-community/bases-page)

The active beta prototype is browser-loaded HTML/JSX rather than a Quartz Markdown page renderer. Upgrading Quartz alone would not connect its interactive lessons to these records. That integration still needs generated data, resolved links, and deliberate example rendering.

Obsidian provides copy/CSV export for a view. Its CLI also provides `base:query` with JSON, CSV, TSV, Markdown, or path output, but requires the desktop app to run. Export is useful for evaluation; making the release build depend on an open desktop app would add avoidable fragility. [Views](https://obsidian.md/help/bases/views), [CLI](https://obsidian.md/help/cli)

Obsidian's own roadmap currently lists Bases support for Publish as planned. Obsidian Publish is therefore not an assumed shortcut for this GitHub Pages project. [Obsidian roadmap](https://obsidian.md/roadmap/)

## Engineering choices

These relative costs are estimates based on the inspected architecture, not implementation measurements.

| Choice | Initial work | Recurring responsibility | Assessment |
| --- | --- | --- | --- |
| Small authoring catalog in Markdown plus Bases, linking to existing examples | Low | Accurate metadata and working lesson anchors | Best reversible first experiment |
| Generate a compact JSON index from those notes for the existing beta | Moderate | Schema validation, link resolution, deterministic generation, browser navigation | Useful if the authoring experiment proves retrieval value |
| Extract shared example bodies/code from lessons into reusable source | Moderate to high | Context-preserving rendering, code checks, fixture migration, stable IDs | Pilot one example before broad extraction |
| Migrate Quartz and use its Bases renderer | High for this feature alone | General migration/regression work plus expression compatibility | Revisit if a broader Quartz upgrade is already justified |
| Implement the full Bases expression/view system in the beta | High | Compatibility with an evolving external format | Poor fit for the narrow reference-library need |

The recommended build path would parse the project's own frontmatter schema and emit its own small index. It would not evaluate arbitrary `.base` expressions. Bases would remain an optional authoring interface to the same records. Keep one authority for each datum: if JSX fixtures continue owning example content, the catalog initially owns only identity, relationships, and a verified target. Later extraction should replace that ownership deliberately rather than introducing editable duplicates.

Before adoption, test a tiny catalog through both interfaces: a tool with several applications, a problem with two approaches, a supplied-tool example, and a construction exercise. Check edits, renames, missing links, contextual queries, and whether a student lands on a complete intelligible example. If metadata upkeep takes longer than the retrieval saves, keep stable example links and a simple index without making Bases part of the workflow.
