import type { CSSProperties, ReactNode } from "react";
import { heading3Alt, paragraph } from "@/lib/typography";

/*
 * Figma: Service Card 392 × 270, padding ~40px, radius 40px, fill neutral-800,
 * shadow 0 0 20px primary-100 / 20 %.
 * Effects (see card-glow and border-shine in globals.css):
 * - ellipse 1 "rose": secondary-500 (Figma: "Blend" #884157, swapped by the designer), 360 × 241 px → 91.8 % × 89.3 % of the card,
 *   Figma blend screen + opacity 0.7 → 70 % alpha; in the border plus-lighter → lightened 50 %.
 * - ellipse 2 "blue": primary-700, 360 × 360 px → 91.8 % × 133.3 %; in the border lightened 40 %.
 * The border is bright only where the ellipses are (see border-shine).
 * Hover (not in Figma, requested by the designer): stronger glow (shadow 28px, primary-100 / 30 %)
 * and a 2px lift; with reduced motion only the glow changes, without a transition.
 * Each card passes only the ellipse positions (left, top in % of the card).
 * Title line-height 1.3 instead of the style's 100 %: matches the two-line titles in the screenshot.
 * Needs "!" because leading-none from heading3Alt has the same specificity and comes later in the CSS.
 */
type Position = [left: number, top: number];

type ServiceCardProps = {
  title: string;
  ellipses: { rose: Position; blue: Position };
  children: ReactNode;
};

export default function ServiceCard({
  title,
  ellipses,
  children,
}: ServiceCardProps) {
  const style = {
    "--e1-left": `${ellipses.rose[0]}%`,
    "--e1-top": `${ellipses.rose[1]}%`,
    "--e1-w": "91.8%",
    "--e1-h": "89.3%",
    "--e1-color": "var(--color-secondary-500)",
    "--e1-alpha": "70%",
    "--e1-lighten": "50%",
    "--e2-left": `${ellipses.blue[0]}%`,
    "--e2-top": `${ellipses.blue[1]}%`,
    "--e2-w": "91.8%",
    "--e2-h": "133.3%",
    "--e2-color": "var(--color-primary-700)",
    "--e2-lighten": "40%",
  } as CSSProperties;

  return (
    <article
      style={style}
      className="card-glow card-lines border-shine relative isolate rounded-[2.5rem] bg-neutral-800 p-6 shadow-[0_0_20px] shadow-primary-100/20 transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_0_28px] hover:shadow-primary-100/30 motion-reduce:transition-none motion-reduce:hover:translate-y-0 xl:p-10"
    >
      <div className="relative z-10">
        <h3 className={`${heading3Alt} leading-[1.3]!`}>{title}</h3>
        <p className={`${paragraph} mt-4`}>{children}</p>
      </div>
    </article>
  );
}
