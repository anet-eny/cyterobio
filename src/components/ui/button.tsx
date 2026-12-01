import type { ReactNode } from "react";
import { heading3 } from "@/lib/typography";

/*
 * Outlined pill button (Figma: Button in the CTA, 137 × 66). No hover in Figma:
 * on hover the border lights up and the fill turns blue; only colors change (200ms).
 * Focus ring matches the portfolio tabs.
 */
type ButtonProps = {
  children: ReactNode;
};

export default function Button({ children }: ButtonProps) {
  return (
    <button
      type="button"
      className={`${heading3} cursor-pointer rounded-full border border-primary-100/50 bg-neutral-900/60 px-6 py-4 text-primary-100 outline-primary-100 transition-colors duration-200 hover:border-primary-100 hover:bg-primary-500/40 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none`}
    >
      {children}
    </button>
  );
}
