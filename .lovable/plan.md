# Replace ADS logo and website title

Use the uploaded circular ADS logo as the site's visible brand image and favicon. Set the browser and sharing titles to use **ADSSOMALIA**.

## Changes
- Replace the current leaf-and-text ADS logo in the shared header and footer with the uploaded logo. Keep its proportions intact and size it for desktop and mobile; give it a subtle light circular backing where needed so its dark details remain legible over both photos and deep-green sections. Keep the existing navigation, scroll behavior, and footer content unchanged.
- Make a small, square favicon from the same supplied logo, preserving transparency and proportions, and remove the old favicon.
- Update the browser title and social sharing title on Home, About, Projects, Contact, project details, and Privacy to use **ADSSOMALIA**, retaining a distinct page descriptor for each. Leave page copy and the organization's formal name unchanged.
- Check the header and footer on light and dark sections at desktop and mobile sizes, favicon loading, and the displayed browser titles.

## Technical details
- Store the uploaded site logo with a Lovable Assets pointer; import that pointer into the shared logo display. Keep the favicon as a downscaled file in `public/` and update the root icon link.
- Update leaf-route `head()` metadata rather than relying on the root default alone; redirects remain redirects.
