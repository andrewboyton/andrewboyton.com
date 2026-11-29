# Conversion and UX audit

29 November 2026. Based on the built pages (desktop and 390 px mobile), the enquiry flow tested end to end, Search Console, and what Andrew has said about how he takes on clients.

**There is no conversion data to work from yet.** The site is not live in this form. GA4 receipt of lead events has not been verified. Enquiry counts must come from Andrew's inbox, WhatsApp and diary, not from Google (operating rule 3). Every recommendation here is therefore a judgement or a test, not a measured result.

## What works

`CLAUDE.md` says a visitor should understand five things quickly. Here is how the home page does on a phone, in the first screen and the one below it:

| Visitor question | Answer on the home page |
|---|---|
| What is the service? | "Counselling and psychotherapy in Leamington Spa" (H1) |
| Who may it help? | "For adults and couples seeking a safe, confidential space to navigate anxiety, trauma, relationship patterns or life transitions" |
| Why is Andrew credible? | "experienced Individual Member of BACP"; About section "Experience. Insight. Humanity." |
| What happens next? | "Starts with a free 15-minute call, then a free 30-minute session. No obligation to continue." |
| How do I enquire? | "Book a free chat" button, plus phone |

Also in place:
- **Fees are public.** Individual £75, couples £120 weekday / £150 weekend, all 60 minutes, on `/fees`.
- **The address is public:** 19 Binswood Street.
- **There is a crisis signpost in every footer:** 999/A&E, NHS 111 (mental health option), Samaritans 116 123.
- **The tone is calm and adult-to-adult.** No countdowns, no pressure language.

## Findings

Ratings: **Business / SEO / UX impact** High–Medium–Low · **Risk** · **Effort** S/M/L.

### C1. On a phone, the header has no visible way to get in touch: High
**Evidence:**
- On any screen narrower than 768 px (phones, and tablets held upright), the header shows only the logo and the menu button. The header button sits inside `hidden md:flex` in `Layout.jsx`.
- "Book a free chat" appears only after opening the menu. The menu button also lacks `aria-expanded`, so screen readers aren't told whether it is open.
- More than half of search clicks come from mobile (Search Console: 43 of 72).

**Change:** show a compact "Book a free chat" button in the mobile header, or test a slim sticky bar at the bottom of the screen with "Call" and "Book a free chat". It must not cover content or the cookie banner.

**Why:** a nervous visitor who has decided to get in touch shouldn't have to scroll back or open a menu to do it.

Business High · UX High · Risk Low · Effort S. **Measure:** enquiries per 100 mobile visits before and after, counted from real enquiries.

### C2. The free first step is described in at least seven ways: High
**Evidence (crawl of all pages):**
- "free 15-minute call" appears 82 times and "free 30-minute session" 36 times.
- Alongside them: "free initial consultation" (18), "free initial conversation" (7), "free introductory session" (6), "free initial session" (3), "Free introductory sessions".
- The `/contact` H1 says "Book a free chat", but its title says "Book a Free Introductory Session". Its sub-heading says "Book a free initial session".

**Change:** one name for the offer, set once in `src/config/site.ts`, and one shared "What happens next" component used everywhere. Andrew to choose the wording.

**Why:** when the same thing has several names, cautious readers wonder whether they're different things or whether there's a catch.

Business High · UX High · SEO Low · Risk Low · Effort M (many files; see PROJECT_AUDIT §2). **Measure:** proportion of enquiries that say "free call" versus questions asking what the free session involves.

### C3. The site doesn't offer the channel Andrew actually uses: Test
**Evidence:**
- Andrew does the first call on WhatsApp, and prospective clients message him there with times.
- The site offers a form, phone and email, but no WhatsApp link.

**Change:** test a "Message on WhatsApp" link (`wa.me` link to the practice mobile) beside "Call". **Needs Andrew's decision:** it exposes WhatsApp to anyone, and messages arrive outside the enquiry Sheet, so tracking would need a click event.

Business Medium · UX Medium · Risk Low · Effort S. **Measure:** WhatsApp enquiries per week, counted by Andrew.

### C4. The review panel shows a hard-coded count that may be wrong: High (trust)
**Evidence:**
- `ClientReviews.jsx` shows "Rated 5.0 from 4 reviews on Google".
- The Google Business Profile had 5 reviews when checked on 3 and 9 Nov 2026.
- The panel shows one quoted review: "Chris, counselling client, Google review, September 2026".

**Change:**
- Andrew to confirm the current count. Then either keep the number up to date or remove it and keep only the "Read all reviews on Google" link.
- Also confirm the quoted client agreed to the quote appearing on the site. The site already says "Shared with permission".

**Why:** a figure that doesn't match Google undermines trust, and `CLAUDE.md` forbids unverified claims.

Business Medium · UX Medium · Risk Low · Effort S.

### C5. The home page doesn't mention group therapy above the fold: Medium
**Evidence:**
- `CLAUDE.md` names group therapy as a principal service.
- The home hero says "For adults and couples".
- Group therapy appears further down, in the services cards.

**Change:** Andrew to decide whether groups belong in the opening line. For example: "For individuals, couples and groups…". Don't change it without his wording.

Business Medium · UX Low · Risk Low · Effort S.

### C6. Several offers sit outside the principal services: Andrew to confirm
**Evidence:** the site has pages for:
- family therapy;
- walk-and-talk therapy;
- the Mental Health MOT;
- the "Couples in Chaos" 8-session programme (`/packages`);
- the "From Dating to Relating" masterclass;
- two organisation-facing specialisms (`/specialisms/leadership-and-organisational-culture`, `/specialisms/psychological-safety`).

The organisational topics overlap with the Resilience Recovery brand.

**Change:** none until Andrew confirms each is still offered and belongs on this site. Then:
- Pages still offered stay, and are linked from the relevant principal service page.
- Retired pages get a 301 to the closest page, recorded in PAGE_REGISTRY.
- Organisational pages could cross-refer to resiliencerecovery.co.uk.

No page is deleted without approval.

Business Medium · SEO Medium · Risk Medium (URL changes) · Effort S per page.

### C7. The enquiry form, five times over: Medium
**Evidence:**
- Five pages each contain their own enquiry form code.
- The forms differ in fields and wording.
- `/couples-counselling`, the page for the biggest search opportunity, has no form, only buttons to `/contact` and the phone.

**Change:**
- One shared enquiry form component with the same fields everywhere: name, email, phone (optional), how to meet (in person or online), a short message, and the optional "How did you hear about me?".
- Add it to `/couples-counselling`.

**Why:** fewer moving parts and a consistent experience. A visitor on the couples page doesn't have to change page to enquire.

Business Medium · UX Medium · Risk Medium (form changes need re-testing end to end) · Effort M. **Measure:** enquiries per page, from the "page" field already sent with each form.

### C8. The promised reply time needs a decision: Medium
**Evidence:**
- "within 24 hours" appears in 16 places across the site.
- The reply-time decision is still open from PR #1. (The "48 hours" on `/fees` and `/mental-health-mot` is the cancellation notice period, not a reply time.)

**Change:** Andrew picks one promise he can keep, including at weekends. Set it once in config.

Business Medium · UX Medium · Risk Low · Effort S.

### C9. Speed on mobile service pages: High for `/counselling`
See TECHNICAL_SEO_AUDIT T8. A 5.6 s LCP on a principal service page loses impatient or anxious visitors.

### C10. Low-contrast small print: Medium
See TECHNICAL_SEO_AUDIT §8. This includes the "Book a confidential counselling session" line next to a call to action on the home page.

## What I would not change

- **The calm, text-led style.** It suits the audience. Adding sliders, pop-ups or exit-intent offers would make the site more complicated without evidence it helps, and pop-ups would work against a reassuring tone.
- **The amount of content.** Most service pages are 900–1,800 words and do their job. The gap is consistency and getting in touch on mobile, not quantity.
