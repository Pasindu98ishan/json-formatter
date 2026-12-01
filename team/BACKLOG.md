# Content backlog

The team's work queue. **The Content Writer takes the highest item in "Ready" that has no open PR yet.** An item is "claimed" when an open PR's branch name contains its ID (for example `team/content/E01-...`).

Only the **SEO Analyst** edits this file, once a week. It removes merged items, moves new findings in, and re-orders by priority. Pasindu can edit it any time to change direction; his edits win.

Seeded on 2026-12-01 from the open items in `PHASE_7_PROPOSAL.md` and `PHASE_8_PROPOSAL.md`. Every item was checked against the live `errors/` and `blog/` folders and none exists yet.

**Item types:** `O` = optimize or fix an existing page (no new URL). `E` = new `errors/*.html` page (follow `ERROR_PAGE_GUIDE.md`). `B` = new blog or guide page. `A` = affiliate-capable page (needs the `jdt-monetization` rules).

## Ready (in priority order)

Fix the existing pages first. Thin and duplicate pages are the "low value content" signal that hurt the site, and fixing them helps every page.

1. **O01:** Consolidate the duplicate *Unexpected end of JSON input* pages: `blog/json-unexpected-end-input.html` and `blog/fetch-unexpected-end-json-input.html` target the same string. Pick the stronger one as canonical, merge the other's unique content into it, and point the weaker one at it with a canonical tag. Fix FAQ parity on `json-unexpected-end-input.html` (it once had FAQ schema with no visible FAQs).
2. **O02:** Make `blog/json-unexpected-token.html` own the modern V8 strings `Unexpected token '<', "<!DOCTYPE"... is not valid JSON` and `Unexpected token < in JSON at position 0` (the "API returned HTML" case). `blog/json-parse-unexpected-token-o.html` keeps the separate `o` variant. No new page.
3. **O03:** Make `blog/json-circular-reference.html` own `TypeError: Converting circular structure to JSON`, bringing it up to the error-page standard (verbatim output across Node and browser versions, cause paragraph, fixes with output, FAQ parity, References).
4. **O04:** Cross-link the hubs: `blog/common-json-errors.html` and `blog/10-json-errors.html` ↔ `errors.html`, and add the JSON blog error pages to the `errors.html` hub. Fix the branded title suffix and missing Article `image` on `common-json-errors.html`.
5. **E01:** `Error [ERR_MODULE_NOT_FOUND]: Cannot find module` (Node ESM): the ESM counterpart to `errors/cannot-find-module.html`. Extension-required resolution, no bare-path imports.
6. **E02:** `Error [ERR_REQUIRE_ESM]: require() of ES Module ... not supported`: the CommonJS→ESM migration wall. Version-pin carefully: `require(esm)` landed unflagged in Node 22.12/20.19+, which changes the answer by version. Cross-link `cannot-use-import-statement-outside-a-module.html`.
7. **E03:** `npm ERR! code ETARGET` / `No matching version found for X`: completes the npm set beside `npm-eacces-permission-denied.html` and the ERESOLVE page.
8. **E04:** PostgreSQL `column "X" does not exist`: include the double-quoted-string-literal case and mixed-case identifiers; must not overlap `postgres-relation-does-not-exist.html`.
9. **E05:** PostgreSQL `password authentication failed for user "X"`: pg_hba.conf, scram vs md5, Docker `POSTGRES_PASSWORD` only applied on first init.
10. **E06:** MySQL `ERROR 1045 (28000): Access denied for user`
11. **E07:** MySQL `ERROR 1062 (23000): Duplicate entry 'X' for key`: cross-link the Postgres and MongoDB duplicate-key pages.
12. **E08:** Docker `manifest for X not found` / `manifest unknown`: the comparison table on `docker-pull-access-denied.html` already disambiguates it; link both ways.
13. **E09:** Docker `denied: requested access to the resource is denied` (push side).
14. **E10:** Docker `failed to solve: dockerfile parse error` / `unknown instruction`.
15. **E11:** Docker `driver failed programming external connectivity on endpoint`.
16. **E12:** TypeScript `TS2554: Expected N arguments, but got M`.
17. **E13:** TypeScript `TS2564: Property 'x' has no initializer and is not definitely assigned in the constructor`.
18. **E14:** `ResizeObserver loop completed with undelivered notifications`: badly served everywhere; strongest differentiation pick among the browser errors.
19. **E15:** `Script error.` (opaque cross-origin error): `crossorigin` attribute + CORS headers; ties into the three CORS pages.
20. **E16:** `net::ERR_CERT_DATE_INVALID`: distinct from `net-err-cert-authority-invalid.html`.
21. **E17:** `net::ERR_CONNECTION_RESET`: distinct from the connection-refused and timed-out pages.
22. **E18:** Go `fatal error: concurrent map writes` (runtime crash).
23. **E19:** Go `assignment mismatch: N variables but f returns M values`.
24. **E20:** Rust `E0106: missing lifetime specifier` (per-code page at doc.rust-lang.org/error_codes/E0106.html for References).
25. **E21:** Rust `E0507: cannot move out of borrowed content` / `cannot move out of ... which is behind a shared reference`.
26. **E22:** Java `java.lang.NoSuchMethodError`: cross-link the ClassNotFound / NoClassDefFound page.
27. **E23:** Java `java.lang.ClassCastException`.
28. **E24:** MySQL `ERROR 2002 (HY000): Can't connect to local MySQL server through socket`.
29. **E25:** `MongooseServerSelectionError: connect ECONNREFUSED`.
30. **E26:** Kubernetes `CrashLoopBackOff`. Head term: do the incumbent-gap inventory (guide §10a) first and only ship with a clear differentiator.
31. **E27:** Kubernetes `ImagePullBackOff` / `ErrImagePull`.
32. **E28:** Kubernetes `CreateContainerConfigError`.

## Affiliate-capable pages (wait for the Monetization brief)

These are where affiliate links make sense, because the reader is choosing a tool or a host. Don't build them until the first `jdt-monetization` brief (`team/monetization/`) says which programs exist and Pasindu has approved them. Until then they stay out of "Ready".

- **A01:** Postman vs Insomnia vs Bruno (the planned controlled monetization experiment from `PHASE_7_PROPOSAL.md`). One page, `rel="sponsored nofollow"`, a disclosure line.
- **A02:** Where to host a side project in 2026 (free and cheap tiers). Prices only from official pages, with a "verified YYYY-MM-DD" stamp.
- **A03:** Deploy a Dockerized app cheaply. Links back to the Docker error pages.
- **A04:** Deploy a Node.js app. Links back to the Node error pages.

`PHASE_8_PROPOSAL.md` (July 2026) said "no affiliate links" for the deploy cluster. As of late November 2026 Pasindu wants the site to earn without AdSense, so that rule is under review. Pasindu decides per page.

## Not for the team (Pasindu's own builds)

Interactive tools need hands-on testing in a browser, so they stay with Pasindu: SQL INSERT export and relational entities for the Mock Data Generator, the `.gitignore` / Dockerfile / deployment-template generators, the LLM cost calculator, and the hosting cost calculator.

## In review / done

The SEO Analyst moves items here from merged PRs each week, then deletes them after a month.
