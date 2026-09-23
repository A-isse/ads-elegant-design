# "Our Approach" section (home page, directly below What We Do)

Scope: add one new section between What We Do and the green "Built on context" section. The hero, header, What We Do and everything below stay unchanged.

## What you will see
- The same warm off-white background as What We Do, so the two sections flow together.
- Left column (about 54%):
  - "OUR APPROACH" in green capitals with wide letter spacing
  - "From evidence / to action." in the same elegant serif as What We Do, on two lines
  - The short paragraph: "We listen, learn and work alongside communities and partners to turn evidence into practical solutions that create lasting change."
  - A large, wide photo with slightly rounded corners and a short white italic phrase at the top left with a small green line under it ("Listen first.", "Real insights.", "Built together.", "Progress that lasts.")
- Right column (about 46%): a thin green vertical line with a dot for each of the four steps:
  - 01 Understand: "Context before conclusions."
  - 02 Investigate: "Evidence from the ground."
  - 03 Design: "Solutions built for reality."
  - 04 Deliver: "Action that creates measurable progress."
  - Large pale serif numbers, serif titles, grey descriptions and faint lines between the steps.
- The small "PEOPLE INSIGHTS SOLUTIONS IMPACT" line and the leaf shadow from the reference are left out, as you asked for no extra decoration. I can add them if you want.

## How it behaves
- Understand is selected when the page loads.
- Pointing at a step, tabbing to it with the keyboard, or tapping it on a phone selects it:
  - its number and title turn green
  - its dot gets bigger and gets a soft pale-green ring
  - a very faint green tint appears behind the step, with a green arrow on the right
  - the photo fades smoothly (about 450ms) to that step's picture
- The last step you selected stays selected. The photos never change on their own, and clicking a step never opens a new page.
- All four photos load in advance, so switching never shows a blank frame.

## Screen sizes
- Desktop: two columns, with the left edge lined up with What We Do.
- Tablet (900–1199px): still two columns, with a smaller heading, numbers and gaps.
- Below 900px: one column in this order: label, heading, paragraph, photo, then the steps. Numbers are about 52px and titles about 26px, and each step is at least 88px tall so it is easy to tap.

## Photos
- Four photos, one per step. Two already exist and fit well (field research, and the team reviewing maps). Two new ones will be made to match the other themes:
  - Understand: community conversation (new)
  - Investigate: field interview with note-taking (the existing field research photo)
  - Design: team reviewing documents and maps (the existing team photo)
  - Deliver: field monitor checking progress on site (new)

## Technical details
- New `src/components/our-approach.tsx`: a `stages` array (id, number, title, description, image, alt, caption, objectPosition) and one `activeStage` state.
- Each step is a `<button type="button">` with `onMouseEnter`, `onFocus` and `onClick` all calling `setActiveStage`, plus `aria-pressed`. The photo area has `aria-live="polite"` alt text.
- The photo area stacks all four `<img>` layers absolutely, shows the active one at opacity 1 and scale 1, and the others at opacity 0 and scale 1.015 (transition 450ms). This also preloads the images. No new libraries.
- Tokens are reused from styles.css (`wwd-bg`, `wwd-title`, `wwd-muted`, `wwd-green`, `font-serif`). The timeline line is a 1px absolute element, and the nodes are 11px (inactive) or 18px with a `0 0 0 7px rgba(0,120,80,.10)` ring (active).
- The container uses the same max-width and padding as `WhatWeDoSection`, with py of about 100px on desktop.
- `src/routes/index.tsx`: insert `<OurApproachSection />` after `<WhatWeDoSection />`.
- Check at 1440, 1024 and 390px with Playwright by hovering over or tapping each step and comparing screenshots.
