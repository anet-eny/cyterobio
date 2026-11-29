import ServiceCard from "@/components/ui/service-card";
import { heading2 } from "@/lib/typography";

const services = [
  {
    title: "Protein & Enzyme Engineering",
    text: "Need a more thermostable molecule or a longer half-life? We improve your protein or enzyme through rational, computational design, tailored to your method or application.",
  },
  {
    title: "In Silico Feasibility Analysis",
    text: "Share your molecule and project goals, and we run the first round of in silico analysis free of charge to assess how feasible stabilisation really is.",
  },
  {
    title: "Confidential Contract Research",
    text: "Your IP and know-how stay yours. We work under a CDA and, where needed, an MTA, so you can collaborate with confidence.",
  },
];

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
      className="bg-neutral-900 pb-section"
    >
      <div className="container">
        <h2 id="services-heading" className={`${heading2} mx-auto uppercase`}>
          Our services
        </h2>

        <div className="mx-auto mt-12 grid max-w-xl gap-6 lg:max-w-none lg:grid-cols-3 lg:gap-8">
          {services.map((service) => (
            <ServiceCard key={service.title} title={service.title}>
              {service.text}
            </ServiceCard>
          ))}
        </div>
      </div>
    </section>
  );
}
