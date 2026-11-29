# andrewboyton.com

The website for Andrew Boyton's counselling and psychotherapy practice in Leamington Spa and online.

## How the site is built

| Part | What it is | Where |
| --- | --- | --- |
| Website | React Router 7 (server-rendered React), Tailwind CSS, served by Express | `apps/web` |
| Forms and books database | PocketBase: enquiry and booking forms, the masterclass interest list, the recommended-books list | `apps/pocketbase` |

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
npm run start                 # serves http://localhost:3000 (forms need PocketBase running)
npm run lint && npm run typecheck
npx knip                      # reports unused files, exports and dependencies
```

## Before anything goes live

Changes are made on a branch and reviewed in a pull request. Nothing is published to andrewboyton.com without Andrew's explicit approval.
