import Image from "next/image";
import Button from "@/components/ui/button";
import { heading2Alt } from "@/lib/typography";

/*
 * Figma (1440 frame): section 732 high. Molecule 1042 wide at x 0 / y 48, always touching the
 * left edge of the window. Heading + button centered on each other, block right edge 84px inside
 * the container. The visible molecule ends at x ≈ 903 (86.7 % of the PNG), the text starts at 912.
 *
 * From lg (1024px) the Figma layout applies; values scale with the viewport up to 1440px:
 *   top     48/1440 = 3.33vw   |  48px
 *   width 1042/1440 = 72.36vw  |  1042px
 *   height 732/1440 = 50.83vw  |  732px (section min-height)
 *   text right margin (84 − 24px panel padding)/1440 = 4.17vw | 60px
 * Not from md: the text keeps its size while the molecule shrinks, so below 1024px the text
 * would sit over a large part of it. At 1024px they overlap by ~55px, hence the blur layer
 * behind the text (its own layer, not on the text's parent; no tint, Figma shows no panel here).
 * Below lg: molecule on top, heading and button centered under it.
 */
export default function Cta() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-x-clip bg-gradient-1 py-section lg:flex lg:min-h-[min(50.83vw,45.75rem)] lg:items-center"
    >
      <Image
        src="/images/cta-pdgf.png"
        alt="3D ribbon model of a PDGF protein molecule"
        width={2400}
        height={1300}
        quality={90}
        sizes="(min-width: 1024px) min(72.36vw, 1042px), min(100vw, 640px)"
        className="pointer-events-none mx-auto h-auto w-full max-w-[40rem] lg:absolute lg:top-[min(3.33vw,3rem)] lg:left-0 lg:w-[min(72.36vw,65.125rem)] lg:max-w-none"
      />

      <div className="container">
        <div className="relative z-10 mx-auto mt-8 w-fit text-center lg:mt-0 lg:mr-[min(4.17vw,3.75rem)] lg:p-6">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 hidden rounded-[2rem] backdrop-blur-md lg:block"
          />
          <h2 id="contact-heading" className={`${heading2Alt} mx-auto`}>
            Want to work with us?
          </h2>
          <div className="mt-8">
            <Button>Contact</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
