# Handoff: setting up the Vantage Point website in Michele's Claude Code

This guide moves the website project to Michele Jodock's Claude Code account. Nothing needs to be copied by hand. Everything Claude needs is in this GitHub repository:

**https://github.com/michelejodock-ship-it/Vantagepoint**

| What | Where it lives in the repository |
| --- | --- |
| The website (11 pages, forms, photos, brand kit) | `src/`, `public/`, `brand/` |
| Claude's project memory: confirmed facts, decisions, rules, open items | `CLAUDE.md` (Claude reads it automatically in every session) |
| The website assessment the site is built on | `docs/Vantage_Point_Website_Assessment.pdf` |
| Accessibility check (WCAG 2.1 AA) | `scripts/a11y-check.cjs` |
| Claude Code commands: `/setup` and `/publish` | `.claude/commands/` |
| Automatic publishing to the live preview | `.github/workflows/pages.yml` |

Live preview: **https://michelejodock-ship-it.github.io/Vantagepoint/**. The old `dansalzman.github.io/Vantagepoint` address stopped working after the transfer.

---

## Part 1: One-time setup (about 10 minutes)

### Step 1. Sign in to GitHub
Sign in at https://github.com as **michelejodock-ship-it** and confirm the **Vantagepoint** repository shows up under your account.

### Step 2. Turn on the live preview (do this once after the transfer)
1. Open https://github.com/michelejodock-ship-it/Vantagepoint/settings/pages
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Open the **Actions** tab, click the latest **Deploy demo to GitHub Pages** run, then **Re-run all jobs**.
4. After about a minute, open https://michelejodock-ship-it.github.io/Vantagepoint/ to see the site.

### Step 3. Open Claude Code and connect the repository

**Option A: Claude Code on the web (recommended, nothing to install)**
1. Go to https://claude.ai/code and sign in with your Claude account. A Pro, Max, Team or Enterprise plan is needed.
2. When asked, connect GitHub (or go to https://claude.ai/connect-github). Sign in as **michelejodock-ship-it** and install the **Claude GitHub App**. Give it access to the **Vantagepoint** repository; "Only select repositories" is fine.
3. Start a new session and choose **michelejodock-ship-it/Vantagepoint** as the repository.

**Option B: Claude Code on your own computer (desktop app or terminal)**
1. Install Claude Code from https://claude.com/claude-code and sign in.
2. In a terminal, run these commands. Run them one after another:

```bash
git clone https://github.com/michelejodock-ship-it/Vantagepoint.git
```

```bash
cd Vantagepoint
```

```bash
claude
```

You also need Node.js 22 or newer (https://nodejs.org) on your computer to preview and build the site.

### Step 4. Run the setup command
In the Claude Code session, type:

```
/setup
```

Claude will:
- confirm the project is linked to `michelejodock-ship-it/Vantagepoint`, and fix the link if it still points to the old repository
- install what the site needs
- build all 11 pages
- run the accessibility check
- confirm publishing works
- report back in plain language what passed and anything you need to do

---

## Part 2: Making changes after setup

Ask for what you want in plain English. For example:

- "Change our phone number on every page to (760) 555-1234."
- "Add Juan Lozano's photo and bio to the About page." (attach the photo)
- "Add a new FAQ on the For Families page: …"
- "Update the 2026 stats: 1,200 placed, $23.10 average wage."
- "Show me what the Donate page looks like on a phone."

When you are happy with a change, type:

```
/publish
```

Claude rebuilds the site, runs the accessibility check, shows you what changed, and asks before publishing. After you say yes, the live preview updates in about a minute.

---

## Part 3: Things to transfer outside GitHub

These are not in the repository and need a person to move them:

1. **Web3Forms (the website's forms).** Every form sends to contact@usevantagepoint.com using the key in `src/data/site.ts`. Sign in at https://web3forms.com with contact@usevantagepoint.com to see the key. Once the site has its final address, restrict the key to that domain in the Web3Forms dashboard.
2. **Planning documents from Dan's Claude account.** The "Open items" and "Questions for Vantage Point" documents were made in Dan's Claude account. Their answers are already in `CLAUDE.md`, so Michele doesn't need them to keep working. If she wants the originals, Dan can share them from claude.ai.
3. **Pulling content from the old GoDaddy site (optional).** Claude Code on the web blocks most websites by default. If you ask Claude to copy something from usevantagepoint.com and it says the site is blocked, open the cloud environment settings (environment menu at the top of the session, then **Edit**). Add `usevantagepoint.com`, `www.usevantagepoint.com` and `img1.wsimg.com` to the allowed hosts. Then start a new session.
4. **Repository access for others.** To let Dan or anyone else keep helping, add them at https://github.com/michelejodock-ship-it/Vantagepoint/settings/access.

---

## Part 4: Still open (also listed in `CLAUDE.md`)

- Headshots for Eric Simon, Tracy Van Slyke and Juan Lozano, and a bio for Juan Lozano
- Real client photos with signed releases to replace the stock photos
- Accreditation (for example CARF), if held
- Who maintains the site, and whether to add analytics
- Restrict the Web3Forms key to the final domain
- If the site replaces usevantagepoint.com:
  - point the domain's DNS to the new site
  - remove `noindex`
  - add redirects from the old GoDaddy page addresses

You can ask Claude for any of these, for example: "Walk me through moving usevantagepoint.com to this site."
