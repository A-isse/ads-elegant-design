# Home Header + Hero Redesign (match reference image)

Scope: only the home page header and hero. Everything below the hero, and all other pages, stay as they are.

## What changes
1. **Full-bleed hero** — edge-to-edge photo, min-height 100svh. No rounded card, no outer wrapper, no metrics strip, no location pill.
2. **Photography** — a new photo made to match the reference: a woman in a dark green hijab holding a tablet (about 45–63% across), an older man in a kufi, a man in a light blue shirt and a woman in a blue hijab on the right. The trees and building sit behind them. The left side stays open and dark enough for text. The photo won't include any text. The reference screenshot has text baked in, so it can't be used directly.
3. **Overlay** — dark teal gradient from left to right (#041719 at about 90% opacity, fading to nearly clear by 78%). It has a soft vignette at the top and bottom. A stronger overlay is used on mobile.
4. **Transparent header (home only)** — positioned over the hero, with left and right padding of about 5.25vw and a top offset of about 34px. Left: a large white "ADS" wordmark, a thin vertical line, then "Alliance for / Development Solutions" on two lines. Right: Home, About, Services, Expertise, Insights, Contact, spaced about 48px apart at 17px/500 weight in white. The current page gets a thin mint underline (#6EE7A5). There's no CTA, background, border or blur.
5. **Hero content** — left-aligned, starts about 26% down the screen, max width about 720px:
   - Eyebrow "KNOWLEDGE FOR LASTING IMPACT" (15px, 0.36em spacing, 68% white)
   - H1: "Evidence for" in white, then "what's next." in a green gradient (#9BD746 to #4ACB79). Size clamp(64px, 6.6vw, 108px), line-height 0.9, letter spacing -0.04em
   - Paragraph at 21px, 74% white, max width about 600px
   - Buttons: solid green #009B60 "Start a conversation →" (links to /contact) and an outlined "Explore our work" (links to /services). Both 64px tall with a 10px radius. No shadows or glow.
6. **Country strip** — "SOMALIA • KENYA • ETHIOPIA" centered about 40px from the bottom, with green dots and short 1px lines on each side (45% white).
7. **Tablet** — headline clamp(56px, 7vw, 82px), smaller nav gaps, and the photo shifts so text never covers the woman.
8. **Mobile** — the ADS wordmark plus a white hamburger icon. The menu opens as a full-width dark teal panel with the same links. Headline clamp(48px, 14vw, 68px). The buttons stack, and the country strip uses shorter lines.
9. **Motion** — only a gentle fade-up of the hero text on load, an underline transition on the nav links, and a small nudge of the button arrow. The reduced-motion setting is respected.

## Other pages
The home page is the only one with a photo behind the header, so the other pages keep the current header. White links would be unreadable on their light backgrounds.

## Technical details
- `SiteHeader` gets a `variant="overlay"` mode. `__root` shows the overlay header when the path is `/`, and the page offset is set to 0 there.
- New `src/components/home-hero.tsx` with `HeroHeader`, `HeroContent`, `HeroActions` and `CountryStrip`. The principal content uses flex layout. Only the header and the strip are absolutely positioned.
- New tokens in `styles.css`: hero-dark, hero-green, hero-accent, hero-accent-2, hero-muted and hero-divider, plus `hero-overlay`, `hero-gradient-text` and `hero-nav-link` utilities.
- New image `src/assets/ads-hero-reference.jpg` (1920×1080), with object-position around 58% on desktop and adjusted per breakpoint.
- The Link `to` type errors are fixed along the way.
- Checked side by side with the reference at 1600, 1024, 768 and 390px.
