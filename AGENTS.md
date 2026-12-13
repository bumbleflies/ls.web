# AGENTS.md — ls.web

Static marketing site for LeagueSphere. Astro, TypeScript, nginx, one container.

## Read first

- `docs/website-plan.md` — copy, page list, claim rules, acceptance criteria.
- `docs/claims.md` — what may and may not be claimed publicly.
- `design-reference/` — the concept mock (visual system only) and photo
  provenance. Where the mock and `docs/website-plan.md` differ, the plan wins.

## Commands

```sh
npm ci
npm run dev
npm run build
npm run test
npx astro check
```

## Rules

- **Managed-first copy.** The hero and the page order lead with "we host it for
  you" (Hetzner, EU); open source follows the CTA.
- **No third-party requests.** No Google Fonts, no Wikimedia hotlinks, no
  analytics, no embeds. Self-host every font and image.
- **No-JS content.** Every section and all copy must be visible without
  JavaScript; JS only enhances the menu, language switch and reveals.
- **No invented claims.** Customer quotes, league counts, logos and numbers are
  out unless they are in `docs/claims.md` as publishable.
- **Legal pages are drafts.** Do not present them as reviewed; the owner reviews
  them before launch.
- Do not touch the LeagueSphere app repo or `servyy-container` from here.
- The form sidecar must never log submitted bodies; it sends and discards.

## Structure

```
form/               contact-form sidecar (Node, Gmail SMTP)
src/                Astro source (pages, components, layouts, i18n)
public/             static assets, fonts, images, robots/llms/facts
design-reference/   concept mock and photo provenance (not shipped)
docs/               website plan and claim ledger
tests/              Vitest smoke and i18n parity tests
```

## Deployment

Branch `master`; PRs required. CI builds and pushes `bumblecode/ls.web`; the
runtime is nginx serving `dist/` with `/health`. The container is deployed from
`servyy-container` under the service directory `leaguesphere-web`.

## Releases

Conventional commits on `master` drive release-please:
`.github/workflows/release-please.yml`, `release-please-config.json`,
`.release-please-manifest.json`. It opens and auto-merges a release PR, then
tags `ls.web-vX.Y.Z`. The tag runs the normal CI and publishes the versioned
image tag. Do not tag releases by hand.
