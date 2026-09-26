# Projects page rebuild — match the mockup

The header and footer stay exactly as they are today. Only the Projects page content changes.

## Page, top to bottom

1. **Hero** (warm off-white)
   - Left: "OUR WORK" label, "Projects with practical impact.", short intro, green pill "Explore projects →" that scrolls to the portfolio. Nothing below the button: no country names.
   - Right: four photos in a mosaic like the mockup (two on top, two below, rounded corners): a meeting, a city view, field staff, a classroom.

2. **Featured project**: one wide rounded block. Large photo on the left, deep-green panel on the right. Panel shows "FEATURED PROJECT", **SMLP**, its real full name (Somalia Monitoring and Learning Project), the one-line description we already have, and a white outline pill "Learn more →" that scrolls to its card.

3. **Selected projects**
   - "OUR PORTFOLIO" label, "Selected projects", short text on the right.
   - Pill filters that match our real data: **All, USAID-funded, World Bank, Monitoring, Capacity Building**. The mockup's Kenya and Ethiopia filters are left out because none of the listed projects are tagged to those countries.
   - Six cards in a 3×2 grid: photo, short code (SMLP, SERP, MEPS, SMP-II, SPSCDFP, SPSS), real full name, one-line description, funder, small arrow. Cards lift slightly and the photo zooms a little on hover.

4. **Our project approach** (soft pastel green): heading, one line of text, then a row of four simple items with icons: Evidence-based, Collaborative, Locally grounded, Focused on delivery. Each has one short sentence built from what's already on the site.

5. **Final call to action**: photo fading into the background like the home page ending. "GET INVOLVED", "Let's build stronger institutions together.", one short line, green pill "Get in touch →" going to Contact.

"Our Reach" is not built.

## Content rules
- Real project names and descriptions only. The mockup's made-up full names (e.g. "Municipal Governance…" for SMLP) will not appear.
- No invented statistics, dates or outcomes.
- The page gets its own title and description for search and sharing.

## Photos
The page needs about 5 new photos (meeting, Somali city view, field team, classroom, capacity workshop). These will be AI-generated to match the mockup, the same way as the other photos. Swapping in real photos later only means replacing the files.

## Technical details
- Rewrite `src/components/projects-page.tsx` as separate pieces: ProjectsHero (mosaic), FeaturedProject, ProjectPortfolio (filter state + ProjectCard), ProjectApproach, ProjectsCta. Uses the existing WRAP, SectionLabel, PillButton, soft-card and reveal-on-scroll helpers and existing tokens. No new colors.
- Add a `tags` field and extra images per project in `src/lib/site-data.ts`; filters read from the tags.
- Scroll buttons use in-page anchors (`#portfolio`, `#project-smlp`). No new routes, no dead links.
- Mark the featured green panel for header contrast only if it runs the full width. Otherwise the current light-page header behavior stays.
- Update the `head()` in `src/routes/projects.tsx`.
- Check with Playwright at 1366, 1440 and 390 widths: filters work, header contrast is right, no page errors.
