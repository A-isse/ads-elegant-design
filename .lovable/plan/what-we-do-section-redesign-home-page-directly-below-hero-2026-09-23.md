# "What We Do" section redesign (home page, directly below hero)

Scope: replace only the current "What we do" block on the home page. The hero, the header, and every section below stay unchanged.

## What you will see
- A warm off-white band (#F8F7F2) with a large, left-aligned intro:
  - "WHAT WE DO": bigger green label with wide letter spacing
  - "Clarity in complex / environments.": set in an elegant serif, smaller than now, two lines
  - The short paragraph: "We combine local knowledge and multidisciplinary expertise to deliver independent, evidence-based solutions for a more resilient tomorrow."
  - The area to the right of the intro stays empty on purpose
- Three photo cards that rise from left to right (short, medium, tall), with their bottom edges lined up. The first card lines up exactly with the left edge of the intro.
- Each card: a photo on top with the service name in white serif at the top left, then a sharp diagonal cut (no fade) into a near-white area. That area holds a one-line description and a green "View service →" link. There are no numbers, icons or dashes.
- A subtle border, a soft floating shadow, and a faint shadow along the photo's diagonal edge. On hover the card lifts slightly, the photo zooms in a tiny amount, and the arrow slides right.
- Descriptions:
  - Third-Party Monitoring: "Independent field monitoring that makes delivery accountable."
  - Research, Surveys & Evaluation: "Rigorous evidence for clearer decisions."
  - Business & Advisory: "Practical solutions that turn findings into action."
- Nothing is added under the cards: no country strip and no slogan.

## Responsive
- Desktop (1200px and up): the rising steps are clear, at roughly 430, 520 and 610px tall.
- Tablet (900–1199px): still three columns, with gentler steps (about 430, 470 and 510px).
- Below 900px: two columns, then one, with the cards stacked in order. The mobile heading is about 44px.

## Photos
- The three photos are new, made to match the reference themes: a field monitor with a tablet, field research with note-taking, and an advisory conversation. The current hero photo and team photo stay where they are.

## Technical details
- New `src/components/what-we-do.tsx` with `WhatWeDoSection`, `SectionIntro`, `ServiceGrid` and a reusable `ServiceCard` (props: title, image, alt, description, heightClass).
- The grid is `grid lg:grid-cols-[0.95fr_1fr_1.08fr] items-end gap-7`, with a different min-height per card. No absolute positioning.
- Photo layer: clip-path polygon diagonal plus `filter: drop-shadow(0 8px 14px rgba(0,0,0,.08))` on a wrapper so the shadow follows the cut.
- Add the Instrument Serif font via `<link>` in `__root.tsx` and a `--font-serif` token. Add tokens in `styles.css`: `--surface-warm` #F8F7F2, card #FCFCFA, title #101820, muted #6B7889, green #007650, border rgba(18,46,38,.12), and the card shadow.
- All links keep going to `/services`. The service names become `<h3>`, the section title is `<h2>`, and the links get visible focus states.
- In `src/routes/index.tsx`, replace only the first `<section>` after `<HomeHero />`. Generate 3 JPGs in `src/assets/`.
- Check the result against the reference at 1440, 1024 and 390px with Playwright.
