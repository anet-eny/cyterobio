# Cytero Bio

Landing page for a fictional B2B biotech company specialising in computationally designed protein engineering and stabilised recombinant growth factors (VEGF, TGF-β3, PDGF-BB) for research use.

Built with Next.js 16, TypeScript, and Tailwind v4.

## Key Learnings

- Building a website with Claude Code — plan-first workflow (plan mode, approval, then code), one section per session and one commit per section, reviewing diffs before every commit
- Writing rules for AI — CLAUDE.md as a context file with stack, naming conventions, token rules, responsive rules, and decisions made along the way; reusing conventions from an earlier project as a reference
- Designing in Figma — building the desktop prototype with Auto Layout, color and text styles, reusable components, and card effects; learning what a design needs so it can be handed over to code
- Building a design system — color palette in oklch, gradients as tokens, typography styles
- 3D molecules and product visuals in Blender — modelling and rendering proteins and vials with Cycles, applying the label design as a texture on the vial model
- Vector graphics in Affinity — drawing and cleaning up the logo, creating the vial label
- Responsive SVG — dashed dividers and a connector line built as a single stretchable path with `preserveAspectRatio="none"` and `vector-effect: non-scaling-stroke`, so the dashes keep their size at any width

## View Project

https://cyterobio.vercel.app
