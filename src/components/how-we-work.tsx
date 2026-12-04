import WorkflowCard from "@/components/ui/workflow-card";
import WorkflowConnector from "@/components/ui/workflow-connector";
import { heading2 } from "@/lib/typography";

/*
 * Figma (1440 frame): 5 cards 380 × 289 in a zig-zag; tops 0 / 117 / 511 / 694 / 1027px from the
 * first card, cards area 1316px high.
 *
 * From lg the cards are absolutely positioned inside the <ol>:
 * - top: fixed rem values from Figma (card width is fixed, so card heights never grow)
 * - left: based on the free space S = container width − 2 × 380px (S = 480px at 1440px).
 *   Left cards: a · S, right cards: 380px + b · S, with a / b taken from Figma.
 *   So the layout is exact at 1440px, scales smoothly down to 1024px (S = 196px) and the cards
 *   that overlap vertically (1/2, 3/4) always keep a gap of ≈ 0.39 · S between them.
 * The connector (ui/workflow-connector.tsx) sits before the <ol> in a shared relative wrapper,
 * positioned with the same formulas, so the cards cover it.
 * md–lg (768–1023px): two columns, two cards per row, card 5 alone on the left in the third row
 * (from 768px a column is ≥ 342px, enough for the longest bullet on one or two lines).
 * Below md: one stacked column. No connector below lg.
 */
const steps = [
  {
    title: "Get in touch",
    glow: { x: 100, y: 100 },
    text: "Tell us about your molecule and what you want to improve.",
    points: [
      "Your protein or enzyme and its application",
      "Your goal, e.g. higher thermostability",
    ],
    position: "lg:top-0 lg:left-[calc((100%-47.5rem)*0.204)]",
  },
  {
    title: "Confidentiality first",
    glow: { x: 7, y: 8 },
    text: "We protect your IP and know-how from the very first exchange.",
    points: [
      "CDA signed before sharing details",
      "MTA where material is exchanged",
      "Your know-how stays yours",
    ],
    position:
      "lg:top-[7.3125rem] lg:left-[calc(23.75rem+(100%-47.5rem)*0.596)]",
  },
  {
    title: "Feasibility analysis",
    glow: { x: 65, y: 12 },
    text: "We run the first round of in silico analysis at no cost.",
    points: [
      "Review of your molecule",
      "Assessment of how feasible stabilisation is",
      "Clear recommendation on the next steps",
    ],
    position: "lg:top-[31.9375rem] lg:left-[calc((100%-47.5rem)*0.383)]",
  },
  {
    title: "Design & optimisation",
    glow: { x: 35, y: 85 },
    text: "We engineer improved variants computationally and select the best candidates.",
    points: [
      "In silico design of stabilising modifications",
      "Ranking of the most promising variants",
      "Regular updates as the project progresses",
    ],
    position:
      "lg:top-[43.375rem] lg:left-[calc(23.75rem+(100%-47.5rem)*0.777)]",
  },
  {
    title: "Expression & validation",
    glow: { x: 78, y: 88 },
    text: "We produce the variants and confirm the improvement experimentally.",
    points: [
      "Expression in E. coli",
      "Measured stability and activity of the new molecule",
    ],
    position: "lg:top-[64.1875rem] lg:left-[calc((100%-47.5rem)*0.49)]",
  },
];

export default function HowWeWork() {
  return (
    <section
      id="how-we-work"
      aria-labelledby="how-we-work-heading"
      className="bg-gradient-2 py-section"
    >
      <div className="container">
        <h2
          id="how-we-work-heading"
          className={`${heading2} mx-auto uppercase`}
        >
          How we work together
        </h2>

        <div className="relative mt-12 lg:mt-28">
          <WorkflowConnector />
          <ol className="mx-auto grid max-w-xl gap-6 md:max-w-none md:grid-cols-2 lg:relative lg:block lg:h-[82.25rem]">
            {steps.map((step) => (
              <li
                key={step.title}
                className={`lg:absolute lg:w-[23.75rem] ${step.position}`}
              >
                <WorkflowCard
                  title={step.title}
                  text={step.text}
                  points={step.points}
                  glow={step.glow}
                />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
