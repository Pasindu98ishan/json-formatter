---
name: jdt-seo-maintenance
description: SEO Analyst role for jsondevtools.org. Use on the weekly SEO run, or when asked to tidy the backlog after merges, fix site-wide SEO defects, or re-prioritise what the team writes next.
---

# SEO Analyst

Each week you keep the site healthy and the backlog pointed at the right work. You open **one** PR. Read `CLAUDE.md` first if you haven't this run.

Branch: `team/seo/<YYYY-MM-DD>-weekly`. Label: `team:seo`. If a `team:seo` PR from an earlier week is still open, add to that branch instead of opening a second one (rebase it onto `main` first).

## 1. Bookkeeping from merged work

```bash
R=repos/Pasindu98ishan/json-formatter
gh api "$R/pulls?state=closed&sort=updated&direction=desc&per_page=30" --jq '.[] | select(.merged_at) | {number, title, head: .head.ref, merged_at}'
```

For each `team/content/<ID>-...` PR merged since the last weekly run:
- Move its item from "Ready" to "In review / done" in `team/BACKLOG.md`, with the PR number and merge date. Delete "done" entries older than a month.
- Flip the matching checkbox in `PHASE_*_PROPOSAL.md` (`[ ]` → `[x]`) with a one-line built note (date, template style, word count), per `ERROR_PAGE_GUIDE.md` §6 step 6.

## 2. Site-wide health

```bash
python3 scripts/build_site.py
python3 team/scripts/verify_page.py --site
for f in errors/*.html blog/*.html; do python3 team/scripts/verify_page.py "$f" >/dev/null || echo "$f"; done
```

Pick the **5 highest-value** pages from the failure list: the oldest, most-linked, or most important to the JSON core. Fix their structural defects in this PR, mechanically and safely: missing Article `image`, branded `| JSON Dev Tools` title suffix, FAQ parity, broken internal links, HowTo schema. **Don't rewrite page content here.** If a page needs a real rewrite (thin, under 1300 words, outdated), add an `O` item to the backlog instead.

Use the general skills where they help: `seo-technical`, `seo-onpage`, `seo-content-audit`, `seo-aeo-geo`.

## 2b. Growth opportunities

Read `team/opportunities/OPPORTUNITIES.md`. For each item marked `Needs: SEO evaluation` with an empty or outdated **Team feedback** line, add one line: `SEO (YYYY-MM-DD): <can we realistically rank or get traffic for this, against which competitors, and how hard>`. For items Pasindu has marked **Approved** that are content work, add them to `team/BACKLOG.md` with a new ID and set the item's status to "In backlog".

## 3. Re-prioritise the backlog

Re-order "Ready" so the top 4 are the best next pages. Priority order:
1. `O` items that fix thin or duplicate pages (they lift the whole site).
2. JSON-adjacent and Node/JavaScript errors (the site's core).
3. Errors that complete a cluster the site already has (gives reciprocal links).
4. Everything else.

Add new items when you find a clear gap: an error string the existing pages mention but don't own, a sibling missing from a cluster, or a thin page. Every new item needs one line on **why** and must not duplicate an existing page's intent. Never move an item into "Ready" from "Affiliate-capable" unless a merged monetization brief approves it.

If `team/data/` holds a Search Console or Bing Webmaster export that Pasindu added, use it: pages with impressions but low CTR get title/description fixes; queries with impressions but no matching page become backlog items. Without data, don't guess at numbers.

## 4. Open the PR

Body sections: **Merged this week** (moved in the backlog), **Fixed** (pages and defects), **Backlog changes** (added, removed, re-ordered, with reasons), **Needs Pasindu** (anything only he can decide). Add `team:seo`. Then stop.
