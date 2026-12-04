import type { CSSProperties } from "react";

/*
 * x, y = center in % of the parent layer; w, h = size (the gradient itself is 1.4× larger, see card-glow).
 * drift = slow motion around the center: x, y = largest shift in % of the layer width,
 * duration = seconds in one direction, delay = seconds (negative: starts in the middle of the motion).
 */
export type DriftingEllipse = {
  x: string;
  y: string;
  w: string;
  h: string;
  color: string;
  drift: { x: number; y: number; duration: number; delay: number };
};

/*
 * Slowly moving glow ellipses; later ones are on top.
 * The parent layer needs: @container (drift is in % of its width), position: absolute, overflow: hidden.
 */
export default function DriftingEllipses({
  ellipses,
}: {
  ellipses: DriftingEllipse[];
}) {
  return ellipses.map(({ x, y, w, h, color, drift }, index) => (
    <span
      key={index}
      className="drift absolute -translate-1/2"
      style={
        {
          left: x,
          top: y,
          width: `calc(${w} * 1.4)`,
          height: `calc(${h} * 1.4)`,
          backgroundImage: `radial-gradient(closest-side, ${color} 15%, transparent)`,
          "--drift-x": `${drift.x}cqw`,
          "--drift-y": `${drift.y}cqw`,
          "--drift-duration": `${drift.duration}s`,
          "--drift-delay": `${drift.delay}s`,
        } as CSSProperties
      }
    />
  ));
}
