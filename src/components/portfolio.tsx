"use client";

import Image from "next/image";
import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { heading1, heading2, heading3, paragraph } from "@/lib/typography";

const products = [
  {
    id: "vegf",
    tab: "VEGF-Pro",
    description:
      "Engineered VEGF with improved thermostability and enhanced expression in E.\u00a0coli. Designed for cell culture, angiogenesis assays and tissue engineering applications that call for consistent, long-lasting bioactivity.",
    chainLength: "165 amino acids per monomer (~19 kDa, homodimer ~38 kDa)",
    buffer: "PBS, pH 7.4",
    image: "/images/vial-vegf.png",
  },
  {
    id: "tgf",
    tab: "TGF-β3-Pro",
    description:
      "Stabilised TGF-β3 variant optimised for high-yield expression in E.\u00a0coli. Suited to studies of scarless wound healing, chondrogenic differentiation and stem cell research, where reliable and reproducible activity matters.",
    chainLength: "112 amino acids per monomer (~12.5 kDa, homodimer ~25 kDa)",
    buffer: "4 mM HCl",
    image: "/images/vial-tgf.png",
  },
  {
    id: "pdgf",
    tab: "PDGF-BB-Pro",
    description:
      "Computationally improved PDGF with enhanced stability and expression yield. Ideal for wound-healing research, cell proliferation assays and regenerative matrices.",
    chainLength: "109 amino acids per monomer (~12 kDa, homodimer ~24 kDa)",
    buffer: "10 mM acetic acid",
    image: "/images/vial-pdgf.png",
  },
];

/*
 * Glow ellipses of the card (see card-glow and border-shine in globals.css), estimated from the
 * Figma screenshot. x, y = center in % of the card. Sizes are lengths, not %, so the ellipses stay
 * round on the tall, narrow mobile card (Chrome rejects % mixed with lengths in gradient radii).
 * secondary-500 and accent-300 are mixed with a blue token, because Figma's blend mode softens them.
 */
const purple =
  "color-mix(in oklab, var(--color-secondary-500), var(--color-primary-300))";

const ellipses = [
  // bottom left
  {
    x: "10%",
    y: "97%",
    w: "clamp(20rem, 43vw, 33rem)",
    h: "clamp(20rem, 40vw, 29rem)",
    color: "var(--color-glow-mauve)",
    shine: "color-mix(in oklab, var(--color-secondary-100) 65%, transparent)",
  },
  // left
  {
    x: "0%",
    y: "38%",
    w: "clamp(18rem, 30vw, 23rem)",
    h: "clamp(18rem, 35vw, 25rem)",
    color: purple,
    shine: "var(--color-secondary-100)",
  },
  // bottom right (before top right, so its color stays on top in the border)
  {
    x: "98%",
    y: "78%",
    w: "clamp(18rem, 34vw, 26rem)",
    h: "clamp(18rem, 35vw, 26rem)",
    color:
      "color-mix(in oklab, var(--color-accent-300), var(--color-primary-500))",
    shine:
      "color-mix(in oklab, var(--color-accent-500), var(--color-neutral-100) 25%)",
  },
  // top right
  {
    x: "99%",
    y: "17%",
    w: "clamp(18rem, 35vw, 27rem)",
    h: "clamp(18rem, 40vw, 29rem)",
    color: purple,
    shine: "var(--color-secondary-100)",
  },
];

const cardStyle = Object.fromEntries(
  ellipses.flatMap(({ x, y, w, h, color, shine }, index) => {
    const name = `--e${index + 1}`;
    return [
      [`${name}-left`, `calc(${x} - ${w} / 2)`],
      [`${name}-top`, `calc(${y} - ${h} / 2)`],
      [`${name}-w`, w],
      [`${name}-h`, h],
      [`${name}-color`, color],
      [`${name}-shine`, shine],
    ];
  }),
) as CSSProperties;

/*
 * Tabs pattern (WAI-ARIA, automatic activation): only the active tab is in the Tab order,
 * ArrowLeft / ArrowRight move to the previous / next tab (wrapping) and select it.
 *
 * All three panels stay in the DOM in the same grid cell; inactive ones are `invisible`.
 * So the card is always as tall as the longest panel (no height jump when switching),
 * hidden panels are skipped by screen readers and Tab, and all three vials are laid out,
 * so lazy loading fetches them together when the card comes near the viewport.
 * Switching tabs cross-fades the two panels.
 *
 * The product name never breaks at its hyphens (whitespace-nowrap).
 * The vial PNG is transparent on the left for 31.6 % of its width (≥ 116px from lg), so from lg it
 * is pulled 112px into the text column (-ml-28). The column gets wider and the titles stay
 * on one line from 1024px; only the transparent edge overlaps (pointer-events-none keeps text selectable).
 *
 * Figma: card 1235 × 572, text at x 117, vial 470 × 470 on the right.
 * Below lg: tabs wrap and the vial (max 280px) sits above the text.
 * Tab hover: like the service cards but softer: glow (shadow 20px, primary-100 / 30 %) and a 2px lift.
 */
export default function Portfolio() {
  const [active, setActive] = useState(0);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    let next: number;
    if (event.key === "ArrowRight") next = (active + 1) % products.length;
    else if (event.key === "ArrowLeft")
      next = (active - 1 + products.length) % products.length;
    else return;

    event.preventDefault();
    setActive(next);
    document.getElementById(`tab-${products[next].id}`)?.focus();
  }

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="bg-gradient-2 py-section"
    >
      <div className="container">
        <h2 id="portfolio-heading" className={`${heading2} mx-auto uppercase`}>
          Our portfolio
        </h2>

        <div
          role="tablist"
          aria-label="Products"
          className="mt-12 flex flex-wrap justify-center gap-4 lg:mt-16 lg:gap-10"
        >
          {products.map((product, index) => (
            <button
              key={product.id}
              type="button"
              role="tab"
              id={`tab-${product.id}`}
              aria-selected={index === active}
              aria-controls={`panel-${product.id}`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={handleKeyDown}
              className={`${heading3} cursor-pointer rounded-full border px-6 py-3 text-primary-100 outline-primary-100 transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_0_20px] hover:shadow-primary-100/30 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:py-4 ${
                index === active
                  ? "border-primary-100/60 bg-primary-500"
                  : "border-primary-300/60"
              }`}
            >
              {product.tab}
            </button>
          ))}
        </div>

        <div
          style={cardStyle}
          className="card-glow card-band border-shine relative isolate mt-12 grid rounded-[2.5rem] bg-primary-700 p-6 shadow-[0_0_20px] shadow-primary-100/20 sm:p-10 lg:mt-20 xl:py-16 xl:pr-16 xl:pl-28"
        >
          {products.map((product, index) => (
            <div
              key={product.id}
              role="tabpanel"
              id={`panel-${product.id}`}
              aria-labelledby={`tab-${product.id}`}
              tabIndex={0}
              className={`col-start-1 row-start-1 grid items-center gap-8 rounded-2xl outline-primary-100 transition-[opacity,visibility] duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none lg:grid-cols-[1fr_auto] ${
                index === active ? "" : "invisible opacity-0"
              }`}
            >
              <div>
                <h3 className={`${heading1} text-secondary-100`}>
                  Recombinant{" "}
                  <span className="whitespace-nowrap">{product.tab}</span>
                </h3>
                <p className={`${paragraph} mt-8 max-w-xl`}>
                  {product.description}
                </p>
                <dl className="mt-8 space-y-6">
                  <div>
                    <dt className={heading3}>Chain length</dt>
                    <dd className={paragraph}>{product.chainLength}</dd>
                  </div>
                  <div>
                    <dt className={heading3}>Typical dissolution buffer</dt>
                    <dd className={paragraph}>{product.buffer}</dd>
                  </div>
                </dl>
              </div>

              <Image
                src={product.image}
                alt={`Vial of Recombinant ${product.tab}`}
                width={1080}
                height={1080}
                sizes="(min-width: 1024px) min(36vw, 470px), 280px"
                className="pointer-events-none order-first mx-auto aspect-square w-full max-w-70 lg:order-none lg:-ml-28 lg:w-[min(36vw,29.375rem)] lg:max-w-none"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
