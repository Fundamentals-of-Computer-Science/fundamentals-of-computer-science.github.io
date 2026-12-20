# Practice Mode problem bank

The student page is at `/beta/practice/`. It loads its bank, taxonomy, and tool
metadata from `content/beta/practice/data/`. This directory holds the authoring
sources, generator, and problem ID lock.

## Updating the bank

Keep [contracts.json](contracts.json) alongside the notes. It owns held-back cases, tool constraints, structural checks and dependencies. Legacy note labels flag missing checks. Expand any referenced exercise in the independent prompt. Use `--contracts` for a different contract file. For a deliberate removal, remove the contract and incoming references, inspect the bank diff and pass `--allow-removals` to reserve its slot.

The authoring document is *Spec-Given Method Problems: A Tree of Solution
Shapes*. The supplied [Markdown snapshot](doc-source/) includes the rewritten
problem tabs, restriction variants, and the tools and roles tables. The
snapshot was reconstructed for the handoff. Check the generated diff when
adopting a fresh export from the authoring document.

Export the rewritten tabs, Restriction variants, and Tools and roles into
`doc-source/`. Start each problem with `### <id> <Name>`. Put the example
calls and expected results in the final code block. Use `latex` fences for
math and instructor note blockquotes for explanatory notes or role
overrides. Keep restriction variants in their table so the sync script can
build each one from its original.

From the repository root, regenerate the student data with:

```sh
python3 content/docs/practice/practice-mode/sync_bank.py \
  content/docs/practice/practice-mode/doc-source content/beta/practice/data
```

For each problem with a single target method, check the C# header in
`signatures.json`. The sync script leaves these headers in place. Add a version
entry when its header differs from the original. Run the interaction and
compatibility checks with `node content/docs/practice/practice-mode/practice.test.cjs`.

Review the changes to the problem data, tool metadata, and
[problem ID lock](bank-ids.json). Problem, plan, tool, and course-section
positions are part of the saved progress or shared-set formats. Add entries at
the end of these lists.

The [schema](SCHEMA.md) describes the JSON fields and how tool filters handle
required tools. Practice Mode uses the supplied position-based `FC1.` progress
and `#set=` preset formats. Progress is saved in the browser after finishing a
set. A shared set link carries the picker settings.

## Preview

Run `npm run preview:live` from the repository root and use **Switch to Practice
Mode** on either homepage. The standalone page also works through a static
server rooted at `content/`. Review links work on the Quartz build, where the
Primary book’s Markdown pages are emitted as HTML.

The plan-to-section mapping in `taxonomy.json` is provisional. The review links
go to the Primary book. Students work in their own C# editor and compare
results with the supplied examples and extra cases.
