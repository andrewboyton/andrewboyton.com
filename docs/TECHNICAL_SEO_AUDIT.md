# Technical SEO audit

29 November 2026. Code at commit `b5ff3b0`, built and tested locally, plus the Hostinger test site and Search Console data for 26 Aug–26 Nov 2026. Every finding states its evidence. Anything not tested is marked **Not verified**.

Rating key used below and in the roadmap: **Business / SEO / UX impact** High–Medium–Low; **Risk** = chance the fix breaks something; **Effort** S (under 1 hour), M (half a day), L (more than a day).

## 1. Crawlability and indexability: good

- Every page is rendered on the server, so the HTML Google receives already contains the full text, headings, links and JSON-LD. No JavaScript is needed to read the content.
- The 41 page routes return 200; unknown URLs return a real 404 with `noindex` (tested with `/nonexistent-page`).
- `/brand-guidelines` and `/image-library` are internal pages, correctly `noindex` and absent from the sitemap.
- **Not verified:** Search Console's Pages (indexing) report. Needed to confirm how many URLs Google has indexed and why others are excluded.

## 2. Sitemap and robots.txt

- `/sitemap.xml` is generated from the route list: 39 URLs, all returning 200, with no redirects or `noindex` pages in it. The live Horizons sitemap has 38; the new one adds `/insights/key-things-to-include-when-disclosing-infidelity`.
- `/robots.txt` allows all search engines and AI *answer* bots, and blocks AI *training* crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended` and others). Blocking `Google-Extended` does **not** affect Google Search ranking; it only opts out of Gemini training. This is a deliberate choice still listed for Andrew's decision in PR #1.
- **Finding T1. Broken link on `/sitemap`.** The HTML sitemap page links to `/sitemap-andrewboyton.xml`, which returns 404. I caused this in PR #1 by removing the stale file without removing the link (`src/components/SitemapPage.jsx` line 97). Fix: point it at `/sitemap.xml`. Business Low · SEO Low · UX Low · Risk Low · Effort S.
- **Finding T2. The test site lists its own URLs in its sitemap.** On `sage-greenyellow-wolf-31.hostingersite.com`, `/sitemap.xml` lists test-domain URLs. **Correction (1 Dec 2026):** this audit first said nothing told search engines not to index the test domain. That was wrong: `/robots.txt` on that host already returns `Disallow: /`, and canonical tags point to `https://andrewboyton.com`. As an extra safeguard, the server now also sends `X-Robots-Tag: noindex, nofollow` on preview and test hosts (branch `fix/noindex-test-host`). Business Low · SEO Low · Risk Low · Effort S. **Done.**

## 3. Canonicals, duplicates and redirects

- Every indexable page has a self-referencing canonical on `https://andrewboyton.com`. No duplicate titles or descriptions across the 41 pages.
- Trailing slashes 301 to the slash-less URL. Old URLs redirect: `/book`, `/getting-started` → `/contact`; `/coaching`, `/executive-coaching`, `/sleep-coaching` → `/services`; `/couples-therapy` → `/couples-counselling`; `/mot-check` → `/mental-health-mot`; `/projects/*` → `/`.
- **Finding T3. Google is still consolidating old addresses.** In Search Console (3 months), 715 of 1,208 page impressions (59%) were on `www.andrewboyton.com` URLs, plus legacy paths such as `/book` (47 impressions), `/coaching` (24) and `/sleep-coaching` (12). `www.andrewboyton.com/about` had 59 impressions at an average position of 27. The redirects exist; what's needed is to confirm the `www` 301 is live on production and to resubmit the sitemap after go-live. Business Medium · SEO High · UX Low · Risk Low · Effort S. **Not verified:** that `www` → apex is a single 301 on production today (reported fixed on 10 Nov; not re-tested here).
- **Finding T4. `/projects/*` redirects to the home page.** Google usually treats a redirect to the home page as a "soft 404". Since that work has been handed over, a `410 Gone` is the honest signal. Low priority. Business Low · SEO Low · Risk Low · Effort S.

## 4. Titles, descriptions and headings: good

- Titles are 30–60 characters, descriptions 106–173 characters, all unique. One description runs over 160 characters, on `/brand-guidelines`, which is `noindex`, so it doesn't matter.
- Every page has exactly one H1.
- **Finding T5. The titles of the two principal service pages could match search phrasing better.** Earlier keyword research (project doc `growth-programme-report-2026-11-10.md`) found the only local phrase with measurable volume is "therapist / therapy leamington spa" (about 170 searches a month each). No title on the site uses "therapist Leamington Spa"; `/counselling` uses "Counsellor in Leamington Spa & Warwickshire". This is a test, not a certainty. Business Medium · SEO Medium · Risk Low · Effort S.

## 5. Structured data

- Present and valid JSON: `LocalBusiness`/`ProfessionalService` + `WebSite` (home), `Person` (about), `Service` + `BreadcrumbList` (service and specialism pages), `FAQPage` (FAQ and three service pages), `Article` (insights), `Course` (masterclass), `ItemList` with `Book`/`Audiobook` (books).
- **Finding T6. The home page also declares `MedicalBusiness`.** Counselling and psychotherapy are not regulated medical practice in the UK, and the type invites expectations the practice doesn't claim. Recommend removing it and keeping `ProfessionalService`. **Needs Andrew's agreement** as a factual-positioning statement. Business Low · SEO Low · Risk Low · Effort S.
- **Finding T7. `qualificationCategory` reads "Individual Member of BACP, PGCD, MSc".** Andrew has confirmed these. The MSc subject is still unrecorded; it should be added on `/about` and here when known.
- FAQ rich results are now limited by Google to authoritative government and health sites, so `FAQPage` markup is unlikely to produce rich results here. It does no harm, and it describes visible content.
- **Not verified:** Google's Rich Results Test on the test site.

## 6. Performance and Core Web Vitals

Lighthouse 13, mobile emulation, local production build (no real network latency, so treat these as best-case lab numbers):

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 93 | 93 | 96 | 100 | 2.3 s | 0 | 250 ms |
| `/counselling` | 79 | 100 | 96 | 100 | **5.6 s** | 0 | 70 ms |
| `/contact` | 100 | 100 | 96 | 100 | 0.9 s | 0.003 | 50 ms |
| `/couples-counselling` | 91 | 100 | 96 | 100 | 3.5 s | 0 | 20 ms |
| `/recommended-books` | 100 | 96 | 96 | 100 | 1.1 s | 0 | 10 ms |

"Best practices" 96 everywhere is caused by the test sandbox blocking Google's analytics script (a console error that won't happen for real visitors).

- **Finding T8. `/counselling` loads a 531 KB JPEG portrait** (`andrew-boyton-counsellor-psychotherapist-leamington-spa.jpg`) when a WebP version already exists. That one image is the main reason its LCP is 5.6 s. `/walk-and-talk-therapy` loads six JPEGs of 200–440 KB. Lighthouse also flags oversized images on `/` and `/couples-counselling` (1200 px images served to a 390 px screen with no `srcset`). Fix: use WebP everywhere and add `srcset`/`sizes` for the large images. Business Medium · SEO Medium · UX High (mobile) · Risk Low · Effort M.
- Search Console shows 54% of clicks on mobile; GA4 earlier reported 78% mobile traffic. Mobile speed matters most here.
- **Not verified:** field Core Web Vitals (CrUX). The site probably has too little traffic for Google to report them. Hosted Lighthouse: the OpenSEO run on 27 Nov failed on every page.

## 7. Images and alt text: good

Every image on every page has an `alt` attribute. Book covers and service images have descriptive alt text.

## 8. Accessibility (WCAG 2.2 AA, automated)

axe-core on all 41 pages at 390 px. Automated tools find roughly a third of issues; a keyboard and screen-reader walkthrough is still needed.

| Issue | Pages | Example | Fix |
|---|---|---|---|
| **Colour contrast below 4.5:1** | 11 (`/`, `/family-therapy`, `/faq`, `/insights`, `/insights/touch-boundaries-and-contracts`, `/mental-health-mot`, `/modalities`, `/recommended-books`, `/sitemap`, plus the two internal pages) | Small text at 45–60% opacity, e.g. `text-foreground/60` "Book a confidential counselling session."; uppercase labels in the accent colour | Raise opacity to at least 75% for small text; check the accent colour on light backgrounds |
| `aria-label` on a plain `div` | `/`, `/about` | Star rating "5 out of 5 stars" | Give the element `role="img"` |
| Scrollable table not keyboard-focusable | `/insights/touch-boundaries-and-contracts` | `overflow-x-auto` wrapper | Add `tabIndex={0}`, a role and a label |

The `/recommended-books` contrast failures (topic counts at 60% opacity, affiliate disclosure at 45%) are in a page I rebuilt today. I should have caught them before pushing.

Rating: Business Low · SEO Low · UX High for people with low vision · Risk Low · Effort S–M.

No page scrolls sideways at 390 px. No JavaScript errors on any page.

## 9. Local SEO and search demand

**Evidence (Search Console, 26 Aug–26 Nov 2026):**
- 72 clicks and 716 impressions in total.
- "andrew boyton" accounts for 35 clicks (122 impressions, position 2.1).
- Only four queries reached 5 or more impressions: "andrew boyton", "counselling leamington spa" (18 impressions, position 20.6, 0 clicks), "loss counselling wallington" (9, position 41.8) and "andy boynton speaker" (5, position 67).
- Clicks by device: mobile 43, desktop 29.

**What the earlier keyword research found** (project docs, Nov 2026; not re-run today):
- Exact "[service] Leamington Spa" phrases have almost no measurable volume. "therapist/therapy leamington spa" is the exception at about 170/month.
- Real local demand comes through "near me" and implicit-local searches. Google answers those with the Maps pack and directories (Psychology Today, Counselling Directory, BACP register).
- Strong non-local demand exists for couples terms (couples therapy 18,100/month, relationship counselling 3,600) and for ADHD and autism counselling.

**What this means for the site:**
- **Finding T9. The website alone cannot win local search.** Google Business Profile strength and review count, plus complete directory listings, decide most local visibility. At the last check Andrew had 5 Google reviews against 32–50 for the leading local competitors. Site work should support that: consistent name, address and phone, which is already true in code via `src/config/site.ts`; `LocalBusiness` schema, already present; and a clear Leamington page. **Not verified today:** current GBP review count and details.
- **Finding T10. The site has very few internal links into its articles.** The three newer articles are each linked from only 1–2 other pages (`/insights` and `/sitemap`). Linking each article from the relevant service page, for example the infidelity article from `/couples-counselling`, helps Google find and rank them, and helps readers. Business Low · SEO Medium · Risk Low · Effort S.
- No new location pages are recommended. That would contradict both the evidence and `CLAUDE.md`.

## 10. Search Console readiness

- The domain property `sc-domain:andrewboyton.com` exists and is collecting data.
- **After go-live:**
  - resubmit `/sitemap.xml`;
  - remove the old `sitemap-andrewboyton.xml` entry if it is still listed;
  - use URL Inspection on the home page and the principal service pages;
  - watch the Pages report for new 404s for four weeks.
