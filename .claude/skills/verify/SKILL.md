---
name: verify
description: Run the project's verification gate (lint, typecheck, build) and report failures. Use before committing or when asked to verify changes.
disable-model-invocation: true
---

Run the gate from the repo root, in order, stopping at the first failure:

1. `npm run lint`
2. `npm run typecheck` (runs `next typegen` then `tsc --noEmit`)
3. `npm run build`

Report each step as pass/fail. For failures, show the relevant error lines with `file:line` and propose (or, if asked, apply) a fix. Do not "fix" failures by editing existing files in `content/posts/` — if a post causes the failure, report it and ask the user.
