# Codex instructions

- Use [PLAN.md](PLAN.md) for the approved project scope and development order. Keep changes in this project folder and update the plan only when asked.
- Use JavaScript, npm, ESLint, Tailwind CSS, and the Next.js App Router.
- Keep the exact footer `Made for MIS325.` in the shared layout so it appears on every page.
- Build two-way paint comparison with clearly labeled mock data first. Verify the accuracy, sources, and reuse terms for paint records and matches before publishing real results. Label matches based on approximate swatches as approximate.
- Use ’Eavy Archive as the only recipe source. Add recipe search after confirming accuracy and reuse permissions, and keep searchable faction-specific names alongside the original recipe titles.
- On Windows, use `npm.cmd run dev` to preview the app and `npm.cmd run lint` to check the code.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
