# ADS About page reference-matched rebuild

## Scope

Rebuild only the current About page and unify the navigation treatment across existing pages. Keep the homepage content and all other page content unchanged.

## Shared navigation

- Replace the floating glass inner-page navigation with the homepage’s compact, unboxed navigation structure.
- Keep the homepage version transparent with light text over its photograph.
- On inner pages, use the same spacing, wordmark, links, underline, CTA shape, and mobile menu, but with ADS green text/icons over the light page background.
- Keep Poppins across the website.
- Navigation order: Home, About, Services, Projects, Insights, Contact. “Projects” will point to the existing `/insights` project-highlights destination; no new page will be created.
- Use an off-white pill for “Get in touch” where the header has a green surface, and a pale-green/outlined equivalent where the header is transparent over a light page.

## About page architecture

Build the page as five content-driven bands, matching **About Us All Sections** for overall rhythm and the close-ups for internal proportions:

1. **About ADS masthead**
   - Warm off-white background and compact height.
   - Small “About ADS” eyebrow, large two-tone “About ADS” title, and the concise supporting line shown in the full-page reference.
   - Remove the current photograph, split hero, metrics, icons, and CTAs.

2. **Our Story**
   - Deep ADS green full-width section with light text.
   - Three-part desktop layout: concise story copy, large field/community photograph, and a compact journey timeline panel.
   - Reuse approved organization copy and existing imagery; add the image caption treatment from the reference.
   - Use only verified timeline facts: establishment in 2012 and verified current reach/experience. No illustrative reference years will become factual claims.
   - The “Our history” pill will remain a subtle in-page control rather than link to a nonexistent route.

3. **Mission & Values**
   - Pale green/off-white surface with a low-opacity botanical decoration.
   - “What guides our work.” heading, concise approved mission copy, and four reference-matched cards: Independence, Local knowledge, Practical action, Inclusive futures.
   - Restrained outline icons, borders, shadows, and hover lift.

4. **Where We Work**
   - Warm off-white surface with the reference heading and compact introduction.
   - Three country cards for Somalia, Kenya, and Ethiopia using suitable existing regional imagery and factual, non-specific descriptions.
   - Add the pale regional summary panel with pin icon and a subtle decorative East Africa silhouette.
   - “Explore our work” links to the existing project-highlights destination.

5. **Footer**
   - Reuse and refine the existing deep-green five-column footer so it follows Where We Work directly.
   - Keep only real routes, actual service names, the existing email action, and Privacy. Do not add social links, Terms, Accessibility, Careers, Blog, Publications, News, or Events without real destinations.

## Removal and component structure

- Remove the current About image hero, metrics block, mission/vision pair, six-value grid, office grid, and closing CTA.
- Add focused About components for the masthead, story/timeline, value cards, country cards, and regional panel rather than one monolithic page component.
- Keep the existing shared footer and route metadata, updating About metadata copy only if needed to match the final page.

## Visual and interaction details

- Use the existing ADS green and semantic color tokens; add only About-specific pale surfaces where needed.
- Keep containers near 1320px with responsive gutters, 12–16px card/image radii, pill controls, restrained borders, and subtle shadows.
- Apply one-time soft reveals, 2–3px card lift, 1.01 image scale, and 3–4px arrow movement with reduced-motion support.
- Preserve semantic heading order, descriptive image text, keyboard focus states, and accessible contrast.

## Responsive behavior

- Desktop: closely match the supplied 1366px composition and section density.
- Tablet: story content reflows without crowding; values become 2×2; location cards wrap cleanly.
- Mobile: green-text compact header with hamburger; story text, image, then timeline; values and country cards stack; regional panel follows the countries.

## Verification

- Compare the rendered About page directly with all four supplied references at 1366×768, 1440×900, tablet, and mobile sizes.
- Confirm the section order, dark-green Story treatment, removed old sections, compact heights, typography, image crops, navigation consistency, keyboard interaction, and absence of clipping or horizontal overflow.
- Check About, Services, Expertise, Insights, Contact, and Privacy to ensure the unified navigation works without changing their content.
- Confirm the preview builds cleanly and has no browser errors.