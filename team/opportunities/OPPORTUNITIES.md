# Opportunity backlog

Owned by the Growth & Market Research role (`jdt-growth-research`). It answers which online business Pasindu should build next, and lists new products, markets, traffic channels, competitor gaps and technologies, each with evidence, priority and status.

- The **SEO Analyst** and **Monetization** roles read this file each run and write their view in an item's **Team feedback** line when it says `Needs: SEO evaluation` or `Needs: Monetization evaluation`.
- **Pasindu** approves or rejects. Approved content ideas become `team/BACKLOG.md` items (the SEO Analyst adds them); approved tool or product ideas are Pasindu's own builds.

Starting context (2026-12-12, from `team/data/2026-12-12-traffic-snapshot.md`): Bing is the only working search channel (about 85 clicks/month); Google barely ranks the site; real organic visitors are about 120/month; error reference pages are what search engines surface.

Conventions: **Verified** = stated on a page fetched on the date given (URL in the entry). **Assumption** = this role's judgment, not sourced. "Fetched 2026-12-16" includes pages served from the fetch tool's stored copy that day.

## Best next business (rewritten every run)

The question: given the current internet market, emerging technologies and Pasindu's capabilities, what is the best online business to build next? The top 3 candidates, ranked against the baseline "keep growing jsondevtools.org".

_Ranking of 2026-12-16 (first research run)._

| | **1. G01 RAMIS e-invoicing connector (Sri Lanka)** | **2. G02 Spring Boot 4 / Jackson 3 upgrade kit** | **3. G03 Paid desktop Kafka client** | **Baseline: keep growing jsondevtools.org** |
|---|---|---|---|---|
| What it is | B2B middleware that sends VAT invoice data from an SME's existing POS/ERP/spreadsheet to the IRD's RAMIS Web API, plus a free in-browser checker for the new tax-invoice format. Not another invoicing app. | An in-browser "paste your `pom.xml` / `build.gradle` / `application.properties`" checker that lists what breaks on Boot 4 / Jackson 3, plus verified error pages for the exact migration errors. Lives on jsondevtools.org. | A cross-platform native Kafka GUI for solo developers and small teams (no Docker, no server), sold as a licence. | More verified error pages, CTR fixes, affiliate rows; ad networks at 10k/50k pageviews. |
| Who pays | VAT-registered Sri Lankan businesses, or the local POS/ERP vendors serving them (white-label). | Nobody directly. It feeds jsondevtools.org traffic (later Carbon/EthicalAds and affiliate rows). | Individual developers and small teams. | Advertisers and affiliate programs, later. |
| First 100 users | Pasindu's own restaurant POS client; direct outreach to local POS/ERP vendors (7 found this run) and to accountants; tax-practitioner newsletters (KPMG, Daily FT, taxadvisor.lk all cover the topic). Assumption. | Bing traffic on exact error strings (the channel that already works); r/java, r/SpringBoot, dev.to posts; link from Spring migration threads. Assumption. | Confluent forum, r/apachekafka, AlternativeTo listings, the "recommend a Kafka UI" threads. Assumption. | Bing, as today (~120 real organic visitors/month). |
| Revenue from Sri Lanka | **PayHere** recurring billing in LKR or USD (Verified: supports recurring, LKR/USD). Needs a Sri Lankan business entity (Verified wording: "Any Business entity in Sri Lanka can apply"). Bank transfer invoices for B2B. | Indirect only (ads, affiliates via Payoneer). Optional paid migration review via wire/Payoneer (Assumption). | Polar as merchant of record: Verified that Polar lists Sri Lanka for payouts via Stripe Connect Express. Paddle/Gumroad also possible (see `team/monetization/`). | Payoneer (ready), GitHub Sponsors. |
| Build effort | MVP 6–10 weeks part-time, but **blocked** until the IRD publishes or shares the Web API spec (Assumption on weeks). | 2–4 weeks for the checker; pages by the writer team (Assumption). | 10–16 weeks for a solid cross-platform client (Assumption). | Ongoing, mostly by the Claude team. |
| Four-part test | Demand ✅ (regulation, readiness complaints) · Advantage ✅ (local, integration/real-time systems engineer, existing POS client) · Realistic ⚠️ (API spec not public) · Sustainable ✅ (recurring compliance) | Demand ✅ · Advantage ✅ (Java/Spring expert + JSON site) · Realistic ✅ · Sustainable ✅ (Spring ships a minor every 6 months) | Demand ⚠️ (free tools dominate; no paid traction visible) · Advantage ✅ · Realistic ⚠️ · Sustainable ✅ | Demand ✅ · Advantage ⚠️ (crowded) · Realistic ✅ · Sustainable ⚠️ (AI answers eat utility traffic; Assumption) |
| Main risk | IRD timeline slips again (4 postponements of the format alone) or the API is open only to approved vendors. | Traffic only; no direct revenue for months. | Free competitors (KafkIO, Offset Explorer personal, Kafbat UI) cap willingness to pay. | Years to reach the 10k pageview ad threshold at current growth. |

**Recommendation (2026-12-16):** the best *next business* is G01, a RAMIS e-invoicing connector for Sri Lankan SMEs. It is the only candidate where a law forces every VAT-registered business to act, no vendor found this run has a live RAMIS integration, Pasindu is local and can be paid through PayHere, and the work is integration engineering he does daily. Do not build yet: first get the Web API spec and onboarding terms from the IRD (ramis.webapi@ird.gov.lk). Meanwhile, G02 is the best use of the jsondevtools.org team and costs Pasindu almost nothing. **What would change this:** if the IRD API is limited to pre-approved ERP vendors, or Phase 2 slips past 2027, G01 drops below G02; if a check of the 7 local vendors shows one already live on RAMIS, G01 drops to Medium.

## High priority

### G01: RAMIS e-invoicing connector and tax-invoice checker for Sri Lankan SMEs  (High) — added 2026-12-16, updated 2026-12-16
**Type:** new product/site · new market
**Description:** A small B2B service that takes invoice data from whatever an SME already uses (POS, ERP, Excel/CSV export) and transmits it to the IRD's RAMIS through the Web API, with validation against the new tax-invoice format and a dashboard of what was accepted or "Matched". Free top-of-funnel: an in-browser validator that checks an invoice (or CSV of invoices) against Gazette 2481/22 fields and the `YYMMM_QQQQ_XXXXX` serial rule. Sold to SMEs directly and white-labelled to the small POS/ERP vendors who would otherwise build the integration themselves.
**Evidence:**
- Verified (fetched 2026-12-16): Gazette Extraordinary 2463/05 (Commissioner General of Inland Revenue, 13 Nov 2025, under s.20 of the VAT Act) prescribes the tax-invoice particulars, including the serial format `YYMMM_QQQQ_XXXXX`. https://documents.gov.lk/view/extra-gazettes/2025/11/2463-05_E.pdf
- Verified (KPMG summary, fetched 2026-12-16): Gazette 2481/22 of 27 Mar 2026 revised the format (title "TAX INVOICE", LKR to two decimals, phone/place of supply optional, numeric running number). https://assets.kpmg.com/content/dam/kpmgsites/lk/pdf/kpmg-tax-news/2026/april/Revised_Tax_Invoice_Format.pdf
- Verified (taxadvisor.lk, fetched 2026-12-16): postponement history 1 Jan 2026 → 1 Apr 2026 → 1 Jul 2026 → 1 Oct 2026 (Gazette 2500/106, 6 Aug 2026). Gazette 2500/106 itself was not fetched. https://www.taxadvisor.lk/article/tif1
- Verified (IRD notice SEC/PN/VAT/2026-03, 4 May 2026, via KPMG, fetched 2026-12-16): invoice data goes from taxpayers' ERP systems to RAMIS "through Web API"; Phase 1 export-oriented enterprises, Phase 2 all VAT-registered persons; full integration "is expected to be completed by the end of 2026"; submitted records cannot be edited; non-API submission by Excel/CSV upload is possible. No public API spec or onboarding process is given; contact ramis.webapi@ird.gov.lk. https://assets.kpmg.com/content/dam/kpmgsites/lk/pdf/kpmg-tax-news/2026/may/Notice-to-the-VAT-Registered-Persons-VAT-Invoice-Data-Integration.pdf
- Verified (Daily FT column, 26 May 2026): "For SMEs and new entrants into the VAT system, the transition is not incremental—it is transformative"; it also discusses a proposed VAT threshold cut that would add SME registrants. https://www.ft.lk/columns/VAT-Invoice-Reform-2026-A-necessary-step-forward-but-are-SMEs-ready/4-792457
- Verified (fetched 2026-12-16): 7 local or localised invoicing products exist, priced about LKR 2,000–7,500/month: Ledgerly (LKR 2,500/month promo), TaxInvoice.LK (LKR 3,900), TaxSafe (Rs 2,000, "Early access"), MyInvoice (Rs 2,000 + add-ons; "100+ active companies"), MobileInvoice (LKR 4,000), SalesGURU (LKR 2,500 promo then 5,000), SleekBill (LKR 22,875/year). **None claims a live RAMIS integration**; Ledgerly ("Ready for RAMIS e-invoicing") and TaxSafe ("Future IRD API Integration") list it as roadmap. https://ledgerly.lk/ · https://taxinvoice.lk/ · https://taxsafe.lk/ · https://myinvoice.lk/public/pricing · https://mobileinvoice.lk/ · https://www.getsalesguru.com/ · https://www.sleekbill.com/sri-lanka-VAT-invoice-software.html
- Verified (PayHere support pages, updated 4 Sep 2026): recurring billing supported ("We exclusively support Recurring payments & manage the Subscriptions for you"), currencies include LKR and USD, T+2 daily settlement. https://support.payhere.lk/general-questions · https://support.payhere.lk/api-&-mobile-sdk/recurring-api
- No data: number of VAT-registered businesses in Sri Lanka; no page fetched gave a count.
- Assumption: SMEs on spreadsheets or old desktop POS systems will not get an integration from their current vendor in time, which is the gap a connector fills.
**Why now:** the format is in force (per the sources above) and Phase 2 of API integration is due "by the end of 2026" per the IRD notice. The window is the next 6–12 months, before the larger ERP vendors ship their own integrations.
**Audience:** VAT-registered Sri Lankan SMEs (retail, restaurants, service firms), their accountants, and small local POS/ERP vendors.
**Implementation approach:** Pasindu (new project). Spring Boot + PostgreSQL service with per-tenant API credentials, idempotent submission queue and retry (his Kafka/real-time background fits the "cannot be amended" constraint), CSV/Excel import first, then adapters for common POS exports. The validator can be a static page (could even sit on jsondevtools.org as a funnel). Step 0 is a spec request to the IRD, not code.
**Expected benefits:** recurring LKR revenue collected locally (no foreign payment rail needed); a B2B product whose customers stay because leaving means re-doing compliance; uses his strongest skills.
**Challenges and risks:** API spec and onboarding not public; IRD may require vendor approval; timelines have slipped four times; selling to SMEs needs Sinhala/Tamil support and some hand-holding (time cost); handling tax data raises liability and security expectations; a business entity is needed for PayHere.
**Needs:** Pasindu decision · Monetization evaluation (PayHere fees/plans and business-registration path)
**Team feedback:**
**Next step:** Pasindu emails ramis.webapi@ird.gov.lk asking for the Web API specification, sandbox access and whether third-party software providers may integrate on behalf of taxpayers; asks his restaurant POS client how they plan to comply. Research role re-checks next run: Gazette 2500/106 text, whether any of the 7 vendors has gone live on RAMIS.
**Status:** New

### G02: Spring Boot 4 / Jackson 3 upgrade checker and migration error pages  (High) — added 2026-12-16, updated 2026-12-16
**Type:** tool/feature · content cluster · technology
**Description:** A privacy-first, in-browser checker: paste `pom.xml` / `build.gradle` / `application.properties` and get the list of changes that bite on Spring Boot 4 and Jackson 3 (group-id and package move `com.fasterxml.jackson` → `tools.jackson`, renamed exceptions, changed defaults, removed Boot features, property renames). Around it, verified error pages for the exact runtime errors people hit during the upgrade. It is the first Java-specific asset on jsondevtools.org and fits the site because Jackson is the JSON library of the Java world.
**Evidence:**
- Verified (spring.io, 25 Jun 2026): Spring Boot 3.5.16 "is the last OSS release of the 3.5.x generation"; "upgrade to 4.0.x or 4.1.x at your earliest convenience". https://spring.io/blog/2026/06/25/spring-boot-3-5-16-available-now/
- Verified (HeroDevs, vendor of paid extended support, post 4 Dec 2026): "OSS support for Spring Boot 4.0 ends on December 31, 2026"; 4.1 OSS ends 31 Jul 2027. Vendor source, not Spring's. https://www.herodevs.com/blog-posts/spring-boot-4-0-end-of-life
- Verified (spring.io, 7 Oct 2025): Boot 4 / Framework 7 default to Jackson 3, Jackson 2 support deprecated "for eventual removal"; packages and group id move from `com.fasterxml.jackson` to `tools.jackson` (annotations excepted). https://spring.io/blog/2025/10/07/introducing-jackson-3-support-in-spring/
- Verified (FasterXML migration guide): all Jackson exceptions become unchecked; `JsonProcessingException` → `JacksonException`, `JsonMappingException` → `DatabindException`; `WRITE_DATES_AS_TIMESTAMPS` disabled and `FAIL_ON_TRAILING_TOKENS` enabled by default in 3.0; "Jackson 3.1 is your recommended target". https://raw.githubusercontent.com/FasterXML/jackson/master/jackson3/MIGRATING_TO_JACKSON_3.md
- Verified (Hibernate forum, 3 Oct 2025, replies to 23 Dec 2025): real upgrade error "Could not find a FormatMapper for the JSON format, which is required for mapping JSON types…" on Boot 4 + Jackson 3 + Hibernate 7. https://discourse.hibernate.org/t/missing-formatmapper-for-json-format-with-jackson-3-x-hibernate-7-x/11819
- Verified: Spring Boot issue #49383 "Upgrade to Jackson Bom 3.1.0" (security fix GHSA-72hv-8253-57qq not backported to Jackson 3.0.x). https://github.com/spring-projects/spring-boot/issues/49383
- Competition (Verified): an OpenRewrite recipe for Jackson 2 → 3 exists (linked from the FasterXML guide); Spring's own migration guide wiki; many blog posts. Assumption: none of these is a paste-and-check tool that runs in the browser and keeps the build file private.
- No data: search volumes for these errors.
**Why now:** 3.5 OSS has ended and 4.0 OSS ends 31 Dec 2026 (vendor date), so teams are upgrading now and in 2027. Spring ships a minor every 6 months, so the checker stays useful with updates (Assumption).
**Audience:** Java/Spring developers in companies, the audience Pasindu belongs to.
**Implementation approach:** checker by Pasindu (static JS, rules table from the official migration guides, every rule linked to its source); error pages by the writer team under `ERROR_PAGE_GUIDE.md`, each error reproduced on a real Boot 4 project.
**Expected benefits:** new traffic segment on the channel that already works (error strings on Bing); a credible Java page set that supports the author's expertise; a later home for JVM-host affiliate rows.
**Challenges and risks:** rules go stale each release (maintenance); OpenRewrite already automates much of the fix; reproducing errors needs a JDK 17+ and Maven in the writer's environment.
**Needs:** SEO evaluation (which exact error strings to target first, Bing vs Google) · Pasindu decision (build the checker?)
**Team feedback:**
**Next step:** SEO Analyst evaluates 3–5 candidate error strings (e.g. the FormatMapper error above) for the backlog; Pasindu decides on the checker.
**Status:** New

## Medium priority

### G03: Paid cross-platform desktop Kafka client after Conduktor Desktop's sunset  (Medium) — added 2026-12-16, updated 2026-12-16
**Type:** new product/site · competitor gap
**Description:** A native desktop Kafka GUI (browse, produce, consume, schema registry, consumer lag) for solo developers and small teams who don't want to run a Docker web UI. Sold as a licence.
**Evidence:**
- Verified (docs.conduktor.io, fetched 2026-12-16): "Conduktor Desktop has reached end-of-life. The auth backend has been turned off — existing installs can no longer sign in." Successor is the self-hosted Console (Community free for up to 50 users and 3 clusters; Team $125/seat/month). https://docs.conduktor.io/desktop.md · https://www.conduktor.io/pricing.md
- Verified (Factor House, a competing vendor, updated 5 Oct 2026): "The retirement of the native desktop client has been a consistent source of friction for solo developers and small teams." https://factorhouse.io/articles/conduktor/
- Verified (Conduktor blog, 18 Nov 2026): even Conduktor recommends a desktop client for "One developer, a local or test cluster". https://www.conduktor.io/blog/kafka-ui-desktop-client-vs-web-ui
- Verified competition: KafkIO is "freeware (donationware)" (https://forum.confluent.io/t/kafkio-the-fast-easy-apache-kafka-gui-for-engineers-and-administrators/36804); Offset Explorer "Free Personal" (https://alternativeto.net/software/offset-explorer); Kafbat UI Apache-2.0, $0 (https://factorhouse.io/articles/kafbat-ui/); new paid entrants Kafma (freemium, v1.0.0 Aug 2026, https://forum.confluent.io/t/kafma-a-desktop-kafka-ui-tool-for-faster-debugging/38471) and Streambench (pay once, Mac, 2026) with no visible traction or published prices.
**Why now:** the most popular desktop client just shut off its auth backend; its users are choosing a new tool now.
**Audience:** backend developers using Kafka locally or on test clusters.
**Implementation approach:** Pasindu (new project); JavaFX/Compose or Tauri; Kafka client knowledge is his core skill.
**Expected benefits:** global market, sold through Polar/Paddle; fits his Kafka expertise.
**Challenges and risks:** **missing test: demonstrable paid demand.** Free options cover most needs, and the paid entrants show no traction. Cross-platform desktop apps carry support and signing costs.
**Needs:** Monetization evaluation (Polar vs Paddle for licence sales from Sri Lanka)
**Team feedback:**
**Next step:** research role looks for paying-demand evidence next run (r/apachekafka threads, Kafma/Streambench pricing and reviews). Promote only if people are found paying for a desktop client.
**Status:** New

## Low priority

_(none yet)_

## Archived / rejected

### G04: MCP server testing/debugging tool  (Low) — added 2026-12-16, updated 2026-12-16
**Type:** technology · tool/feature
**Description:** A tool to test and debug Model Context Protocol servers.
**Evidence:** Verified: the official MCP Inspector is "the reference developer tool for testing and debugging MCP servers", with web, CLI (for CI) and TUI modes (https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector.md). The hard remaining problem is OAuth/authorization ("by far the biggest category of problems", AAIF blog, 24 Apr 2026, https://aaif.io/blog/debugging-the-hardest-parts-of-mcp-with-mcp-debugger), already targeted by MCP Debugger and MCPJam (MCPJam's G2 page has 0 reviews, https://www.g2.com/products/mcpjam-inspector/reviews).
**Status:** Rejected (2026-12-16): a free official tool covers the core need and two products already target the auth gap; no paying demand found. Reopen only with evidence of people paying for MCP testing.

### G05: Another VAT invoicing app for Sri Lankan SMEs  (Low) — added 2026-12-16, updated 2026-12-16
**Type:** new product/site
**Description:** A general invoicing/accounting web app that prints the new IRD tax-invoice format.
**Evidence:** Verified (fetched 2026-12-16): at least 7 products already do this for LKR 2,000–7,500/month, most with free months or free tiers (see G01).
**Status:** Rejected (2026-12-16): crowded, and the format is a feature every vendor already ships. The open gap is the RAMIS integration, kept as G01.
