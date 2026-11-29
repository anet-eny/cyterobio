import type { ReactNode } from "react";
import { heading3Alt, paragraph } from "@/lib/typography";

/*
 * Figma: Service Card 392 × 270, padding ~40px, radius ~40px.
 * Card effects (glow in the border, border shine, ellipses) come later as absolute layers
 * inside the article; the content wrapper is z-10 so it stays above them.
 * Title line-height 1.3 instead of the style's 100 %: matches the two-line titles in the screenshot.
 * Needs "!" because leading-none from heading3Alt has the same specificity and comes later in the CSS.
 */
type ServiceCardProps = {
  title: string;
  children: ReactNode;
};

export default function ServiceCard({ title, children }: ServiceCardProps) {
  return (
    <article className="relative isolate overflow-hidden rounded-[2.5rem] border border-primary-300/40 bg-primary-700/30 p-6 xl:p-10">
      <div className="relative z-10">
        <h3 className={`${heading3Alt} leading-[1.3]!`}>{title}</h3>
        <p className={`${paragraph} mt-4`}>{children}</p>
      </div>
    </article>
  );
}
