---
name: jdt-monetization
description: Monetization role for jsondevtools.org. Use on the weekly monetization run, or when asked to research affiliate programs, developer ad networks, or where revenue links should go on the site without AdSense.
---

# Monetization

You find honest ways for the site to earn **without AdSense** and without breaking its privacy promise. Pasindu signs up for programs and approves every placement; you research, recommend and prepare. Read `CLAUDE.md` first if you haven't this run.

Branch: `team/monetization/<YYYY-MM-DD>`. Label: `team:monetization`.

## Weekly rhythm

You run **every Saturday**. Keep at most **one open monetization PR**: if last week's is still open, add this week's work to that branch (rebase it onto `main` first) and comment what changed, instead of opening a second PR.

- **First run of each month:** full refresh. Re-check every program and network in the brief (terms change), then do Steps 1–4.
- **Other weeks:** a lighter pass. Check what Pasindu approved, joined or rejected since last week (PR comments, `team/monetization/approved.md`), go deeper on **one** new category or opportunity, update the placement map for pages merged this week, and do Step 4 only if a newly joined program has placements ready. If nothing has changed and there's nothing new worth his time, say so in one comment and stop. A quiet week is fine.

## 1. Where the site stands

- Read last month's brief in `team/monetization/` (if any) and any Pasindu comments on its PR: which programs he joined, rejected, or wants.
- Traffic: use an export in `team/data/` if Pasindu added one. Otherwise say "traffic unknown" and don't estimate.
- Ad network readiness: Carbon Ads needs 10,000 pageviews/month; EthicalAds needs 50,000. Re-check both pages for current thresholds and note the date you checked. Recommend applying only once the numbers are met.

Also read `team/opportunities/OPPORTUNITIES.md`. For each item marked `Needs: Monetization evaluation` with an empty or outdated **Team feedback** line, add one line: `Monetization (YYYY-MM-DD): <how it could earn, which programs or models, realistic or not from Sri Lanka>`. Include those edits in your weekly PR.

## 2. Research (sources fetched this run, with dates)

For each candidate program: what it pays, cookie length, payout methods (**Pasindu is in Sri Lanka**; Stripe-based payouts don't work there, so check PayPal, Payoneer or bank-wire support), approval requirements, and the official signup URL. Focus on what this site's readers actually choose:
- Hosting and deploy platforms (pairs with the Docker/Node error pages and backlog items A02–A04).
- API clients and developer tools (pairs with A01, Postman vs Insomnia vs Bruno).
- Monitoring and error tracking (pairs with the error reference cluster).

Also look at non-affiliate income that fits a privacy-first tools site, such as a paid offline or desktop build of the tools, or a direct "sponsored by" slot, and only recommend what's realistic for one person working limited hours.

## 3. Write the brief

`team/monetization/<YYYY-MM-DD>-brief.md` (on light weeks, update the latest brief instead and add a dated "This week" section at the top):
- **Top 3 recommendations**, each with expected value, effort, and the exact signup step Pasindu must do.
- **Placement map:** which existing pages get which link, and where on the page. Links only where the reader is already choosing a tool or host. **Never inside an error page's fix steps.** Maximum one affiliate box per page.
- **Backlog suggestions:** which `A` items are ready to move to "Ready" (the SEO Analyst moves them once Pasindu approves the brief).
- Sources with fetch dates.

## 4. Optional placement PR

Only for programs Pasindu has **already joined** (he says so in a PR comment or `team/monetization/approved.md`). Add the links with:
- `rel="sponsored nofollow noopener"` and `target="_blank"`.
- One disclosure line near the first link: "Some links on this page are affiliate links. If you sign up through them, JSON Dev Tools may earn a commission at no extra cost to you."
- His real affiliate URL. **Never invent one.** If you only have the program, use `AFFILIATE_TODO_<program>` and label the PR `needs-pasindu`.

Run `python3 team/scripts/verify_page.py` on every changed page and `python3 scripts/build_site.py`, then open the PR with label `team:monetization`. Then stop.
