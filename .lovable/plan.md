# Global refinement pass (typography, spacing, background, motion)

No redesign. Same content, photos, section order, layouts and interactions. Only the look and feel gets tighter, softer and smoother.

## What you will see
- **Modern sans-serif everywhere.** The elegant serif goes away. "Clarity in complex environments.", "From evidence to action.", the service card titles, the step names and the step numbers all switch to a clean, slightly heavy modern font (Apple system font first, with Manrope as backup, which is already loaded). Headings use semibold weight, with slightly tight letter spacing. Nothing uses a thin weight.
- **Softer background.** The page, the header and the other pages all use warm off-white (#F7F7F3) instead of bright white. Cards are a touch lighter (#FCFCFA), with thin, soft borders.
- **Tighter sections.** Less space above and below every home page section, about 70–90px on laptops and 56–64px on phones, and smaller gaps between sections. Section headings get smaller (about 42–62px) and stop growing on big screens. Content sits in one shared width (up to about 1360px), so the hero text, the cards and the timeline start on the same left edge.
- **More compact "Our Approach."** Smaller title and gaps, and a slightly wider, shorter photo (16:9). Step rows are about 105–115px tall and the numbers about 60–68px. It keeps the same look and behaviour when you point at or tap a step.
- **Smoother motion.** Every hover and fade uses one gentle ease-out curve:
  - Cards lift 3–4px and their photo zooms in slightly, inside the slanted edge.
  - Menu links get an underline that draws in from the left.
  - The main button brightens slightly and its arrow shifts.
  - The outline button gets a faint fill.
  - The step photo fades over about 400ms with a tiny settle.
- **Scroll reveals.** As each section scrolls into view, its label, heading and text fade up gently once, and the cards follow one after another. Motion is turned off for visitors who ask their device to reduce motion.
- **Hero:** the layout stays the same. Only the font changes, and the header links get the new underline motion.

## Checks
Screenshots of the home page at 1366×768, 1440×900, 1536×864, 1920×1080, 1024 and 390, plus hover and tap tests on the cards and the steps.

## Technical details
- `styles.css`:
  - `--font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Manrope, Inter, sans-serif`.
  - Point `--font-serif` usages to sans by removing `font-serif` classes.
  - Set `--background` and `--color-wwd-bg` to #F7F7F3, with a `--ease-premium: cubic-bezier(.22,1,.36,1)` token.
  - Borders at rgba(18,45,38,.10), .16 on hover. Shadows at 0 12px 30px /.06, hover 0 16px 38px /.08. Radius scale 8/10/12/16.
  - Add `@utility container-site` (width min(90%,1360px)), `section-pad` (padding-block clamp(56px,7vw,92px)) and `reveal-on-scroll` (initial opacity 0 and translateY(12px); `.is-visible` animates 600ms).
- New `src/hooks/use-reveal.ts`: an IntersectionObserver that runs once and adds `is-visible`. Children stagger through a `--d` delay of about 70ms.
- `what-we-do.tsx`, `our-approach.tsx`, `home-hero.tsx`, `index.tsx`: font, size and weight classes, spacing, container and reveal hooks only. No `min-h-screen` on sections after the hero. Remove the `rounded-[1.75rem]` style radii from the lower home sections.
- Other pages inherit the background, font, shadows and radius tokens automatically. Their layouts are unchanged.
