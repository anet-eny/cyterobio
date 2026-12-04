import Image from "next/image";
import { heading2, paragraph } from "@/lib/typography";

/*
 * Figma (1440 frame): section 994 high. Heading centered at y 42; paragraph 397 wide at y 162,
 * left-aligned with the heading. Molecule 1044 × 1044 at x 135 / y 55.
 * The molecule's box reaches 105px below the section, but that part of the PNG is transparent
 * (visible pixels end at y ≈ 873), so overflow-clip cuts nothing visible and nothing has to
 * overlap the next section.
 *
 * From lg (1024px) the Figma layout applies; values scale with the viewport up to 1440px,
 * then stay fixed and centered. Not from 800px like the hero: the text keeps its size while the
 * molecule shrinks, and at 800px the paragraph would sit right over the molecule.
 *   left    135/1440 = 9.375vw   |  50% − 585px
 *   top      55/1440 = 3.82vw    |  55px
 *   width  1044/1440 = 72.5vw    |  1044px
 *   height  994/1440 = 69.03vw   |  994px (section min-height)
 * The paragraph is absolute from lg, so the w-fit wrapper is only as wide as the heading
 * and the paragraph starts exactly at the heading's left edge.
 * Glow (Figma Ellipse 442 × 412 + blur 190, center 747 / 522): 58.6 % / 44.7 % of the molecule box,
 * size tuned visually (70 % reduced by a quarter on request).
 * Below lg: heading and paragraph on top, molecule under them; negative margins cut the
 * transparent top and bottom of the PNG.
 */
export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-clip bg-gradient-1 py-section lg:min-h-[min(69.03vw,62.125rem)]"
    >
      <div className="container">
        <div className="relative z-20 mx-auto w-fit">
          <h2 id="about-heading" className={`${heading2} mx-auto uppercase`}>
            Who are we?
          </h2>
          <p
            className={`${paragraph} mt-8 max-w-[24.8rem] lg:absolute lg:top-full lg:left-0 lg:mt-20 lg:w-[24.8rem]`}
          >
            Cytero Bio is a small team of bioinformaticians and biochemists who
            work on both sides of the bench. We design protein improvements
            computationally and test them ourselves in the lab, so every
            molecule we deliver has been proven in practice, not just predicted
            on screen.
          </p>
        </div>
      </div>

      <div className="pointer-events-none relative z-10 mx-auto -mt-[10%] -mb-[18%] w-full max-w-[40rem] lg:absolute lg:top-[min(3.82vw,3.4375rem)] lg:left-[max(9.375vw,calc(50%-36.5625rem))] lg:m-0 lg:w-[min(72.5vw,65.25rem)] lg:max-w-none">
        <div
          aria-hidden="true"
          className="absolute top-[44.7%] left-[58.6%] aspect-square w-[52.5%] -translate-1/2 bg-glow"
        />
        <Image
          src="/images/about-tgfb3.png"
          alt="3D model of a TGF-β3 protein molecule"
          width={2400}
          height={2400}
          quality={90}
          sizes="(min-width: 1024px) min(72.5vw, 1044px), min(100vw, 640px)"
          className="float relative h-auto w-full"
        />
      </div>
    </section>
  );
}
