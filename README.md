# ls.web — leaguesphere.eu

Marketing site for **LeagueSphere**, the matchday and competition layer for flag
football. Live at <https://leaguesphere.eu> (DE at `/`, EN at `/en/`, NL at `/nl/`).

The product itself is at <https://leaguesphere.app>; this repository is only the
public marketing site.

## What this site is

- A static Astro build served by nginx in a small container.
- Managed first: LeagueSphere hosts the platform for leagues on EU servers at
  Hetzner, with no data outside the EU.
- Open source is the proof and the exit option: AGPL-3.0, self-hostable.
- No analytics, no cookie banner, no third-party requests. Fonts and images are
  self-hosted, because the site makes an EU-only data claim.

## Development

```sh
npm ci
npm run dev        # local dev server
npm run build      # static build into dist/
npm run preview    # preview the build
npm run test       # unit tests
npx astro check    # type/diagnostic check
```

## Deploy

CI builds and publishes `bumblecode/ls.web` on `master`; the site is deployed by
`servyy-container`. See `AGENTS.md` and `docs/website-plan.md`.

## Contact form

The `/start/` form posts to `/api/contact`; a small Node sidecar (`form/`)
sends it through Gmail SMTP to `leaguesphere@bumbleflies.de`. The site image and
the form image are built separately (`bumblecode/ls.web` and
`bumblecode/ls.web-form`).

## Releases

Conventional commits on `master` drive **release-please**. It opens a release PR
(`chore(master): release X.Y.Z`), auto-merges it when checks are green, and tags
`ls.web-vX.Y.Z`. The tag triggers the same build/publish workflow and pushes
`bumblecode/ls.web:ls.web-vX.Y.Z`; `latest` continues to follow `master`.

## Licence

The **source code** is MIT (see `LICENSE`). Site copy, images and marks are not
covered by that licence; see the preamble in `LICENSE`.
