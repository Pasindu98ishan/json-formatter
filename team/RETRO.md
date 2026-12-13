# Team retrospectives

Written every Sunday by the Manager role (`jdt-weekly-report`). **Every role reads "Active lessons" at the start of each run and follows them.** Hard rules in `CLAUDE.md` and the role skills still win over anything here.

## Active lessons

1. **Wait for `qa:pass` before merging.** Weeks 1–2: #5 and #6 were merged unreviewed after a QA run failed on the usage limit. Week 2 held for #8, #11, #12 and #13. #9's fix commit was merged before QA saw it.
2. **A failed run is lost work.** Usage-limit failures (2026-12-01 QA, 2026-12-04 and 2026-12-08 writer) stalled the queue. Runs now sit between 04:00 and 11:30 Colombo time; report any new failure in "Needs you" straight away.
3. **Credit borrowed techniques.** QA on #8 required crediting MDN's ancestor-stack replacer; using a well-known technique is fine, presenting it as our own gap isn't.
4. **State repo facts exactly.** QA on #9 caught a miscount ("eight" items that were six) and a wrong list of changed pages; count from the repo, don't estimate.
5. **Paste outputs, never retype them.** Every output on a page must come from running the exact input printed next to it. Then the page text is checked against a fresh run before the PR opens. In week 2, every content must-fix was a page/runtime mismatch: #11 (wrong offset for two documents, jq NaN/Infinity missed) and #13 (`json.tool` shown without its `ensure_ascii` escapes).

## Entries

_(newest first)_

## Week ending 2026-12-13
**Worked:**
- **QA caught real errors before merge, and each fix took one round.** Every must-fix on #11 (3) and #13 (2) reproduced when the writer re-ran it. Both then passed on round 2 (re-reviews 2026-12-10). #8 (O03) also passed on round 2 (2026-12-06), after the MDN credit was added.
- **Throughput and an empty queue.** 3 content pages were merged (O03 #8, O04 #11, O05 #13), plus the SEO PR #12 and the monetization PR #9. By 2026-12-12 Pasindu had cleared every open PR (0 open now). All 10 deploys on `main` succeeded, including the new IndexNow job.
- **Fixing pages first paid off.** O05 removed a competing duplicate (`pretty-print-json.html` is now a canonical stub). It also documents something no incumbent has: `python3 -m json.tool --json-lines f f` destroys the lines after a bad one. QA confirmed this twice.
- **First real data.** #15 gave a traffic baseline, and #14 recorded the Awin rejection and the PayPal postponement. The monetization role now plans against real constraints.

**Didn't work:**
- **QA first-pass rate was 1 of 4** (only SEO #12). Content PRs were 0 of 2. Every content must-fix was a mismatch between the page and a real run (#11, #13), and #9's were miscounted repo facts. Each mismatch cost a full writer + QA round, about 1–2 days per PR. Likely cause: outputs were adapted or remembered, not pasted from a run of the exact input shown.
- **No reference was checked by QA this week.** Web fetches were refused by the session permission policy in all 4 page reviews (#11 and #13, both rounds). The writer could fetch in the #13 run but not in the #8 fix run. Hard rule 4 ("references must actually load") is currently checked by one role at best.
- **Decisions are stuck on Pasindu, not on the team.** The Google consent script is still on 293 pages: asked in #10, #12 and #13. A01 (asked in #10, #12), the bulk Article `image` fix and the `verify_page.py` false positives (asked in #7, #12) have no answer either. Repeating the questions in PRs isn't working.
- **One more usage-limit failure:** the writer's scheduled run on Tue 2026-12-08. #11 was opened later that day.

**Try next week:**
1. **Writer:** before opening or updating a PR, re-run every command and input that the PR adds or changes, exactly as printed. Diff the outputs against the page text, and write "Outputs re-run verbatim: N/N" in the PR body or fix comment. Check: at least 1 of next week's content PRs passes QA first time.
2. **QA:** when a reference can't be fetched, list each unchecked URL under "References not verified" in the review, so Pasindu can click them before merging. Don't just say fetches were refused. Check: every review that couldn't fetch has the list.
3. **SEO Analyst (Wed 2026-12-16):** use this week's 5 page fixes for the CTR list in `team/data/2026-12-12-traffic-snapshot.md`. These are the 5 error pages at Google position 7–10 with zero clicks: rewrite each title and meta description to the exact error string. Check: the `team:seo` PR touches those 5 pages.

**Last week's changes:**
- Wait for `qa:pass`: **kept.** It held for 4 of the 5 team PRs merged. Only #9's fix commit, a research brief, went in unreviewed.
- Runs moved to 04:00–11:30 Colombo (2026-12-12): **still testing.** The first runs on the new times are Mon 2026-12-14.
- Credit borrowed techniques / state repo facts exactly: **kept.** Neither problem repeated after the #8 and #9 fixes.
