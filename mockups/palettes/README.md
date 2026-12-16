# Palette Studio

Run `npm run studio` in the repository and open [Studio in your browser](http://127.0.0.1:8137/). This opens Questions with Color and Type available. The local preview serves only the built page. Ctrl+C stops it. Restart the command after editing the source.

Use **Question bank → Save JSON** before switching between the local preview and a downloaded file. Browser storage is separate for each address. **Open JSON** restores the draft.

## Offline file

Build the developer tool from the repository root and open the resulting standalone HTML in a browser. The studio needs JavaScript and runs offline. The regular beta and example builds omit it.

```sh
npm run palette:studio
open /tmp/FunCS-Palette-Studio.html
```

## Build questions

Run `npm run palette:studio -- --questions` or select **Questions** in the FunCS studio. Try **Quiz → + New → Choice + evidence** to combine an output prediction with line selection. See the [question builder guide](../questions/README.md) for masking, retries and exports.

## Try fonts

Open **Type** next to **Color**, or start on the Type tab directly.

```sh
npm run palette:studio -- --type
open /tmp/FunCS-Palette-Studio.html
```

- **Guided** offers 32 ordered combinations across 17 font families. Hover over a set to preview it. Choose it to keep the combination. The footer explains the match and links to the original source for published selections.
- Select **Heading**, **Body** or **Code** to pick a specific face. Choosing a font locks that role and moves to another open role. The remaining choices must fit one complete set with all locked roles. **Shuffle** respects those locks.
- **Free mix** lets any font fill any role. For a readability test, select **Code**, press **Aa** and type a sample such as `if (O0 != l1) count++;`. Compare the same text across faces. **Add font** loads a local TTF, OTF, WOFF or WOFF2 file for this session. Choose the new face at the top of the list. Check redistribution rights before sharing exports that include your own fonts.
- Toggle **Apply type** to compare with the page’s typography while keeping the color palette. **Original** restores the original colors and typography together. Use the bookmark to save a set of bundled fonts. Type and color have independent history and bookmarks.
- **Export** lets you select **Both**, **Colors** or **Type** when the type preview is enabled. **Copy CSS** gives you CSS that refers to the font names. CSS and HTML downloads embed the chosen faces. Portable type CSS defines `--type-heading`, `--type-body` and `--type-code`.

### How the guide works

The [pairing table](type.mjs) records the heading, body, allowed code faces and rationale for each pair. A published trio takes all three roles from [Themes.dev](https://www.themes.dev/tools/font-pairing/). A published pair uses the first two roles from [Colors & Fonts](https://www.colorsandfonts.com/font-pairing/), [FontVisual](https://fontvisual.com/font-pairings/newsreader/inter), [Fontduet](https://fontduet.com/), [lilType](https://lilagents.com/tools/type/) or [Stacky Tools](https://stackytools.com/design/font-pairing/). The code options for those pairs and the combinations labeled **Studio pick** are editorial choices for this tester. You can try combinations outside this list in Free mix.

The [font catalog](fonts/catalog.json) records the copyright notices and available weights of the bundled faces. The studio embeds the original TrueType files under the [SIL Open Font License](fonts/OFL.txt). The fonts work offline. Normal FunCS prototype builds include only the four font files for the approved heading, body and code faces. The studio includes the full collection.

## FunCS default

[The approved stylesheet](../beta/palette.css) fixes Grenadine Pink, Naples Yellow and Deep Slate Green in that order. Both documents load it after their base styles. The [default type](../beta/type.css) uses Bitter for headings, DM Sans for body text and Courier Prime for code. **Original** returns to that baseline for comparison. Saved palettes, active filters and the last experiment never affect regular builds.

To change the baseline deliberately, choose **Export → Colors → FunCS → CSS** when typography is enabled, or **Export → FunCS → CSS** otherwise, replace `mockups/beta/palette.css`, and rebuild with `node mockups/beta/build.mjs --examples`. Update the initial role order in `model.mjs` and the approved colors in `project.test.mjs` when adopting a different combination.

## Other projects

For a drop-in stylesheet, choose **Export → Portable CSS** in the FunCS studio. The color variables use the `--palette-*` prefix and follow the system appearance unless the page sets `data-theme="light"` or `data-theme="dark"` on `<html>`.

To preview your own design, build a studio around a self-contained HTML page. Run from the FunCS repository. A page that uses the portable variables directly needs only the HTML path. Otherwise use `--map` to add a small CSS file that connects the project's styles to the palette.

```sh
npm run palette:preview -- /path/to/notes.html --map /path/to/colors.css --out /tmp/Notes-Studio.html
open /tmp/Notes-Studio.html
```

For example, a project with its own variables can use this `colors.css` mapping.

```css
:root {
  --brand: var(--palette-accent);
  --brand-text: var(--palette-on-accent);
  --link: var(--palette-link);
  --background: var(--palette-bg);
  --foreground: var(--palette-text);
  --selection: var(--palette-wash);
}
```

Add `--type` to the preview command to start on the Type tab. The preview uses the heading face for HTML headings, body face for ordinary text and code face for code blocks. Use the three portable type variables to map custom components.

The preview requires static markup with a closing `</head>` tag and inline assets. Page scripts stay disabled in this preview. Use **Default**, **Light** and **Dark** to check each theme. **Original** removes the palette and mapping. **Project** exports the mapping with the colors and keeps the page's scripts in the HTML download. **Portable CSS** omits the mapping. Keep the original source page for the next build.

## Try a palette

1. Choose two, three, or four colors. The initial trio is Wada combination 166.
2. Hover over swatches to preview them. Select one to lock it to the underlined role and move to the next role. Select a role to edit it. Its padlock keeps the suggested color or releases it.
3. **Colors** shows only swatches that complete a set of the selected size with every locked color. **Sets** shows those numbered combinations. Searching filters the current list. The six-digit hex values are sRGB colors.
4. **Shuffle** picks another matching set for the open roles. If only one set remains, it can still rearrange two or more open roles. **Rotate** cycles those same colors between the open roles. A size change keeps locked roles, so a conflicting lock must be released first.
5. Use the bookmark to keep a palette in **Saved**. Saving preserves the role order. The current palette and bookmarks use browser storage when available. The preview has separate lesson and practice state.
6. Compare with **Original**, test the desktop and phone layouts, or use the preview menu to navigate the example, book and practice pages. The site's theme switch changes between light and dark.
7. Choose **Color vision** (the eye icon) to simulate a color vision deficiency or check the preview in grayscale. Switch between **Original** and **Show palette** to compare the same screen through the same filter. Choose **No filter** or use the × to clear it.
8. **Export** copies or downloads the CSS, or downloads the interactive example and beta shell with the palette applied. Apply the CSS after the existing styles in both documents to reproduce the preview. Exporting does not edit the published site.

For a quick filter check, choose **Grenadine Pink** as the accent and **Naples Yellow** as the highlight. Only **Light Porcelain Green** and **Deep Slate Green** remain for the console. Shuffle alternates between them.

## Color roles

| Role      | Used for                                                                  |
| --------- | ------------------------------------------------------------------------- |
| Accent    | Primary controls and contrast-adjusted links and labels                   |
| Highlight | Active source, translation and a darker subgoal tint                      |
| Console   | Console surface, derived from the accent for a pair                       |
| Page      | Background and paper tints, derived from the highlight for a pair or trio |

The preview uses the original color on the main button and on the console when specified. The other surfaces use tints to keep text legible. Syntax and translation use the same token colors. Fixed illustration artwork retains its original colors.

## Check readability

Try line 2 with a filter enabled. Check whether you can still distinguish the variable, the console call and the assignment in both the source and the translation. Grayscale is useful for checking the boundary between the translation and the subgoal.

The preview uses the [Machado, Oliveira and Fernandes model](https://doi.org/10.1109/TVCG.2009.113) with [linear RGB matrices](https://rdrr.io/cran/colorspace/src/R/cvd.R) at full and half severity. These simulations approximate color perception. They do not certify accessibility. They apply only to the live preview and leave palette values, swatches, bookmarks and exports unchanged.

## Data and tests

The local dataset contains the names, sRGB values and numbered memberships from the [MIT-licensed digital index](https://github.com/mattdesl/dictionary-of-colour-combinations) of Sanzo Wada’s _A Dictionary of Colour Combinations_. See [the license and credits](LICENSE-WADA.txt). The same notice is embedded in the studio.

```sh
node --test mockups/palettes/*.test.mjs mockups/examples/preview.test.mjs mockups/beta/catalog.test.mjs mockups/practice/schedule.test.cjs
```
