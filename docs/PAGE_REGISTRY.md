# Page registry

Baseline record of every page, taken on **29 November 2026** from the code on branch `docs/stage-a-audit` (same code as `forms/google-forms`, commit `b5ff3b0`), built and crawled locally. Use it to check that no page, URL, title or heading is lost in later changes.

**Sources**
- Titles, H1s, word counts, schema and index status: local crawl of the built site.
- Search Console: property `sc-domain:andrewboyton.com`, 26 Aug to 26 Nov 2026, page view. Clicks and impressions for `www.`, trailing-slash and `?utm_` versions of the same path are added together. Page-view totals (75 clicks, 1,208 impressions) are higher than the site total (72 clicks, 716 impressions) because Google counts an impression for each page shown in a result.
- Live sitemap: `https://andrewboyton.com/sitemap.xml`, read 29 Nov 2026 (38 URLs).

**Purpose labels marked "(confirm)"** are services or products the site offers that are not in the principal list in `CLAUDE.md` (individual, couples, group). They are not proposals to delete anything. Andrew needs to confirm each is still offered.

## Indexable pages and internal pages

Every page below returns HTTP 200, has one H1, a unique title and description, and a canonical URL pointing at itself on `https://andrewboyton.com`.

| URL | Purpose | Title (chars) | H1 | Words | Schema | Index | Sitemap | GSC clicks / impr. (3 mo) |
|---|---|---|---|---|---|---|---|---|
| `/` | Home: orientation and enquiry | Counsellor & Psychotherapist – Andrew Boyton (44) | Counselling and psychotherapy in Leamington Spa | 863 | LocalBusiness, MedicalBusiness, ProfessionalService, WebSite | yes | yes | 64 / 509 |
| `/about` | Trust: who Andrew is | About Andrew Boyton – BACP Psychotherapist, Leamington Spa (58) | About Andrew Boyton | 1173 | Person | yes | yes | 0 / 73 |
| `/approach` | Trust: how he works | My Therapeutic Approach – Andrew Boyton (39) | My approach to counselling and psychotherapy | 751 | WebPage | yes | yes | 0 / 3 |
| `/brand-guidelines` | Internal (noindex) | Brand Guidelines – Andrew Boyton (32) | A consistent voice for Andrew Boyton | 3788 | — | noindex | no | 0 / 0 |
| `/contact` | Conversion: enquiry | Book a Free Introductory Session – Andrew Boyton (48) | Book a free chat | 756 | ContactPage | yes | yes | 0 / 2 |
| `/counselling` | Service | Counsellor in Leamington Spa & Warwickshire – Andrew Boyton (59) | Counselling with Andrew Boyton | 1173 | BreadcrumbList, Service | yes | yes | 0 / 10 |
| `/couples-counselling` | Service (principal) | Couples Therapy & Counselling Leamington Spa – Andrew Boyton (60) | Couples counselling in Leamington Spa | 1778 | BreadcrumbList, FAQPage, Service | yes | yes | 0 / 13 |
| `/family-therapy` | Service (confirm) | Family Therapy in Leamington Spa – Andrew Boyton (48) | Family therapy in Leamington Spa | 933 | Service | yes | yes | 0 / 1 |
| `/faq` | Decision: reassurance | FAQs About Counselling & Therapy – Andrew Boyton (48) | Questions about starting therapy | 519 | FAQPage | yes | yes | 1 / 24 |
| `/fees` | Decision: price and practicalities | Fees for Counselling & Psychotherapy – Andrew Boyton (52) | Fees and practical information | 938 | — | yes | yes | 0 / 5 |
| `/from-dating-to-relating` | Product: masterclass (confirm) | From Dating to Relating – Andrew Boyton (39) | From Dating to Relating | 977 | BreadcrumbList, Course, FAQPage | yes | yes | 0 / 12 |
| `/group-therapy` | Service (principal) | Group Therapy in Leamington Spa – Andrew Boyton (47) | Group therapy in Leamington Spa | 1392 | BreadcrumbList, FAQPage, Service | yes | yes | 0 / 9 |
| `/image-library` | Internal (noindex) | Image Reference Library – Andrew Boyton (39) | Image reference library | 901 | — | noindex | no | 0 / 0 |
| `/individual-therapy` | Service (principal) | Individual Therapy – Andrew Boyton, Leamington Spa (50) | Individual Therapy | 1116 | BreadcrumbList, FAQPage, Service | yes | yes | 0 / 13 |
| `/insights` | Hub: articles | Insights on Therapy & Relationships – Andrew Boyton (51) | Insights and resources | 497 | BreadcrumbList | yes | yes | 0 / 9 |
| `/insights/is-therapy-working` | Article: answers a question | Is Therapy Working? How to Tell – Andrew Boyton (47) | Is my therapy working? How to know if you are on the right track | 1389 | Article | yes | yes | 0 / 0 |
| `/insights/is-therapy-worth-the-investment` | Article: answers a question | Is Therapy Worth the Investment? – Andrew Boyton (48) | Is Therapy Worth the Investment? | 1408 | Article | yes | yes | 0 / 2 |
| `/insights/key-things-to-include-when-disclosing-infidelity` | Article: answers a question | Disclosing an Affair: What to Include – Andrew Boyton (53) | Telling Your Partner About an Affair: What to Include, and How to Prepare | 1621 | Article | yes | yes | 0 / 0 |
| `/insights/touch-boundaries-and-contracts` | Article: answers a question | Touch, Boundaries and Contracts in Therapy – Andrew Boyton (58) | Touch, Boundaries and Contracts in Counselling and Psychotherapy | 3042 | Article | yes | yes | 1 / 51 |
| `/leamington-spa-counselling` | Local landing page | Counselling & Psychotherapy, Leamington Spa – Andrew Boyton (59) | Face-to-face counselling in Leamington Spa | 990 | BreadcrumbList, Service | yes | yes | 1 / 101 |
| `/media` | Press | Media Enquiries – Andrew Boyton, Psychotherapist (48) | Media enquiries | 778 | — | yes | yes | 0 / 1 |
| `/mental-health-mot` | Product (confirm) | Mental Health MOT – Leamington Spa – Andrew Boyton (50) | The Mental Health MOT: no pass, no fail, no one judging you. | 2049 | Service | yes | yes | 0 / 5 |
| `/modalities` | Education | Types of Therapy Explained – Andrew Boyton (42) | Types of therapy, explained in plain English | 1415 | — | yes | yes | 0 / 18 |
| `/online-therapy` | Service: online | Online Counselling & Psychotherapy (UK) – Andrew Boyton (55) | Online counselling and psychotherapy | 1142 | BreadcrumbList, Service | yes | yes | 1 / 15 |
| `/packages` | Product: Couples in Chaos (confirm) | Couples in Chaos: 8-Session Programme – Andrew Boyton (53) | Couples in Chaos | 705 | — | yes | yes | 0 / 2 |
| `/privacy` | Legal | Privacy Notice – Andrew Boyton (30) | Privacy notice | 1976 | WebPage | yes | yes | 0 / 10 |
| `/psychotherapy` | Service | Psychotherapy in Leamington Spa & Warwick – Andrew Boyton (57) | Psychotherapy with Andrew Boyton | 1465 | BreadcrumbList, Service | yes | yes | 0 / 14 |
| `/recommended-books` | Resource | Recommended Books on Relationships & Therapy – Andrew Boyton (60) | Recommended Reading: Books for Relationships, Therapy and Personal Growth | 947 | ItemList, Person | yes | yes | 0 / 17 |
| `/services` | Hub: all services | Counselling & Psychotherapy Services – Andrew Boyton (52) | Counselling and psychotherapy services | 706 | Service | yes | yes | 2 / 73 |
| `/sitemap` | Navigation | Sitemap – Andrew Boyton, Leamington Spa (39) | Sitemap | 905 | ItemList | yes | yes | 1 / 10 |
| `/specialisms/abuse-and-coercive-dynamics` | Issue page: who it helps | Counselling After Abuse & Coercive Control – Andrew Boyton (58) | Counselling after abuse and coercive control | 513 | BreadcrumbList, Service | yes | yes | 0 / 2 |
| `/specialisms/addiction-and-recovery` | Issue page: who it helps | Addiction & Recovery Counselling – Andrew Boyton (48) | Counselling for addiction and recovery | 508 | BreadcrumbList, Service | yes | yes | 1 / 21 |
| `/specialisms/anxiety` | Issue page: who it helps | Counselling for Anxiety in Leamington Spa – Andrew Boyton (57) | Counselling for anxiety | 521 | BreadcrumbList, Service | yes | yes | 0 / 19 |
| `/specialisms/grief-and-loss` | Issue page: who it helps | Bereavement & Grief Counselling – Andrew Boyton (47) | Counselling for grief and loss | 510 | BreadcrumbList, Service | yes | yes | 0 / 34 |
| `/specialisms/identity-and-self-worth` | Issue page: who it helps | Counselling for Self-Worth & Identity – Andrew Boyton (53) | Counselling for identity and self-worth | 519 | BreadcrumbList, Service | yes | yes | 0 / 0 |
| `/specialisms/leadership-and-organisational-culture` | Issue page: who it helps | Leadership & Culture – Andrew Boyton, Leamington Spa (52) | Leadership and organisational culture | 482 | BreadcrumbList, Service | yes | yes | 0 / 0 |
| `/specialisms/neurodivergence-autism-adhd` | Issue page: who it helps | Autism & ADHD Therapy, Leamington Spa – Andrew Boyton (53) | Neurodivergence, autism and ADHD | 639 | BreadcrumbList, Service | yes | yes | 1 / 6 |
| `/specialisms/personal-and-professional-transitions` | Issue page: who it helps | Counselling for Life & Career Transitions – Andrew Boyton (57) | Support through personal and professional transitions | 508 | BreadcrumbList, Service | yes | yes | 0 / 14 |
| `/specialisms/psychological-safety` | Issue page: who it helps | Psychological Safety – Andrew Boyton, Leamington Spa (52) | Psychological safety | 481 | BreadcrumbList, Service | yes | yes | 0 / 0 |
| `/specialisms/trauma-and-post-traumatic-growth` | Issue page: who it helps | Trauma Therapy in Leamington Spa – Andrew Boyton (48) | Therapy for trauma and post-traumatic growth | 512 | BreadcrumbList, Service | yes | yes | 0 / 0 |
| `/walk-and-talk-therapy` | Service (confirm) | Walk and Talk Therapy in Leamington Spa – Andrew Boyton (55) | Walk and talk therapy in Leamington Spa | 908 | Service | yes | yes | 0 / 6 |

**Change from the live site:** `/insights/key-things-to-include-when-disclosing-infidelity` is in the new build's sitemap (39 URLs) but not in the live sitemap (38). Every other live sitemap URL exists in the new build.

## Redirects (all 301)

| From | To | Search Console evidence (3 mo) |
|---|---|---|
| `/book` | `/contact` | 1 click / 47 impressions (mostly `www.` and `/book/`) |
| `/getting-started` | `/contact` | 0 / 1 |
| `/couples-therapy` | `/couples-counselling` | 0 / 1 |
| `/mot-check` | `/mental-health-mot` | 0 / 1 |
| `/coaching` | `/services` | 0 / 24 |
| `/executive-coaching` | `/services` | 0 / 8 |
| `/sleep-coaching` | `/services` | 0 / 12 |
| `/projects` and `/projects/*` | `/` | 1 / 10 (`/projects/the-liri-amapola-project`) |
| Any path with a trailing slash, e.g. `/about/` | Same path without the slash | e.g. `/about/` 0 / 14 |

`www.andrewboyton.com` → `andrewboyton.com` and `andrewboyton.co.uk` → `andrewboyton.com` are handled outside this code (Hostinger / DNS). Not re-tested in this audit.

## System routes

| Route | Behaviour |
|---|---|
| `/sitemap.xml` | Generated from the route list; host taken from the request |
| `/robots.txt` | Generated; allows search and AI-answer crawlers, blocks AI-training crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `meta-externalagent`, `Amazonbot`, `Bytespider`) |
| `/api/enquiry` | POST only; forwards forms to Google Forms (GET returns 405) |
| `/api/health` | Health check |
| `/api/*` | JSON 404 |
| Anything else | Real 404 with `noindex` (tested: `/nonexistent-page` → 404) |
