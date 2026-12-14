# Vantage Point website: project memory for Claude Code

Claude Code reads this file at the start of every session in this repository. It holds what Claude needs to know to keep working on the site: what it is, the facts it uses, the decisions already made, and how to change and publish it.

## What this is

The new website for **Vantage Point**, a 501(c)(3) nonprofit in Carlsbad, California that places people with disabilities in integrated, competitive jobs. It is an approved vendor of the California Department of Rehabilitation (DOR).

- Repository: https://github.com/michelejodock-ship-it/Vantagepoint (moved from dansalzman/Vantagepoint in December 2026)
- Live preview: https://michelejodock-ship-it.github.io/Vantagepoint/ (GitHub Pages, redeploys on every push to `main`)
- Current public site: https://usevantagepoint.com on GoDaddy. Decision as of November 2026: apply quick fixes to GoDaddy for now; decide later whether this site replaces it.
- Built from two inputs: the Website Assessment (November 15, 2026; `docs/Vantage_Point_Website_Assessment.pdf`) and brand kit v1 (`brand/`, plus logos, icons and photos in `public/`).

## Confirmed facts (do not change without the client saying so)

| Fact | Value |
| --- | --- |
| Founded | 2020 |
| Address | 2011 Palomar Airport Road, Carlsbad, CA 92011 |
| Phone | (760) 666-8397 |
| Email | contact@usevantagepoint.com, used for every purpose. No separate employer or referral addresses. |
| Hours | Monday to Friday, 9:00 a.m. to 5:00 p.m., visits by appointment |
| Market | San Diego and Southern California. DOR authorization is statewide in California, plus remote services. |
| Headline | "1,000+ people with disabilities placed in competitive jobs, earning an average of $50K+ a year." |
| Stats | 1,000+ placed since 2020 · $50K+ average yearly earnings (2026) · 9.2/10 client rating (2025 exit survey) · 61% still in job after three months (2025) |
| Cost to client | Free when DOR or the Regional Center pays |
| No DOR case | Vantage Point serves people with a DOR case and helps others get set up with DOR |
| Client timeline | 1-hour intake; 2 to 3 one-hour employment preparation sessions; placement takes 2 to 4 months on average with weekly check-ins |
| DOR referrals | Assigned within 30 days. Languages: English, Spanish, American Sign Language (ASL). |
| Programs | Time To Shine (intake, preparation, placement, retention) and Regional Center Self-Determination. WorkWell was removed on purpose. |
| Employers named | Vizient, SDMTS, UC San Diego Health, YMCA, LEGOLAND California, General Atomics, various retailers |
| Awards | DOR Vendor of the Year; ABC 10News Leadership Award to founder Michele Jodock (May 2022) |
| Tax ID | 35-2690181 |
| Tagline | "Empowering people with disabilities by connecting their passions to meaningful, integrated employment." |
| Donations | Not taken online. The Donate page collects interest (gift, gala, sponsorship) and staff follow up. |
| Spanish site | Not for now; English only |

Quotes on the site are representative, and the client approved using them as they are. Brand kit v1 was reviewed by staff and the board.

## Where things live

| To change | Edit |
| --- | --- |
| Phone, email, address, hours, stats, employer list, form key | `src/data/site.ts` (every page updates) |
| Staff and board names, roles, bios | `src/data/team.ts`; photos in `public/team/` (480 px square JPEG) |
| Page content | `src/pages/*.astro` (one file per page) |
| Header, footer, menu, form-sending script | `src/layouts/Base.astro` |
| Forms | `src/components/ContactForm.astro` (wrapper) and `src/components/Field.astro` (one field) |
| Colors, type, components | `src/styles/tokens.css` and `bundle.css` (from the brand kit, do not edit), `src/styles/site.css` (site layout) |
| Brand rules, voice, photo list and alt text | `brand/README.md`, `brand/photography.md` |

Pages: Home (`index`), Find a Job, For Families, For Employers, For DOR Staff, Results, About, Donate, Contact, Accessibility, Privacy. Builds to flat `.html` files with relative links, so the output works from any host or subfolder.

## Forms

Every form posts to Web3Forms (`https://api.web3forms.com/submit`) and arrives at contact@usevantagepoint.com. The access key is in `src/data/site.ts`. It is public by design and can only send to that inbox. Each form sets a `subject` so the inbox shows which form it came from. Any new form must use `<ContactForm>` and `<Field>`, never a bare `<form>`. Never ask for disability, medical, Social Security or DOR case details on a form.

## Rules to keep

- **Accessibility: WCAG 2.1 AA.** Use only the brand kit's approved color pairings. Every content image needs alt text (decorative icons get `alt=""`). Every field needs a visible label. Keep the skip link, the focus outline and keyboard access. After any change, run `npm run build` and then `node scripts/a11y-check.cjs`; it must report no violations.
- **Voice:** plain, direct, person-first ("people with disabilities"). Confident, never pitying: no "despite", "overcoming", "brave" or "special". Every number carries its year and what it counts.
- **Photos:** images outside the About page are Pexels stock. Never caption a stock model as a client or attach a quote to one.
- **Brand:** navy `#032F60` and sky `#1BB7E8` come from the logo and do not change. Amber is only for giving actions.
- Search engines are told not to index the pages (`noindex` in `Base.astro`). Remove it only when the site moves to the real domain.

## Publishing

1. `npm install` (first time only)
2. Make the change, then `npm run dev` to preview at http://localhost:4321/index.html
3. `npm run build`, then `node scripts/a11y-check.cjs`
4. Commit and push to `main`. The GitHub Actions workflow `.github/workflows/pages.yml` rebuilds and publishes to GitHub Pages in about a minute.

## Still open

- Headshots for Eric Simon, Tracy Van Slyke and Juan Lozano, and a bio for Juan Lozano (the About page shows initials)
- Real client photography with signed releases to replace the stock photos
- Accreditation (for example CARF), if held. Nothing is shown now.
- Who maintains the site, and whether to add analytics
- In the Web3Forms dashboard, restrict the key to the final domain
- If the site moves to usevantagepoint.com: point the domain's DNS, remove `noindex`, add redirects from old GoDaddy URLs (`/our-team-1`, `/donate-1`, `/how-to-get-started-today`, `/referral-information`, `/become-a-vp-partner`)
