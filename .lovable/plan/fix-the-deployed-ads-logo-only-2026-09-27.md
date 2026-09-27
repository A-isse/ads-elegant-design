# Fix the deployed ADS logo only

The current shared logo uses a `__l5e/assets-v1` asset path rather than a file bundled into the site. This may explain why it appears in the Lovable preview but not on Vercel; the deployed site must be checked to confirm.

## Changes
- Place the existing supplied 500×500 transparent ADS logo at `public/ads-logo.png` with the same lowercase, space-free filename.
- Update the shared logo component to use the deployment-safe root path `/ads-logo.png`.
- Preserve the current header, navigation, light/dark switching, link behavior, colors, animation, and layout. Keep its existing logo dimensions rather than shrinking the visible logo; the supplied square image already fits the square container without distortion.
- Keep the footer logo using the same shared source without changing the footer layout.

## Verification
- Check the automated production build result.
- Check `/ads-logo.png` resolves directly.
- Verify the logo loads without distortion on desktop and mobile at `/`, `/about`, `/projects`, and `/contact`.
- Confirm both light and dark header states remain visible and unchanged apart from the corrected logo rendering.
- Check the actual Vercel deployment if its URL is available; otherwise state clearly that a new Vercel deployment is needed for a live-site check.

## Scope
No navigation, spacing, colors, typography, animation, page content, favicon, or unrelated files will be changed.
