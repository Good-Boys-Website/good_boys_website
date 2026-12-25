# CLAUDE.md — Good Boys Dog Grooming

@docs/cms/client-website.md
@docs/site.md

## Project Overview

The website of Good Boys Dog Grooming, a family-owned dog grooming salon at 1615 W Montrose Ave, Chicago. It is a static site for dog owners: the home page (hero, booking links, the grooming copy, a custom quote form and reviews), Services, FAQ, About, Staff and Contact Us, with a navbar and footer on every page. Booking itself happens in MoeGo (the Book now and I'm a new client links). The site has been linked to the 3D Web Dev Headless CMS by the site owner, but no CMS content is shown yet: nothing (posts, galleries, staff profiles) has been created in the portal, so the site is wired to fetch it (`cmsFetch()`, the revalidate route) and renders nothing from the CMS until an ability is built.

The repo predates `rmarafioti/frontend_scaffold`, the template every 3D Web Dev client website now starts from. It was brought in line with it on the `refactor` branch (the template's layout, tooling, Code Style, the CMS placeholders and `client-kit`'s CI and `docs/cms/`), keeping the production look pixel for pixel. Where it still differs from the template is listed in Standard on every site and Progress.

- **The site owner** manages CMS content in the CMS dashboard (`https://3dwebdev.com/dashboard`). They never edit that content in this repo.
- **The CMS** stores the content, serves it from its public API, and calls this site's `POST /api/revalidate` whenever something changes.
- **This repo** renders that content statically and builds every other page of the site.

This site has no login, no database, no user accounts and no stored user data. Its connection to the CMS is specced in full in `docs/cms/` (the base, `client-website.md`, plus a doc per ability), and what is particular to this site in `docs/site.md`.

The GitHub repo is `rmarafioti/good_boys_website`, like the other client repos (it was in the client's `Good-Boys-Website` organization until December 2026). Production runs on Vercel at `https://www.gbgrooming.com` (`docs/site.md`). The CMS API runs at `https://api.3dwebdev.com`.

## Site Details

This site's details (URL, Vercel project, media and image folders, pages, the forms' fields), the abilities it uses and its quirks are in `docs/site.md`.

## Tech Stack Summary

- Framework: Next.js (pinned, App Router) / JavaScript
- Rendering: static. Server Components by default; CMS content is fetched at build/regeneration time.
- CMS data: one `server-only` `cmsFetch()` plus a `getX()` function per resource (none yet), and `src/app/api/revalidate/route.js` for on-demand revalidation
- Forms: the quote form (home page) and the contact form (`/contact_us`) send through EmailJS from the browser (`_hooks/useEmailForm.js`), each to its own EmailJS template. They move to the CMS's contact route next (`docs/cms/contact.md`), which emails through Resend; the client is told of the move when that PR merges.
- Breed picker: Headless UI's Combobox (`@headlessui/react`)
- Fonts: IntroRust and InstrumentSans, local WOFF2 files trimmed to Latin (`docs/site.md` → Quirks → Performance), loaded with `next/font/local` in `layout.js`
- Images: `next/image`. The site's own images are in Good Boys' own Cloudinary account (`do4shdwcc`); CMS images will come from this site's upload folder in 3DWD's Cloudinary account.
- Analytics: Google Analytics (gtag), in `layout.js`, loaded when the page is idle (`lazyOnload`)
- Icons: `react-icons`
- Testing: Vitest
- Hosting: Vercel

## Project Architecture

```
root
├── src/
│   ├── test/
│   │   ├── setup.js              *stubs server-only; sets the HEADLESS_CMS_* vars to undefined before each test
│   │   └── helpers.js            *mockFetch (the only fake network)
│   └── app/
│       ├── _components/
│       │   ├── accessibility/    *AccessMenu.jsx (the accessibility menu and its icon) and Toggle.jsx (its on/off switch)
│       │   ├── forms/            *QuoteForm.jsx and DogBreedSelect.jsx (home page), ContactForm.jsx (/contact_us), MessageSentModal.jsx (both)
│       │   ├── BookingButtons.jsx *Book now and I'm a new client (MoeGo), home page and Services
│       │   ├── CurrentYear.jsx   *the footer's copyright year, kept current in the browser
│       │   ├── FaqCard.jsx       *one question and answer, fading in on scroll
│       │   ├── PhotoBanner.jsx   *the photo banner that opens Services and Contact Us
│       │   ├── QuoteButton.jsx   *home page: scrolls to the quote form and focuses its heading
│       │   ├── ResponsiveImage.jsx *from the scaffold: one photo, desktop and phone sources in a <picture>
│       │   ├── ResponsiveThemeImage.jsx *from the scaffold: the logo, light and dark sources, one shown
│       │   ├── RevealImage.jsx   *an image that fades in on scroll (About)
│       │   └── RevealSection.jsx *a section that fades in on scroll (Services)
│       ├── _data/
│       │   ├── data.js           *the site's own data: the MoeGo links, quote form options, reviews, FAQs, staff, the mascot
│       │   └── photos.js         *the logo and the desktop/phone photo pairs, for the two image components
│       ├── _fonts/               *IntroRust-Base.woff2 and InstrumentSans.woff2 (trimmed to Latin)
│       ├── _hooks/               *client-only UI hooks: useAccessSettings (the menu's settings), useEmailForm (EmailJS), useScrolledPast (the navbar's roll-up), useVisibility
│       ├── _layout/              *Navbar.jsx and Footer.jsx
│       ├── _lib/
│       │   ├── accessSettings.js *the accessibility menu's settings: read, apply to <html>, save, clear
│       │   └── cmsFetch.js       *the only place the CMS API is called (server-only)
│       ├── _styling/             *all module.css files, one per page or component
│       ├── api/
│       │   └── revalidate/
│       │       └── route.js      *POST only: checks the webhook secret, expires the "cms" tag
│       ├── about/ contact_us/ faq/ services/ staff/  *one page.js each
│       ├── globals.css           *the reset, the brand colors, light-dark() theme, fonts and type scale (with the menu's settings), base element styles
│       ├── layout.js             *root layout (fonts, the saved settings' script, Google Analytics, Navbar, Footer, AccessMenu, site-wide metadata)
│       └── page.js               *home page
├── public/                       *applyAccessSettings.js (the menu's saved settings, applied before the first paint), plus unused create-next-app files (the site's images are on Cloudinary)
├── docs/
│   ├── cms/                      *synced unchanged from client-kit, never edited here
│   └── site.md                   *this site's details, the abilities it uses, its quirks
├── .github/
│   └── workflows/
│       └── ci.yml                *copied unchanged from client-kit's templates/ci.yml: jobs cms (drift) and check (lint, Prettier check, test, build)
├── .env.example                  *the HEADLESS_CMS_* and NEXT_PUBLIC_EMAILJS_* names, empty values
├── .gitignore                    *create-next-app's, plus !.env.example so the example is committed
├── .prettierignore               *docs/cms/, so npm run format never reformats the synced docs
├── .prettierrc
├── eslint.config.mjs             *ESLint (Next.js config), run with npm run lint
├── jsconfig.json                 *the `@/*` → `src/*` import alias
├── next.config.mjs               *images.remotePatterns: only Good Boys' Cloudinary account and this site's CMS folders
├── vitest.config.mjs             *node environment, @ → src alias, setup file, mocks and stubs reset per test
├── AGENTS.md                     *Next.js agent notes, written and re-added by `next dev`
├── CLAUDE.md                     *project context, loaded automatically every session
└── README.md                     *human-facing overview and local setup
```

*Folders prefixed with an underscore are excluded from routing. Every tested file has its `*.test.js` next to it (see Unit Tests). A `getX()` in `_lib/` and the components that render it are added per ability, once the site uses one (Patterns and Preferences).

## The CMS Integration

`docs/cms/` is the source of truth for everything between this site and the CMS. Follow it exactly. `client-website.md` is the base (env vars, the API, `cmsFetch()`, images, the revalidate route, the Next.js version check, testing) and is imported above. Each ability has its own doc beside it (`posts.md`, `galleries.md`), read when the work touches that ability. `docs/site.md` says which abilities this site uses.

- **`docs/cms/` is synced from the client-kit repo and never edited here, not even a typo.** Every client website gets the same copy. Its facts come from the CMS backend's docs, and the backend's Documentation Sync keeps client-kit in step. If something in it looks wrong or out of date, tell Rich, and the backend session fixes it in client-kit.
- **Sync pull requests:** client-kit's Sync workflow opens a PR from `3dwd-sync[bot]` (branch `3dwd-sync/…`) whenever `docs/cms/` changes. Those PRs auto-merge once CI passes, once Rich turns that on. Every other PR waits for Rich.
- **CI** (`.github/workflows/ci.yml`) fails if `docs/cms/` differs from client-kit's main, or if a sync PR changes anything outside `docs/cms/`. While a sync PR is open, the drift check fails on other PRs until the sync merges.
- **A docs-only merge doesn't redeploy:** the Vercel project skips the build when only `docs/` changed.
- Before writing or changing any caching code, check the installed Next.js version as `docs/cms/client-website.md` → "Check the installed Next.js version" says. Read `AGENTS.md` (written by `next dev`) and the docs bundled in `node_modules/next/dist/docs/`, not memory. Next.js APIs change between versions.

## Project Setup

Kept from the template:

- **`.gitignore`:** create-next-app ignores `.env*`, which also hides `.env.example`. `!.env.example` keeps it committed.
- **`.prettierignore`:** lists `docs/cms/`, so `npm run format` never reformats the synced docs (any change there fails CI's drift check).
- **`vitest.config.mjs`:** the node environment, the setup file, `resolve.alias` for @ → `src` (Vitest doesn't read the `jsconfig.json` paths), and `mockReset`, `unstubEnvs` and `unstubGlobals` set to true.
- **`src/test/setup.js`:** stubs `server-only`, and sets the `HEADLESS_CMS_*` vars to undefined in a `beforeEach`, so a real key or secret can never reach a test.
- **`next.config.mjs`:** `images.remotePatterns` allows only this site's own images (Good Boys' Cloudinary account, `do4shdwcc`) and its CMS folders (`docs/cms/client-website.md` → Images). The media folder is `goodboysdoggrooming`; the static pattern allows the whole `do4shdwcc` account until the client confirms its folder (docs/site.md). No `serverActions.bodySizeLimit`: the forms take no photos.
- **npm warning:** npm 11 may warn that `unrs-resolver` (from `eslint-config-next`) and `sharp` have install scripts not yet approved. It's harmless: lint and the build run fine.

## Standard on every site

These are part of every 3D Web Dev client website. They are restyled per site but never removed without Rich saying so:

- **The accessibility menu** (`_components/accessibility/`): Dark Theme, Remove Font Style, and Font Size (four steps), with Reset. **Built here** (`site-polish`), as the pilot of a new pattern for the scaffold (frontend_scaffold issue #38): each colour written once with `light-dark()`, every setting a `data-` attribute on `<html>`, all of them remembered and applied before the first paint. `docs/site.md` → Quirks → Accessibility menu and Dark theme.
- **The contact form through the CMS** (`docs/cms/contact.md`): **not yet**, on hold until Rich has spoken with the client (issue #112). Both forms still use EmailJS (Tech Stack Summary). Moving them means a `sendContactMessage` server action, a honeypot, the CMS's limits checked in the browser and on the server, and the quote form's service, breed and weight sent as `extras`; then EmailJS and its four `NEXT_PUBLIC_EMAILJS_*` vars are removed. The site owners' emails will then come from the CMS through Resend, formatted by it, rather than from the EmailJS templates. Rich tells the client about the move when that PR merges.

## Anti-Patterns to Avoid

**Never call the CMS outside `cmsFetch()`:**
`_lib/cmsFetch.js` is the only place the CMS API is called. It adds the API key, the cache tags and the hourly fallback, unwraps `{ data }` and throws on errors. A second fetch to the CMS anywhere else would drift from those rules.

**Never expose a key or secret:**
`HEADLESS_CMS_API_KEY`, `HEADLESS_CMS_WEBHOOK_SECRET` and `BUTTONDOWN_API_KEY` are server-only. Never prefix them with `NEXT_PUBLIC_`, never read them in a Client Component, never commit them, never log them or an Authorization header.

**Never read a `.env` file:**
Claude never opens, prints or searches `.env.local` or any other `.env*` file but `.env.example`. Rich fills in the real values; when a value matters, ask Rich, or read the name in `.env.example`.

**Never fetch CMS data from the browser:**
No `useEffect` or client-side hook that calls the CMS. `cmsFetch()` imports `server-only`, and only Server Components call the `getX()` functions. A browser fetch would expose the key and render the content after the page loads, which hurts SEO.

**Never send the contact form from the browser:**
The target is the scaffold's: the forms call a `sendContactMessage` server action, which sends through the CMS's contact route and never puts a key in the browser. **This site is not there yet:** its two forms (`QuoteForm.jsx`, `ContactForm.jsx`) still send through EmailJS from the browser (`_hooks/useEmailForm.js`), whose keys are public by design. Moving them is its own task (Progress → Next). Don't add a third EmailJS form, and don't add any other browser-side sender.

**A page must never quietly become dynamic:**
Fast static pages and SEO are why this site exists. Don't use `cookies()`, `headers()`, `searchParams`, `cache: "no-store"` or `dynamic = "force-dynamic"` on any page. After any change to one that renders CMS content, confirm in the `next build` output that the page is still ○ or ●, not ƒ.

**Never make a page a Client Component:**
Pages and layouts stay Server Components, so they can export `metadata` and call `getX()`. `"use client"` goes only on a small interactive island (the forms, the mobile menu, the scroll effects).

**Never render CMS text as HTML:**
A post paragraph's text is rendered through FormattedText (`docs/cms/posts.md`, Paragraph formatting), which builds `<b>`, `<i>` and `<a>` elements from its markup. All other CMS text is a plain React text node. Never use `dangerouslySetInnerHTML`.

**Never render an empty field:**
Optional CMS fields may be `null`. Skip them; never render "`null`" or an empty heading.

**Never hardcode CMS content:**
Content the CMS manages comes only from the CMS. No sample posts, fallback copy or placeholder content for it in the repo. With nothing to show, render nothing or the site's chosen empty message.

**Never add a redirect in front of the stored URL:**
The CMS calls the exact URL it has stored. A www ↔ bare-domain redirect drops the Authorization header and breaks revalidation. Domain redirects are set up in Vercel only after checking that the stored URL is the one the site is served on.

**The revalidate route does one thing:**
Check the secret, expire the cms tag, respond. No other work, no logging of the request.

**Never make aesthetic styling decisions:**
No CSS frameworks, no component libraries (Headless UI's Combobox in `DogBreedSelect` predates this rule and stays), no color, font or spacing choices. Styling is owned entirely by Rich. The agent's only layout job is basic structural formatting (flexbox only) to keep content readable. The required styles are functional: `white-space: pre-line` on post paragraphs, so line breaks show; `max-width: 100%; height: auto` on CMS images, so a large photo never overflows its container; and links in post paragraphs keep the browser's underline.

## Patterns and Preferences

**One shared CMS fetch, one function per resource:**
`cmsFetch(path, { tag, empty, notFound })` in `_lib/cmsFetch.js`, exactly as `docs/cms/client-website.md` → Fetching CMS data specs it: empty when `HEADLESS_CMS_API_URL` is unset (so the template and a new site build before they are wired up), the Bearer key, `next: { tags: ["cms", tag], revalidate: 3600 }`, the `notFound` value on a 404 when given, a throw on any other non-2xx, and the unwrapped data.

Each CMS resource gets its own function in `_lib/`, named `getX`, which calls `cmsFetch` with its path, its own tag and its empty value. This site has none yet: a `getX` is added only when the site uses that ability and an ability doc in `docs/cms/` specs it. Adding one is a new `getX` file, its rendering per its ability doc, its test, and an update to `docs/site.md`.

**Where CMS content renders is decided per client:**
On its own route or inside an existing page through a component in `_components/`. Either way it is a Server Component that calls `getX()`, and the page builds static. Record the choice in `docs/site.md`.

**`_hooks/` is for client-only UI:**
Hooks there handle browser interaction (a modal, a menu, scroll visibility) and never fetch CMS data.

**Server Components by default:**
Add `"use client"` only to a small interactive island. No Context or state library unless more than one component actually needs the value.

**Every image goes through `next/image`:**
CMS images use the `src`, `width`, `height` and `altText` the CMS sends (`alt={altText}`), styled `max-width: 100%; height: auto`. The site's own images live in `public/` or in its own Cloudinary folder (`docs/site.md`), and also carry real `width`, `height` and alt, plus `sizes` (how wide each is shown, `photoSizes()` in `_data/photos.js`), so a phone never downloads the desktop file (`docs/site.md` → Quirks → Performance).

**The site's own data:**
Data the site uses that isn't CMS content (a list of its own photos, for example) lives in `_data/`.

**Every page has metadata:**
Each page exports metadata with at least a title and description, since search is the reason the site is static. The root layout sets the home page's title and a template, so a page's `title` shows as "<title> | Good Boys Dog Grooming". Their wording is Rich's call, since it shows in the browser tab and in search.

**Saving notes:**
When Rich asks to save or remember something, write it into the most fitting project md file (`CLAUDE.md`, `docs/site.md` or `README.md`, never `docs/cms/`), not only into private memory, so it survives a context clear. In plan mode, where only the plan file can be edited, put the doc edit in the plan.

**In-line comments:**
Keep all code readable and explicit. Comments explain the logic in more abstract code, and every comment must be validated and true. Each file has a header comment explaining its purpose.

## Out of Scope (do not build)

- Anything that writes to the CMS: no admin pages or editing of CMS content. The site owner uses the CMS dashboard. Once moved off EmailJS, the contact and quote forms are the one thing that sends to the CMS: the message, which the CMS saves and emails to the site owners (`docs/cms/contact.md`).
- Any CMS endpoint not specced in `docs/cms/`.
- Login, user accounts, a database, or storing any visitor data.
- A page per post. The CMS sends `postId` (or `galleryId` for a gallery) in the revalidate body for when this is wanted later; it isn't built until Rich asks.

## Code Style

Formatting is Prettier with default settings (`.prettierrc`), run before every commit (`npm run format`), plus `npm run lint` clean.

- **File naming:** components in PascalCase.jsx (`ContactForm.jsx`), hooks in camelCase.js prefixed with use (`useModal.js`), CSS modules in snake_case (`contact_form.module.css`), everything else camelCase.js (`cmsFetch.js`).
- **File shape, top to bottom:** header comment → `"use client"` or `"use server"` if needed → imports (React, then Next, then third-party, then local, then styles) → module constants (`UPPER_SNAKE`) → helpers → the main export. Inside a component: hooks and state → derived values → handlers → JSX.
- **Exports:** components and pages use `export default function Name`. Hooks and lib functions are named exports (`export function useModal`, `export async function sendContactMessage`).
- **Functions:** function declarations for components, hooks and helpers. Arrows only inline (callbacks, `.map`).
- **Naming:** CMS fetchers are `getX`. Booleans read as questions (`isOpen`, `hasPosts`). Use the vocabulary of `docs/cms/` (post, body, paragraph, image, link, gallery), not synonyms.
- **Control flow:** early returns over nested if/else. No nested ternaries in JSX.
- **Quotes:** Prettier's defaults (double quotes). The `docs/cms/` snippets already use them, so a copied snippet doesn't change on `npm run format`.

## Code Review

A review is read-only. It produces findings; it never edits code. Fixes are their own task: plan in plan mode, Rich approves, build, verify, PR.

### Checklist

1. **Style is consistent** with Code Style above. If two files do the same thing two ways and neither is documented, raise it as a decision.
2. **No dead code:** unused imports, components, hooks, files, env vars, commented-out code.
3. **Explicit, then DRY:** extract on the third copy, or the second when the copies could drift.
4. **Comments are necessary and true**, and every file keeps an accurate header comment.
5. **Docs match code:** the architecture tree, `docs/site.md`, Progress, `README.md` and `.env.example` describe what is in the repo.
6. **The integration still matches `docs/cms/`:** run the "Done when" list of `client-website.md` and of each ability doc this site uses against the code.
7. **The Anti-Patterns still hold:** `cmsFetch` only, secrets server-only, no browser fetch or browser email, static pages, no HTML injection, no empty fields, no hardcoded content, no aesthetic styling.
8. **Every state renders:** for CMS content, nothing returned, optional fields empty, and each content case its ability doc lists; for the contact form, a field missing, a bad email, a send failure and a success; for the quote form, a missing service, breed or weight; on a light and a dark system, and with the accessibility menu's theme choice and largest text size.
9. **Tooling is clean:** `npm test`, `npm run lint`, `npm run format` (no diff) and `npm run build` pass, with every page static, and the PR's CI (cms and check, which runs lint, the Prettier check, the tests and the build) is green.

### Output

Findings as a list, most important first. Each has: file and line, checklist item, what's wrong, proposed fix, and type: **bug**, **cleanup** or **doc**. Anything that needs Rich's style or spec call is marked **decision**, with no fix proposed until Rich decides.

## Unit Tests

Vitest, node environment. `npm test` runs the suite once; `npm run test:watch` while working. A failing test blocks a commit the same as a failing build.

### What is tested

The boundaries, where a mistake breaks the site silently or leaks a secret:

- **`cmsFetch()`:** returns empty when `HEADLESS_CMS_API_URL` is unset, without calling fetch; sends `GET {url}{path}` with `Authorization: Bearer <key>`; passes `next: { tags: ["cms", tag], revalidate: 3600 }`; returns the unwrapped data; returns the `notFound` value on a `404` when one is given, and throws on a `404` when none is; throws on a non-2xx response (`401`, `429`, `500`).
- **Each `getX()`:** one test of its wiring: the path, its tag and its empty value. (None yet: no ability is shown.)
- **The accessibility menu's storage** (`_lib/accessSettings.js`): `readSavedSettings` returns the defaults for nothing saved, malformed JSON, invalid or missing settings, and a browser that blocks storage (even reading `localStorage` throws there); `saveSettings` and `clearSettings` never throw when it is blocked.
- **The revalidate route:** `401` with the documented body for a missing header, a wrong secret, and an unset `HEADLESS_CMS_WEBHOOK_SECRET`; `200` and the cms tag expired for the right secret. For the unset-secret case, send a full `Bearer <secret>`, not `"Bearer "` with nothing after it: header values are trimmed, so it arrives as `"Bearer"` and fails on length alone, and the test would pass even with the guard deleted.
- **`sendContactMessage()`**, once the forms move to the CMS: as `docs/cms/contact.md` → Done when and the scaffold's tests say.
- **A bug that was fixed:** write the failing test first, then fix the code, so it can't come back.

Don't write a test for: static markup, styling, metadata, a constant, or Next.js behaviour itself. Rendering is checked by hand (see Manual testing).

### The pattern every test follows

- **Location and naming:** the test sits next to the file it tests (`cmsFetch.test.js`, `route.test.js`). Shared support lives in `src/test/`. One describe per unit; each it reads as a behaviour sentence: `it("throws when the CMS returns 401")`.
- **Arrange → Act → Assert,** separated by a blank line. One behaviour per test.
- **Test behaviour, not implementation:** assert on what was sent (URL, headers, body, next options) and what came back, or on the route's response, never on internals.
- **Mock only the edges:**
  - The network, through `mockFetch` in `src/test/helpers.js`, which replaces the global fetch. No test calls the real CMS or EmailJS.
  - `revalidateTag` from `next/cache` (`vi.mock`), to assert which tag was expired.
  - `server-only`, stubbed in `src/test/setup.js`, because it throws outside a Next.js server build.
  - Env vars with `vi.stubEnv`, never real values. A real key or secret never appears in a test.
  - Nothing else in our own code is mocked.
- **Responses come from the contract:** CMS mock bodies use the shapes and messages in `docs/cms/`, copied word for word.
- **Independent:** mocks and stubbed env vars reset after each test (`vitest.config.mjs`). Tests pass in any order and alone.
- **No snapshots.**
- **Same rules as the rest of the code:** Code Style and Code Review apply to test files too.

### Manual testing

Rendering and the live loop are tested by hand, as the Testing sections of `docs/cms/client-website.md` and each ability doc describe: local rendering against the production CMS (`HEADLESS_CMS_API_URL=https://api.3dwebdev.com` in `.env.local`: the site owner creates content in the production portal, so that is where it is fetched and styled from; a local CMS is only the CMS operator's own connection test), a static `next build`, and a wrong-secret `401` on the deployed route. The CMS operator then runs the webhook and live-update tests from the backend repo. Before the CMS is wired up, the site still builds and renders with no CMS content, since `cmsFetch()` returns empty while `HEADLESS_CMS_API_URL` is unset.

The quote form and the contact form are checked in the browser on every change to them: a real message arrives. Since local runs use the production CMS, a test send reaches the real site owners: agree each one with Rich first.

Content created in the CMS for testing belongs to the CMS database. List everything a test created so Rich can have the backend session delete it.

## Workflow Checklist

- Branch from an up-to-date main
- Check the relevant spec (`docs/cms/client-website.md` plus the ability's doc for anything touching CMS content, and `docs/site.md`)
- Create a plan in plan mode (EnterPlanMode / ExitPlanMode), never as a chat message
- On approval, build
- Checks after building:
  - Self-review the diff against Code Review → Checklist
  - `npm test` green; new or changed boundary code has tests per Unit Tests
  - `npm run lint`, `npm run format` and `npm run build` are clean, and every page builds as static
  - Every CMS call goes through `cmsFetch()`
  - No secret is `NEXT_PUBLIC_`, committed, logged or read in a Client Component
  - No aesthetic styling added
  - Verified in the browser (`npm run dev`, then `next start` after a build), light and dark, at desktop and mobile widths: this site is live, so a change that isn't meant to change the look is compared against production
  - Test content listed for deletion
- Only commit once the code is reviewed and approved and every check is green
- Commit, push and open a PR; the PR's CI (cms and check) must be green, then Rich merges it on GitHub

When Rich says to commit, first update Progress below to describe the state after the PR merges, on the same branch. After a merge Rich runs `/clear`, so the next task starts from this file and `docs/` alone. Anything worth keeping must be written here first.

## Progress

`refactor` branch (this site's move to the template, before any CMS content):

- Next 16.1.1 → 16.5.3 (16.1.1 had critical advisories) with React 19.3.1, both pinned. `npm audit` is clean.
- The template's tooling: flat ESLint config (`npm run lint` had been broken since Next 16 removed `next lint`), Prettier (the whole repo formatted once), Vitest, `server-only`, `client-kit`'s CI and `docs/cms/`.
- The template's layout: underscore folders, one CSS module per page or component in `_styling/`, header comments, named exports for hooks. Every page is a Server Component: their scroll effects and buttons moved into small client components (`RevealImage`, `RevealSection`, `FaqCard`, `QuoteButton`, `ContactForm`).
- CMS placeholders: `cmsFetch()` and `/api/revalidate`, with their tests. No `getX()` yet.
- Bugs fixed: the quote form refused to send while the optional Additional information was empty, and showed no message (it now sends); `useVisibility` could leave its observer connected; `<body>` had the class `undefined undefined` (the fonts had no `variable`); `next/image` would optimize any Cloudinary image from anyone's account; the hamburger and the success modal's close icon couldn't be used by keyboard; form labels weren't tied to their fields, and screen readers read field names such as "owner_name"; the quote form's heading was a second `h1` on the home page.
- Dead code removed: the commented-out intake form and service menu, the unused `serviceMenu` and `serviceMenuTwo` data, unused state in `ScrollToContent`, unused CSS classes, rules and variables, and repeated or overridden declarations. The brand colors are now variables everywhere (`--gbRed`, `--gbBlue`, `--gbCream`, `--gbDarkCard` and the others in `globals.css`).
- Checked against production: full-page screenshots of every page at 390, 1024, 1440 and 1920px, light and dark, plus the mobile menu, both forms' errors, the breed picker and the success modal, all pixel-identical to `main` except the contact form's email error, which now reads "Please enter a valid email address".

`markup-fixes` branch:

- The ten links styled as buttons wrapped a `<button>` (invalid HTML, two tab stops each). The text is now a `span.gbButton`, styled like `button` in `globals.css`, pixel-identical to production, hover included.
- Per-page titles and descriptions on `/services`, `/faq`, `/about`, `/staff` and `/contact_us`, through a title template in `layout.js`. The home page's title and description are unchanged.
- The CMS media folder is filled in (`goodboysdoggrooming`).
- Onboarding path B step 4 is finished (`docs/site.md` → Onboarding status): the repo moved to `rmarafioti/good_boys_website`, and the production URL (`https://www.gbgrooming.com`) and the Vercel project (`good-boys-website`, team `rmarafiotis-projects`) are recorded, so no marker is left to fill.

`site-polish` branch (the restyle, the audit fixes, the scaffold image components and the accessibility menu; the forms moved to their own task):

- One spacing system on every page (`docs/site.md` → Quirks → Spacing): side margins 4rem / 1rem, heading → content 1rem / 0.5rem, between sections 8rem / 4rem, with content in a centered 1600px column on wide screens. Two-column rows sit at the page margins, the footer and the mobile navbar use the same margins, and the footer switches to mobile at 1300px. The look changes on purpose; Rich reviews it against production.
- One type scale (`--titleText`, `--sectionHeading`, `--bodyText`) and one button size (260px; the forms' Send buttons keep their full width), hover effects only on devices with a mouse, the CTA buttons inside the hero on the home page and Services, and the home page's photos and copy columns reworked with Rich.
- The navbar is fixed, with a soft shadow (and a bottom border in the light theme), and the logo at the left. On desktop it rolls up once the page is scrolled past 15% of the window, with a smaller Book here button; the phone bar keeps one size, and its menu's links are left-aligned (`docs/site.md` → Quirks → Fixed navbar). A dark-mode bug that pushed the phone logo toward the middle is fixed. The floating next-section arrow (`ScrollToContent`) is gone.
- One markup pattern on every page (`docs/site.md` → Quirks → Page markup): sections straight in `main`, one `h1` per page (the Services and Contact Us banner titles had been paragraphs, and Contact Us's section heading had been its `h1`), `h2` section headings, `h3` card titles. Checked element by element: nothing moved.
- Further layout passes with Rich: the photo banners meet the navbar on desktop and stop growing at 810px, cropping from the top; every phone photo sits inside the page margins with rounded corners; page titles share the home hero's line spacing; About is two rows of copy beside its photo; the Services promo cards and the FAQ answers follow the type scale and spacing; the Contact Us map and hours keep 4rem apart.
- The phone menu slides down from under the bar (as legacyTattoo's does; at once with reduced motion). The footer ends with "© year Good Boys Dog Grooming. Website by 3D Web Dev.", the link opening in a new tab. Its old social icons and page links, invisible in the light theme since the client's restyle, are removed.
- Audit fixes (a read-only audit of `src/`, then Rich's decisions), checked element by element against the approved restyle: nothing moved apart from the changes listed here.
  - Bugs: the hidden phone logo and hamburger were tab stops on desktop; the phone menu didn't close on a link to the current page, on Escape or on a tap outside; the breed list sat above the navbar; the Services cards had a fixed height their text could spill out of; the Staff names kept their desktop size on phones; the footer year was the build's.
  - Accessibility: the hamburger is a `<button>`; the phone menu is a list inside its `nav`, and both navs are labeled; Staff names and FAQ questions are `h2` (the questions keep their 20px size); every photo has a descriptive alt; reduced motion turns off every fade, slide and smooth scroll (`globals.css`); the logo's focus ring is no longer clipped; Get A Custom Quote moves focus to the form's heading; every new-tab link has `rel="noopener"` (the 3D Web Dev credit too, so 3dwebdev.com's analytics still see the referral), and Yelp is `https`.
  - One design system: `PhotoBanner`, `BookingButtons` and one `NAV_LINKS` list; in `globals.css` the pages' shared text styles on `main`, `.roundedPhoto`, `.blueOnPhones`, `--subheaderText`, `--cardShadow` and the merged `--darkModeGray`; the footer's buttons are `span.gbButton`.
  - Visible on purpose: phone subheaders are 24px (like the banners'); Staff names are 32px and the cards 64px apart on phones; the Services banner is slightly darkened (`contrast(85%)`; Contact Us keeps 60%); the phone menu says FAQ, like the desktop bar and footer; the footer buttons have the other buttons' hover.
  - The scaffold's image components, which the move to the template had missed: `ResponsiveThemeImage` for the navbar logos (ready for the accessibility menu's theme switch) and `ResponsiveImage` for the home hero, the FAQ photo and the two banners, so each page downloads one of its desktop and phone photos instead of both. Each source now has `sizes`: phones load a 1080px file in place of a 3840px one. The phone source carries its own width and height, so the page no longer jumps about 270px on phones when the photo loads. Nothing moved, except that the desktop FAQ questions start 6px higher: the old photo was an inline image with a 6px line gap under it.
  - Not changed: cream on the brand red is 3.7:1, below WCAG's 4.5:1 for small text, but brand colours need the client's sign-off. The forms' accessibility (the success modal's focus, error announcements) and their shared CSS are part of the move to the CMS.
- Every dark rule is written once, as `light-dark()`, with `color-scheme` on `:root` (`docs/site.md` → Quirks → Dark theme): no dark blocks are left. The two fonts are variables (`--displayFont`, `--bodyFont`), and every font size inside `main` scales with `--textScale`. Both steps were checked by screenshots of every page, light and dark: nothing moved. Two changes on purpose: the footer buttons' same-colour dark border is gone (the dark Contact Us button is 62px tall like the rest), and the dark footer Book Now's text is cream again (the audit had turned it blue).
- The accessibility menu (`docs/site.md` → Quirks → Accessibility menu): Dark Theme, Remove Font Style, Font Size (four steps) and Reset, remembered in the visitor's browser and applied before the first paint by `public/applyAccessSettings.js` (no `dangerouslySetInnerHTML`). Font size and font apply to the page content only. On desktop the icon sits at the right edge under the navbar and follows it up when it rolls up; on phones it sits in the navbar left of the hamburger, like legacy_tattoo's. The menu slides in from the right edge. Its look was decided with Rich. On phones a page title is capped at `15vw` and long words break, so nothing overflows at the largest size.
- Lighthouse (production build, every page, mobile and desktop): accessibility 96 to 97, best practices 100, SEO 100. The only failure is the contrast above (the footer's Book Now; in the dark theme every red button), left as is by Rich's decision.

`performance` branch:

- Lighthouse mobile performance from 76–85 (77 on the live home page) to 92–97 on every page; desktop 94–98 (`docs/site.md` → Quirks → Performance). The page-load fade on every page's content, navbar and footer is gone (Rich's decision: it cost about 15 points). The fonts are the same brand fonts as trimmed WOFF2 files (163KB → 60KB), checked element by element on every page: nothing moved. Every image has `sizes` (`photoSizes()` in `_data/photos.js`, and on the logos through `ResponsiveThemeImage`'s new `sizes` prop, for the scaffold too), and only Staff's first photo is `priority`. Google Analytics loads when the page is idle.
- On the home page, the navbar logo scrolls back to the top.
- Onboarding step 0 is done: `gh` opens pull requests here.

Next, each its own task:

1. **Finish onboarding to `client-kit`** (`docs/site.md` → Onboarding status, steps 5 and 6). Rich sets up the repo's auto-merge, head-branch deletion and `main` ruleset (requiring `cms` and `check`), plus the Vercel Ignored Build Step and the `HEADLESS_CMS_*` env vars. Then the backend session sets `autoMerge: true`.
2. **The static image folder:** the client's folder in `do4shdwcc`, which Rich is asking the client for, to narrow its remotePattern.
3. **Forms through the CMS** (Standard on every site, issue #112): both forms onto the contact route (Resend). On hold until Rich has spoken with the client, since the owners' emails change; Rich tells the client on merge.
4. **Abilities**, once the site owner creates content in the portal and Rich decides where it goes: build its `getX()`, rendering and tests from its doc in `docs/cms/`, and record it in `docs/site.md`.
5. **Back to the scaffold** (frontend_scaffold issue #38, with every decision recorded there): the accessibility menu's pattern from this site (`light-dark()`, the `data-` settings, `public/applyAccessSettings.js`, `useAccessSettings`, the slide-in) and `ResponsiveImage`'s changes (the `mobileQuery` option, and the mobile source's `sizes`, width and height). Then the backend session writes it into client-kit's docs for every client.
6. **Decisions for Rich:** the unused files in `public/`, and the brand red's contrast with the client, if it comes up (a button red of `#b45236` would pass with cream).

## Plan Authoring

When in plan mode, write the plan to be legible cold, understandable by someone who never saw the conversation that produced it. State what's being built, which files will be touched, and why this approach was chosen. Spell out what "same pattern as before" or "as discussed" means instead of writing it.

## Delegating to Subagents

Use subagents for research, exploration and investigation for a plan, and for completing smaller tasks.
