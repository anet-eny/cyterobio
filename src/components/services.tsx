import ServiceCard from "@/components/ui/service-card";
import { heading2 } from "@/lib/typography";

/*
 * ellipses: [left, top] of each glow ellipse in % of the card.
 * Card 1 from Figma (23 / −145 and −241 / −164 px on 392 × 270);
 * cards 2 and 3 estimated from the screenshot, to be tuned visually.
 */
const services = [
  {
    title: "Protein & Enzyme Engineering",
    text: "Need a more thermostable molecule or a longer half-life? We improve your protein or enzyme through rational, computational design, tailored to your method or application.",
    ellipses: { rose: [5.9, -53.7], blue: [-61.5, -60.7] },
  },
  {
    title: "In Silico Feasibility Analysis",
    text: "Share your molecule and project goals, and we run the first round of in silico analysis free of charge to assess how feasible stabilisation really is.",
    ellipses: { rose: [38, 63], blue: [0, 56] },
  },
  {
    title: "Confidential Contract Research",
    text: "Your IP and know-how stay yours. We work under a CDA and, where needed, an MTA, so you can collaborate with confidence.",
    ellipses: { rose: [-31, 66], blue: [18, -67] },
  },
] satisfies {
  title: string;
  text: string;
  ellipses: { rose: [number, number]; blue: [number, number] };
}[];

/*
 * Figma: heading → cards 44px (mt-12), cards 3 × 392 with a 32px gap.
 * Below lg the cards stack in one centered column (max-w-xl) so text lines stay readable;
 * from lg (1024px) three columns, as in Figma.
 */
export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-section bg-neutral-900 pb-section"
    >
      <div className="container">
        <h2 id="services-heading" className={`${heading2} mx-auto uppercase`}>
          Our services
        </h2>

        <div className="mx-auto mt-12 grid max-w-xl gap-6 lg:max-w-none lg:grid-cols-3 lg:gap-8">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              ellipses={service.ellipses}
            >
              {service.text}
            </ServiceCard>
          ))}
        </div>
      </div>
    </section>
  );
}
