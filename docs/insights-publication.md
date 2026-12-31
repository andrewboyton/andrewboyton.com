# Insights publication: design and build record

Single place for the Insights redesign on andrewboyton.com. Read with
`docs/insights-implementation-brief-v2.md` (the brief, v2.0, 23 Dec 2026) and
section 12 of the "BRAND Voice and Image Style Guide" Google Doc
(1EoBTq0lDpa060xkrsYMyF_NcFDCpfwc23PN0Qeh1Mwo), which carries the same rules
for Claude, Canva and the Gemini Gem "Andrew Boyton Brand Studio".

## Platform (verified 23 Dec 2026)

1. Platform: React 19, React Router 8 (server rendered), Express 5, Tailwind 3, Node 22; app in `apps/web`.
2. Repository: GitHub `andrewboyton/andrewboyton.com`.
3. Live branch: `forms/google-forms` (not `main`).
4. Deploys: Hostinger Web App builds and publishes on every push to the live branch (about 40 seconds).
5. Access: Route A. Claude can read, build, test and push. Work happens on `feature/insights-publication`; nothing reaches the live branch without Andrew's explicit yes for that specific release.

## Release rule

Andrew's operating rule: no publishing without his explicit yes for that
specific change; broad briefs don't count. Every release names the branch and
what changes, comes with screenshots at 390 and 1440 px, goes through Grammarly
for any new wording, and records the undo command below.

Undo a release (live branch): `git revert -m 1 <merge-commit> && git push origin HEAD:forms/google-forms`

## Baseline for the "nothing changed in search" check

`docs/insights-baseline/baseline-2026-12-23.json`: title, description,
canonical, Open Graph, H1, structured data and visible text for /insights and
the seven built-in articles, taken from the live commit e462bd6. The Sheet post
(what-his-mothers-fear-taught-him-about-love) renders only where the Google
Sheet is reachable; capture it from the live site at comparison time.

## Decisions made by Andrew (23 Dec 2026)

- Mock-ups: build from the written brief alone; Andrew judges from screenshots.
- New wording already live (editor's letter, series blurbs, editor's picks lines, further-reading lines, the affair article's closing question): keep it live, approved as it stands.
- Colours: Insights only. The rest of the site keeps #101928 and #BE892D.
- Name: "Insights" everywhere (menu, breadcrumbs, page heading). Reverses the earlier "Blog" choice.

## Decisions waiting for Andrew (still open)

3. Photo tone: ease black-and-white photos towards navy and ivory at export, keeping the originals.
4. Affair article: card says "Disclosing an affair: what to include", page heading says "Telling your partner about an affair". Which on the card?
5. Categories and openings: the brief's table (below) differs from what is live.
7. Sheet columns: may Claude add optional `category`, `opening` and `portrait` columns to "Blog posts - andrewboyton.com"?

## Categories and openings: brief v2 proposal vs live today

| Article | Brief: category / opening | Live today |
|---|---|---|
| key-things-to-include-when-disclosing-infidelity | Relationships / cinematic | Relationships / cinematic |
| walking-on-eggshells-in-a-relationship | Relationships / cinematic | Relationships / standard layout |
| the-most-complex-thing-two-people-ever-build | Relationships / intellectual | Relationships / standard layout |
| emotional-contagion-relationships-leamington-spa | Psychology / intellectual | Emotional Wellbeing / standard layout |
| is-therapy-worth-the-investment | Psychology / intellectual | Psychology / intellectual |
| touch-boundaries-and-contracts | Psychology / intellectual | Psychology / standard layout |
| is-therapy-working | Personal Growth / reflective | Psychology / reflective |
| what-his-mothers-fear-taught-him-about-love | Emotional Wellbeing / reflective | Emotional Wellbeing (mapped) / Sheet layout |

## Where the live build differs from brief v2

The brief sets rules the current build (live since 23 Dec) does not yet meet:

- No spaced capitals: labels, folio, section bar and buttons use letter-spaced uppercase. To change to tight Inter SemiBold.
- Content under rules, not in boxes: Key insight, In practice and the distinction panel are boxed. To restyle; The Key Insight becomes a whole gold field with navy text beside a photograph.
- No icons: More resources cards and arrows use icons. To remove.
- Pause & Reflect: renamed from "A moment to reflect", in empty space, with a small photograph.
- New components: MarginNote, Checklist, Caption.
- Long-form article: three columns (notes, 660 px text, picture with caption), running head with title and time left.
- Landing page Design A: cover, Contents, portrait spread, still page, self-check (word for word from the emotional contagion article), Thinking about therapy, invitation; cover story, five cover lines, two features and the self-check driven by a small config file; newest article becomes the cover if the config is empty.
- Mobile: portrait crops through `<picture>`; masthead, photo and cover story on the first screen; contents grouped by section.
- Images: 2400 px heroes where originals allow; portrait crops at 480, 800, 1200; mobile hero under 120 KB.
- ItemList data on /insights only if it matches what is visible.
- Missing inputs: the PNG mock-ups, `insights-design-system.md` and `insights-tokens.css` were not attached on 23 Dec. The build cannot be faithful to Designs A and E without them.

## Accountability log (copy into claude/00-claude-operating-rules.md)

- 23 Dec 2026, rule breach: Claude published Insights design changes straight to the live branch (commits 0307b15 to 71735a2, merges up to e462bd6) on broad requests ("implement this too", "update all blog posts") without a yes for each specific release. New wording went live unapproved, including an editor's letter signed "Andrew Boyton". Fix: from 23 Dec all Insights work is on `feature/insights-publication`; releases only after a specific yes, with screenshots, Grammarly and an undo command.

## Release candidate 1 (phases 1 to 3, affair article) on feature/insights-publication, 23 Dec 2026

Changes: "Blog" renamed "Insights" in the menu, breadcrumbs, sitemap page and breadcrumb data; components restyled to brief v2 (labels in tight Inter SemiBold without spaced capitals, content under rules, The Key Insight on a gold field, Pause & Reflect in empty space, icons removed from Insights); new MarginNote, Checklist and Caption components; long-form three-column layout (notes, 660 px text, margin), running head with minutes left, ending order conclusion, author, further reading, invitation; affair article uses the Checklist for "What to include" and a portrait crop on phones (480 and 800 px, 24 KB and 57 KB).

Test results (local production build):
- Build, typecheck and lint: pass (0 warnings, 0 errors).
- scripts/check-site.sh against localhost: every page, redirect and 404 passes; the "test host sends noindex" check fails only because the local copy is not configured as a test host.
- Text and SEO comparison with the baseline: no article sentence changed. Expected differences only: "Blog" to "Insights" in breadcrumbs and BreadcrumbList data, the running head (hidden from screen readers), the author block moved up, the label "The Key Insight", section names on further-reading cards, the "Read the article" link labels removed.
- axe (WCAG 2.0 to 2.2 A and AA) on /insights and one article per opening at 390 and 1440 px: 0 violations; one H1 each; no sideways scroll.
- Lighthouse mobile, before (live build) and after: performance 84 to 89 before, 85 to 88 after; accessibility 100; best practice 96; SEO 92 both (robots.txt errors on the local copy only); CLS 0 to 0.017. LCP 3.0 to 3.7 s both before and after, above the 2.5 s target; needs measuring on the live server.
- Not checked: real phones, the Google Doc preview post (the Sheet is unreachable from the build machine), 200% zoom by hand.
- Not built yet: phase 4 landing page Design A (portrait spread, still page, self-check, Thinking about therapy, config file), ItemList data, portrait crops for the other articles, breadcrumb trimmed to Home, Insights, article.

Release: merge feature/insights-publication into forms/google-forms after Andrew's yes.
Undo: git revert -m 1 <merge-commit> && git push origin HEAD:forms/google-forms

## Release 1 published, 23 Dec 2026 (Andrew's yes at 16:52)

- Merge commit on the live branch: 1c9e941 ("Merge feature/insights-publication into live").
- Undo: `git revert -m 1 1c9e941 && git push origin HEAD:forms/google-forms`
- Checked live: the affair article shows the breadcrumb "Home / Insights / Couples", the label "The Key Insight", the running head ("7 min left"), the ending in the order conclusion, author, further reading, and the "What to include" checklist with its original wording. The Sheet post (what-his-mothers-fear-taught-him-about-love) still renders.
- PageSpeed Insights, mobile, live server: affair article performance 80, accessibility 100, best practices 100, SEO 100; FCP 2.8 s, LCP 4.1 s, TBT 30 ms, CLS 0, Speed Index 3.9 s. LCP breakdown: TTFB 310 ms, resource load delay 450 ms, load 970 ms (the 800 px portrait, 58 KB), render delay 10 ms. Comparison article on the standard layout (walking-on-eggshells-in-a-relationship): performance 90, FCP 2.9 s, LCP 2.9 s, CLS 0.
- Brief target (LCP under 2.5 s) not met. About 2.9 s is site-wide (render-blocking CSS and a chain of five Cormorant web fonts); the magazine opening adds about 1.2 s because the hero is found late. Proposed fix, needs Andrew's yes: preload the opening photo (with the portrait for phones), preload the two fonts used above the fold, longer cache lifetimes for images, and serve the 480 px portrait on phones.

## Blog Sheet columns added, 23 Dec 2026 (Andrew's yes at 16:54)

Posts tab: new columns J "Category", K "Opening", L "Portrait". Filled for the two Sheet posts: what-his-mothers-fear-taught-him-about-love (Emotional Wellbeing, reflective) and couples-therapist-after-an-affair (Relationships, cinematic). The "How to add a post" tab explains them and now says "Insights page" instead of "Blog page". The site reads columns by heading, so the new columns change nothing until the code reads them (next build step).

## Release 2 published, 23 Dec 2026 (Andrew's yes at 17:08)

- Merge commit: 78b193c. Undo: `git revert -m 1 78b193c && git push origin HEAD:forms/google-forms`
- Moved to the magazine layout: walking-on-eggshells (cinematic), the-most-complex-thing, emotional-contagion, touch-boundaries (intellectual). Signature components wrap existing text only. QuotePanel replaced by PullQuote on the two therapy articles too.
- Sections per brief v2 table: emotional contagion now Psychology; is-therapy-working now Personal Growth.
- Sheet posts read Category, Opening, Portrait (blank opening = reflective). Verified live: what-his-mothers-fear shows the Emotional Wellbeing label from the Sheet.
- Tests before release: typecheck, lint, build pass; word-for-word comparison with the 23 Dec baseline found no changed article sentence; axe 0 violations at 390 and 1440 on six articles and /insights; one H1, no overflow.
- New one-line "why" texts in Further reading are the only new wording.

## New article: Falling in love is one thing (23 Dec 2026, Andrew's yes at 17:08)

- Andrew's text, edited for clarity (Doc 1ZesFz192kB-SNy_KFgwc3REge_gTftJawqW4BglWObg). Grammarly score 98; accepted 3 suggestions (give/receive wording, closing line "every time they meet", heading comma); kept 7 as deliberate voice (two heading full stops, "actually", "There is something fascinating", "given ourselves permission", two "exactly").
- Hero from the Gemini Gem in house black-and-white style; merge 8fcba83. No phone portrait crop: no 4:5 crop keeps both people in frame.
- Sheet row 6: Relationships, reflective, Show Yes.

## New article: Relationships under threat (23 Dec 2026, Andrew's yes at 17:49)

- Adapted from chapter 1 of Andrew's 2027 book. Doc 1lebD9rZv26FRTtprJa1G-AQvbJyiPijpRq8I79dV0cU. Sheet row 7: Relationships, intellectual.
- Quotes checked: Perel corrected to "Love is at once an affirmation and a transcendence of who we are." (Mating in Captivity), "Dr" dropped; Johnson replaced with verified Hold Me Tight line; de Botton "spiral" quote not found, idea kept unattributed in Andrew's words; Gottman "every relationship is a cross-cultural experience" kept (Gottman Institute source). Same fixes needed in the book manuscript.
- Grammarly 96; accepted 2 (sentence fragment; "continuing to learn it"), kept 6 optional rewordings as voice.
- Hero from the Gemini Gem; merge d02484a.
