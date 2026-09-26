# Contact page rebuild + new global header and footer

The attached mockup becomes the design for /contact, and its header and footer become the only header and footer on Home, About, Projects and Contact.

## Global header (all pages)
- ADS wordmark with a small leaf mark on the left. Home, About, Projects and Contact Us on the right, plus a deep-green pill button that says "Get in touch →".
- The current page gets a thin underline. No pill backgrounds behind the links.
- Keeps today's behaviour: text turns white over dark sections and green over light ones, it hides when you scroll down and comes back when you scroll up, and the mobile menu still works.

## Contact page, top to bottom
1. **Hero**: warm off-white background with a large photo of a conversation that fades in from the right. Small "CONTACT" label, the heading "Let's start a conversation." and a short line of intro text.
2. **How can we help?**: on the left, a short intro and info rows with round icons for email (info@adsconstancy.com), office (Mogadishu, Somalia) and operating region (Somalia · Kenya · Ethiopia). On the right, a rounded form card with Full name*, Organization, Email*, Phone, Inquiry type (a dropdown), Message* and a full-width green "Send message →" pill.
   - Sending still opens the visitor's email app with everything filled in, as you chose. The note under the button will say this plainly.
3. **Our location**: deep-green band with the heading "Based in Somalia, working across East Africa", a white outline pill that says "View on map →" and opens Google Maps for Mogadishu, and a large coastal Mogadishu photo on the right.
4. **FAQ**: "COMMON QUESTIONS" label, a heading and a short side note. Below that, three rows that open and close smoothly with a +/− icon: types of projects, working with international partners and donors, and how to explore a collaboration. The answers use only facts already on the site.

## Global footer (all pages)
- Deep green with a faint leaf shape on the right.
- Brand column with the ADS mark and a one-line mission. Quick Links: Home, About, Projects, Contact Us. Get in touch: email, Mogadishu, and the region.
- Bottom bar with a thin divider and "© 2026 Alliance for Development Solutions."
- Hidden for now, as you asked: phone numbers and social icons, until you send the real ones. The fake phone number and misspelled email from the mockup will not appear.

## What stays the same
Home, About and Projects keep their content. Only their header and footer change.

## Technical details
- Rewrite `src/components/site-header.tsx`: add the leaf SVG mark, the green pill CTA, and the underline active state. Keep the `data-header-theme` contrast logic and the hide-on-scroll logic.
- Rewrite `SiteFooter` in `src/components/site-shell.tsx` with 3 columns and a leaf SVG decoration at about 6% opacity.
- Rewrite `src/components/contact-page.tsx` into these parts: ContactHero, ContactMain (InfoRow and ContactForm with a mailto handoff and a status line), LocationBand (`data-header-theme="dark"`) and Faq, an accessible accordion using a button, aria-expanded and a grid-rows height transition. Respect prefers-reduced-motion.
- Generate 2 new photos: a contact conversation and the Mogadishu coastline. Before using the Mogadishu photo, check that it actually looks like Mogadishu.
- Test with Playwright at 1366, 1440 and 390 widths on all four pages, checking that the header colour switches correctly.
