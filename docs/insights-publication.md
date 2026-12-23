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

## Decisions waiting for Andrew

1. Colours site-wide: Insights already uses navy #202B3C and gold #B69A61; the rest of the site still uses #101928 and #BE892D. Recommended: move the whole site in one go, and update the style guide and Canva kit the same day.
2. Name: menu and breadcrumbs say "Blog"; the /insights heading already says "Insights" (changed 23 Dec without a specific yes). Recommended: "Insights" everywhere. Note: in Dec 2026 Andrew chose "Blog"; this reverses that, so it needs his yes.
3. Photo tone: ease black-and-white photos towards navy and ivory at export, keeping the originals.
4. Affair article: card says "Disclosing an affair: what to include", page heading says "Telling your partner about an affair". Which on the card?
5. Categories and openings: the brief's table (below) differs from what is live.
6. New wording already live without approval: the editor's letter, the full-width quote placement, the series blurbs, the editor's-picks lines, the further-reading lines and the closing question on the affair article. Approve, edit or remove.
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
