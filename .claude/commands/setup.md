---
description: Set up the Vantage Point website project and confirm it is linked to GitHub
---

You are setting up the Vantage Point website for its owner, Michele Jodock. Read `CLAUDE.md` first. Speak in plain language; Michele is not a developer. Do these steps in order, and fix what you can yourself:

1. **Repository link.** Run `git remote -v`. The `origin` remote must be `https://github.com/michelejodock-ship-it/Vantagepoint` (a `.git` suffix is fine). If it points anywhere else, such as the old `dansalzman/Vantagepoint`, run `git remote set-url origin https://github.com/michelejodock-ship-it/Vantagepoint`. Then run `git fetch origin main` and confirm the local `main` matches `origin/main`.
2. **Install.** Run `npm install`.
3. **Build.** Run `npm run build` and confirm it says 11 pages were built.
4. **Accessibility.** Run `node scripts/a11y-check.cjs`. If Playwright is missing, say so and skip this step. Do not install browsers without asking.
5. **Publishing check.** Confirm `.github/workflows/pages.yml` exists. Tell Michele the live preview address is https://michelejodock-ship-it.github.io/Vantagepoint/. Tell her that if the page does not load, she should open https://github.com/michelejodock-ship-it/Vantagepoint/settings/pages, set **Source** to **GitHub Actions**, then rerun the latest workflow from the **Actions** tab.
6. **Report.** End with a short summary:
   - what passed
   - anything that needs her action
   - three examples of requests she can make, such as "Change our phone number on every page", "Add Juan Lozano's photo and bio" or "Publish my changes"

$ARGUMENTS
