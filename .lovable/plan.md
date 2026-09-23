# Home page rebuild below the hero (match the new references)

Scope: everything below the hero is rebuilt to match the five references. The hero and header stay exactly as they are. Order: What We Do, Our Approach, Selected Work, Insights, Final CTA, Footer.

## Global system
- Content width: max 1320px, with 40px side gutters on desktop. Every section uses the same left edge.
- Font: Manrope (already loaded) for everything, headings 600–700 with slightly tighter letter spacing, labels in wide-spaced green capitals. No serif.
- Backgrounds: very subtle alternating off-whites (#F7F7F3, #F4F4EE, #F8F8F4), cards #FCFCFA, pale green panels #EFF3EA, deep green #005F45 for buttons and the footer.
- Rounded corners: 12px on small cards, 16px on containers, 18px on large photos. Pill buttons with a right arrow. Light shadows only.
- Section padding 64–88px, based on content. No full-screen sections below the hero.
- Motion: one gentle fade-up per section (runs once), cards staggered 60ms, one smooth easing curve, and fade-ups are turned off for visitors who reduce motion.

## 1. What We Do
- Label, heading "Clarity in complex environments.", paragraph, and an "Explore all services" pill on the right.
- Three equal photo cards (these replace the rising step heights). Each card has a white bottom panel with a round green icon, a title, one line of text and a round arrow. On hover the card lifts slightly, the photo zooms in a little and the arrow slides right.
- Tall pale-green panel on the right: leaf icon, "Better evidence for a more inclusive tomorrow." and three real figures from the portfolio: 500+ Projects delivered, 13+ Years of experience, 3 Countries. The 100+/50+/20+ in the reference are placeholders and won't be used.
- Compact strip below with four items: Independent evidence, People centred, Real-world impact, Inclusive futures.
- Service names stay ADS's real services (Third-Party Monitoring, Research & Evaluation, Business & Advisory), and every link still goes to Services.

## 2. Our Approach
- Keeps the current four-step interaction (pointing, tapping or tabbing switches the photo).
- Restyled to match the reference: each step sits in a soft rounded box, the number is shown in a pale green circle, the timeline has ringed dots, and the selected step gets a faint green tint.
- Photo overlay: a small round play-style badge with the caption "People. Evidence. Change." There is no fake time length and no video player, since ADS has no video. The badge is decoration only.

## 3. Selected Work
- Header with an "Evidence in practice." heading and a "View all work" pill that goes to Insights.
- A large featured photo card with a dark lower shade, a "FEATURED WORK" label, a title, a line of text and a round arrow. Next to it, a pale-green "Real-world impact" panel with an "Explore our approach" pill that goes to About.
- Three smaller project cards underneath. All project names and funders come from ADS's real project list (for example SMLP, SERP, MEPS).

## 4. Insights
- "Ideas for a more resilient tomorrow." heading with "View all insights".
- Three cards and a pale-green "Knowledge today. A fairer tomorrow." card. ADS has no published articles, so these cards show the real services and approach themes as short summaries, not invented articles. Dates are left off.

## 5. Final CTA
- The photo fills the right side and fades softly into the background on the left, using a feathered blur rather than a white wash.
- Left side: "READY TO MAKE A DIFFERENCE?", "Let's talk about how we can work together." with "together." in green, a short paragraph and a "Get in touch" pill that goes to Contact.
- A small frosted card over the photo reads "Stronger partnerships. Greater impact."

## 6. Footer (every page)
- Deep green background with five columns: brand and short statement, Quick links, Services, Resources (Insights, Contact, Privacy), and Stay in touch.
- The email field is a pill with a round arrow button. Because the site has no mailing list, it opens an email to info@adsconstancy.com.
- Social icons are left out until you send real profile links. The bottom row has the copyright on the left and Privacy on the right. Terms and Accessibility are left out, since those pages don't exist.

## Photos
- The current photos are reused where they fit: the three service photos, the approach photos, the team photo and the field research photo.
- About four new photos will be made in the same style for the project and insight cards and the CTA (a woman in a green hijab talking with a consultant). These will use plain vests with no fake logos.

## Phone and tablet
- Tablet: smaller gaps and text. The What We Do panel moves below the cards.
- Phone: each section stacks in order, and the value strip becomes a 2×2 grid. In Our Approach the photo comes before the steps, which you tap. Selected Work shows the featured card, then the panel, then the projects. In the CTA the text comes first and the photo sits below with the card overlapping it.
- Checks at 1366×768, 1440×900, 1536×864, 1024 and 390, compared against the references.

## Technical details
- New components in `src/components/home/`: `SectionLabel`, `PillButton`, `ArrowButton`, `WhatWeDo`, `OurApproach` (the existing file is refactored), `SelectedWork`, `Insights`, `FinalCta`. The shared footer in `site-shell.tsx` is replaced with the new design.
- Tokens are added to `styles.css` (surfaces, green, radii, shadows, easing), and the unused `wwd-clip` diagonal is removed.
- The CTA fade uses `mask-image: linear-gradient(...)` on the photo, plus a blurred copy of the photo underneath for soft diffusion.
- Content comes from `site-data.ts`. Only existing routes are used.
- `src/routes/index.tsx` keeps `<HomeHero />`, then the new sections. The old "Built on context" and "Proven in the field" blocks are replaced.
