/*
 * Dashed wave between two sections (Figma: Divider 149:222 and Divider 2, mirrored).
 * Path rebuilt from _assets/svg/Divider.svg as one smooth curve through the wave's peaks and
 * valleys, normalized to 0–100; control points are horizontally aligned with each curve's
 * start and end. Max deviation from the exported dashes: 2.4px.
 *
 * Figma: 1612 × 132 at x −94.5 on the 1440 frame, so the SVG is 1612/1440 = 111.94 % of the
 * viewport wide and shifted left by 94.5/1440 = 6.56 %; overflow-x-clip cuts the bleed.
 * Centered on the boundary between the sections and overlapping each by a quarter of its height
 * (negative margins), so the line keeps ~30px from the cards above and the heading below
 * (Figma: 40px). Both sides of the boundary are neutral-900, so no seam shows.
 * z-10 keeps it above the next section's background.
 */
type WaveDividerProps = {
  mirrored?: boolean;
};

export default function WaveDivider({ mirrored = false }: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-10 -my-[calc(var(--spacing-divider)/4)] h-divider overflow-x-clip"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        focusable="false"
        className={`dashed-line ml-[-6.56%] h-full w-[111.94%] text-primary-700 ${
          mirrored ? "scale-x-[-1]" : ""
        }`}
      >
        <path d="M0 36.36C0.55 36.36 6.36 0 11.05 0C15.95 0 23.79 55.65 30.64 55.65C36.49 55.65 39.24 11.95 44.4 11.95C55.64 11.95 54.11 100 64.84 100C75.35 100 73.44 36.15 83.96 36.15C89.75 36.15 91.49 79.97 95.54 79.97C98.33 79.97 99.78 73.43 100 73.43" />
      </svg>
    </div>
  );
}
