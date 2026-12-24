# Good Boys Dog Grooming: this site

Everything particular to this website. The shared CMS docs in `docs/cms/` are synced unchanged from the client-kit repo and never edited here. Where they say "recorded in `docs/site.md`", the value is below.

## Site Details

| Detail           | Value                                                                                                                                                                                                                                                                                                                                               |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Website name     | Good Boys Dog Grooming                                                                                                                                                                                                                                                                                                                              |
| GitHub repo      | `Good-Boys-Website/good_boys_website`, in the client's own organization (every other client repo is under `rmarafioti`)                                                                                                                                                                                                                             |
| Production URL   | <!-- FILL: the custom domain the site is served on, e.g. `https://www.example.com` -->: the exact URL stored in the CMS, no redirect. `https://good-boys-website.vercel.app` also serves (checked 2026-12-23).                                                                                                                                      |
| Vercel project   | <!-- FILL: the project name, and the Vercel team it is in -->                                                                                                                                                                                                                                                                                       |
| CMS media folder | `goodboysdoggrooming`: this site's upload folder in 3DWD's Cloudinary account, created on the site owner's first upload. Also `MEDIA_FOLDER` in `next.config.mjs`.                                                                                                                                                                                  |
| Static images    | Good Boys' own Cloudinary account, `do4shdwcc` (not 3DWD's `dzpne110u`): the logos, the mascot, every page photo and the staff photos. The URLs are in the pages and in `_data/data.js`. The folder they sit in within that account is still to be confirmed with the client, so `next.config.mjs` allows the whole `do4shdwcc` account until then. |
| Pages            | `/`: hero, Book now and I'm a new client (MoeGo links), the grooming copy and photos, the quote form, reviews. `/services`, `/faq`, `/about`, `/staff` (from `_data/data.js`), `/contact_us` (banner, hours, Google map, contact form). The navbar and footer are on every page.                                                                    |
| Newsletter       | None.                                                                                                                                                                                                                                                                                                                                               |
| Quote form (`/`) | Full name, email, service, dog breed (a searchable list), weight range: required. Additional information: optional. Sent through EmailJS (the `NEXT_PUBLIC_EMAILJS_REQUEST_QUOTE_ID` template) until it moves to the CMS contact route (Resend). No photos.                                                                                         |
| Contact form     | First name, last name, email, message: all required. Sent through EmailJS (the `NEXT_PUBLIC_EMAILJS_CONTACT_FORM_ID` template) until it moves to the CMS contact route (Resend). No photos.                                                                                                                                                         |

`next/image` loads only from `3dwd/<media_folder>/` (production uploads), `3dwd-dev/<media_folder>/` (local uploads) and Good Boys' own Cloudinary account, set in `next.config.mjs`.

## Abilities this site uses

None yet. The site has been linked to the CMS, but nothing (posts, galleries, staff profiles) has been created in the portal, so no ability is shown and no `getX()` is built. When the site owner is ready to publish, Rich decides where each ability goes, and it is built from its doc in `docs/cms/`:

- **Posts:** `docs/cms/posts.md`.
- **Galleries:** `docs/cms/galleries.md`. Adds the two crop entries to `next.config.mjs`.
- **Staff Profiles:** `docs/cms/staff-profiles.md`. The Staff page is in `_data/data.js` today; moving it to the CMS replaces that list, and adds the two crop entries.

## Onboarding status

Backend `docs/deploy.md` → Onboarding a client website, path B, for this repo:

0. [ ] **[Rich]** Give Claude's `gh` token (`claude-code-3dwd`) access to this repo. It can push here but not open pull requests (`createPullRequest`: Resource not accessible by personal access token, 2026-12-23): its resource owner is `rmarafioti`, and this repo belongs to `Good-Boys-Website`. Either make a token owned by `Good-Boys-Website` with Contents, Pull requests and Workflows read and write on this repo (the organization may need to allow fine-grained tokens first), or move the repo to `rmarafioti`, which fixes steps 0 and 1 at once.
1. [ ] **[Rich]** Install the `3dwd-sync` GitHub App on this repo. It is in the `Good-Boys-Website` organization, not `rmarafioti`, so the App must be installed on that organization (the App's settings must allow installation on any account if it is private), or the repo moved to `rmarafioti`.
2. [ ] **[Backend session]** Add `Good-Boys-Website/good_boys_website` to `client-kit`'s `clients.json` with `autoMerge: false`.
3. [ ] **[Rich]** Merge that, then run Sync. `docs/cms/` here was copied byte for byte from `client-kit`'s `main` on the `refactor` branch, so the run skips this repo while they match.
4. [x] **[Client session]** `docs/site.md`, the `CLAUDE.md` imports, `docs/cms/` in `.prettierignore`, `.github/workflows/ci.yml` from `client-kit`'s template, and the remotePatterns (the `refactor` branch). Still open: the production URL and Vercel project `FILL:` markers above.
5. [ ] **[Rich]** Settings → General → Pull Requests: Allow auto-merge, and Automatically delete head branches. Settings → Rules → Rulesets: a branch ruleset on `main` requiring the `cms` and `check` checks (`main` has no ruleset or branch protection today). Vercel: Ignored Build Step `git diff --quiet HEAD^ HEAD -- . ':(exclude)docs'`, and `HEADLESS_CMS_API_URL`, `HEADLESS_CMS_API_KEY` and `HEADLESS_CMS_WEBHOOK_SECRET` for Production.
6. [ ] **[Backend session]** Set `autoMerge: true` for this repo in `client-kit`.

Then (path A step 5): `curl -i -X POST https://<production URL>/api/revalidate -H 'Authorization: Bearer wrong'` returns `401`.

## Quirks

- **Fonts:** `next/font/local` names each `@font-face` after its variable in `layout.js` (`introRust`, `instrumentSans`), and the CSS modules ask for `"IntroRust"` and `"InstrumentSans"`. Font family names match without regard to case, so this works, but renaming either variable silently drops the font everywhere.
- **Dark theme:** follows the visitor's system only, through `prefers-color-scheme` media queries in `globals.css` and every CSS module. There is no accessibility menu: Rich decided it is a nice-to-have for this site (CLAUDE.md → Standard on every site).
- **Buttons that are links:** a link styled as a button wraps its text in a `<span>` with the global `gbButton` class plus its module class, never a `<button>` (a control inside a link is invalid HTML and two tab stops). `globals.css` styles `span:where(.gbButton)` exactly like `button`, at the same specificity, so the module classes override both alike.
- **The reset's border:** `* { border: 0 solid }` in `globals.css` is what keeps buttons and form fields borderless; the CSS modules add the borders they want.
- **Desktop and mobile photos** are separate `next/image` elements, one hidden by the CSS at each width (1300px is the breakpoint for most pages).
- **Embeds:** the Google map on `/contact_us` is an iframe; MoeGo's booking and intake form are links that open in a new tab.
- Locally, the CMS sends its revalidate call to the stored production URL, not to this machine. After a dashboard change, POST to `localhost:<port>/api/revalidate` by hand (with the local webhook secret) to see it.
- Each CMS environment issues its own API key and webhook secret, so the local ones never work on staging or production. Production's are in 1Password (3DWD Clients).
