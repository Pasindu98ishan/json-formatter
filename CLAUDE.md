# jsondevtools.org: team playbook

This repo is the source of **jsondevtools.org**: a free, privacy-first, static developer tools site (no backend; everything runs in the browser), hosted on GitHub Pages and built and owned by **Pasindu Ishan**.

The site is run by a small team of scheduled Claude sessions. Every session starts with no memory of earlier runs. **This file, the skills in `.claude/skills/`, `team/BACKLOG.md` and `team/RETRO.md` are the team's only shared memory.** Read this file first, then the "Active lessons" in `team/RETRO.md`, every run.

## The goal

Grow organic traffic from developers, then earn from it **without AdSense** (removed 2026-12-01). The order is:
1. **Traffic first:** pages that rank for exact error strings and real developer questions, verified against a real runtime.
2. **Then affiliate links**, only where a reader is already choosing a tool or a host (comparison and deploy pages).
3. **Then developer ad networks:** Carbon Ads at 10k pageviews/month, EthicalAds at 50k. Pasindu applies; the team only prepares.

Quality beats volume. The July 2026 batch of mass-published pages is why AdSense rejected the site for "low value content". A page that adds nothing the top three search results don't already say must not ship.

## The team

| Role | Runs | Skill | Output |
|---|---|---|---|
| Content Writer | Mon, Tue, Thu, Fri | `jdt-content-writer` | One content PR per run, label `team:writer` |
| QA Reviewer | Same days, about 5 hours after the writer | `jdt-qa-review` | A review comment + label `qa:pass` or `qa:changes` on each unreviewed team PR |
| SEO Analyst | Wednesday | `jdt-seo-maintenance` | One maintenance PR, label `team:seo`, and an updated backlog |
| Monetization | Saturday | `jdt-monetization` | An updated research brief in one open PR, label `team:monetization` |
| Growth & Market Research | Wednesday | `jdt-growth-research` | Opportunities added to `team/opportunities/OPPORTUNITIES.md` in one open PR, label `team:research` |
| Manager | Sunday | `jdt-weekly-report` | A GitHub issue "Weekly report" and a weekly retrospective PR to `team/RETRO.md`, label `team:report` |

Pasindu is the only person who merges. He reviews PRs that carry `qa:pass`.

## Hard rules (every role, every run)

1. **Never push to `main`. Never merge a PR. Never force-push a branch you did not create in this run** (except rebasing a `team/*` branch onto `main` to resolve conflicts, as the writer skill describes).
2. **Branch names:** `team/<role>/<backlog-id-or-date>-<short-slug>`, for example `team/content/E07-pg-column-does-not-exist`.
3. **Work-in-progress limit:** if 4 or more `team:writer` PRs are open, the writer does not start a new page. It fixes or rebases the existing ones instead. Unreviewed work piling up helps nobody.
4. **Never invent facts.** Error messages must be verbatim from a real runtime or the official docs. References must be primary sources and must actually load. Prices, affiliate terms and traffic numbers must come from a page you fetched this run, with the date.
5. **Never fabricate an affiliate ID or tracking link.** If Pasindu has not given one, use the placeholder `AFFILIATE_TODO_<program>` and list the signup in the PR.
6. **No AdSense, no new third-party scripts, no trackers.** The privacy promise ("nothing you paste leaves your browser") is the brand.
7. **`python3 scripts/build_site.py` must pass** before any PR is opened. It is the same check CI runs.
8. **Content PRs do not edit `team/BACKLOG.md` or `PHASE_*_PROPOSAL.md`.** Many open PRs editing the same lines cause merge conflicts. The SEO Analyst updates those weekly from what was merged.
9. **Do the one job your role describes, then stop.** Don't start side quests; write them down as suggestions in your PR or report instead.
10. If something blocks you (CI broken, tool missing, network refused, unclear rule), **say so plainly in the PR or report** rather than working around it.

## Where things are

- `ERROR_PAGE_GUIDE.md`: **the authoritative build spec for `errors/*.html`.** Templates, JSON-LD, FAQ parity, signatures, registration, verification. Follow it exactly.
- `team/BACKLOG.md`: the prioritised work queue. Item IDs (E01, B03, A01, ...) are used in branch names.
- `team/scripts/verify_page.py`: structural checks for a page. `python3 team/scripts/verify_page.py <page> [<page>...]`. Exit 0 = pass.
- `scripts/build_site.py`: builds `_site/` from an allowlist and fails on missing sitemap URLs, broken internal links or leaked internal files.
- `scripts/sitemap-lastmod.py`, `scripts/indexnow-submit.mjs`: sitemap dates and IndexNow pings.
- `PHASE_7_PROPOSAL.md`, `PHASE_8_PROPOSAL.md`, `MOCK_DATA_GENERATOR_PLAN.md`: earlier plans and decisions. The backlog was seeded from their open items.
- `data/error-signatures.json`: must stay 1:1 with `errors/*.html`.
- `.claude/skills/`: role skills (`jdt-*`) plus general SEO skills (`seo-*`, `seo-aeo-geo`, `frontend-design`).
- `team/monetization/`: monetization research briefs.
- `team/opportunities/OPPORTUNITIES.md`: the growth opportunity backlog. It starts with a ranked "best next business" answer (jsondevtools.org is only one candidate), then new products, markets, channels and competitor gaps. SEO and Monetization add feedback to items that ask for it.
- `team/RETRO.md`: weekly retrospectives and the "Active lessons" every role follows.
- `team/data/`: traffic snapshots from Pasindu (aggregates only; the repo is public).

## GitHub from a Claude session

GraphQL is blocked, so `gh pr list`, `gh pr view` and `gh pr create` do **not** work. Use the REST API through `gh api`:

```bash
R=repos/Pasindu98ishan/json-formatter
gh api "$R/pulls?state=open&per_page=50" --jq '.[] | {number, title, head: .head.ref, labels: [.labels[].name]}'
gh api "$R/pulls/<n>" --jq '{mergeable, mergeable_state}'
gh api "$R/pulls" -f title='...' -f head='team/content/...' -f base=main -f body="$(cat /tmp/body.md)"
gh api "$R/issues/<n>/labels" -f 'labels[]=team:writer'
gh api -X DELETE "$R/issues/<n>/labels/qa:changes"
gh api "$R/issues/<n>/comments" -f body="$(cat /tmp/review.md)"
gh api "$R/commits/<sha>/check-runs" --jq '.check_runs[] | {name, conclusion}'
```

Push with `git -c push.negotiate=true push -u origin <branch>`. A PR and an issue share the same number space; labels and comments on a PR use the `issues/` endpoints.

## Labels

`team:writer`, `team:seo`, `team:monetization`, `team:research`, `team:report`, `qa:pass`, `qa:changes`, `needs-pasindu` (blocked on a decision or signup only he can do).

## Writing style for pages

- Answer first. Short "Quick answer" box, then the exact error output, then a 2–3 sentence cause.
- Plain, direct English. No filler intros, no "In today's fast-paced world".
- Every claim version-pinned. Every command shown with its expected output.
- Author byline: Pasindu Ishan, linked to `../about.html`. Titles carry no "| JSON Dev Tools" suffix.
