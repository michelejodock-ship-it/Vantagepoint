---
description: Check the Vantage Point website and publish the current changes
---

Publish the Vantage Point website. Follow the rules in `CLAUDE.md`.

1. Run `git status` and summarize the changes in plain language. If there are none, say so and stop.
2. Run `npm run build`. It must succeed.
3. Run `node scripts/a11y-check.cjs`. If it reports violations, fix them and run it again before going on.
4. Show Michele what will be published and ask her to confirm.
5. After she confirms, commit with a clear message and push to `main` on `origin`.
6. Tell her the site at https://michelejodock-ship-it.github.io/Vantagepoint/ updates within about two minutes.

$ARGUMENTS
