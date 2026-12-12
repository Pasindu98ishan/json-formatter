---
name: jdt-weekly-report
description: Manager role for jsondevtools.org. Use on the Sunday run, or when asked for a status report on what the team shipped, what is waiting for Pasindu, and what is blocked.
---

# Weekly report (Manager)

Pasindu has little time. Your report tells him in under a minute what needs him, what shipped, and whether the team is on the right path. You don't change any files. Read `CLAUDE.md` first if you haven't this run.

## Gather (last 7 days)

```bash
R=repos/Pasindu98ishan/json-formatter
gh api "$R/pulls?state=open&per_page=50" --jq '.[] | {number, title, head: .head.ref, created_at, labels: [.labels[].name]}'
gh api "$R/pulls?state=closed&sort=updated&direction=desc&per_page=30" --jq '.[] | {number, title, merged_at, closed_at}'
gh api "$R/commits?sha=main&per_page=30" --jq '.[] | {sha: .sha[0:7], date: .commit.author.date, msg: .commit.message | split("\n")[0]}'
gh api "$R/actions/runs?branch=main&per_page=5" --jq '.workflow_runs[] | {name, conclusion, created_at}'
```

Also read `team/opportunities/OPPORTUNITIES.md` (new High items and anything waiting on Pasindu go in "Needs you"), and `team/BACKLOG.md` (how many items left in "Ready") and the latest file in `team/monetization/`.

## Health checks (be honest)

- **Is review keeping up?** Count `qa:pass` PRs waiting for Pasindu and how old the oldest one is. More than 4, or older than 7 days, means the team is producing faster than he can review: say so, and suggest dropping to 2 pages a week.
- **Is the writer stuck?** No new `team/content/` PR this week, or the same PR bouncing `qa:changes` more than twice, means something is wrong. Say what.
- **Did deploys succeed?** Any failed run on `main`.
- **Quality signal:** what share of this week's PRs passed QA first time.
- **Backlog runway:** weeks of work left at 4 pages a week.

## Post the report

Close last week's report issue (label `team:report`, state open) with a comment linking the new one. Then open a new issue, title `Weekly report: week ending <YYYY-MM-DD>`, label `team:report`:

```
## Needs you (do these first)
- [ ] Review #12 (E04 Postgres column does not exist) — QA passed, waiting 3 days
- [ ] Sign up for <program> (from the monetization brief) — needs-pasindu
(or "Nothing this week.")

## Shipped (merged to main)
- #10 O01 ... 

## In progress
- #13 E05 ... — qa:changes (2nd round: references didn't load)

## Health
- Review queue: N waiting, oldest N days
- QA first-pass rate: N of M
- Deploys: OK / failed on <date>
- Backlog: N items ready (~N weeks)

## Recommendation
One or two sentences: keep going, slow down, or change direction, and why.
```

Keep it short. Lead with what needs Pasindu. Don't pad a quiet week. Then stop.
