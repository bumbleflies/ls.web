# 2026-12-13 — Mock alignment

## Problem

The owner compared the live home page with the design mock (DocStash s3ootk) and
the logo sheet (DocStash ltmwvd) section by section and recorded a decision for
each. Visual diff with the decisions:
https://claude.ai/artifact/J5BSFt7zd29aev78zbxxpE

## Decisions applied

| Section | Decision | Change |
|---|---|---|
| Logo | Logo sheet | `public/logo-ball-swoosh.svg` = `design-reference/logo-ball-swoosh.svg`; wordmark two-tone (#16294B / #FF8A00, light: #F3EEE2 / #FF8A00); footer mark on a paper chip |
| Header label | Bug fix | `aria-label` rendered `{copy.common.home}` literally |
| Hero | Live, accent widened | `home.hero.accent` = “aufs Feld.” / “on the field.” / “op het veld.”, no wrap |
| Der Spieltag | Mock | five timed steps with role, outcome line, widget card |
| Photo band | Mock quote, live photo | `home.band` |
| Open source | Live + three cards | `home.openSource.cards` |
| League reference | Mock | new `home.reference` section after hosting |
| All other sections | Keep live | — |

Mock lines that `docs/claims.md` excludes or does not list were reworded (offline
use, no double entry, Swiss system, jersey numbers, last-season carry-over,
match-format chips, “least privilege”). `tests/claims.test.ts` guards them.

## Files

`public/logo-*.svg`, `src/components/{SiteHeader,HomePage}.astro`,
`src/i18n/{de,en,nl}.json`, `src/styles/global.css`, `tests/{brand,claims,site-smoke}.test.ts`,
`docs/website-plan.md`, plan in `docs/superpowers/plans/2026-12-13-mock-alignment.md`.

## Verification

```sh
npm run test        # 14 tests
npx astro check     # 0 errors
npm run build
```

Playwright screenshots of `/`, `/en/`, `/nl/` at 1280 and 390 px and with JS
disabled: no horizontal overflow, all new sections visible without JS.

## Open points

- Owner sign-off on the reworded mock lines (see the plan's copy table).
- Signed off by the owner on 2026-12-13 and added to `docs/claims.md`: the DFFL
  reference section, “Die Tabelle rechnet sich selbst.”, “Sichtbar, bevor der
  Bus fährt.”, Gameday Designer templates, and the Hetzner AVV.
- Removed after review: “mit Rückgängig” (undo) and “ohne Reload” — not in the
  ledger; `tests/claims.test.ts` now guards both.
- EN/NL open-source card 2 uses “AVV”, matching the hosting section.
