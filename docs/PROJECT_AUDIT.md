# Project audit: andrewboyton.com

Stage A of `CLAUDE.md`. Written 29 November 2026 from the code at commit `b5ff3b0` (branch `forms/google-forms`, which is the code on the Hostinger test site), a local build, the test site and Search Console.

Companion documents: [PAGE_REGISTRY](PAGE_REGISTRY.md) · [TECHNICAL_SEO_AUDIT](TECHNICAL_SEO_AUDIT.md) · [CONVERSION_AUDIT](CONVERSION_AUDIT.md) · [IMPLEMENTATION_ROADMAP](IMPLEMENTATION_ROADMAP.md) · [KNOWN_RISKS](KNOWN_RISKS.md)

## Summary, bad news first

1. **Search brings almost no new clients yet.** Over three months (26 Aug–26 Nov 2026) the site had 72 clicks from Google. At least 35 of them were people searching for "andrew boyton" by name. The only local service search with any data, "counselling leamington spa", had 18 impressions at an average position of 20.6 and no clicks. This is the business problem the rest of this work must solve.
2. **The live site is still the Horizons build.** All the code improvements made since 29 Nov (cleaner code, Google Forms, crisis line, new menu, books database) exist only on the test site. Nothing reaches clients until Andrew approves a production switch.
3. **Google still holds a large number of old addresses.** Most search impressions (59%) are still on `www.` addresses, plus trailing-slash versions and old coaching and project URLs. They now redirect, but Google has not finished consolidating them.
4. **The code itself is in good order.** Every page builds, lints and typechecks. Every page has one H1, a unique title and description, and a correct canonical URL. No page overflows on a 390 px phone. No JavaScript errors were found. Lighthouse SEO is 100 on all five pages tested.

## 1. What the site is built with

| Area | Finding |
|---|---|
| Language | JavaScript (37 `.jsx` component files, mostly one per page) and TypeScript (76 `.ts`/`.tsx` files: routes, config, server code) |
| Framework | React 19 with React Router 8 in framework mode. Pages are rendered on the server (SSR), then hydrated in the browser |
| Server | Express (`apps/web/server.ts`): compression, security headers, request logging, rate limiting on the enquiry route |
| Build | Vite, through `react-router build`. Output in `apps/web/build` |
| Styling | Tailwind CSS 3 with CSS variables for brand colours (`src/index.css`, `tailwind.config`) |
| Fonts | Self-hosted with `@fontsource`: Cormorant Garamond (headings), Inter (body). No Google Fonts request |
| Icons | `lucide-react` |
| UI library | One Radix component (accordion). Nothing else |
| Repository | `andrewboyton/andrewboyton.com` on GitHub. Monorepo: `apps/web` (the site) and `apps/pocketbase` (no longer used by the site) |
| Quality tools | `oxlint`, TypeScript `tsc`, `knip` (unused-code check). No automated tests in the repo |

## 2. Architecture and routes

- `apps/web/src/routes.ts` has 47 entries: 32 page routes (one of them, `specialisms/:slug`, serves 10 pages, giving 41 pages in total), 9 redirect entries, 2 system routes (`sitemap.xml`, `robots.txt`), 3 API routes and a catch-all 404. Full detail in [PAGE_REGISTRY](PAGE_REGISTRY.md).
- Each route file (`src/routes/*.tsx`) holds the page's SEO tags and JSON-LD, then renders one large page component from `src/components/`. Specialism pages share one template (`SpecialismPage.jsx`) fed from `src/data.js`.
- Shared layout: `Layout.jsx` (header, menus, footer with crisis line), `CookieBanner.jsx`, `ClientReviews.jsx`, `JsonLd.tsx`.
- Single sources of truth: `src/config/site.ts` (phone, email, address, founding year), `src/config/forms.ts` (Google Form IDs), `src/config/navigation.js` (Counselling menu), `src/config/books.ts` (books Sheet).

**Weakness:** page components are long and mostly self-contained (the largest are 500–1,100 lines). The same blocks (enquiry form, "Book a free chat" panel, FAQ) are written separately in many files: five pages carry their own copy of an enquiry form, and 29 components contain their own "Book a free…" call to action. A wording change to the first-step offer means editing many files, which is how inconsistencies creep in (see [CONVERSION_AUDIT](CONVERSION_AUDIT.md) C2).

## 3. Assets

- `apps/web/public`: 5.8 MB, mostly images. Most are WebP, but some large JPEGs are still in use:
  - `/counselling` uses `andrew-boyton-counsellor-psychotherapist-leamington-spa.jpg` (531 KB) even though a WebP version exists. This is the page's largest image, and its mobile Largest Contentful Paint was 5.6 s in a local Lighthouse run.
  - `/walk-and-talk-therapy` uses six JPEGs of 200–440 KB each.
- Book covers are self-hosted in `public/books/` (13 WebP files).
- Two internal, noindex pages (`/image-library`, `/brand-guidelines`) still load images from Hostinger's builder CDNs (`horizons-cdn.hostinger.com`, `images.hostinger.com`). Those images will break if the Horizons account closes. No public page depends on them. `IMAGES.hero` in `src/data.js` points at the same CDN but is not used by any page.

## 4. Forms, booking and integrations

| Form | Page(s) | Goes to | Tracking on success |
|---|---|---|---|
| Enquiry | `/`, `/contact`, `/individual-therapy`, `/group-therapy` | `/api/enquiry` → Google Form "Website enquiry" → response Sheet + email alert to Andrew | GA4 `generate_lead` + Google Ads `conversion` |
| Masterclass interest | `/from-dating-to-relating` | Google Form "From Dating to Relating – register interest" | Same |

- Protection: honeypot field, rate limit of 5 per 10 minutes per address, server-side forwarding (Google Form IDs are not secret, but no credentials are exposed in the browser).
- Tested end to end on 29 Nov 2026: a test enquiry reached the Sheet and the email alert arrived.
- There is no online booking system. The first step is described on the site as a free 15-minute call followed by a free 30-minute session. In practice the first call happens on WhatsApp.
- Recommended books are read from a Google Sheet. The Sheet is not shared yet, so the site uses its built-in copy (see [KNOWN_RISKS](KNOWN_RISKS.md) R6).

## 5. Analytics and consent

- Google Analytics 4 (`G-3JM49S83WR`) and the Google Ads tag (`AW-18483136453`) load on every page through `gtag.js`, set in `src/root.tsx`.
- Google Consent Mode v2 starts with everything denied and updates from the cookie banner. The banner offers Reject optional, Customise and Accept all.
- `phone_click` and `email_click` events fire on `tel:` and `mailto:` links.
- Lead events fire only after a form saves successfully. They no longer fire on page load. That page-load firing was the fault behind the Google Ads failure in Sep–Nov 2026.
- Google Ads is off (decision of 10 Nov 2026). The Ads tag still loads and still records conversions. That costs nothing, but it is a third-party script with no current use (see roadmap item 3.4).
- **Not verified:** that GA4 receives these events from the test site. The sandbox used for testing cannot reach Google, and no check has been made in GA4 itself.

## 6. Existing SEO implementation

Covered in detail in [TECHNICAL_SEO_AUDIT](TECHNICAL_SEO_AUDIT.md). In short: server-rendered HTML, per-page title, description, canonical, Open Graph tags and JSON-LD; a generated sitemap and robots.txt; 301s for old URLs and trailing slashes; real 404s with `noindex`.

## 7. Deployment and hosting

| Item | Current state |
|---|---|
| Production (`andrewboyton.com`) | Still served by Hostinger **Horizons** (the AI builder). Not this code |
| Staging | Hostinger Business Web Hosting Node.js app at `sage-greenyellow-wolf-31.hostingersite.com`, auto-deploying the `forms/google-forms` branch from GitHub. Entry file `apps/web/server.ts`, Node 22, `HOST=0.0.0.0` |
| Hosting constraint | Hostinger's LiteSpeed loader uses `require()`, so `server.ts` must not use top-level `await` (fixed in `82ee141`) |
| Backup and rollback | The Horizons site is the current backup: if the switch fails, point the domain back to it. A written rollback procedure does not exist yet (roadmap item 1.6) |
| Secrets | No `.env` is committed. Form IDs and analytics IDs are public by nature |

## 8. Technical risks and security

- Security headers are set: `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS on HTTPS, and `X-Powered-By` removed. **There is no Content-Security-Policy.** That is the main gap, and a lower priority than the business items.
- `apps/web/src/lib/realtime.server.ts` and `server.ts` still contain an unused WebSocket server from the Horizons template (its handler is `null`, so `/ws` is closed). It is unused code, not an open door.
- `apps/pocketbase` remains in the repo but nothing on the site uses it.
- Git workflow: `CLAUDE.md` asks for one branch per meaningful change. The counselling menu and the books database were added to the `forms/google-forms` branch (PR #2) rather than to branches of their own. They should be split out or reviewed together, deliberately (see [KNOWN_RISKS](KNOWN_RISKS.md) R9).

Full list of risks: [KNOWN_RISKS](KNOWN_RISKS.md).

## 9. How this audit was checked

| Check | Tool | Result |
|---|---|---|
| Build, lint, typecheck | `react-router build`, `oxlint`, `tsc` | Pass |
| HTTP status of 45 URLs | `curl` against a local production build | 41 pages 200, 4 redirects 301, unknown URL 404 |
| Titles, descriptions, H1s, canonicals, JSON-LD, alt text | HTML parsing of every page | No duplicates, nothing missing, every image has `alt` |
| Accessibility | axe-core 4.14 (WCAG 2.0–2.2 A/AA) on all 41 pages at 390 px | 3 rule types fail (see TECHNICAL_SEO_AUDIT §8) |
| Mobile overflow | Playwright at 390 × 844 | No horizontal scroll on any page |
| Performance | Lighthouse 13, mobile, 5 pages, local server | Performance 79–100 (see TECHNICAL_SEO_AUDIT §6) |
| Test site | Chrome on 29 Nov 2026 | Pages 200; canonicals point to `https://andrewboyton.com` |
| Search demand | Search Console (3 months) via OpenSEO; earlier keyword research in project docs `seo-audit-nov-2026.md` and `growth-programme-report-2026-11-10.md` | See TECHNICAL_SEO_AUDIT §9 |

**Not checked:**
- Speed on Hostinger itself (local numbers leave out real network time).
- GA4 event receipt.
- Search Console's indexing report.
- The Google Business Profile as it stands today.
- Tablet layout.
- A screen-reader walkthrough.
- The 27 Nov OpenSEO Lighthouse run failed on every page (`ERRORED_DOCUMENT_REQUEST`), so there are no hosted Lighthouse numbers.
