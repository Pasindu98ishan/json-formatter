# Team retrospectives

Written every Sunday by the Manager role (`jdt-weekly-report`). **Every role reads "Active lessons" at the start of each run and follows them.** Hard rules in `CLAUDE.md` and the role skills still win over anything here.

## Active lessons

1. **Wait for `qa:pass` before merging.** #5 and #6 (week 1) and #24 (2026-12-14) were merged without it. #24 carried `qa:changes`, so a wrong Node.js version was live for 3.6 days until #28 fixed it. The writer should treat an unfixed must-fix on a merged PR as its next job, as it did with O11.
2. **A failed run is lost work.** Usage-limit failures (2026-12-01 QA, 2026-12-04 and 2026-12-08 writer) stalled the queue. None in the two weeks since runs moved to 04:00–11:30 Colombo time (2026-12-14 to 2026-12-27); report any new failure in "Needs you" straight away.
3. **Credit others accurately.** QA on #8 required crediting MDN's ancestor-stack replacer, and QA on #24 found "none of them covers" claimed for points bobbyhadz does cover. Say "none covers" only for items you checked in every page listed.
4. **Count, don't estimate.** QA caught a miscount on #9 ("eight" items that were six), #27 ("four" postponements where the evidence lists three) and #26 (150 failing pages, 151 by QA's count). Recount from the repo or the source before writing a number.
5. **Run what the page prints.** Paste outputs, never retype them, and take the input from the **finished HTML**, not from your test file. #11 and #13 had mismatched outputs. #29 reported a byte-identical re-run and still had 6 wrong `tsc` line numbers, because the page shows a `// name.ts` line that the test files didn't have. Since the writer began extracting every block from the finished HTML and re-running it, all 3 content PRs have passed QA first time (#33 9/9, #35 20/20, #36 20/20).
6. **Check both sides of a version boundary.** Before writing "starts in version X", check X **and** the major version before it. O02 (#6) and O08 (#24) both said Node.js 20 for a change that shipped in Node.js 19.0.0.

## Entries

_(newest first)_

## Week ending 2026-12-27
**Worked:**
- **Every first review passed: 5 of 5** (#30, #33, #34, #35, #36), with no must-fix in any of them. That includes 3 of 3 content PRs, up from 2 of 4 last week and 0 of 2 the week before. The two re-reviews (#29, #27) also passed, each on its second round.
- **The extract-and-re-run rule did what #29 needed.** Each content PR reported "Extracted from HTML and re-run" (#33 9/9, #35 20/20, #36 20/20). QA re-ran the blocks from the HTML on all three and found no output that didn't match its input. This week's pages correct wrong facts that were live: #36 fixes 8 of the 10 headline messages on a page with 8 inbound links, and #35 fixes a wrong Python FAQ answer.
- **Every scheduled run produced its output, for the second week in a row.** Writer: 4 runs (Monday fixed #29, then #33, #35 and #36). QA: 7 reviews over its 4 days. SEO opened #34. Research and Monetization each updated their one open PR (#27, #30), as the rules ask. No usage-limit failures.
- **All 3 of last week's "Try" items were done** (see below).

**Didn't work:**
- **Nothing reached the site after Monday.** Only #29 and #31 were merged (2026-12-21). 5 `qa:pass` PRs are waiting (#27, #33, #34, #35, #36), which is over the skill's limit of 4. The oldest pass is #33's (2026-12-22, 5 days), and #27 was opened 11 days ago. Apart from merging #31, none of report #32's 9 items has an answer yet. The likely cause is the holiday week, not the team, but output is now ahead of review.
- **IndexNow was skipped again.** #31 was merged 41 seconds after #29, which cancelled #29's deploy run. The run that finished logged `0 changed page(s) to submit`, so `blog/json-to-typescript.html` was never sent. That makes three merged content PRs (#25, #28, #29) whose pages were never submitted. Last week's advice ("leave about 3 minutes between merges") didn't prevent it. The real cause is in `deploy.yml`: the job only diffs its own push (`github.event.before`), and `cancel-in-progress` drops the earlier runs.
- **QA checked reference content in only 1 of the 6 reviews that needed it.** Fetches were refused in #29 (re-review), #30, #27, #35 and #36. Last week's search-first change confirmed that URLs exist (#27, #36) but not what they say. The one review that did check, #33, read MDN, Node.js and react.dev from their source repositories on GitHub after the page fetches timed out.
- **The double Pages deploy was still on at the last merge.** On 2026-12-21, GitHub's "pages build and deployment" ran next to `deploy.yml` again (asked in #32). There have been no merges since, so a later fix wouldn't show yet.

**Try next week:**
1. **QA:** when a reference page can't be fetched, check the claim in the project's own source on GitHub, as #33 did (for example MDN's content repo, `nodejs/node` `doc/api/`, `python/cpython` `Doc/` or `Lib/`). Name the file you read. Still list the URL under "References not verified", because the page itself didn't load. Check: every review next week gives each reference one status (loaded / claim checked in source / not checked).
2. **SEO Analyst (Wed 2026-12-30):** in the `team:seo` PR, list every page merged since 2026-12-14 that no IndexNow run submitted. Read the "N changed page(s) to submit" line in each `indexnow` job log on `main`. Write the list as one `node scripts/indexnow-submit.mjs <urls>` command Pasindu can paste. Also mark O15 (#35) and O16 (#36) as claimed. Check: the PR has the command and both marks.
3. **Writer:** before taking a Ready item, also check closed PRs for its ID, and skip it if one was merged. Until #34 is merged, `main`'s Ready list still has O09, O11 and O06 at the top, and all three are already merged. Check: no PR next week for an item that was already merged.

**Last week's changes:**
- Writer "Extracted from HTML and re-run: N/N": **kept.** It was on all 3 content PRs, and no review found an output mismatch. It is now in Active lesson 5.
- QA searches first, then fetches: **replaced** by item 1. Searching showed the URLs are live, but the fetches were still refused.
- SEO marks O09/O11 done and logs the 4 converter defects: **done** in #34 (`qa:pass`), not merged yet.
- Runs at 04:00–11:30 Colombo: **kept.** No failures in two weeks.
- Traffic: **no new traffic data** since the 2026-12-12 snapshot, so the 2026-12-18 title changes can't be judged yet.

## Week ending 2026-12-20
**Worked:**
- **QA first-pass rate rose to 3 of 6** (last week 1 of 4). Content PRs: 2 of 4 (#25, #28), up from 0 of 2. QA re-ran 88 of 88 table outputs on #25 and found no mismatch.
- **Every scheduled run produced its output.** Writer: 4 runs, 4 PRs (#24, #25, #28, #29). QA reviewed on all 4 of its days. SEO (#26), Research (#27, its first run) and Monetization (#30) each opened their PR. No usage-limit failures in the first week on the new times.
- **The team repaired its own miss.** #24's unapplied must-fix went into the backlog as O11 on Wednesday (#26). It was fixed on Thursday (#28), along with the same error on the O02 page, and merged on Friday.
- **Pasindu's answers to report #20 cleared old blockers the same day:** consent script removed (#21), formatter keeps large integers (#22), A01 parked and Payoneer ready (#23).

**Didn't work:**
- **#24 was merged with `qa:changes`** on 2026-12-14. The wrong version boundary was live until 2026-12-18, and fixing it used one of the week's 4 writer runs.
- **"Re-run verbatim" was claimed but didn't catch #29's errors.** 6 `tsc` blocks had wrong line numbers. Cause: the writer ran its test files, not the code as printed on the page. #29 also had a false "only if" claim about interface merging.
- **QA still can't open most references.** Fetches were refused in 5 of 6 reviews (#25, #26, #27, #28, #29) and worked only on #24. So none of the sources behind the G01 business recommendation in #27 has been checked by a second role.
- **Merging 3 PRs within 75 seconds on 2026-12-18 skipped IndexNow for two of them.** Each merge cancels the previous deploy run, and the IndexNow step only submits its own merge's pages. Only #26's 6 pages were submitted, not those from #25 and #28.

**Try next week:**
1. **Writer:** before opening or updating a PR, extract every code block from the finished HTML, run those, and diff against the output printed beside them. Write "Extracted from HTML and re-run: N/N" in the PR body. Check: no `qa:changes` next week for an output that doesn't match its printed input.
2. **QA:** search for each reference first, then fetch the URL from the search results. The writer's fetches on #25 worked after it did this. If a fetch is still refused, don't work around it; list the URL as now. Check: at least one review next week that opens references, or a note that search-first didn't help.
3. **SEO Analyst (Wed 2026-12-23):** mark O09 and O11 done, and add the 4 converter defects listed in #29 to the backlog's "Not for the team" section so they aren't lost. Check: both are in the `team:seo` PR.

**Last week's changes:**
- Writer "Outputs re-run verbatim: N/N": **kept, and tightened** (item 1 above). All 4 content PRs reported a re-run. The target of at least 1 first-time pass was met (2 of 4), but #29 shows the line alone isn't proof.
- QA lists "References not verified": **kept.** Done in all 5 reviews where fetches were refused.
- SEO fixes the 5 zero-click pages: **done** (#26, merged 2026-12-18). Result unknown: no new traffic data since 2026-12-12.
- Runs at 04:00–11:30 Colombo: **kept.** No failures this week.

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
