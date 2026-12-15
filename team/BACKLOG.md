# Content backlog

The team's work queue. **The Content Writer takes the highest item in "Ready" that has no open PR yet.** An item is "claimed" when an open PR's branch name contains its ID (for example `team/content/E01-...`).

Only the **SEO Analyst** edits this file, once a week. It removes merged items, moves new findings in, and re-orders by priority. Pasindu can edit it any time to change direction; his edits win.

Seeded on 2026-12-01 from the open items in `PHASE_7_PROPOSAL.md` and `PHASE_8_PROPOSAL.md`. Every item was checked against the live `errors/` and `blog/` folders and none exists yet.

**Item types:** `O` = optimize or fix an existing page (no new URL). `E` = new `errors/*.html` page (follow `ERROR_PAGE_GUIDE.md`). `B` = new blog or guide page. `A` = affiliate-capable page (needs the `jdt-monetization` rules).

## Ready (in priority order)

Last re-prioritised by the SEO Analyst on 2026-12-16. Items marked *claimed* already have an open PR; the writer skips them.

Fix the existing pages first. Thin and duplicate pages are the "low value content" signal that hurt the site, and fixing them helps every page. This week, pages with a **wrong fact** on them rank above pages that are only thin.

1. **O09** *(claimed: PR #25, `qa:pass`)*: Consolidate the JSON Schema intro pages. `blog/what-is-json-schema.html` becomes a canonical stub of `blog/json-schema-guide.html`; `blog/validate-json-schema.html` keeps the "validate JSON against a schema" intent and takes the Ajv section.
2. **O11:** Fix the version boundary that PR #24 shipped without its QA must-fix. *Why:* #24 was merged on 2026-12-14 with the label `qa:changes`, and the one must-fix from the QA review (2026-12-14) is live on the site. The page says the quoting templates (`"..." is not valid JSON`) start at **Node.js 20 / V8 11.3**. QA read the official Node.js 19.0.0 binary (V8 10.7.193.13) with `strings` and found every new template already in it. Fix `blog/json-parse-unexpected-token-o.html` in 4 places (the "exact error" comment, the paragraph near line 159, the visible FAQ answer and the FAQPage JSON-LD, kept identical), as the QA comment on #24 lists. `blog/json-unexpected-token.html` (O02) makes the same "V8 11.3 in Node.js 20.0.0 replaces it" claim (lines 68, 164, 339): check it with the same method and fix it in the same PR. Read binaries with `strings`; don't execute them. If you can't verify the boundary this run, write "Node.js 19 and later" only where QA's evidence supports it, and say what was not checked.
3. **O12:** Fix the wrong runtime wording on `errors/aborterror-operation-aborted.html`. *Why:* it is at Google position 6.9 (snapshot 2026-12-12), and its first code block doesn't match a real run. On 2026-12-16 the SEO run got these results. Chromium 158.0.8127.107: `controller.abort()` on a pending fetch rejects with `DOMException` `name=AbortError`, message `signal is aborted without reason`. The page says Chrome prints `The operation was aborted.` Node.js v22.23.5: `This operation was aborted` (with "This", not "The"). Both runtimes: `AbortSignal.timeout(100)` rejects with `name=TimeoutError` (`signal timed out` in Chromium, `The operation was aborted due to timeout` in Node), **not** `AbortError`. The Article description and the Quick answer list a timeout as a cause of AbortError. One FAQ hedges ("or a TimeoutError for AbortSignal.timeout in newer runtimes"), but in both runtimes tested the timeout is a TimeoutError, and the `err.name === 'AbortError'` filter in the earlier fixes doesn't catch it. Fix 3's code comment already says TimeoutError; make the rest of the page agree with it. Re-run every block, find out which runtime really prints `The operation was aborted` (the H1) and pin it, or change the H1 to the verified wording. Then add a TimeoutError section and 2 inline cross-links (it has fewer than 2 now).
4. **O15:** Rebuild `blog/json-trailing-comma.html` (816 words, 10 inbound links). *Why:* JSON-core, thin, and it states a wrong Python message. Its FAQ (JSON-LD and visible) says Python reports a trailing comma as `Expecting property name enclosed in double quotes`. Python 3.13.18 prints `Illegal trailing comma before end of object: line 1 column 8 (char 7)` for `{"a": 1,}`, and `Illegal trailing comma before end of array: line 1 column 6 (char 5)` for `[1, 2,]` (SEO run, 2026-12-16). Node.js v22.23.5 prints `Expected double-quoted property name in JSON at position 8 (line 1 column 9)` for the object and `Unexpected token ']', "[1, 2,]" is not valid JSON` for the array. Own those exact strings with the version boundary, and link `blog/common-json-errors.html` as the hub. Don't repeat the hub's other sections.
5. **O16:** Correct the messages in `blog/10-json-errors.html` (1,430 words, 8 inbound links). *Why:* PR #11 flagged its pre-Node-20 wording. The SEO run checked it on Node.js v22.23.5 (2026-12-16). §8 shows `Unexpected token 'N', "NaN" is not valid JSON` for a bare `NaN`, but Node prints `"NaN" is not valid JSON` (V8's special case, see O08). The `Unexpected token 'N', ...` form only appears inside a larger input, such as `{"a": NaN}`. The comment case shows `Unexpected token '/' in JSON`, which no current Node prints. Re-run each of the 10 inputs exactly as shown, paste the outputs, pin the version, and link each section to its per-error owner page. It's a correction pass, not a rewrite.
6. **O06:** Expand `blog/json-to-typescript.html` (907 words). *Why:* it is the most-linked thin page on the site (46 inbound links; it backs the JSON to TypeScript tool). Add the cases people actually hit: optional vs `null` fields, arrays of mixed objects, nested types, `interface` vs `type`, with real tool output and a pinned TypeScript version. Must not turn into a tool manual.
7. **O13:** Rebuild `errors/ts2349-expression-not-callable.html` (985 words). *Why:* it is at Google position 10.5, and its first example doesn't reproduce. On TypeScript 7.0.2 with `--strict`, `let fn: (() => void) | number = () => {}; fn();` compiles cleanly, because the assignment narrows `fn`. A parameter typed `(() => void) | number` does raise it: `error TS2349: This expression is not callable.` / `Not all constituents of type 'number | (() => void)' are callable.` / `Type 'number' has no call signatures.` (note the member order). Replace the example with one that really fails, paste real `tsc` output, pin the version, and add 2 inline cross-links.
8. **O14:** Expand `errors/ts2345-argument-not-assignable.html` (1,035 words). *Why:* it is at Google position 8.6 and thin. Under `--strict` on TypeScript 7.0.2, the `string | undefined` call adds a second line, `Type 'undefined' is not assignable to type 'string'.`, which the page leaves out. Paste the full `tsc` output for every block and pin the version.
9. **O10:** Expand `blog/json-parse-error-handling.html` (821 words). *Why:* JSON-core page with 17 inbound links, thin, and fewer than 2 inline cross-links. Its safe-parse and line/column sections should show real Node 22 / Chromium output, and it should link inline to the error pages it currently only lists at the bottom (`json-unexpected-token.html`, `json-unexpected-end-input.html`, `common-json-errors.html`) instead of re-explaining those errors. Must stay about *handling* parse errors, not a fourth catalogue of them.
10. **O07:** Expand `blog/how-to-read-nested-json.html` (907 words). *Why:* thin core-JSON page. Add verified JavaScript (optional chaining), Python and `jq` examples with output, and safe access for missing keys. Link `jsonpath-guide.html` for querying rather than repeating it.
11. **O17:** Decide whether `string-escape.html` can own the "json decode" query group. *Why:* the 2026-12-12 snapshot shows about 200 Google impressions in 3 months for "json decode / decoder / decode json online", and only the home page shows up, at position ~85. No page targets the intent. A search on 2026-12-16 returned PHP `json_decode` docs (php.net, w3schools), codebeautify's "json decode online" tool and onlinetools' "url decode json", so the intent is mixed and the incumbents are strong. Don't build a new landing page. First do the §10a incumbent check. Only if the top results are "turn an escaped or stringified JSON string back into JSON", add a short "Decode a JSON string" section with real `JSON.parse` / `json.loads` output, and work "JSON decode" into the title of `string-escape.html`. Otherwise drop this item and say why in the PR. Low confidence; do it after the items above.
12. **E01:** `Error [ERR_MODULE_NOT_FOUND]: Cannot find module` (Node ESM): the ESM counterpart to `errors/cannot-find-module.html`. Extension-required resolution, no bare-path imports.
13. **E02:** `Error [ERR_REQUIRE_ESM]: require() of ES Module ... not supported`: the CommonJS→ESM migration wall. Version-pin carefully: `require(esm)` landed unflagged in Node 22.12/20.19+, which changes the answer by version. Cross-link `cannot-use-import-statement-outside-a-module.html`.
14. **E03:** `npm ERR! code ETARGET` / `No matching version found for X`: completes the npm set beside `npm-eacces-permission-denied.html` and the ERESOLVE page.
15. **E04:** PostgreSQL `column "X" does not exist`: include the double-quoted-string-literal case and mixed-case identifiers; must not overlap `postgres-relation-does-not-exist.html`.
16. **E05:** PostgreSQL `password authentication failed for user "X"`: pg_hba.conf, scram vs md5, Docker `POSTGRES_PASSWORD` only applied on first init.
17. **E06:** MySQL `ERROR 1045 (28000): Access denied for user`
18. **E07:** MySQL `ERROR 1062 (23000): Duplicate entry 'X' for key`: cross-link the Postgres and MongoDB duplicate-key pages.
19. **E08:** Docker `manifest for X not found` / `manifest unknown`: the comparison table on `docker-pull-access-denied.html` already disambiguates it; link both ways.
20. **E09:** Docker `denied: requested access to the resource is denied` (push side).
21. **E10:** Docker `failed to solve: dockerfile parse error` / `unknown instruction`.
22. **E11:** Docker `driver failed programming external connectivity on endpoint`.
23. **E12:** TypeScript `TS2554: Expected N arguments, but got M`.
24. **E13:** TypeScript `TS2564: Property 'x' has no initializer and is not definitely assigned in the constructor`.
25. **E14:** `ResizeObserver loop completed with undelivered notifications`: badly served everywhere; strongest differentiation pick among the browser errors.
26. **E15:** `Script error.` (opaque cross-origin error): `crossorigin` attribute + CORS headers; ties into the three CORS pages.
27. **E16:** `net::ERR_CERT_DATE_INVALID`: distinct from `net-err-cert-authority-invalid.html`.
28. **E17:** `net::ERR_CONNECTION_RESET`: distinct from the connection-refused and timed-out pages.
29. **E18:** Go `fatal error: concurrent map writes` (runtime crash).
30. **E19:** Go `assignment mismatch: N variables but f returns M values`.
31. **E20:** Rust `E0106: missing lifetime specifier` (per-code page at doc.rust-lang.org/error_codes/E0106.html for References).
32. **E21:** Rust `E0507: cannot move out of borrowed content` / `cannot move out of ... which is behind a shared reference`.
33. **E22:** Java `java.lang.NoSuchMethodError`: cross-link the ClassNotFound / NoClassDefFound page.
34. **E23:** Java `java.lang.ClassCastException`.
35. **E24:** MySQL `ERROR 2002 (HY000): Can't connect to local MySQL server through socket`.
36. **E25:** `MongooseServerSelectionError: connect ECONNREFUSED`.
37. **E26:** Kubernetes `CrashLoopBackOff`. Head term: do the incumbent-gap inventory (guide §10a) first and only ship with a clear differentiator.
38. **E27:** Kubernetes `ImagePullBackOff` / `ErrImagePull`.
39. **E28:** Kubernetes `CreateContainerConfigError`.

## Affiliate-capable pages (wait for the Monetization brief)

These are where affiliate links make sense, because the reader is choosing a tool or a host. Don't build them until the first `jdt-monetization` brief (`team/monetization/`) says which programs exist and Pasindu has approved them. Until then they stay out of "Ready".

- **A01:** Postman vs Insomnia vs Bruno (the planned controlled monetization experiment from `PHASE_7_PROPOSAL.md`). One page, `rel="sponsored nofollow"`, a disclosure line. **Parked by Pasindu (2026-12-13, weekly report #20):** don't ship it, not even as a plain traffic page. Don't ask again unless something changes, such as one of the three tools launching an affiliate program.
- **A02:** Where to host a side project in 2026 (free and cheap tiers). Prices only from official pages, with a "verified YYYY-MM-DD" stamp.
- **A03:** Deploy a Dockerized app cheaply. Links back to the Docker error pages.
- **A04:** Deploy a Node.js app. Links back to the Node error pages.

Status from the merged 2026-12-01 brief (PR #4): no program is joined yet (`team/monetization/approved.md` is empty). The brief suggests A01 could ship now as a plain traffic page with no affiliate box, and A03/A04 once Pasindu joins DigitalOcean (Awin) and Netlify. All four stay parked until Pasindu says so.

`PHASE_8_PROPOSAL.md` (July 2026) said "no affiliate links" for the deploy cluster. As of late November 2026 Pasindu wants the site to earn without AdSense, so that rule is under review. Pasindu decides per page.

## Not for the team (Pasindu's own builds)

Interactive tools need hands-on testing in a browser, so they stay with Pasindu: SQL INSERT export and relational entities for the Mock Data Generator, the `.gitignore` / Dockerfile / deployment-template generators, the LLM cost calculator, and the hosting cost calculator.

## In review / done

The SEO Analyst moves items here from merged PRs each week, then deletes them after a month.

- **O01** (PR #5, merged 2026-12-02): `blog/json-unexpected-end-input.html` is the canonical *Unexpected end of JSON input* page; `blog/fetch-unexpected-end-json-input.html` is a canonical + redirect stub.
- **O02** (PR #6, merged 2026-12-02): `blog/json-unexpected-token.html` owns `Unexpected token '<', "<!DOCTYPE "... is not valid JSON` and `Unexpected token < in JSON at position 0`.
- **O03** (PR #8, merged 2026-12-07): `blog/json-circular-reference.html` owns `TypeError: Converting circular structure to JSON`.
- **O04** (PR #11, merged 2026-12-12): `blog/common-json-errors.html` rebuilt (762 → 2,937 words) and cross-linked with `blog/10-json-errors.html` and `errors.html`. The hub now lists `json-undefined-value.html` and `json-object-keys-must-be-strings.html`.
- **O05** (PR #13, merged 2026-12-12): `blog/how-to-format-json.html` is the canonical "format / pretty print JSON" page (3,084 words); `blog/pretty-print-json.html` is a canonical stub.
- **O08** (PR #24, merged 2026-12-14 **with `qa:changes`**): `blog/json-parse-unexpected-token-o.html` owns `Unexpected token o in JSON at position 1` and `"[object Object]" is not valid JSON` (3,309 words). Its QA must-fix (the Node.js 19 / V8 10.7 version boundary) was never applied, so it's now Ready item **O11**.
