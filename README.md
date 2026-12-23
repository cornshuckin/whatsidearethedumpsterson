# whatsidearethedumpsterson

Which end of Carter County, KY has the dumpsters this week: **EAST** (Grayson) or **WEST** (Olive Hill).

**Live at [whatsidearethedumpsterson.com](https://whatsidearethedumpsterson.com).**

The side alternates every week, so the page works it out from one known week (see [ADR 0001](docs/adr/0001-compute-the-side-from-an-anchor-week.md)). Words are defined in [GLOSSARY.md](GLOSSARY.md); the v1 spec is [#1](https://github.com/cornshuckin/whatsidearethedumpsterson/issues/1).

## Run it

Needs [asdf](https://asdf-vm.com) for Node (version in `.tool-versions`) and Corepack for Yarn 4:

```sh
asdf install
npm install -g corepack@latest && corepack enable && asdf reshim nodejs
yarn install
yarn playwright install chromium
```

| Command | What it does |
|---|---|
| `yarn dev` | Serves the page locally with hot reload |
| `yarn lint` | ESLint, including alphabetical ordering |
| `yarn typecheck` | `tsc --noEmit` |
| `yarn test` | Unit tests (Vitest, `tests/unit`) |
| `yarn feature` | Builds, serves and checks the page in desktop and phone Chrome (Playwright, `tests/feature`) |
| `yarn e2e` | Checks the live radio site's notice against this week's side (Playwright, `tests/e2e`; CI runs it Monday to Wednesday mornings, and opens a PR to move the anchor if the radio names the other side) |
| `yarn build` | Writes the static site to `dist/` |
| `yarn art` | Renders the PNGs in `public/` (the link-preview card and the home-screen icon) from `utils/` and the trash can in `public/favicon.svg` |

TypeScript is held at 6.0, the newest version the installed typescript-eslint supports. `.github/dependabot.yml` lets through only TypeScript's patch updates; remove that rule once typescript-eslint supports a newer TypeScript.

Merging to `main` deploys the site to AWS from GitHub Actions through OIDC, with no stored keys. The deploy reads the repository variables `CLOUDFRONT_DISTRIBUTION_ID` and `SITE_BUCKET`, and the role ARN from the repository secret `AWS_DEPLOY_ROLE_ARN`. The ARN isn't a credential; keeping it a secret masks the account ID in public logs. Every action is pinned to a commit, and Dependabot proposes updates weekly. The infrastructure is managed outside this repo.
