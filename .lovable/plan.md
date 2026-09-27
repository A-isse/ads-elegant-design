# Fix the deployed ADS logo only

The current shared logo loads from a Lovable-only asset path (`/__l5e/assets-v1/...`). That path can work in the preview but is not a reliable public asset path on an independently deployed Vercel site.

## Changes
- Place the existing supplied 500×500 transparent ADS logo at `public/ads-logo.png` with the same lowercase, space-free filename.
- Update the shared logo component to use the deployment-safe root path `/ads-logo.png`.
- Preserve the current header, navigation, light/dark switching, link behavior, colors, animation, and layout.
- Keep the image proportional with a fixed header display height within 36–42px, automatic width, and `object-fit: contain`; retain the existing logo container footprint so surrounding header spacing does not move.
- Keep the footer logo using the same shared source without changing the footer layout.

## Verification
- Run the production build used for deployment.
- Check `/ads-logo.png` resolves directly.
- Verify the logo loads without distortion on desktop and mobile at `/`, `/about`, `/projects`, and `/contact`.
- Confirm both light and dark header states remain visible and unchanged apart from the corrected logo rendering.

## Scope
No navigation, spacing, colors, typography, animation, page content, favicon, or unrelated files will be changed.
