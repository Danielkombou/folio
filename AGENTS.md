<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## UI guideline: theme switching

The portfolio supports three theme preferences: system, light, and dark. The
footer button toggles between light and dark.

- Pressing the `D` key cycles the theme preference: system, then light, then
  dark, then back to system.
- The shortcut works globally, wherever focus is on the page.
- It must not fire while the user is typing in an `input` or `textarea`, or in a
  `contenteditable` element, and not while Ctrl, Meta, or Alt is held.
- Each switch that changes the visible theme plays the existing diagonal
  Framer Motion wipe (see `components/ThemeProvider.tsx` and `app/globals.css`).
