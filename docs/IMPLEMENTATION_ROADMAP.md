# Implementation roadmap

29 November 2026. This is the plan for Stage B. Nothing in it has been implemented; each item waits for Andrew's go-ahead. Items marked **Andrew decides** need a factual or business decision before any code changes.

**How items are ordered.** First, what stops the new site going live safely. Then what most improves enquiries. Then search visibility. Then maintainability. Each item gets its own branch and pull request, is tested on the test site, and goes to production only with Andrew's approval.

Scale: Impact H/M/L · Effort S (under 1 hour) / M (half a day) / L (more than a day) · Risk = chance of breaking something.

## Phase 1: get the new site live safely (before go-live)

| # | What is wrong | Evidence | Change | Why it matters / expected benefit | Business · SEO · UX | Effort | Risk | How we'll know it worked |
|---|---|---|---|---|---|---|---|---|
| 1.1 | Broken link on `/sitemap` (my error in PR #1) | Link to `/sitemap-andrewboyton.xml` returns 404 | Point it to `/sitemap.xml` | No broken links at launch | L · L · L | S | Low | Link crawl shows 0 broken internal links |
| 1.2 | Test site can be indexed | No `noindex` on `*.hostingersite.com`; its sitemap lists test URLs | Send `X-Robots-Tag: noindex` when the host isn't `andrewboyton.com` | Keeps a duplicate copy out of Google | M · M · – | S | Low | Header present on the test site, absent on production |
| 1.3 | Accessibility failures | axe: contrast on 11 pages, star-rating ARIA, unfocusable table; menu button lacks `aria-expanded` | Raise small-text contrast; fix the three ARIA issues | Readable for people with low vision; meets WCAG 2.2 AA | L · L · H | S–M | Low | axe reports 0 violations on all 41 pages |
| 1.4 | `/counselling` loads slowly on mobile | 531 KB JPEG; LCP 5.6 s in Lighthouse | Use the existing WebP; convert the walk-and-talk JPEGs; add `srcset`/`sizes` to large images | Faster first view on the main service page | M · M · H | M | Low | Lighthouse mobile LCP under 2.5 s on the five tested pages |
| 1.5 | PR #2 bundles four changes | Branch holds Forms, server fix, menu and books | **Andrew decides:** merge PR #1 + #2 as reviewed, or split menu and books into separate PRs first | One reviewable change at a time (`CLAUDE.md` §10C) | L · – · – | S | Low | `main` holds only reviewed work |
| 1.6 | No go-live or rollback procedure | Production is still Horizons; nothing written | Write `docs/DEPLOYMENT.md`: pre-flight tests, how to attach the domain in hPanel, post-launch checks (every URL in PAGE_REGISTRY, `www` → apex, test enquiry, sitemap resubmission), and the switch-back steps with expected timing | Protects search equity and enquiries during the switch | H · H · – | M | Low (writing only) | Checklist rehearsed on the test site |
| 1.7 | Unverified facts | Review count "4" vs 5 on GBP; `MedicalBusiness` schema; reply time; first-step wording | **Andrew decides** each; Claude then sets them once in config | Every claim on the site is true | M · L · M | S | Low | Andrew signs off the list |
| 1.8 | **Go-live** | – | **Andrew approves.** Attach `andrewboyton.com` to the Node app and follow 1.6 | Clients get the improvements made since 29 Nov | H · H · H | M | Medium | All checks in 1.6 pass on production |

## Phase 2: more and better enquiries (first 4–6 weeks after go-live)

| # | What is wrong | Evidence | Change | Why it matters / expected benefit | Business · SEO · UX | Effort | Risk | How we'll know it worked |
|---|---|---|---|---|---|---|---|---|
| 2.1 | Mobile header has no contact button | Hidden below 768 px; 43 of 72 search clicks are mobile | Compact "Book a free chat" in the mobile header; then **test** a slim sticky Call / Book bar | Fewer steps to get in touch on phones | H · – · H | S | Low | Real mobile enquiries per week, from Andrew's records, 4 weeks before and after |
| 2.2 | The free first step has seven names | Crawl counts (CONVERSION_AUDIT C2) | One name and one "What happens next" component, set in config | Removes doubt for cautious visitors; one place to edit | H · L · H | M | Low | Wording identical on every page; fewer "what does the free session involve" questions |
| 2.3 | Five separate enquiry forms; none on the couples page | Code review; `/couples-counselling` has no form | One shared form component, added to `/couples-counselling` | Consistent experience; enquiry possible where the largest search demand lands | M · – · M | M | Medium (forms) | End-to-end test enquiry from each page; enquiries per page from the form's page field |
| 2.4 | Andrew's real first channel (WhatsApp) isn't offered | Practice process; no `wa.me` link on the site | **Andrew decides.** If yes: "Message on WhatsApp" beside Call, with a click event | Matches how Andrew actually starts with clients | M · – · M | S | Low | WhatsApp enquiries counted by Andrew |
| 2.5 | Articles have few internal links | 3 articles each linked from only 1–2 pages | Link each article from the matching service or specialism page, and back | Helps readers and Google find them | L · M · M | S | Low | Search Console impressions for the articles over 6 weeks |
| 2.6 | Checks can't be repeated by others | Test scripts live outside the repo | Add Playwright tests to the repo: route statuses, redirects, form submits (mocked), axe, `require('./server.ts')` | Prevents regressions on every change | L · M · M | M | Low | `npm test` passes in CI on each PR |
| 2.7 | Local visibility depends on reviews and profiles | 5 reviews vs 32–50 for competitors; directories hold 2–4 of the top 10 results | Not code. Ethical review-request routine; complete Psychology Today, Counselling Directory and BACP listings with the same name, address and phone | The biggest single lever for "near me" searches | H · H · – | Ongoing | Low | Review count monthly; Maps pack position for "therapist leamington spa" |
| 2.8 | Titles don't use the one local phrase with demand | "therapist/therapy leamington spa" about 170/month; no title uses it | **Test:** adjust `/counselling` or the home page title to include "Therapist in Leamington Spa" | Matches what people actually type | M · M · – | S | Low | Search Console impressions and position for that phrase after 6 weeks; revert if worse |

## Phase 3: tidy-up and resilience (after Phase 2)

| # | Change | Why | Effort | Risk |
|---|---|---|---|---|
| 3.1 | **Andrew decides** which non-principal offers stay (family, walk-and-talk, MOT, Couples in Chaos, Dating to Relating, two organisational specialisms). Anything retired gets a 301 to the closest page, recorded in PAGE_REGISTRY | Focus on the principal services without losing search equity | S per page | Medium |
| 3.2 | Remove the unused WebSocket template code and `apps/pocketbase` | Less code to maintain and secure | S | Low |
| 3.3 | Move the `/image-library` and `/brand-guidelines` images off the Horizons CDNs | They break when Horizons closes | S | Low |
| 3.4 | **Andrew decides:** keep or remove the Google Ads tag while Ads is off | One fewer third-party script | S | Low |
| 3.5 | Content-Security-Policy, report-only first | Defence against injected scripts | M | Medium |
| 3.6 | `/projects/*` → `410 Gone` instead of a redirect to the home page | An honest signal for handed-over work | S | Low |
| 3.7 | Gradually move repeated page sections into shared components as pages are edited, never as a big-bang rewrite | Maintainability without risky restructuring | Ongoing | Low |

## Not recommended

- **New town pages** (Warwick, Kenilworth, Stratford and so on). Measured demand is tiny or none, and `CLAUDE.md` rules out thin location pages.
- **A redesign.** The structure, tone and content depth are sound; the problems are specific and fixable.
- **A framework change.** React Router SSR on Hostinger works and is now owned code.

## Measurement baseline (to compare against after go-live)

| Measure | Baseline | Source |
|---|---|---|
| Search clicks, 3 months | 72 (35 or more from "andrew boyton") | Search Console, 26 Aug–26 Nov 2026 |
| Search impressions, 3 months | 716 | Search Console |
| "counselling leamington spa" | 18 impressions, position 20.6 | Search Console |
| Google reviews | 5 (as of 9 Nov 2026) | Google Business Profile, to be re-checked |
| Real enquiries per week | **Not yet recorded.** Andrew to keep a simple weekly count from inbox, WhatsApp and phone | Andrew |
