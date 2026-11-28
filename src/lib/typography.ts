/*
 * Figma text styles as Tailwind class strings. Source: docs/figma/style-guide.md
 *
 * Fluid sizes: clamp(min, preferred, max)
 * - max = Figma (desktop) size, reached at 1280px
 * - min ≈ 60 % of max, at 375px (Heading 3 stays at 18px so it is larger than Paragraph)
 * - preferred = min + (max - min) * (100vw - 375px) / (1280px - 375px)
 * Letter-spacing is 0 in Figma for all styles, so no tracking class.
 * Colors are not part of the Figma styles; set them in the component.
 * heading-gradient (globals.css) makes the text transparent with a gradient fill and the box
 * fit-content wide; center such headings with mx-auto, not text-center.
 */

/** Heading 1 Alt – IBM Plex Serif 600, 72px, line-height 94px (1.3, from the hero CSS), heading gradient. 44px (61 %) → 72px */
export const heading1Alt =
  "heading-gradient font-serif font-semibold leading-[1.3] text-[clamp(2.75rem,2.0249rem+3.0939vw,4.5rem)]";

/** Heading 1 – Outfit 600, 48px, line-height 100 %. 28px (58 %) → 48px */
export const heading1 =
  "font-sans font-semibold leading-none text-[clamp(1.75rem,1.232rem+2.2099vw,3rem)]";

/** Heading 2 – Outfit 400, 36px, line-height 100 %, heading gradient. 22px (61 %) → 36px */
export const heading2 =
  "heading-gradient font-sans font-normal leading-none text-[clamp(1.375rem,1.0124rem+1.547vw,2.25rem)]";

/** Heading 2 Alt – IBM Plex Serif 600, 32px, line-height 100 %, heading gradient. 20px (62 %) → 32px */
export const heading2Alt =
  "heading-gradient font-serif font-semibold leading-none text-[clamp(1.25rem,0.9392rem+1.326vw,2rem)]";

/** Heading 3 – Outfit 400, 24px, line-height 1.3. 18px (75 %) → 24px */
export const heading3 =
  "font-sans font-normal leading-[1.3] text-[clamp(1.125rem,0.9696rem+0.663vw,1.5rem)]";

/** Heading 3 Alt – IBM Plex Serif 600, 24px, line-height 100 %. 18px (75 %) → 24px */
export const heading3Alt =
  "font-serif font-semibold leading-none text-[clamp(1.125rem,0.9696rem+0.663vw,1.5rem)]";

/** Paragraph – Outfit 400, 16px fixed, line-height 1.4 */
export const paragraph = "font-sans font-normal text-base leading-[1.4]";
