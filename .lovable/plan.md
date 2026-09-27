# Project detail pages — match the mockup with verified content only

Each of the six projects gets its own page (e.g. /projects/somalia-monitoring-and-learning-project-smlp), styled like the mockup. Header and footer stay as they are. Project cards and the featured "Learn more" button on /projects will link to these pages.

## Page, top to bottom

1. **Photo hero** with dark fade: breadcrumb (Home > Projects > project name), small label "THIRD-PARTY MONITORING", full project title, the hero introduction from your document.
2. **Facts strip** (soft green): Location = Somalia, Funding = e.g. USAID-funded (SPSCDFP shows Coffey; SERP shows World Bank through the Ministry of Finance), Service = Third-Party Monitoring & Independent Verification. No duration box, since no dates are verified.
3. **Project overview**: heading, overview paragraphs from your document, photo on the right.
4. **What ADS brings to assignments like this** (in place of the mockup's "Our approach"): the eight listed points shown as a numbered/two-column list.
5. **Photo strip**: three real photos from the site's existing documentary set.
6. **Why this work matters** (in place of "The challenge"): soft green panel with the text from your document.
7. **Related projects**: three other ADS projects as cards with arrows, linking to their pages.

## Left out on purpose (your content rules)
- "Key results", quantified outcomes and the testimonial quote: hidden until real information is supplied.
- Duration, client names marked confidential, districts, budgets.
- The mockup's made-up title "Strengthening local governance systems" and ADS-branded vests in photos.

## Other updates
- Project cards on /projects use the new short card descriptions and labels (e.g. "USAID-Funded • Third-Party Monitoring").
- Each project page gets its own search/sharing title and description.
- An unknown project link shows a simple "Project not found" page with a link back.

## Technical details
- Extend `projects` in `src/lib/site-data.ts` with slug, intro, overview, brings[], matters, label, partner, image fields, plus null placeholders (start_date, budget, beneficiaries, testimonial, etc.) that render nothing when empty.
- New route `src/routes/projects.$slug.tsx` with loader lookup, `notFound()`, head() per project, errorComponent/notFoundComponent. `src/routes/projects.tsx` becomes a layout with `<Outlet />`; current page moves to `projects.index.tsx`.
- New `src/components/project-detail.tsx`; hero marked data-header-theme="dark". Cards use `<Link to="/projects/$slug">`.
- Reuse existing real photos (no new AI images). Verify with Playwright at 1366 and 390 on all six pages and a bad slug.
