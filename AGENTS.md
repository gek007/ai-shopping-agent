<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## UI SDK

`@ui-sdk/core` and `@ui-sdk/react` are Vercel's UI SDK (unstyled interface components, a public beta). They are not the Vercel AI SDK, which this project does not use.

- Before using a component, read `node_modules/@ui-sdk/react/docs/llms.txt` and that component's page in `node_modules/@ui-sdk/react/docs/components/`. To build a new component also read `core.md` and `rendering.md` beside them.
- Import `@ui-sdk/*` only inside `components/ui-sdk/`. Everything else imports the styled wrappers from there.
- Both packages are pinned to one exact version. Upgrade them together.
