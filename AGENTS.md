<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

Store supplied and downloaded site photography through Lovable Assets pointers, while native generated images may remain imported project assets, so media provenance and delivery stay manageable.

Resolve project-photo asset pointers against the public Lovable asset-serving origin, not the current host, so photographs load on independently deployed sites such as Vercel.

Serve the supplied ADS logo from the root public path in shared branding and a separate small public favicon file, so the logo renders on independently deployed sites as well as the Lovable preview.
