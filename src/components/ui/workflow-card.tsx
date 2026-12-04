import type { CSSProperties } from "react";
import { heading3Alt, paragraph } from "@/lib/typography";

/*
 * Figma: Workflow Card 380 × 289 (min-height from lg), solid primary-500, so it hides the dashed
 * connector behind it.
 * One glow ellipse (see card-glow and border-shine in globals.css): a 22rem circle, accent-300 mixed
 * with primary-300, because Figma's blend mode softens it. Each card passes only its center.
 * Hover: same glow and 2px lift as the service cards.
 */
type WorkflowCardProps = {
  title: string;
  text: string;
  points: string[];
  glow: { x: number; y: number }; // center of the ellipse in % of the card
};

export default function WorkflowCard({
  title,
  text,
  points,
  glow,
}: WorkflowCardProps) {
  const style = {
    "--e1-left": `calc(${glow.x}% - 11rem)`,
    "--e1-top": `calc(${glow.y}% - 11rem)`,
    "--e1-w": "22rem",
    "--e1-h": "22rem",
    "--e1-color":
      "color-mix(in oklab, var(--color-accent-300), var(--color-primary-300))",
    "--e1-alpha": "60%", // keeps the text contrast above 4.5:1
    "--e1-lighten": "60%",
  } as CSSProperties;

  return (
    <article
      style={style}
      className="card-glow border-shine relative isolate h-full rounded-[2.5rem] bg-primary-500 p-6 text-neutral-100 shadow-[0_0_20px] shadow-primary-100/20 transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_0_28px] hover:shadow-primary-100/30 motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:min-h-72 lg:px-7 lg:py-8"
    >
      <h3 className={heading3Alt}>{title}</h3>
      <p className={`${paragraph} mt-8`}>{text}</p>
      <ul className={`${paragraph} mt-4 space-y-1`}>
        {points.map((point) => (
          <li key={point} className="flex gap-1.5">
            <span aria-hidden="true">→</span>
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
}
