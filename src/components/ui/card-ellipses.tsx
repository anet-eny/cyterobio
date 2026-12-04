import type { CSSProperties } from "react";

/*
 * x, y = center in % of the card; w, h = size (the gradient itself is 1.4× larger, see card-glow).
 * color = background, shine = border.
 * drift = slow motion around the center: x, y = largest shift in % of the card width,
 * duration = seconds in one direction, delay = seconds (negative: starts in the middle of the motion).
 */
export type CardEllipse = {
  x: string;
  y: string;
  w: string;
  h: string;
  color: string;
  shine: string;
  drift: { x: number; y: number; duration: number; delay: number };
};

const layer =
  "@container pointer-events-none absolute inset-0 isolate overflow-hidden rounded-[inherit]";

/*
 * Moving glow ellipses of a card: one layer behind the content, the same ellipses again in the border.
 * Both copies share the drift values, so they move together. Later ellipses are on top.
 * The card needs position: relative and isolation: isolate; its content must stay below z-20.
 */
export default function CardEllipses({ ellipses }: { ellipses: CardEllipse[] }) {
  const renderEllipses = (colorKey: "color" | "shine") =>
    ellipses.map(({ x, y, w, h, drift, ...colors }, index) => (
      <span
        key={index}
        className="drift absolute -translate-1/2"
        style={
          {
            left: x,
            top: y,
            width: `calc(${w} * 1.4)`,
            height: `calc(${h} * 1.4)`,
            backgroundImage: `radial-gradient(closest-side, ${colors[colorKey]} 15%, transparent)`,
            "--drift-x": `${drift.x}cqw`,
            "--drift-y": `${drift.y}cqw`,
            "--drift-duration": `${drift.duration}s`,
            "--drift-delay": `${drift.delay}s`,
          } as CSSProperties
        }
      />
    ));

  return (
    <>
      <div aria-hidden="true" className={`${layer} -z-10`}>
        {renderEllipses("color")}
      </div>
      <div aria-hidden="true" className={`${layer} z-20`}>
        <div className="border-ring absolute inset-0 rounded-[inherit]">
          {renderEllipses("shine")}
        </div>
      </div>
    </>
  );
}
