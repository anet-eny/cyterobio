/*
 * Dashed line behind the workflow cards (Figma: connecting vector 149:203), lg and up only.
 * Path rebuilt from _assets/svg/connecting vector.svg as one smooth curve (max deviation 3px),
 * normalized to 0–100. Anchors sit where the line runs horizontally or vertically, with control
 * points along that direction; S-bends and the loop are split where the curve changes direction.
 * Both ends continue 40px under card 1 and card 5, so they always look attached to the card edge.
 *
 * No JavaScript: the cards are placed purely in CSS (fixed top, left = constant + k · S with
 * S = container width − 2 × 380px, see how-we-work.tsx), so the box uses the same form:
 * its left edge follows card 3 (k 0.383) and its right edge card 4 (k 0.777); vertically fixed rem.
 * Exact at 1440px; narrower screens squeeze it horizontally (≈ 82 % wide at 1024px).
 * Must be inside the relative wrapper of the cards <ol>, before it, so the cards cover it.
 */
export default function WorkflowConnector() {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className="dashed-line pointer-events-none absolute top-[-2.6635rem] left-[calc((100%-47.5rem)*0.383+11.3593rem)] hidden h-[72.0046rem] w-[calc((100%-47.5rem)*0.394+26.3329rem)] text-secondary-100 lg:block"
    >
      <path d="M14.13 15.18C22.98 15.18 22.76 15.27 25.53 14.92C47.71 12.11 45.21 0 64.4 0C78.91 0 85.38 7.34 85.38 9.54C85.38 10.72 84.88 14.16 74.12 19.72C66.61 23.62 57.83 24.19 50.18 27.44C47.18 28.71 43.35 33.37 34.3 35.46C29.3 36.61 25.05 36.36 18.82 36.36C6.34 36.36 0 41.2 0 46.07C0 52.14 2.85 53.26 8.03 55.74C9.97 56.67 13.67 58.42 17.88 59.05C21.33 59.56 26.42 59.43 28.83 59.75C30.76 60.02 34.88 61.49 44.46 61.49C71.51 61.49 75.72 54.83 75.72 51.96C75.72 46.17 68.1 45.59 65.76 45.59C59.09 45.59 54.64 48.13 54.64 51.46C54.64 59.73 87.25 59.42 96.72 67.66C99 69.64 100 73.52 100 76.77C100 80.42 96.91 100 66.59 100C44.89 100 47.93 82.58 27.5 82.58C23.45 82.58 18.68 82.89 13.6 85.13C4.75 89.03 5.99 92.96 5.99 95.46" />
    </svg>
  );
}
