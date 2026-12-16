# FunCS beta design prototype

## Review on both Macs

On the MacBook Pro, reuse the running preview on port 8139. If it's stopped,
run `npm run preview:lan -- --background` from the repository root. Bookmark
the printed `.local` address on both Macs. The numeric network address also
works if the name doesn't resolve.

Run `npm run preview:show -- sections` after each round of edits, even when
reviewing the same variant. A successful build refreshes the shared bookmark
on both Macs. Hidden tabs catch up when visible, and focused text fields wait
until you leave the field. Refresh manually to see work in progress. Open
`/studio`, `/sections`, `/examples`, `/graph`, or `/book` directly to keep a tab on one
variant without automatic refreshes. The shared selection persists across restarts.

Use `npm run preview:show -- graph` to review the [proposed course sequence](../../content/docs/curriculum/course-graph/README.md). This view is independent of lesson and release data.

Run `npm run preview:lan -- --stop` to stop the background preview. Start it
again after restarting the Mac or changing IP addresses. For a foreground
session, use `npm run preview:lan` and stop it with Ctrl+C.

Other devices on the same subnet can read these five previews while the
server runs. Use a trusted network. Browser drafts and progress stay separate
by browser and address. To move a draft from the original Studio, use
**Question bank → Save JSON** there and **Open JSON** on the new address.
The two Quartz servers still use `npm run preview:live` and `npm run preview:beta`.

## Standalone review

Run these commands at the repository root with the existing project dependencies installed.

```sh
node mockups/beta/build.mjs /tmp/FunCS-Beta.html
node --test mockups/beta/catalog.test.mjs mockups/practice/schedule.test.cjs
```

Open the resulting HTML file locally or serve it as a static page. This is a review build. It leaves the published beta, primary book and their generation workflows alone.

The site and lesson load [palette.css](palette.css) last in both light and dark mode. It holds the approved Sanzo Wada combination 166. Use [Palette Studio](../palettes/README.md) to experiment. Only replacing that stylesheet and rebuilding changes the default.

The [type sheet](type.css) uses Bitter, DM Sans and Courier Prime. Both documents use the embedded fonts offline. The [question builder](../questions/README.md) lets you test the pre-quiz and quiz in Lesson 0.1 and export a student copy.

## Try it

- From Book, open Lesson 0.1, go through the Exercises introduction and choose **Practice all 5 exercises**. The lesson presents the authored progression. Practice uses the existing scheduler and the student's own review history.
- **Browse all stacks** opens the lesson and section directory. Open a stack to preview its contents, practice, share it or edit a copy in Workbench.
- On a static host, Share copies a URL such as `#stack/c0-1` or `#stack/section-3.3`. In a downloaded copy, use **Open stack** in the directory and paste `STACK.c0-1`. Custom links carry problem IDs and a starting count. They contain no grades or review data.
- **Progress** resumes the book and links back to past practice. Reading position stays on the device. The prototype can import existing FC1 practice codes. BETA1 practice transfers and full history exports are for copies of the same beta build.

## Content and identity

`catalog.mjs` produces a single static bank from the existing practice data and the released lesson fixtures. The bank owns the problem records in the generated file. Stacks store their IDs. The lesson renderer looks up its exercises from the same records as the Workbench. Rebuild after a content change.

Methods belong to the latest primary section required by their topic plans. Alternate versions are individually addressable and count as one base problem. A lesson stack uses its manifest ID. Each authored exercise's number within that lesson is part of its permanent ID. Preserve existing numbers when revising a lesson. Add a fixture mapping for new lesson sources and keep release status in the manifest. Both chapter and lesson must be released before their exercises appear.

The original order of method, topic and section indices remains intact for the practice scheduler. Shared stack membership and local attempts are stored by ID. Named links resolve against the current build. A custom selection keeps its chosen IDs. Students can change a local draft without changing links already sent to others.
