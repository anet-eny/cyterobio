import Image from "next/image";
import DriftingEllipses from "@/components/ui/drifting-ellipses";
import { heading1Alt, heading3 } from "@/lib/typography";

/* Background glow, not in Figma: the colors of the product card, arranged around the text and the molecule. */
const size = "clamp(18rem, 40vw, 40rem)";

const ellipses = [
  // top right
  {
    x: "94%",
    y: "24%",
    w: size,
    h: size,
    color: "var(--color-glow-purple)",
    drift: { x: -3, y: 3, duration: 16, delay: -5 },
  },
  // bottom right
  {
    x: "90%",
    y: "72%",
    w: size,
    h: size,
    color: "var(--color-glow-teal)",
    drift: { x: -4, y: -2, duration: 20, delay: -13 },
  },
  // left
  {
    x: "6%",
    y: "58%",
    w: size,
    h: size,
    color: "var(--color-glow-purple)",
    drift: { x: 3, y: -3, duration: 14, delay: -8 },
  },
  // bottom center
  {
    x: "36%",
    y: "76%",
    w: size,
    h: size,
    color: "var(--color-glow-mauve)",
    drift: { x: 4, y: 1.5, duration: 18, delay: -3 },
  },
];

/* On page load the text panel fades in and the heading and subtitle slide in from the left,
   one after the other (like the mobile menu items). The heading moves as a whole: transformed
   lines inside it could break its gradient text (background-clip: text). */
const slideIn =
  "transition-[opacity,translate] duration-1000 ease-out starting:-translate-x-6 starting:opacity-0 motion-reduce:transition-none";

/*
 * Figma (1440 frame): hero 866 high, text box at x 190 / y 43, 753 × 309.
 * Molecule: 1193 × 1193 at hero x 296 / y −240 (reaches up over the navbar and past the right edge).
 * From 800px the Figma layout applies; values scale with the viewport up to 1440px,
 * then stay fixed and centered:
 *   text  (190 − 100)/1440 = 6.25vw  |  90px  (offset from the container)
 *   left  356/1440 = 24.72vw          |  50% − 364px (Figma x 296, moved 60px right on request)
 *   top  −240/1440 = −16.67vw         |  −240px
 *   width 1193/1440 = 82.85vw         |  1193px
 * Glow sits at the center of the molecule, 55 % of its width
 * (Figma Ellipse 1 + blur 190 ≈ 61 %; tuned visually with the designer).
 * Below 800px: text on top, molecule under it, pulled up by 1/2 of its width so the top half
 * sits behind the blurred text panel (image width min(115vw, 40rem) / 2).
 * The ellipses fade out at the top and bottom (mask), so there is no hard edge to the next sections.
 * The text may overlap the molecule: it sits above it (z-20) on a blurred, semi-transparent dark panel.
 */
export default function Hero() {
  return (
    <section className="relative overflow-x-clip bg-gradient-1 pt-section min-[800px]:min-h-[min(60.14vw,54.125rem)] min-[800px]:pb-section">
      <div
        aria-hidden="true"
        className="@container pointer-events-none absolute inset-0 overflow-hidden mask-t-from-75% mask-b-from-70% opacity-30 min-[800px]:opacity-50"
      >
        <DriftingEllipses ellipses={ellipses} />
      </div>

      <div className="container">
        <div className="relative z-20 w-fit p-6 lg:p-8 min-[800px]:ml-[min(6.25vw,5.625rem)]">
          {/* Blur in its own layer behind the text: background-clip: text inside an element
              with backdrop-filter sometimes disappears in Chrome after scroll or resize. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 rounded-[2rem] bg-neutral-500/10 backdrop-blur-md transition-opacity duration-1000 ease-out starting:opacity-0 motion-reduce:transition-none"
          />
          <h1 className={`${heading1Alt} ${slideIn} delay-150`}>
            Let us design
            <br />
            your next molecule.
          </h1>
          <p className={`${heading3} ${slideIn} mt-6 text-primary-100 delay-400`}>
            We shape proteins around what your research needs.
          </p>
        </div>

        <div className="pointer-events-none relative left-[60%] z-10 -mt-[min(57.5vw,20rem)] w-[min(115vw,40rem)] -translate-x-1/2 min-[800px]:absolute min-[800px]:top-[max(-16.67vw,-15rem)] min-[800px]:left-[max(24.72vw,calc(50%-22.75rem))] min-[800px]:mt-0 min-[800px]:w-[min(82.85vw,74.5625rem)] min-[800px]:translate-x-0">
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 aspect-square w-[55%] -translate-1/2 bg-glow"
          />
          <Image
            src="/images/hero-vegf.png"
            alt="3D model of a VEGF protein molecule"
            width={2400}
            height={2400}
            quality={90}
            sizes="(min-width: 800px) min(83vw, 1193px), min(115vw, 640px)"
            preload
            className="float relative h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
