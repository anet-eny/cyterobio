import { Logo } from "@/components/ui/logo";

/* Figma: 1440 × 158, logo 265 × 78 at x 54 / y 40. Not in the container on purpose. */
export default function Navbar() {
  return (
    <header className="bg-primary-700 px-5 py-5 lg:px-14 lg:py-10">
      {/* Logo height: 48px at 375px → 78px (Figma) at 1280px */}
      <Logo className="h-[clamp(3rem,2.2232rem+3.3149vw,4.875rem)] w-auto text-primary-100" />
    </header>
  );
}
