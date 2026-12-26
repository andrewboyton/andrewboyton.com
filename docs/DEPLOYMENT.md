# Deployment, go-live and rollback

How this site is deployed, how to switch `andrewboyton.com` from the old Horizons site to this code, and how to switch back if anything goes wrong. Written 1 December 2026. **Nothing here is done without Andrew's explicit approval on the day.**

## 1. How it works now

| | Today |
|---|---|
| `andrewboyton.com` (live) | Hostinger **AI Builder (Horizons)** site. Not this code. |
| Test site | Hostinger **Web App** (Node.js 22) at `https://sage-greenyellow-wolf-31.hostingersite.com` |
| Code | GitHub `andrewboyton/andrewboyton.com` |
| Auto-deploy | Every push to branch `forms/google-forms` builds and deploys to the test site (about 1 minute; see hPanel → Websites → Web Apps → the site → Deployments) |
| Web App settings | Entry file `apps/web/server.ts`, root directory `./`, Node 22, environment variable `HOST=0.0.0.0` |
| Domain and DNS | Registered and hosted at Hostinger (nameservers `lunar.dns-parking.com`, `solar.dns-parking.com`) |

**DNS records for andrewboyton.com on 1 Dec 2026** (must survive the switch unchanged except where Hostinger itself repoints the website):

| Type | Name | Content | Purpose |
|---|---|---|---|
| ALIAS | @ | `andrewboyton.com.cdn.hstgr.net` | Website (Hostinger CDN) |
| CNAME | www | `www.andrewboyton.com.cdn.hstgr.net` | Website (Hostinger CDN) |
| MX | @ | `smtp.google.com` (priority 1) | **Email (Google Workspace)** |
| TXT | @ | `v=spf1 include:_spf.google.com ~all` | **Email (SPF)** |
| TXT | _dmarc | `v=DMARC1; p=none; …` | **Email (DMARC)** |
| TXT | @ | `google-site-verification=6UTc…` | Search Console ownership |

The email and verification records have nothing to do with the website. If any of them is lost, email to `@andrewboyton.com` stops or Search Console loses access. **Never press "Reset DNS records".**

## 2. Before go-live (all must be true)

1. Andrew has approved go-live, with a date and time. Choose a quiet time (e.g. early morning) when Andrew can check his email afterwards.
2. The branch to go live is merged and has been on the test site for at least a day with no reported problems.
3. On the test site, these pass:
   - `scripts/check-site.sh https://sage-greenyellow-wolf-31.hostingersite.com`: every page 200, every old address 301 to the right place, unknown address 404.
   - A real test enquiry from `/contact` reaches the enquiry Sheet and the email alert arrives. Delete it afterwards.
   - The masterclass form on `/from-dating-to-relating` the same way.
   - Phone (`tel:`), WhatsApp and email links open correctly on a phone.
4. **Back up DNS:** hPanel → Domains → andrewboyton.com → DNS / Nameservers → **Export**. Save the file in Drive (`ADMIN` folder) named `DNS backup andrewboyton.com <date>`.
5. **Keep the Horizons site:** do not delete or unpublish it. It is the rollback.
6. Note the current `www` behaviour: `https://www.andrewboyton.com` should redirect to `https://andrewboyton.com`.

## 3. Switching over

The exact hPanel screens for moving a domain between an AI Builder site and a Web App have not been tried on this account yet. Do this step together (Andrew and Claude in Chrome), reading each screen before clicking.

1. hPanel → Websites → **AI Builder** → the andrewboyton.com site → domain settings: note exactly how the domain is connected (screenshot).
2. hPanel → Websites → **Web Apps** → `sage-greenyellow-wolf-31…` → Dashboard → **Domain: Connect** → choose `andrewboyton.com` (and `www`). If Hostinger says the domain is in use by the AI Builder site, disconnect it there first, then connect it here.
3. In the Web App, set the deploy branch to `main` once PRs are merged (or keep `forms/google-forms` until then, by agreement).
4. Do **not** change nameservers or delete DNS records. If Hostinger proposes DNS changes, check them against the table in section 1 before accepting: MX, SPF, DMARC and site-verification records must remain.
5. Wait for HTTPS. Hostinger issues the certificate automatically; it can take a few minutes.

## 4. Straight after the switch (within 30 minutes)

| Check | How | Pass |
|---|---|---|
| Every page and redirect | `scripts/check-site.sh https://andrewboyton.com` | "All checks passed." |
| It is the new site | Home page menu shows Services · Fees · Resources · About | Yes |
| No noindex on production | Included in the script | Passes |
| `www` → apex | `curl -sI https://www.andrewboyton.com` | One 301 to `https://andrewboyton.com/` |
| `andrewboyton.co.uk` → `.com` | Open it in a browser | Lands on andrewboyton.com |
| Enquiry form | Send a test from `/contact` | Sheet row and email alert arrive, then delete |
| Email still works | Send an email to `drew@andrewboyton.com` from another account | Arrives |
| Crisis line in footer | Open any page | Shows 999, NHS 111, Samaritans |
| Phone check | Open home, menu and contact on a phone | Readable, links work |

Then in **Search Console** (Andrew's account):
- Sitemaps: submit `https://andrewboyton.com/sitemap.xml`; remove the old `sitemap-andrewboyton.xml` if listed.
- URL Inspection → Request indexing for `/`, `/counselling`, `/couples-counselling`, `/contact`, `/insights`.

## 5. Rollback (if the switch fails)

**When to roll back:** any of these that can't be fixed within 30 minutes:
- the site doesn't load;
- the enquiry form fails;
- email stops arriving;
- important pages return errors.

1. hPanel → Web Apps → the site → disconnect `andrewboyton.com`.
2. hPanel → AI Builder → the Horizons site → reconnect `andrewboyton.com` (as recorded in section 3, step 1).
3. If DNS records were changed, restore them from the export taken in section 2, step 4. Check MX, SPF and DMARC first.
4. Check: `https://andrewboyton.com` shows the old site, and email arrives.
5. Expect a few minutes to an hour for the CDN and DNS to settle. The DNS records' TTL is 300 seconds for the website and 3600 for email.
6. Record what happened in the accountability log (project doc `claude/00-claude-operating-rules.md`) and fix the cause on the test site before trying again.

**Rolling back one change after go-live** (not the whole site): revert the merge commit on the deploy branch (`git revert -m 1 <merge commit>`), push, and Hostinger redeploys within about a minute. Every change is a separate merge commit for this reason.

## 6. After go-live

- **Week 1:**
  - check Search Console's Pages report for new 404s;
  - check that real enquiries are arriving (counted from the inbox, WhatsApp and phone, not from Analytics).
- **Week 4:** compare search clicks and impressions with the baseline in `IMPLEMENTATION_ROADMAP.md`.
- **Horizons:** keep the site, unpublished but not deleted, for at least 30 days after a stable go-live. Then Andrew decides whether to cancel it.
