
<!-- onboarding-extract -->
## Website copy sources
When writing or editing any website copy for this client, use these as the source of truth:
- `_onboarding/content-bank.md`: everything the client said on the onboarding call, grouped by page type. Use their facts and wording, don't invent claims that aren't in here.
- `_onboarding/voice-profile.md`: how the client talks. Follow it for tone, word choice and rhythm.
- `_onboarding/transcript.md`: the full cleaned call transcript, for checking context.
- `_onboarding/google-reviews.md`: all Google reviews (scraped 2026-11-30), verbatim, with usage notes at the top. Quote reviews exactly, never reword them. Raw export is `_onboarding/google-reviews-raw.csv`. The homepage slider reads `site/src/data/reviews.js`.
- `../_guides/keyword-placement.md`: how often and where keywords and location names go on a page. List keyword placements against it before writing, and check the draft against it after.
- Pages, keywords and internal links: the master is the sitemap Google Sheet (https://docs.google.com/spreadsheets/d/1tZUb7Y3CCIZ89QV3JhN4KiEj6FlE5PuHGMaxoP0ExQs). Silo Pages has keyword, URL and meta per page (link columns K to Q, secondary keywords in R), plus an "Internal Links" tab with one row per link, a "Link Notes" tab (keyword decisions, redirects, contradictions) and a "Checks" tab. Before writing a page, filter Internal Links by its From URL and To URL. Write every "must" link in. If a link doesn't read naturally, set its Status to Dropped and say why in Notes. Never force a link or invent a claim to fit one. The sheet is the only copy of the link plan.
