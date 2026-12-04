import DriftingEllipses, {
  type DriftingEllipse,
} from "@/components/ui/drifting-ellipses";

/* color = background, shine = border */
export type CardEllipse = DriftingEllipse & { shine: string };

const layer =
  "@container pointer-events-none absolute inset-0 isolate overflow-hidden rounded-[inherit]";

/*
 * Moving glow ellipses of a card: one layer behind the content, the same ellipses again in the border.
 * Both copies share the drift values, so they move together.
 * The card needs position: relative and isolation: isolate; its content must stay below z-20.
 */
export default function CardEllipses({ ellipses }: { ellipses: CardEllipse[] }) {
  return (
    <>
      <div aria-hidden="true" className={`${layer} -z-10`}>
        <DriftingEllipses ellipses={ellipses} />
      </div>
      <div aria-hidden="true" className={`${layer} z-20`}>
        <div className="border-ring absolute inset-0 rounded-[inherit]">
          <DriftingEllipses
            ellipses={ellipses.map((ellipse) => ({
              ...ellipse,
              color: ellipse.shine,
            }))}
          />
        </div>
      </div>
    </>
  );
}
