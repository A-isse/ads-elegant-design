# Home Hero Scale and Spacing Refinement

This pass only changes sizes and spacing. The layout, photo, colors, wording, links, buttons and country strip all stay the same. The goal is to shrink the text and buttons by about 15–20% so more of the photo shows.

## Header
- ADS wordmark: about 42px tall (down from about 53px). The divider line gets shorter to match.
- "Alliance for / Development Solutions": 16px, weight 500, line-height 1.12.
- Top padding 30px. Side padding 5vw, lined up with the hero text. No fixed tall header bar.
- Nav links: clamp(14px, 1vw, 16px), weight 500, spaced 36–40px apart. Link color is white at 88%, and the active link is full white. The green underline stays the width of the word.

## Hero content
- Text block max width 560px. Starts about 28vh down on desktop, 5vw from the left.
- Eyebrow: 12.5px, letter spacing 0.32em, about 70% white, 24px above the headline.
- Headline: clamp(52px, 5.2vw, 84px), weight 700, line-height 0.95, letter spacing -0.035em. Still two lines, white then green.
- Paragraph: clamp(16px, 1.25vw, 18px), line-height 1.55, max width 520px, about 74% white, 26px below the headline.
- Buttons: 32px below the paragraph and 15px apart. Both are 55px tall with 28px side padding, 15.5px/600 text and an 8–10px radius. The arrow is 17px.
- Secondary button: 1px border at 55% white. No glow or shadow.

## Country strip
- 11.5px, letter spacing 0.2em, 30px from the bottom. Lines are 1px at 32% white and slightly longer (about 360px each on large desktop).

## Photo and overlay
- The photo, its crop and its position stay the same, with the hero kept at full screen height.
- The dark overlay on the left gets a very slight reduction (about 0.92 to 0.86 at the edge) so more of the photo shows. Text stays easy to read.

## Tablet and mobile
- The same proportional reductions apply, capped by existing breakpoints. Phones keep a headline of about 44–56px and stacked buttons.

## Check
- Screenshots at 1366, 1440 and 1920 wide (plus 768 and 390), checked against the list in the request.

## Technical details
- Edits are limited to `src/components/home-hero.tsx` (sizing classes) and the `hero-overlay`, `hero-nav-link` rules in `src/styles.css`. No structural changes and no transforms.
