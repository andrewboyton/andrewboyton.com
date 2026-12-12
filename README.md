# andrewboyton.com

The website for Andrew Boyton's counselling and psychotherapy practice in Leamington Spa and online.

## How the site is built

| Part | What it is | Where |
| --- | --- | --- |
| Website | React Router 7 (server-rendered React), Tailwind CSS, served by Express | `apps/web` |
| Forms | Two Google Forms in Andrew's Google Workspace receive every submission (see below) | `apps/web/src/config/forms.ts` |
| Books and audiobooks | Google Sheet "Recommended books - andrewboyton.com" (tab `Books`), read every 5 minutes; falls back to the snapshot in `src/content/books.json`. Covers live in `public/books/` | `apps/web/src/config/books.ts`, `apps/web/src/lib/books.server.ts` |

Every page is rendered on the server, so search engines and AI assistants receive complete HTML.

```
apps/web/
├── server.ts              Production/dev server (Express): static files, security headers, pages
├── src/
│   ├── config/site.ts     ★ Contact details and address, defined once
│   ├── data.js            Services, specialisms, modalities, qualifications, image paths
│   ├── routes.ts          Every URL on the site and the file that renders it
│   ├── routes/            One file per URL: page title, description, structured data
│   ├── components/        Page content and the shared Layout (header, footer)
│   ├── lib/seo.ts         Builds title, description, canonical and social tags
│   └── root.tsx           HTML shell, analytics with consent, fonts
└── public/                Images and favicon
```

## How the forms work

Visitors only see the site's own branded forms. Each one posts to `/api/enquiry` on this server, which checks it (name, valid email, spam trap, 5 submissions per 10 minutes per visitor) and forwards it to a Google Form:

| Site form | Google Form | Responses |
| --- | --- | --- |
| Contact, home, individual therapy, group therapy | Website enquiry - andrewboyton.com | Google Sheet "Website enquiry - andrewboyton.com (Responses)" + email alert |
| From Dating to Relating | From Dating to Relating - register interest | Google Sheet "… (Responses)" + email alert |

Both Google Forms use the brand theme (navy #101928, Cormorant Garamond headings, Inter text). Their question IDs live in `src/config/forms.ts`: if a question is deleted and re-added in Google Forms, copy its new ID there.

## Common changes

- **Phone, email or address:** edit `apps/web/src/config/site.ts`. It updates every page, the footer, the forms and the structured data. (A few sentences in page text also mention "19 Binswood Street": search for it if the room changes.)
- **A page's Google title or description:** edit the `meta` function in `apps/web/src/routes/<page>.tsx`. Keep titles under 60 characters and descriptions under 160.
- **Page wording:** edit the matching file in `apps/web/src/components/`.
- **A new page:** add a route file, register it in `src/routes.ts`, and add its path to `src/routes/sitemap.xml.ts`.

## Running it locally

Requires Node 22 and [Bun](https://bun.sh).

```bash
bun install
npm run build                 # production build into dist/
npm run start                 # serves http://localhost:3000 
npm run lint && npm run typecheck
npx knip                      # reports unused files, exports and dependencies
```

## Before anything goes live

Changes are made on a branch and reviewed in a pull request. Nothing is published to andrewboyton.com without Andrew's explicit approval.

## Adding a book or audiobook

1. Open the Google Sheet "Recommended books - andrewboyton.com" and add a row on the `Books` tab.
2. Set **Format** to Book or Audiobook, fill in Title, Author, Topics (comma-separated), Why I recommend, Best for and Link (Amazon or Audible; the affiliate tag is added automatically for amazon.co.uk).
3. Cover image: paste a full image URL, or add a file to `apps/web/public/books/` and enter `/books/<file>.webp`. With no cover, a branded placeholder shows.
4. Set **Show** to No to hide a row without deleting it. The site picks up changes within about 5 minutes.

The Sheet must be shared as "anyone with the link can view" for the site to read it. If it can't be read, the site shows the last good copy, then the built-in snapshot.

## Writing a blog post

The menu's "Blog" is `/insights`. It lists the built-in articles plus posts written in Google Docs:

1. Write the post as a Google Doc in the Drive folder "Blog - andrewboyton.com" (copy the EXAMPLE Doc there). Use Heading 1 and Heading 2 for sections; don't repeat the title.
2. Add a row to the "Blog posts - andrewboyton.com" Sheet, tab `Posts`: Date, Title, Summary, Google Doc link (Web address, Topic and Image are optional).
3. Set Show to **Preview** to check it at `/insights/<web address>` (hidden from Google and the list), then **Yes** to publish. Changes appear within about 5 minutes.

The folder and the Sheet must be shared as "anyone with the link can view". The Doc is cleaned on the server (`src/lib/blog-html.server.ts`): only headings, paragraphs, lists, links, bold, italic, images, simple tables and quotes survive; comments, suggestions, footnotes and scripts never reach the page. Code: `src/config/blog.ts`, `src/lib/blog.server.ts`, `src/routes/insights.$slug.tsx`.
