# Lesson 0.1 layout study

For both Macs, use the [shared preview](../beta/README.md#review-on-both-macs). If the server is stopped, start it from the project root.

```sh
npm run preview:lan -- --background
```

Run `npm run preview:show -- sections` to update the shared bookmark automatically. To build a single offline file, run `node mockups/beta/build.mjs --sections /tmp/FunCS-Sections.html`.

Choose **Lesson** and **Exercises** in the lesson header. In this study those controls jump to the activities, skipping their guides. The review bar replaces the site navigation. **Current** shows the original pages. The proposals use the same shorter sample text, code, checks and exercises. The changes stay in the preview.

- **Combined** opens by default on a first visit. It pairs each line with a direct reading and a short purpose. That space becomes a ruled writing area in exercises.
- **Book & workbook** uses a narrow reading column and a wider exercise page with a problem index. The ghost switches from a book to a pencil.
- **Margins** puts the explanation alongside the snippet. The exercise requirements become a checklist in that space.
- **Handoff** replaces the explanation with a place to predict the result. Exercises without starter code give the whole space to planning. Notes are optional and ungraded.

In **Combined**, try exercise 1 for a prediction, 3 for a fix and 5 for a plan. **Handoff** and **Combined** share notes. Checklists and notes stay with their exercise in this browser when local storage is available. The layout choice and the study's lesson progress have separate keys from Studio. The review has no separate data format for authoring.

## Compare code blocks

In **Combined → Lesson**, use the review bar to switch between **Flow split** (a curved split between the reading and the purpose), **Caption** (translation below the code and purpose) and **Columns** (full-width code above both explanations). On narrow screens the explanations stack. Hover a word in the reading or the selected line to see its counterpart. In Act 3, select a source line or use the arrows to change both explanations together. In **Flow split** you can also move the mouse over the lines. The last line stays selected as you move into the notes.

**Adaptive** measures each block in Flow split. If a single statement wraps, the code gets the full width and both explanations move underneath. A multiline block keeps the split when at most a third of its lines wrap and none need three rows. A narrow container always uses the full width. The selected line stays active across layouts.

Choose **Later chapters** from the **Combined** menu, or append `?samples=long` to the shared bookmark, to try all four layouts with excerpts from Chapters 2–4. Use **Jump to example** to compare the same code across layouts. Section 3.3 opens on the wrapped assignment inside the loop. **Back to lesson** returns to the regular study.

The pixel teacher appears in Act 2 and Sections 3.3 and 4.5. The ghost adjusts its glasses and taps the board once on entering view. Click the illustration to replay it. **Next line** triggers just a quick board tap in the illustrated blocks. With reduced motion, the illustration stays still.

The readings in `readings.js` and `later.js` use the Example renderer's `translationParts` and `subgoalLabel`. Keep literal operations in **Read it like…** and put the reason for the line in **What this does**. Run `node --test mockups/sections/preview.test.mjs` after changing the sample.
