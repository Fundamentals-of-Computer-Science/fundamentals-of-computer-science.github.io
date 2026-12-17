# Example navigation study

Build the standalone Chapter 0 comparison from the repository root.

```sh
node mockups/beta/build.mjs --examples /tmp/FunCS-Examples.html
node --test mockups/examples/preview.test.mjs mockups/beta/catalog.test.mjs mockups/practice/schedule.test.cjs
```

Open the generated file in a browser. A fresh preview starts just after line 1. The Naples Yellow tint widens from the active line into two bands. The upper band translates the code using matching token colors. The slightly darker lower band gives the line’s subgoal.

Focus places both explanations beside the code. Inline places them under the active line. The two views share the authored execution trace, source, program state, console, and expression evaluator. The starting view is Inline below 720 CSS pixels and Focus otherwise. An explicit choice is saved with the lesson. The example preview uses its own book progress key, `funcs.example-preview.v1`.

## Try the quizzes

Open **Pre-quiz** and continue past the guide. Lock in a prediction, read its explanation and retry it with another name. In **Quiz**, select an output and the lines that explain it. Check the answers together after completing all five questions. Use the [Questions tab](../questions/README.md) to change these formats in the lesson.

## Try the navigation

- Run line 2 and compare the stored value with the console. Switch views mid-step. **Replay example** returns to the start, before the goal and the first line.
- Select line 4. Open **Show evaluation**, step through the expression, then close it. Check that the program is still on line 4.
- Use the step count to jump to any event, or the up and down keys to step through the example. Use the expand button to hide the surrounding navigation. Escape closes an open panel or exits expanded view.
- Resize, scroll and open code notes. None of these should select a new event. Where only the selected line fits, **All lines** restores the full program. On very short landscape screens, the full console history is in **Code notes**.
- Run line 5 and follow **Pre-quiz guide**. Returning to the full example restores the last step.

The optional build adapter checks its integration points against the current lesson renderer. Building without `--examples` uses the original beta study. The published site and the practice scheduler are unchanged.
