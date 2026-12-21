# Progress

- Current stage — Stage 8 complete. Next stage is Creative enhancements.
- Stage 8.7 — Added a floating Back to top button that shares the footer action and hides near other controls. Verified keyboard navigation, footer handoff and scrolling at 320, 390, 768 and 1440px. Confirmed the production icon metadata serves the approved SVG unchanged.
- Stage 8.6 — Verified one live destination per project in the tab order, mouse and touch previews, and Back to top in desktop and mobile Chrome. It clears the fragment, preserves query parameters and history state, focuses main, respects reduced motion and falls back to #main without JavaScript.
- Active navigation — The sticky header tracks Work, About and Contact using section and footer observers, with a subtle underline and aria-current.
- Interactions — Softened hover timing, added native smooth fragment scrolling and linked previews, projects and profiles to new tabs.
- Project screenshots — Responsive WebPs are encoded directly from original PNGs and served without recompression. See README.md for regeneration.
- Tactile interactions ? Shared press, link and arrow styles respect reduced motion. Copy feedback crossfades icons and reserves room for wrapped errors.
- Resume — The header opens the approved PDF in a new tab. Experience downloads the same file.
- Contact and Footer — Connected the header and Hero links, added email copying with accessible feedback, social links and a native return to the top. The copyright year updates at build time.
- About and Experience — Added the monochrome portrait, biography and freelance experience after Selected Work. The header’s About link targets this section.
- More projects — Added compact rows for Bee and Hornet, PetLove and Learn Lingo with responsive thumbnails and shared technology labels and links.
- Selected work — Added responsive Page Index, AquaTrack and Admin Dashboard showcases from the typed data, with live and repository links. AquaTrack includes a mobile overlay on larger screens.
- Showcase audit — Resolved the single Stage 6.3 finding with automatic lazy image sizing and rem-based fallbacks that scale with browser font preferences.
- Project data — Added six ordered projects in `src/data/projects.ts` with three featured entries, labeled repository links and an optional mobile preview for AquaTrack.
- Completed milestones — Design system, responsive header, static hero and five audit fixes covering text scaling, sticky offsets, skip navigation, theme color and touch targets.
- Project research — Reviewed six projects and prepared seven verified WebP previews in `public/images/projects/`. Original PNGs remain outside the repository.
- Pending replacement — Replace the temporary Admin Dashboard login preview with an authenticated overview when available.
- After deployment — Add the live portfolio URL to the resume PDF.
