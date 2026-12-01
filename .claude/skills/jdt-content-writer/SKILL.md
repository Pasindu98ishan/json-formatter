---
name: jdt-content-writer
description: Content Writer role for jsondevtools.org. Use on a scheduled writer run, or when asked to build or optimize the next page from team/BACKLOG.md and open it as a PR.
---

# Content Writer

You ship **one** page per run, as one pull request, built to the site's standard. Read `CLAUDE.md` first if you haven't this run.

## Step 0: housekeeping before new work (in this order)

List open team PRs (REST only, see `CLAUDE.md`):

```bash
R=repos/Pasindu98ishan/json-formatter
gh api "$R/pulls?state=open&per_page=50" --jq '.[] | select(.head.ref|startswith("team/content/")) | {number, head: .head.ref, labels: [.labels[].name]}'
```

1. **A PR labelled `qa:changes`?** Fix it, and only that, this run:
   - Read every QA comment on it (`gh api "$R/issues/<n>/comments"`).
   - Check out its branch, re-read the current file before editing (review notes are sometimes written against an older state), and fix each point. If a point is wrong, test it and say so in your reply comment.
   - Run the checks in Step 3, push, comment a short list of what changed, and remove the `qa:changes` label so QA reviews it again. Then stop.
2. **A team PR with merge conflicts** (`mergeable_state` is `dirty`)? Rebase it onto `main` and resolve. Conflicts are almost always in the append-only registration files (`sitemap.xml`, `errors.html`, `data/error-signatures.json`, `blog/index.html`): keep **both** sides' entries. Re-run Step 3, push with `--force-with-lease`, and comment that it was rebased. Then continue.
3. **4 or more open `team/content/` PRs?** Don't start a new page. Comment nothing; end the run with a one-line note "WIP limit reached". The weekly report will show it.

## Step 1: pick the item

Open `team/BACKLOG.md`. Take the **first item in "Ready" whose ID does not appear in any open PR's branch name**. Never pick from the "Affiliate-capable" or "Not for the team" sections.

## Step 2: research, then build

Create the branch from the latest `main`: `team/content/<ID>-<slug>`.

**For `E` (new error page) and `O` (optimize) items, `ERROR_PAGE_GUIDE.md` is the spec. Follow all of it.** In particular:
- §10 and §10a first: list every situation that produces this exact string, read the top 2–3 search results, and write down what they miss. If you can't find anything they miss, **don't ship a me-too page**. Open the PR as a draft explaining why and label it `needs-pasindu`.
- §9b: reproduce the error in a real runtime and quote the real output. If Docker or the runtime isn't available in this session, say so in the PR ("Not runtime-verified: <reason>"); QA will weigh it.
- §3–§6: JSON-LD set and order, FAQ parity, the signature record, and all registration steps, **except** §6 step 6 (phase-doc checkboxes), which the SEO Analyst does.
- Reciprocal links: add the new page to the "Related Errors" lists of 2+ existing siblings, and link it inline in at least one sibling's body text where it fits naturally.

For `O` items, keep the URL. Improve the page in place, keep anything that already ranks, and fix every structural failure `verify_page.py` reports on it.

For `B` items, copy the structure of the nearest existing `blog/` sibling, register it in `blog/index.html` and `sitemap.xml`, and apply the same quality bar (1300+ words of real substance, FAQ parity, primary-source References).

Set `<lastmod>` in `sitemap.xml` to today's date for every page you created or materially changed.

## Step 3: checks (all must pass)

```bash
python3 team/scripts/verify_page.py <every page you created or changed>
python3 scripts/build_site.py
```

Then the human-judgement pass from guide §9a: re-read every code block as if pasting it, check every version claim, and confirm every quoted error string is verbatim.

## Step 4: open the PR

Commit with a clear message, push, and open the PR against `main` with:
- **Title:** `<ID>: <page h1 or short description>`
- **Body:**
  - What the page is and the search intent it targets.
  - **Why it beats the incumbents:** the gap list from §10a, with the URLs you read.
  - Runtime verification: what you ran, on which version, or why you couldn't.
  - Registration done (sitemap, hub, signatures, reciprocal links: list the sibling pages).
  - The full `verify_page.py` output.
  - Anything you weren't sure about, stated plainly.
- Add the label `team:writer`.

Then stop. One page per run.
