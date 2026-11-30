import { heading3Alt, paragraph } from "@/lib/typography";

/*
 * Figma: Workflow Card 380 × 289 (min-height from lg). Card effects (glow, border shine) come later.
 * The background is its own layer behind the content (backdrop-blur, as in the hero), so the
 * card really hides the dashed connector behind it and the blur is not on the text's parent.
 */
type WorkflowCardProps = {
  title: string;
  text: string;
  points: string[];
};

export default function WorkflowCard({
  title,
  text,
  points,
}: WorkflowCardProps) {
  return (
    <article className="relative isolate h-full rounded-[2.5rem] border border-primary-100/30 p-6 lg:min-h-72 lg:px-7 lg:py-8">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 rounded-[2.5rem] bg-primary-500/60 backdrop-blur-md"
      />
      <h3 className={heading3Alt}>{title}</h3>
      <p className={`${paragraph} mt-8`}>{text}</p>
      <ul className={`${paragraph} mt-4 space-y-1`}>
        {points.map((point) => (
          <li key={point} className="flex gap-1.5">
            <span aria-hidden="true">→</span>
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
}
