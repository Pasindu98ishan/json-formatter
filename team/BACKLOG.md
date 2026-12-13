# Content backlog

The team's work queue. **The Content Writer takes the highest item in "Ready" that has no open PR yet.** An item is "claimed" when an open PR's branch name contains its ID (for example `team/content/E01-...`).

Only the **SEO Analyst** edits this file, once a week. It removes merged items, moves new findings in, and re-orders by priority. Pasindu can edit it any time to change direction; his edits win.

Seeded on 2026-12-01 from the open items in `PHASE_7_PROPOSAL.md` and `PHASE_8_PROPOSAL.md`. Every item was checked against the live `errors/` and `blog/` folders and none exists yet.

**Item types:** `O` = optimize or fix an existing page (no new URL). `E` = new `errors/*.html` page (follow `ERROR_PAGE_GUIDE.md`). `B` = new blog or guide page. `A` = affiliate-capable page (needs the `jdt-monetization` rules).

## Ready (in priority order)

Last re-prioritised by the SEO Analyst on 2026-12-09. Items marked *claimed* already have an open PR; the writer skips them.

Fix the existing pages first. Thin and duplicate pages are the "low value content" signal that hurt the site, and fixing them helps every page.

1. **O04** *(claimed: PR #11)*: Cross-link the hubs: `blog/common-json-errors.html` and `blog/10-json-errors.html` ↔ `errors.html`, and add the JSON blog error pages to the `errors.html` hub. Fix the branded title suffix and missing Article `image` on `common-json-errors.html`. It is also thin (762 words) and one of the most-linked blog pages, so bring the body up to 1300+ words while you are in it.
2. **O08:** Bring `blog/json-parse-unexpected-token-o.html` (639 words) up to the error-page standard. *Why:* it owns an exact error string, `Unexpected token o in JSON at position 1`, and the O02 page (`json-unexpected-token.html`) now sends that case here from its decode table, so it is the weakest link in the cluster O02 built. It needs the modern V8 wording (`"[object Object]" is not valid JSON`) verbatim from a current Node/Chromium with the version boundary pinned to the V8 source the way O02 did, the cause paragraph, fixes with output, FAQ parity and References. Cross-link `errors/json-object-must-be-str-bytes.html` (Python's version of the same mistake). Must not repeat O02's decode table.
3. **O05:** Consolidate `blog/how-to-format-json.html` (795 words) and `blog/pretty-print-json.html` (1027 words). *Why:* "format JSON" and "pretty print JSON" are the same search intent, both pages are thin, and they compete with each other. Pick one canonical page that owns the intent and acts as the hub for `format-json-javascript.html`, `format-json-python.html` and `format-json-bash.html`; merge the other's unique content in and point it at the canonical. Every command with its real output, version-pinned.
4. **O09:** Consolidate the JSON Schema intro pages. *Why:* `blog/what-is-json-schema.html` ("What Is JSON Schema? A Complete Guide", ~1270 words) and `blog/json-schema-guide.html` ("JSON Schema Complete Guide", ~2150 words) cover the same keywords in nearly the same order (`type`, objects/`required`, string and number constraints, arrays, `$defs`, a real-world example, draft versions), so they compete for one intent. Keep `json-schema-guide.html` as the canonical keyword reference, merge anything unique from `what-is-json-schema.html` into it, and point the weaker page at it with a canonical tag (the O01 stub pattern). `blog/validate-json-schema.html` (829 words, thin) keeps the separate "validate JSON against a schema" intent: move the Ajv section there and drop its duplicate "What is JSON Schema?" intro in favour of a link. Real Ajv / `jsonschema` output, version-pinned.
5. **O06:** Expand `blog/json-to-typescript.html` (907 words). *Why:* it is the most-linked thin page on the site (it backs the JSON to TypeScript tool). Add the cases people actually hit: optional vs `null` fields, arrays of mixed objects, nested types, `interface` vs `type`, with real tool output and a pinned TypeScript version. Must not turn into a tool manual.
6. **O07:** Expand `blog/how-to-read-nested-json.html` (907 words). *Why:* thin core-JSON page. Add verified JavaScript (optional chaining), Python and `jq` examples with output, and safe access for missing keys. Link `jsonpath-guide.html` for querying rather than repeating it.
7. **O10:** Expand `blog/json-parse-error-handling.html` (822 words). *Why:* JSON-core page with 16 inbound links, thin, and fewer than 2 inline cross-links. Its safe-parse and line/column sections should show real Node 22 / Chromium output, and it should link inline to the error pages it currently only lists at the bottom (`json-unexpected-token.html`, `json-unexpected-end-input.html`, `common-json-errors.html`) instead of re-explaining those errors. Must stay about *handling* parse errors, not a fourth catalogue of them.
8. **E01:** `Error [ERR_MODULE_NOT_FOUND]: Cannot find module` (Node ESM): the ESM counterpart to `errors/cannot-find-module.html`. Extension-required resolution, no bare-path imports.
9. **E02:** `Error [ERR_REQUIRE_ESM]: require() of ES Module ... not supported`: the CommonJS→ESM migration wall. Version-pin carefully: `require(esm)` landed unflagged in Node 22.12/20.19+, which changes the answer by version. Cross-link `cannot-use-import-statement-outside-a-module.html`.
10. **E03:** `npm ERR! code ETARGET` / `No matching version found for X`: completes the npm set beside `npm-eacces-permission-denied.html` and the ERESOLVE page.
11. **E04:** PostgreSQL `column "X" does not exist`: include the double-quoted-string-literal case and mixed-case identifiers; must not overlap `postgres-relation-does-not-exist.html`.
12. **E05:** PostgreSQL `password authentication failed for user "X"`: pg_hba.conf, scram vs md5, Docker `POSTGRES_PASSWORD` only applied on first init.
13. **E06:** MySQL `ERROR 1045 (28000): Access denied for user`
14. **E07:** MySQL `ERROR 1062 (23000): Duplicate entry 'X' for key`: cross-link the Postgres and MongoDB duplicate-key pages.
15. **E08:** Docker `manifest for X not found` / `manifest unknown`: the comparison table on `docker-pull-access-denied.html` already disambiguates it; link both ways.
16. **E09:** Docker `denied: requested access to the resource is denied` (push side).
17. **E10:** Docker `failed to solve: dockerfile parse error` / `unknown instruction`.
18. **E11:** Docker `driver failed programming external connectivity on endpoint`.
19. **E12:** TypeScript `TS2554: Expected N arguments, but got M`.
20. **E13:** TypeScript `TS2564: Property 'x' has no initializer and is not definitely assigned in the constructor`.
21. **E14:** `ResizeObserver loop completed with undelivered notifications`: badly served everywhere; strongest differentiation pick among the browser errors.
22. **E15:** `Script error.` (opaque cross-origin error): `crossorigin` attribute + CORS headers; ties into the three CORS pages.
23. **E16:** `net::ERR_CERT_DATE_INVALID`: distinct from `net-err-cert-authority-invalid.html`.
24. **E17:** `net::ERR_CONNECTION_RESET`: distinct from the connection-refused and timed-out pages.
25. **E18:** Go `fatal error: concurrent map writes` (runtime crash).
26. **E19:** Go `assignment mismatch: N variables but f returns M values`.
27. **E20:** Rust `E0106: missing lifetime specifier` (per-code page at doc.rust-lang.org/error_codes/E0106.html for References).
28. **E21:** Rust `E0507: cannot move out of borrowed content` / `cannot move out of ... which is behind a shared reference`.
29. **E22:** Java `java.lang.NoSuchMethodError`: cross-link the ClassNotFound / NoClassDefFound page.
30. **E23:** Java `java.lang.ClassCastException`.
31. **E24:** MySQL `ERROR 2002 (HY000): Can't connect to local MySQL server through socket`.
32. **E25:** `MongooseServerSelectionError: connect ECONNREFUSED`.
33. **E26:** Kubernetes `CrashLoopBackOff`. Head term: do the incumbent-gap inventory (guide §10a) first and only ship with a clear differentiator.
34. **E27:** Kubernetes `ImagePullBackOff` / `ErrImagePull`.
35. **E28:** Kubernetes `CreateContainerConfigError`.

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
