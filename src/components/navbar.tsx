"use client";

import Link from "next/link";
import Button from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";

const links = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "How we work", href: "#how-we-work" },
];

const linkStyle =
  "rounded-md text-base text-primary-100 outline-primary-100 transition-colors duration-200 hover:text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none xl:text-lg";

/* Mobile menu: when it opens, the items slide in from the left one after another
   (@starting-style is the state they start from; the delay is set per item). */
const menuItemStyle =
  "transition-[opacity,translate] duration-300 ease-out starting:-translate-x-4 starting:opacity-0 motion-reduce:transition-none";

/*
 * Figma: 1440 × 158, logo 265 × 78 at x 54 / y 40. Not in the container on purpose.
 * Links and the Contact button are not in Figma.
 *
 * The hero molecule reaches up into the navbar. From lg its left edge is at 75.5 % of the window
 * (from 1440px: center + 23rem), so the header's right padding starts there: the links are centered
 * between the logo and the molecule, and the button sits to the right of the molecule.
 * Below lg the links are in a menu. It uses the native popover, which handles Esc, a click outside
 * and aria-expanded; the only JavaScript closes it after a click on a link.
 */
export default function Navbar() {
  return (
    <header className="relative flex items-center justify-between bg-primary-700 px-5 py-5 lg:py-10 lg:pr-[max(24.5%,calc(50%-23rem))] lg:pl-14">
      {/* Logo height: 48px at 375px → 78px (Figma) at 1280px */}
      <Link
        href="/"
        className="shrink-0 rounded-md outline-primary-100 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <Logo className="h-[clamp(3rem,2.2232rem+3.3149vw,4.875rem)] w-auto text-primary-100" />
      </Link>

      <nav aria-label="Main" className="mx-auto hidden lg:block">
        <ul className="flex gap-6 whitespace-nowrap xl:gap-10">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkStyle}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="absolute right-6 hidden lg:block xl:right-10 min-[90rem]:right-14">
        <Button href="#contact" small>
          Contact
        </Button>
      </div>

      <button
        type="button"
        popoverTarget="menu"
        aria-label="Menu"
        className="cursor-pointer rounded-md p-2 text-primary-100 outline-primary-100 focus-visible:outline-2 lg:hidden"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
          className="size-8"
        >
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <div
        id="menu"
        popover="auto"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a"))
            event.currentTarget.hidePopover();
        }}
        className="absolute inset-x-5 top-24 bottom-auto w-auto rounded-[2rem] border border-primary-300/60 bg-neutral-900 p-6 md:left-auto md:top-28 md:w-72 lg:hidden"
      >
        <nav aria-label="Main">
          <ul className="space-y-4">
            {links.map((link, index) => (
              <li
                key={link.href}
                className={menuItemStyle}
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <a href={link.href} className={`${linkStyle} block py-1`}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div
            className={`mt-6 ${menuItemStyle}`}
            style={{ transitionDelay: `${links.length * 60}ms` }}
          >
            <Button href="#contact" small>
              Contact
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
