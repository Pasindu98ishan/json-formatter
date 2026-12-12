# Traffic snapshot, 2026-12-12

Summary of exports Pasindu shared on 2026-12-12. Aggregates only: the repo is public, so raw query exports are not stored here.

## Numbers

| Source | Period | Clicks | Impressions | CTR | Notes |
|---|---|---|---|---|---|
| Bing Webmaster Tools | 2026-11-12 → 12-10 (29 days) | 85 | 13,643 | 0.62% | Main working channel. First 14 days 50 clicks / 7,970 impr; last 14 days 34 / 5,167, so a slight dip. |
| Google Search Console | 2026-09-11 → 12-10 (3 months) | 2 | 593 | 0.3% | Average position mostly 40–90. Google barely ranks the site yet. |
| Google Analytics | 2026-11-14 → 12-11 | — | — | — | 1.8K "active users", but ~1.2K are from Singapore, almost all "(direct)", 2 s average engagement: **bot traffic, not real users**. Real organic users ≈ 120/month (Bing 80, DuckDuckGo 30, Yahoo 6, Google 2). |

Ad-network thresholds (Carbon 10k pageviews/month, EthicalAds 50k) are far away. Don't recommend applying yet.

## Opportunities for the SEO Analyst

1. **CTR on pages already in Google's top ~10 with zero clicks:** rewrite title and meta description to match the exact error string and promise the fix.
   - `errors/go-json-cannot-unmarshal.html`: 57 impressions, position 7.5
   - `errors/ts2345-argument-not-assignable.html`: 33 impressions, position 8.6
   - `errors/response-body-already-read.html`: 15 impressions, position 9.4
   - `errors/ts2349-expression-not-callable.html`: 15 impressions, position 10.5
   - `errors/aborterror-operation-aborted.html`: 9 impressions, position 6.9
2. **"json decode" query group** (json decode / decoder / decode json online, ~200 Google impressions in 3 months) only reaches the home page at position ~85. Assess whether an existing tool page can own this intent; avoid creating a thin near-duplicate landing page.
3. **Error pages are what search engines surface.** Keep the backlog weighted toward verified error pages.
4. Bing CTR is 0.62% on 13.6K impressions. Titles and descriptions on the pages Bing shows most are the cheapest win. Pasindu can add a Bing per-page export later.
