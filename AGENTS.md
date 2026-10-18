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

- Use TanStack file routes with flat dot-separated filenames and route-specific head metadata; preserves SSR and typed navigation.
- Shared site chrome lives in site-shell and reusable section primitives in site-sections; keeps marketing pages consistent.
- Define all visual roles and page styles in src/styles.css; central tokens enforce the brand palette.
- Validate website submissions with shared Zod schemas and store through public server functions; visitor data stays unreadable to anonymous clients.
- Company content is centralized in src/lib/site-data.ts; prevents contradictory facts across pages.
- Site-wide movement is managed by SiteMotion with route-aware observers and reduced-motion support; keeps transitions accessible without hiding server-rendered content.
- Render client branding through the shared ClientLogo with transparent raster asset pointers and text fallbacks; prevents download-only SVG headers and unresolved external colour variables from breaking browser display.
- The client marquee uses two identical fixed-width groups and pauses offscreen; exact group widths keep its loop seamless without unnecessary background work.
- Generate social metadata and breadcrumb structured data through shared pageHead helpers; never use preview hosts as public search URLs.
- Derive sitemap static URLs from required route staticData.sitemap decisions and dynamic URLs from the same public site-data collections; keeps all discoverable pages synchronized without a manual static list.
- Normalize router URLs without trailing slashes to match leaf canonical paths and prevent duplicate sitemap entries.
