# Vantage Point website

A working prototype of the new usevantagepoint.com, built from the November 2026 Website Assessment and brand kit v1. It shows the new structure: four audience doors on the homepage, a new Families page, an employer page built around the business case, a sharper DOR referral page, and contact details on every page.

**Forms:** every form posts to [Web3Forms](https://web3forms.com), which emails the submission to contact@usevantagepoint.com. The access key lives in `src/data/site.ts`. It is public by design; restrict it to the live domain in the Web3Forms dashboard. Each submission's subject line names the form it came from.

**Accessibility:** built to WCAG 2.1 AA. Every page passes an automated axe-core check (WCAG 2.0/2.1 A and AA plus best practices) at desktop and 320 px phone width; forms have labels, inline errors and announced results. Re-run a check after content changes: `npm run build`, then `node scripts/a11y-check.cjs`.

**Working with Claude Code:** `CLAUDE.md` holds the project memory (facts, decisions, rules). New owner setup is in `HANDOFF.md`. In Claude Code, run `/setup` once, then `/publish` to ship changes.

## Pages

| File | Audience | Purpose |
| --- | --- | --- |
| `index.html` | Everyone | Outcome headline, stats, four audience doors |
| `find-a-job.html` | Job seekers | DOR explained, 3 steps with timeline, programs, "help me start" form, FAQ |
| `for-families.html` | Families, guardians | Six family questions, family quotes, call-back form |
| `for-employers.html` | Employers | Business case, employer names, quote, incentives, 4-field form |
| `for-dor-staff.html` | DOR counselors | Referral steps, DOR service terms, referral form, outcomes |
| `results.html` | Everyone | Outcomes, sectors, employers, testimonials, reports |
| `about.html` | Everyone | Story, values, team, board, careers |
| `donate.html` | Donors | Ways to give (no online payments) and an interest form |
| `contact.html` | Everyone | Contact facts and an "I am a…" form |
| `accessibility.html` | Everyone | Accessibility statement |
| `privacy.html` | Everyone | How form data is handled |

## Working on it

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # static site in dist/
```

- Contact details and headline figures: `src/data/site.ts`
- Team and board: `src/data/team.ts`
- Forms: `src/components/ContactForm.astro` and `Field.astro`; sending and validation script in `src/layouts/Base.astro`
- Brand tokens and components: `src/styles/tokens.css`, `src/styles/bundle.css` (from the brand kit, unchanged); site layout in `src/styles/site.css`
- Brand guidance: `brand/`

The build produces flat `.html` files with relative links, so `dist/` can be hosted anywhere (GitHub Pages, Netlify, Vercel) without configuration. Pages carry `noindex` until launch.
