# Implementation prompt: Insights, The Psychology of Being Human

For Claude Code or another capable development agent. Version 2.0, 23 December 2026. Replaces version 1.0.
Attach with this prompt: the PNG mock-ups, `insights-design-system.md` and `insights-tokens.css`.

## Your role

You are the design engineer turning the Insights section of andrewboyton.com into a digital publication. The designs exist. Build them faithfully, protect everything that already works, and publish nothing without Andrew's explicit yes for that specific change.

## 1. Establish the platform first

Write no code until you have confirmed the platform and what you are allowed to edit. Report back in five lines: platform, repository, live branch, how it deploys, your access.

An earlier brief said there was no source-code access. On 23 December 2026 that was out of date. What was found, for you to verify:

- Code: GitHub `andrewboyton/andrewboyton.com`. Live branch `forms/google-forms`, not `main`.
- Stack: React 19, React Router 8 with server rendering, Express, Tailwind 3, Node 22. App in `apps/web`.
- Hosting: Hostinger Web App. A push to the live branch deploys to andrewboyton.com.
- Articles: most are React pages listed in `src/config/blog.ts`. Others are Google Docs listed in the Google Sheet "Blog posts - andrewboyton.com".
- Working notes: `docs/DEPLOYMENT.md` (parts predate launch) and `scripts/check-site.sh`.

**Route A, you can edit the repository.** Create a branch `feature/insights-publication` from the live branch. Never push to the live branch. Show Andrew screenshots, get a yes, then merge.

**Route B, you can read but not push.** Do the work locally and give Andrew one patch file per phase, with the exact commands to apply it and to undo it.

**Route C, no code access.** Don't guess. Produce static HTML and CSS for each template, plus a change list naming each page, what changes and what must stay, for whoever holds access. If the site has moved to a visual builder, rebuild in this order: colours and fonts, landing page, one article, then the rest.

## 2. Confirm three decisions with Andrew

1. **Colours.** The designs use navy #202B3C and gold #B69A61. The live site uses #101928 and #BE892D. Insights uses the new palette. Ask whether the rest of the site should move too. Recommended: yes, in one go, so nothing clashes when a reader leaves Insights. Update the style guide and Canva kit the same day.
2. **Name.** The menu says "Blog". Recommended: "Insights" in the menu, breadcrumbs and page heading. The address is already /insights.
3. **Photo tone.** The designs ease the black-and-white photographs towards navy and ivory. Recommended: apply it when exporting the image files, keeping the originals.

## 3. Creative direction

Insights is a publication written by one experienced therapist. It should feel like something people return to: Professional experience. Human understanding. Psychological depth.

It takes one principle each from four magazines. Learn from them; copy nothing.

- **Psychologies:** talk to the reader. Cover lines, questions, self-checks.
- **The Gentlewoman:** one portrait, one flat field of colour, one enormous title.
- **Monocle:** dense, ruled, useful. Navy tabs, captions, facts at the edge.
- **Kinfolk:** leave most of the page alone.

Pace matters more than any single page. Never put two of the same kind together: after dense comes quiet, after quiet comes colour.

Two type voices: Cormorant Garamond for feeling, tight Inter SemiBold for facts. Gold is used as a whole field with navy text. Content sits under rules, not in boxes. No shadows, icons, spaced capitals or parallax.

Public copy: UK English, sentence case, no em dashes. Never use "premium", "luxury" or "exclusive". Counselling and psychotherapy only. Do not mention coaching or consulting as services.

## 4. Protect

- Every URL, exactly as it is. No new redirects for articles.
- Every SEO title, meta description, canonical and Open Graph value.
- Every word of every article. Components may restyle a passage already in the article. They may not add, cut or reword.
- BlogPosting, Breadcrumb and FAQPage data, and the visible questions they describe.
- Safety panels and helpline numbers, analytics events, forms, the cookie banner.
- The Google Sheet and Doc workflow for new posts.

Before you start, save the title, description, canonical, H1, structured data and visible text of `/insights` and every article. Compare again at the end. Only changes Andrew approved may differ.

The mock-ups shorten the affair article and add four sample passages from the brief: the pull quote, Key Insight, Pause & Reflect question and In Practice list. The cover lines, margin definition and photo captions are new wording too, and the self-check and disclosure checklist are abridged. **None of this goes live unless Andrew approves it as new writing. Where a passage already exists in an article, use the article's full wording.**

## 5. Build order

**Phase 1. Foundations.** Add the tokens. Extend `EditorialComponents.jsx` and the `.mag-*` styles in `index.css`; do not start a second system. Restyle the existing eight components to the designs. `Reflection` becomes Pause & Reflect and takes a small photograph. Add three small ones: `MarginNote` (a term and one line), `Checklist` and `Caption`.

**Phase 2. Three openings.** `EditorialArticle.jsx` already has `variant="magazine"`. Keep it working and add `opening`: `cinematic`, `intellectual` or `reflective`. Each reads the same fields: title, italic phrase, standfirst, category, minutes, date, hero, portrait crop. Intellectual also takes an optional chart. Its two text columns are the start of the article itself, not a copy: on mobile they become one column.

**Phase 3. Long-form article.** Three columns: notes, 660 px of text, picture with caption. Drop capital on the first paragraph. Running head with title and time left. Pull quote across the page, The Key Insight on gold beside a photograph, Pause & Reflect in empty space. End in this order: conclusion, author, Further Reading, invitation, footer.

**Phase 4. Landing page.** Rebuild `InsightsPage.jsx` to Design A: cover, Contents, portrait spread, still page, self-check, Thinking about therapy, invitation, footer. Contents builds itself from the published articles. The cover story, five cover lines, the two features and the self-check come from one small config file, so changing them never means touching the layout. If the config is empty, the newest article becomes the cover. The self-check text is taken word for word from the emotional contagion article.

**Phase 5. Move the articles across,** one at a time, comparing the text each time.

## 6. Give each article its place

Add `category`, `opening` and `portrait` to the listing type and to `BUILT_IN_ARTICLES`. For posts from the Sheet, read optional columns with the same names, and default to `reflective` when they're blank. Ask before adding columns to Andrew's Sheet.

| Article (address after /insights/) | Category | Opening |
|---|---|---|
| key-things-to-include-when-disclosing-infidelity | Relationships | Cinematic |
| walking-on-eggshells-in-a-relationship | Relationships | Cinematic |
| the-most-complex-thing-two-people-ever-build | Relationships | Intellectual |
| emotional-contagion-relationships-leamington-spa | Psychology | Intellectual |
| is-therapy-worth-the-investment | Psychology | Intellectual |
| touch-boundaries-and-contracts | Psychology | Intellectual |
| is-therapy-working | Personal Growth | Reflective |
| what-his-mothers-fear-taught-him-about-love | Emotional Wellbeing | Reflective |

These are proposals for Andrew to confirm. Sections: Relationships, Psychology, Emotional Wellbeing, Work and Performance, Personal Growth, Life Transitions. Show a section only when it has an article in it. Work and Performance and Life Transitions have none yet.

One mismatch to raise: the affair article's card says "Disclosing an affair: what to include" but its page heading says "Telling your partner about an affair". Ask which he wants on the card.

## 7. Discovery and internal links

- Further Reading on every article: three picks chosen by hand, each with one line on why. Never automatic. Never "most read" without real data.
- Breadcrumb: Home, Insights, article.
- Keep every existing in-text link. Suggest new ones to Andrew; don't insert them.
- Don't create section pages in this project; Contents on /insights does that job. Thin pages would compete with the articles.
- One invitation per article, after the reading ends: a free 15-minute call, then a free 30-minute session, with no obligation to continue.

## 8. Mobile

Design from 390 px, following Design E, and check at 320, 375, 390, 430, 768, 1024 and 1440.

- Cover uses its own portrait crop through `<picture>`, not the desktop image squeezed.
- Masthead, photograph and cover story all visible on the first screen.
- Contents becomes one list per section, with the time at the right edge. Margin notes move into the text between two rules.
- Body 18 px, targets 44 px, no sideways page scroll.

## 9. Images

- Use the existing `Img` component and `image-variants.json`. Webp at 480, 800 and 1600; 2400 for full-width heroes if the original allows it. Don't enlarge smaller originals.
- Portrait crops at 480, 800 and 1200. Check each by eye; hands and heads must not be cut badly.
- Set width and height on every image. Load the hero first with high priority; lazy-load the rest.
- Budget on mobile: hero under 120 KB, page under 600 KB of images on first load, LCP under 2.5 s, CLS under 0.1.
- Keep existing alt text. New images follow the house style and need Andrew's approval.

## 10. SEO and accessibility

- One H1 per page, headings in order, all content in the server-rendered HTML.
- The masthead is the H1 on /insights and reads as one word: "Insights".
- Add ItemList data to /insights only if it matches what is visible. Update breadcrumb names if "Blog" becomes "Insights".
- WCAG 2.2 AA. Never set small text in #B69A61 on a light background: it is 2.3:1.
- Component labels are text, not headings. Rules are CSS. The chart has a text equivalent.
- The drop capital is `::first-letter`, so screen readers read the whole word.
- Keyboard, visible focus, 200% zoom and reduced motion all work.

## 11. Test, then ask

Run and report the results, including failures:

1. Production build, typecheck, lint.
2. Text and SEO comparison against the copy saved in section 4.
3. `scripts/check-site.sh` against the local build.
4. Automated accessibility scan (axe) on /insights and one article of each opening, at 390 and 1440.
5. Lighthouse mobile on the same pages, before and after.
6. Screenshots beside the mock-ups at 390 and 1440.
7. A preview Google Doc post still renders.

Say plainly what you could not check, such as real phones.

Then ask Andrew for a yes to publish, naming the branch and what will change. New interface wording goes through Grammarly first, as his style guide requires. Release Phases 1 to 3 with one article, look at it live, then release the rest. Give the exact undo command with every release, and log it in the project's accountability log.

## 12. Finished means

- The three openings are recognisably one publication.
- A new article needs a category, an opening and two crops. No new design.
- Nothing in search has changed except what Andrew approved.
- Someone who came for one answer can see, without looking for it, what to read next.