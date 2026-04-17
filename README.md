# rosedale-demo-base-spike

Throwaway repo for the Phase 0 validation spike of the Rosedale demo-base template plan.

Used by `scripts/test-v0-init-repo.ts` in the `rosedale-os` repo to validate:

- **Criterion A** — `v0.chats.init({ type: 'repo' })` + `v0.chats.sendMessage({ responseMode: 'experimental_stream' })` produces a completed version.
- **Criterion B** — Files in this repo are visible to the V0 model as generation context (test: ask V0 for a button styled like `NavItem`; expect `weight="light"`, `bg-black/5`, `h-[34px]` etc. references).
- **Criterion C** — `locked: true` on files in this repo prevents V0 from modifying them.
- **Criterion D** — Chats initialized from this repo are compatible with the shipped refine flow (`v0.chats.sendMessage` producing a new `latestVersion.id`).

## Contents

| Path | Purpose |
|------|---------|
| `app/globals.css` | Full Rosedale OS token set (50+ CSS custom properties). V0 reads this for colors, radii, surface tones. |
| `app/layout.tsx` | Root layout with Manrope + global styles. |
| `app/page.tsx` | Placeholder home page demonstrating shell composition. |
| `app/components/layout/AppShell.tsx` | 220px sidebar + main content grid. |
| `app/components/layout/Sidebar.tsx` | Nav list with example entries. |
| `app/components/layout/NavItem.tsx` | Nav row primitive (active state, hover, phosphor icon conventions). |

## Not included

No `tsconfig.json`, no `next.config.js`, no `postcss.config.mjs`, no `tailwind.config.ts`. The spike's goal is to test whether V0 treats these files as **reference context**, not whether this repo is a runnable Next.js app. If the spike passes and we promote to the full `rosedale-demo-base` repo in Phase 1, those config files go in then.

## Disposal

Safe to delete after Phase 0 concludes — the permanent repo will be `rosedale-demo-base`.
