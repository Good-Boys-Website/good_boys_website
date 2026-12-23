# Good Boys Dog Grooming

The website of Good Boys Dog Grooming, a dog grooming salon in Chicago: a static Next.js site, built by 3D Web Dev and wired to the 3D Web Dev Headless CMS.

## Local setup

Requires Node 24.

```sh
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

The site builds and renders with an empty `.env.local`: with `HEADLESS_CMS_API_URL` unset, CMS content is simply empty. The `HEADLESS_CMS_*` variables are server-only; the `NEXT_PUBLIC_EMAILJS_*` ones are EmailJS's public keys, used by the two forms (`.env.example` lists them all).

## Scripts

| Script                            | What it does                      |
| --------------------------------- | --------------------------------- |
| `npm run dev`                     | Development server                |
| `npm run build` / `npm start`     | Production build, and serve it    |
| `npm test` / `npm run test:watch` | Unit tests (Vitest)               |
| `npm run lint`                    | ESLint                            |
| `npm run format`                  | Prettier, run before every commit |

CI (`.github/workflows/ci.yml`) runs lint, the Prettier check, the tests and the build, and checks that `docs/cms/` matches client-kit.

## Docs

- `CLAUDE.md`: architecture, conventions, testing, the review checklist and progress.
- `docs/cms/`: how the site talks to the CMS. Synced from client-kit; never edited here.
- `docs/site.md`: this site's details, the abilities it uses, its onboarding status and its quirks.
