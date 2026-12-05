# CyteroBio – Figma Style Guide

Source: Figma file `XLGAVtqgKObNCMSEj3M4rp`, node `184:211` (Style Guide). Read on 2026-11-21 via Figma MCP (`get_variable_defs`), then corrected by the designer (3 styles renamed Primary → Secondary). Do not re-read Figma for these values.

## Colors

| Figma style      | Hex     | oklch                    | Token                   |
| ---------------- | ------- | ------------------------ | ----------------------- |
| CB Primary 100   | #ACBEF1 | oklch(0.806 0.075 269.5) | `--color-primary-100`   |
| CB Primary 300   | #5F75B2 | oklch(0.571 0.098 268.1) | `--color-primary-300`   |
| CB Primary 500   | #4D5D8B | oklch(0.485 0.077 268.8) | `--color-primary-500`   |
| CB Primary 700   | #3B486D | oklch(0.407 0.065 268.7) | `--color-primary-700`   |
| CB Secondary 100 | #D2CAEA | oklch(0.855 0.045 296.9) | `--color-secondary-100` |
| CB Secondary 500 | #5C4D8B | oklch(0.464 0.099 293.3) | `--color-secondary-500` |
| CB Secondary 700 | #3D335D | oklch(0.352 0.072 293.3) | – (not in code)        |
| CB Accent 300    | #4D7C8B | oklch(0.558 0.056 220.2) | `--color-accent-300`    |
| CB Accent 500    | #1A8F84 | oklch(0.587 0.098 185.0) | `--color-accent-500`    |
| CB Accent 700    | #10665E | oklch(0.461 0.077 185.1) | – (not in code)        |
| CB Neutral 100   | #ECEFF5 | oklch(0.952 0.009 264.5) | `--color-neutral-100`   |
| CB Neutral 200   | #D5D9E3 | oklch(0.885 0.014 268.5) | `--color-neutral-200`   |
| CB Neutral 300   | #A3AABB | oklch(0.738 0.026 267.9) | – (not in code)        |
| CB Neutral 500   | #6B7388 | oklch(0.556 0.034 268.8) | `--color-neutral-500`   |
| CB Neutral 800   | #1F2638 | oklch(0.271 0.035 267.7) | `--color-neutral-800`   |
| CB Neutral 900   | #0F1420 | oklch(0.192 0.026 266.6) | `--color-neutral-900`   |

Secondary has only 100, 500 and 700 (no 300).
Secondary 700, Accent 700 and Neutral 300 are not used on the page, so they have no token in `globals.css`.

### Blend (found in the Figma code)

| Figma style | Hex     | oklch                  | Token |
| ----------- | ------- | ---------------------- | ----- |
| Blend       | #884157 | oklch(0.472 0.100 2.0) | none (see `--color-glow-mauve`) |

Not in the Style Guide frame; found in the Figma code of the Service Card (ellipse 1, `mix-blend-mode: screen`, opacity 0.7). **Not used in code (decided by the designer):** the Service Card and Product Card use `--color-glow-mauve` (#77638A, `oklch(0.534 0.064 307.7)`), the color the ellipse has in the screenshot after blending.

## Gradients

Values supplied by the designer (MCP did not return them).

| Figma style | Figma CSS                                                  | Direction                          | Stops (0 % → 100 %)                         |
| ----------- | ---------------------------------------------------------- | ---------------------------------- | ------------------------------------------- |
| Gradient 1  | `linear-gradient(360deg, #0F1420 0%, #3B486D 100%)`        | bottom → top (dark at the bottom)  | `neutral-900` (#0F1420) → `primary-700` (#3B486D) |
| Gradient 2  | `linear-gradient(180deg, #0F1420 0%, #3B486D 100%)`        | top → bottom (dark at the top)     | `neutral-900` (#0F1420) → `primary-700` (#3B486D) |

Both stops are existing tokens: #0F1420 = CB Neutral 900 = `oklch(0.192 0.026 266.6)`, #3B486D = CB Primary 700 = `oklch(0.407 0.065 268.7)`. The two gradients are the same colors, only mirrored vertically.

Tailwind v4: define them in `@theme` under the `--background-image-*` namespace (Tailwind 4.2 resolves `bg-*` against it), referencing the color tokens instead of repeating values:

```css
@theme {
  --background-image-gradient-1: linear-gradient(to top, var(--color-neutral-900), var(--color-primary-700));
  --background-image-gradient-2: linear-gradient(to bottom, var(--color-neutral-900), var(--color-primary-700));
}
```

Usage: `bg-gradient-1`, `bg-gradient-2`. (`360deg` = `to top`, `180deg` = `to bottom`.)

## Heading gradient (text fill)

Figma style "Heading gradient" – a radial gradient used as the **text fill** (not a background). Supplied by the designer from Figma's CSS export (MCP not used).

Used on: **Hero headline** (Heading 1 Alt), **Heading 2** (section headings like "OUR SERVICES"), **Heading 2 Alt** ("Want to work with us?").

```css
background: radial-gradient(111.83% 129.52% at 10.74% 117.82%, #D5D9E3 18.62%, #636D8B 98.07%);
-webkit-background-clip: text;
background-clip: text;
-webkit-text-fill-color: transparent;
```

| Stop | Hex | oklch | Token |
| ---- | --- | ----- | ----- |
| 18.62 % | #D5D9E3 | oklch(0.885 0.014 268.5) | = `neutral-200` |
| 98.07 % | #636D8B | oklch(0.5378 0.0487 270.35) | no token → **in code replaced by `neutral-500`** (#6B7388), see below |

- Shape: ellipse 111.83 % × 129.52 % of the text box, centered at 10.74 % / 117.82 % (below the bottom-left corner). → Light at the bottom left, darker towards the top right.
- Figma warns the gradient uses a rotation that CSS cannot express; the CSS above is an approximation. Verify visually against the screenshots.
- The percentages are relative to the element's box, so the element must hug the text (`width: fit-content`), otherwise the gradient stretches across the whole container.
- Contrast (WCAG): #D5D9E3 is 13.0:1 on `neutral-900` and 6.4:1 on `primary-700`; Figma's dark stop #636D8B is 3.6:1 on `neutral-900` but only **1.75:1 on `primary-700`** (WCAG large text needs 3:1).
- **Deviation from Figma (decided by the designer):** the dark stop is the existing token `neutral-500` (#6B7388, close to #636D8B; 3.9:1 on `neutral-900`, 1.9:1 on `primary-700`). No new color token.
  - History: first `neutral-300` (#A3AABB) for contrast; the designer then asked for a darker, more pronounced gradient → `neutral-500`, and for more of the light color → light stop moved from 18.62 % to **45 %** (dark stop stays at 98.07 %). Readability of the hero heading is helped by its blurred text panel; check other headings per section.
- Code: token `--background-image-heading-gradient` + `@utility heading-gradient` (`width: fit-content`, gradient, `background-clip: text`, `color: transparent`; no fallback color). Included in the `heading1Alt`, `heading2` and `heading2Alt` class strings in `src/lib/typography.ts`.
- Contrast is checked visually per section while building; report if the top-right part is hard to read.

**Line height:** the hero headline CSS has `line-height: 94px` (= 1.306 at 72px), while the style guide reported Heading 1 Alt with line-height 100 %. Box height 188px = 2 × 94px. **Decided:** Heading 1 Alt uses `leading-[1.3]`. (Resolved)

## Text styles

| Figma style   | Font           | Size  | Weight | Line height | Letter-spacing |
| ------------- | -------------- | ----- | ------ | ----------- | -------------- |
| Heading 1 Alt | IBM Plex Serif | 72 px | 600    | 1.3 (94 px, see Heading gradient) | 0 |
| Heading 1     | Outfit         | 48 px | 600    | 100 %       | 0              |
| Heading 2     | Outfit         | 36 px | 400    | 100 %       | 0              |
| Heading 2 Alt | IBM Plex Serif | 32 px | 600    | 100 %       | 0              |
| Heading 3     | Outfit         | 24 px | 400    | 1.3         | 0              |
| Heading 3 Alt | IBM Plex Serif | 24 px | 600    | 100 %       | 0              |
| Paragraph     | Outfit         | 16 px | 400    | 1.4         | 0              |

- Fonts: Outfit → `--font-sans`, IBM Plex Serif → `--font-serif` ("Alt" styles use serif).
- Weights to load: Outfit 400 and 600; IBM Plex Serif 600.
- Fluid sizes: the Figma (desktop) size is the `clamp()` maximum; the mobile minimum is about 60 % (e.g. Heading 1 Alt 40 → 72 px, Heading 1 ~29 → 48 px, Heading 2 ~22 → 36 px, Heading 2 Alt ~20 → 32 px, Heading 3 / 3 Alt ~16–18 → 24 px). Paragraph stays fixed at 16 px.

## Spacing

No spacing styles in the Style Guide. Take spacing from the section designs and round to the Tailwind scale (4, 6, 8, 12, 16, 24, 32, 48 …).

## Usage decisions

| Element                         | Token                                     |
| ------------------------------- | ----------------------------------------- |
| Divider, Divider 2 stroke       | `primary-700` (#3B486D)                   |
| Workflow connector stroke       | `secondary-100` (#D2CAEA)                 |
| Navbar logo (`ui/logo.tsx`)     | `primary-100` (#ACBEF1), via `currentColor` |
| Footer logo (`ui/logo-mark.tsx`) | `primary-500` (#4D5D8B), via `currentColor` |

## Discrepancies found

1. The first MCP read returned only one style per Primary/Secondary pair, because 3 styles were mis-named "Primary" instead of "Secondary". The designer renamed them; the table above is the corrected state. (Resolved)
2. CLAUDE.md listed the connector as "primary-100 (#D2CAEA)". #D2CAEA is now Secondary 100, so the connector uses `secondary-100` (matches the exported `connecting vector.svg`). CLAUDE.md fixed. (Resolved)
3. Both logo SVGs hard-code `fill: rgb(77,93,139)` = #4D5D8B = Primary 500. They will be converted to `currentColor` so the color comes from tokens. (Decided, not yet implemented)
4. The exported line SVGs (`_assets/svg/`) have the dashes baked in as separate subpaths. Measured values: 7 px stroke, ~13 px dash / ~13 px gap, round caps. The paths will be rebuilt as one continuous path + `stroke-dasharray`. (Decided, not yet implemented)
5. Gradient 1 / Gradient 2 values were not returned by MCP; the designer supplied them (see Gradients). (Resolved)
