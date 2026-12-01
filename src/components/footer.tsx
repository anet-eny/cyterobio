import { LogoMark } from "@/components/ui/logo-mark";
import { heading3 } from "@/lib/typography";

/*
 * Figma: footer 1440 × 381, neutral-900. Row at y 210: logo mark 68 × 68, email (24px),
 * LinkedIn icon 48 × 48 on the right. Not in the container on purpose (like the navbar):
 * Figma x 83 → px-20 from lg. The top of the footer is covered by Divider 2 (page.tsx).
 * LinkedIn: Remix Icon "linkedin-fill" inline; only a color change on hover (200ms).
 */
export default function Footer() {
  return (
    <footer className="bg-neutral-900 px-5 py-section lg:px-20">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3 lg:gap-4">
          <LogoMark className="size-12 shrink-0 text-primary-500 lg:size-17" />
          <p className={`${heading3} truncate text-primary-500`}>
            contact@cyterobio.com
          </p>
        </div>

        {/* TODO: LinkedIn profile URL (not known yet) */}
        <a
          href="#"
          aria-label="CyteroBio on LinkedIn"
          className="shrink-0 rounded-md text-primary-500 outline-primary-100 transition-colors duration-200 hover:text-primary-100 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
            className="size-10 lg:size-12"
          >
            <path d="M6.94048 4.99993C6.94011 5.81424 6.44608 6.54702 5.69134 6.85273C4.9366 7.15845 4.07187 6.97605 3.5049 6.39155C2.93793 5.80704 2.78195 4.93715 3.1105 4.19207C3.43906 3.44699 4.18654 2.9755 5.00048 2.99993C6.08155 3.03238 6.94097 3.91837 6.94048 4.99993ZM7.00048 8.47993H3.00048V20.9999H7.00048V8.47993ZM13.3205 8.47993H9.34048V20.9999H13.2805V14.4299C13.2805 10.7699 18.0505 10.4299 18.0505 14.4299V20.9999H22.0005V13.0699C22.0005 6.89993 14.9405 7.12993 13.2805 10.1599L13.3205 8.47993Z" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
