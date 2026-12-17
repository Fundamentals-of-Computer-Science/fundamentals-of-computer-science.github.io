---
title: Course catalog
draft: true
---

# Course catalog

The source of truth for the course plan: one Markdown note per record, named by its full name, with its fields in YAML front matter. The record types and their fields are in the [lesson authoring framework](../curriculum/lesson-authoring/README.md#the-course-database). The Quartz build leaves this folder out.

- `lessons/`, `objectives/`, `problem-kinds/` are kept by hand. The [Keep a result pilot](../curriculum/lesson-authoring/keep-a-result.md) uses one Studio lesson (AGG, *Which value survives the scan?*) for all three acts. The `graph_id` field links its objective notes to the course graph. The spec maps external prerequisite names while the rest of the catalog is being migrated. The 51 problem-kinds come from the [problem-kinds list](../question-design/01-problem-kinds-and-primitives.md).
- `items/` is written by the question Studio publisher: one note per reviewed question, marked `generated_by: studio`. Notes without that marker are never overwritten.

After editing lessons, objectives or problem-kinds, copy their IDs into Studio:

```sh
node mockups/questions/course-sync.mjs
```

Publishing a Studio draft checks its lesson, objective and problem-kind IDs against this folder and writes the item notes:

```sh
node mockups/questions/publish.mjs FunCS-draft.json --catalog content/docs/catalog
```
