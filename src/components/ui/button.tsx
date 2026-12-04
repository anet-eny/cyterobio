import type { ReactNode } from "react";
import { heading3 } from "@/lib/typography";

/*
 * Outlined pill button (Figma: Button in the CTA, 137 × 66). No hover in Figma:
 * on hover the border lights up, the fill turns blue and the button gets the same glow and 2px lift
 * as the portfolio tabs. The focus ring matches the tabs too.
 * With href it renders a link. small: compact size for the navbar, with the fill colors swapped
 * (blue, dark on hover).
 */
type ButtonProps = {
  children: ReactNode;
  href?: string;
  small?: boolean;
};

export default function Button({ children, href, small }: ButtonProps) {
  const variant = small
    ? "bg-primary-500/40 px-5 py-2.5 text-base hover:bg-neutral-900/60 xl:px-6 xl:text-lg"
    : `${heading3} bg-neutral-900/60 px-6 py-4 hover:bg-primary-500/40`;
  const className = `${variant} inline-block cursor-pointer rounded-full border border-primary-100/50 text-primary-100 outline-primary-100 transition duration-300 ease-out hover:-translate-y-0.5 hover:border-primary-100 hover:shadow-[0_0_20px] hover:shadow-primary-100/30 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none motion-reduce:hover:translate-y-0`;

  if (href)
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );

  return (
    <button type="button" className={className}>
      {children}
    </button>
  );
}
