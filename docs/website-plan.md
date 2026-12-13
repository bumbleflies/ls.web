# leaguesphere.eu — website plan

**Status:** build-ready. This file is the authoritative brief; where the concept
mock (`design-reference/mock.html`) differs, **this document wins**. The mock
defines only the visual system.

**Goal:** a real DE/EN/NL marketing site at `https://leaguesphere.eu` that turns
a league's matchday problem into a qualified conversation.

**Product:** LeagueSphere is the matchday and competition layer for flag football
— competition, matchday and publishing. It is not a club-admin suite.

---

## 1. Positioning and hierarchy

The site sells a **managed platform**, with open source as the trust and exit
proof.

1. **We run it for you.** Managed, EU servers at Hetzner, no data outside the EU.
2. **The matchday, end to end.** Competition, passcheck, scorecard, live data.
3. **Open code, your data, exit option.** AGPL-3.0, self-hostable, exportable.

Do not lead with AGPL, and do not present self-hosting as an equal offer. It is a
text link below the pricing table.

### Audiences

| Audience | Job to be done | What the site proves |
|---|---|---|
| League / federation | Run a reliable competition and make it visible | Schedules, tables, roles per league, pilot without rip-and-replace, AllUnited/DWF coexistence |
| Club / team manager | Get the roster eligible and stop chasing paperwork | Passcheck, transfers, widget for the club site |
| Official / scorekeeper | Score at the field and get credit | Scorecard, licence checks, assignments, stats |
| Fan / media | Find the game and follow it | Liveticker without an account, share links, widget, API |
| Procurement / IT | Reduce risk and own the data | EU hosting, AVV, export, open source, security review |

---

## 2. Languages and URLs

- **German is the source.** DE at `/`; EN at `/en/`; NL at `/nl/`.
- `x-default` points to EN (or an explicit language-selection page), never
  silently to the German root.
- No IP redirects. Language switch preserves the current page.
- EN and NL are transcreations written for their market, not literal translations.

### Pages (MVP)

| URL | Page |
|---|---|
| `/`, `/en/`, `/nl/` | Home |
| `/[lang]/for-leagues/` | Leagues and federations |
| `/[lang]/for-clubs/` | Clubs and teams |
| `/[lang]/pilot/` | Flag-first pilot, alongside existing systems |
| `/[lang]/live/` | Live ticker, widget, API |
| `/[lang]/open-source/` | AGPL, self-hosting, data export |
| `/[lang]/hosting/` | Hosting and the pricing model (nav label: Preise / Pricing / Prijzen) |
| `/[lang]/security/` | Hetzner/EU, AVV, no additional subprocessors, EU backups, beta status |
| `/[lang]/contact/` | “Liga starten” + contact |
| `/404.html` | Not found |

### Legal slugs

- DE: `/impressum/`, `/datenschutz/`
- EN: `/en/imprint/`, `/en/privacy/`
- NL: `/nl/colofon/`, `/nl/privacy/`

The footer and the CTA privacy line use these, never `#contact`.

### Contact

`leaguesphere@bumbleflies.de` is the CTA destination. The primary path is the
`/[lang]/start/` form (organisation, role, country, teams, current tools, email,
message, consent). It posts to `/api/contact`, which sends through Gmail SMTP to
the group inbox; a prefilled `mailto:` link is the fallback. The form carries a
privacy line and a honeypot; no third-party script or captcha.

---

## 3. Home page order

> Hero → proof → moments → roles → live → before/after → **managed hosting /
> trust** → league reference → pricing → FAQ → **CTA “Startet eure Liga.”** →
> **open source** → footer.

The managed-hosting block sits **before** pricing. The league reference (“Mit
Liga-Admins gebaut.”, DFFL · DFFL2 · Jugend U13 & U15) follows it. The
open-source block sits **after** the CTA, with three cards: AGPL-3.0,
EU-Hosting & AVV, Offene API.

### Hero

Headline (keep exactly):

> **Der Spieltag gehört aufs Feld.**
> The matchday belongs on the field.
> De wedstrijddag hoort op het veld.

Subhead:

> **DE:** Wir hosten die Plattform. Ihr kümmert euch ums Spiel. Auf EU-Servern
> bei Hetzner — keine Daten außerhalb der EU.
> **EN:** We host the platform. You focus on the game. On EU servers at Hetzner
> — no data outside the EU.
> **NL:** Wij hosten het platform. Jullie richten je op het spel. Op EU-servers
> bij Hetzner — geen data buiten de EU.

Proof strip: **DFFL · Live · EU-Hosting**. Do not use AGPL in the hero.

“Weniger Verwaltung. Mehr Football.” is a secondary campaign line, not the H1.

### Managed hosting block (before pricing)

> **Wir hosten. In der EU. Bei Hetzner.**
> Ihr müsst keinen Server betreiben. Wir übernehmen Hosting, Updates, Backups
> und Monitoring. Eure Daten bleiben in der EU.
>
> EU-Server bei Hetzner · AVV & Datenexport · Updates, Backups, Monitoring
> Keine Weitergabe an Dritte. Keine zusätzlichen Subunternehmer.

Hetzner is the hosting processor and is named. “No additional subprocessors”
means no one beyond Hetzner processes tenant data.

### Pricing (model only, no numbers)

Primary card: **Liga-Paket**

- **pro Team / Saison** + **Spieltag pro Team**
- “Wir hosten, betreiben und aktualisieren. Ihr spielt.”
- Button: **“Liga starten.”**

Federation/pilot card: **“Pilot besprechen”** — on request.

No prices, no “€0” as a headline. Below the table, a text link:

> Lieber selbst hosten? AGPL-3.0, kostenlos.

### CTA

> **Startet eure Liga.**
> `/[lang]/start/` form (Liga/Verband, Rolle, Land, Anzahl Teams, aktuelle Tools,
> E-Mail, Nachricht, Einwilligung); `mailto:` fallback.
> Button: **“Liga starten.”**
> Note: “Wir melden uns mit einem konkreten Startplan — in der Regel innerhalb
> von zwei Werktagen.”

Secondary link: **“20-Minuten-Gespräch”** for anyone who wants to talk first.
Header CTA and hero primary button also read **“Liga starten.”** Remove
“Angebot anfragen” from the primary managed path.

### Open-source section (after the CTA)

> **Euer Code. Eure Daten. Unser Betrieb.**
> Wir hosten LeagueSphere in der EU bei Hetzner. Der Code ist AGPL-3.0, die
> Daten bleiben eure. Wenn ihr wollt, könnt ihr jederzeit selbst übernehmen.

---

## 4. Copy rules

- **No counting slogans.** No “Ein Spieltag. Fünf Momente.”, “Vier Rollen. Ein
  Spieltag.”, “Eine Plattform. Vier Perspektiven.”, “1 Eingabe, vier Ausgaben.”
  Proof stats use names (DFFL, DFFL2, Jugend U13 & U15), not counts.
- **German terms:** AVV (not DPA), Einkauf (not Procurement), Spielleitung (not
  Staff), Einbettung (not Embed), Umfang (not Scope). No “Lock-in”.
- **No “all-in-one”**, no “fully offline”, no “zero double entry”.
- The widget is an **iframe** from the generator (`/share/widget/?t=…`), not a
  `<script>` tag. Show the snippet the generator actually produces.
- The CTA goes to `/[lang]/start/`; the form carries a privacy line and a
  `mailto:` fallback.
- DFFL / DFFL2 and real team codes may be named; the league data is public.
- Roles per league (RBAC) is stated as a capability, without a “next step”
  caveat — but copy must not contradict itself across sections.
- Soft commitments are aims: “we aim for 8–12 weeks”, “we usually reply within
  two working days”.

### Photos

The site uses two photographs by **Chris Kämpfe** (co-founder), used with
permission from the "About Flag Football" album (German national team and
Augsburg Raptors), cropped to 1600 × 960:

- hero: Flickr `8036227848` ("Receiver")
- quote band: Flickr `8036246530` ("Blitz")
- credit: “Foto: Chris Kämpfe · mit freundlicher Genehmigung”.

The photographer's permission covers copyright. **KUG §22** player personality
rights for advertising remain a gate: confirm with the teams, or treat the use
as editorial. The earlier U.S. Air Force images and the DoD issue are gone.

---

## 5. Claims

See `docs/claims.md` for the ledger. Summary:

**Publish now:** matchday/competition/publishing layer, Gameday Designer,
Passcheck, Scorecard v2 (beta), Liveticker, tables, officials, widget, public
snapshot API, AGPL-3.0, self-hostable, managed hosting on Hetzner in the EU, no
data outside the EU, no additional subprocessors, EU backups, contact mailbox in
the EU.

**Do not invent:** customer quotes, league counts, logos, “zero double entry”,
“fully offline”, “all-in-one”, prices.

**Needs sign-off before it becomes a hard fact:** AVV wording, backup retention,
support window, export workflow, AllUnited/DWF coexistence details, automatic
propagation timing, NL app-localisation dates, any league count.

---

## 6. Design system

Port the mock's visual language; do not replace it with a generic SaaS template.

- Paper/forest/lime/orange palette, type scale, scoreboard / passcheck / bracket
  artifacts, field-line background, stamp.
- Fonts: **Archivo, Instrument Serif, IBM Plex Mono, Inter** — self-hosted
  `woff2` in `public/fonts/` from the first build. No Google Fonts.
- Images self-hosted in `public/images/`; no hotlinks, no duotone.
- The mock's copy predates the managed-first hierarchy, so reuse its components
  and tokens, not its section copy or order.

---

## 7. Tech

- Astro static site, `output: "static"`, `outDir: "dist"`.
- TypeScript strict; Vitest smoke + i18n parity tests.
- No client framework unless a page needs it; progressive enhancement only.
- `Dockerfile`: `node:26-slim` builder (Astro 7 needs glibc) → `nginx:alpine`;
  copy `dist/`; `/health`; `EXPOSE 80`.
- `nginx.conf`: gzip, `try_files $uri $uri/ =404`, 404 page, cache headers for
  `/_astro/` and images, `www` → apex redirect, security headers.
- CI: the bumbleflies static-site workflow set (build, test, image health check,
  publish). `IMAGE_NAME=bumblecode/ls.web`, tag prefix `ls.web-v`. Use
  `secrets: inherit`; `DOCKER_TOKEN` is org-level.
- Gates: `npm ci`, `npm run test`, `npx astro check`, `npm run build`, Docker
  build + healthcheck smoke test; publish only on `master`/release tag.
- Branch `master`; PR required.

---

## 8. SEO, accessibility, agent discovery

- `hreflang` pairs, canonical URLs, localized sitemap, `robots.txt`.
- Open Graph/Twitter images per locale (1200×630).
- JSON-LD: `Organization` and `SoftwareApplication`.
- `llms.txt`, `llms-full.txt`, `facts.json`, `agents.md`,
  `.well-known/security.txt`.
- Semantic headings, skip link, visible focus, 44px targets, no colour-only
  status, reduced-motion support, text expansion tested at 360px.
- **No JavaScript required for content.** JS only enhances language switch, menu
  and reveals.
- **No third-party requests** for fonts, images, analytics or embeds.
- Target Lighthouse: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95 on the home
  page and one inner page; axe clean.

---

## 9. Acceptance criteria

- `https://leaguesphere.eu` and `https://www.leaguesphere.eu` serve the site with
  valid TLS; `www` redirects to apex.
- DE at `/`, EN at `/en/`, NL at `/nl/`; language switch; correct `hreflang`.
- All MVP pages, 404 and legal pages present; no broken internal links.
- Header, hero primary, pricing primary and contact CTA say **“Liga starten”**.
- CTA opens the `/[lang]/start/` form; a prefilled `mailto:` fallback exists.
- Hero proof is **DFFL · Live · EU-Hosting**; AGPL is not in the hero.
- Pricing shows the model, no numbers; self-host is a text link, not a card.
- Open-source section follows the CTA on the home page.
- Managed block names **Hetzner, EU**, **no data outside the EU**, **no
  additional subprocessors**; `/security/` names Hetzner, references the AVV and
  states EU backups.
- No third-party requests; fonts and images self-hosted.
- No-JS: all content visible.
- Lighthouse and axe thresholds met.
- `robots.txt`, sitemap, `llms.txt`, `facts.json`, `security.txt` served.
- CI green; image on Docker Hub; container `healthy`.
- Legal pages are drafts and were reviewed by the owner before launch.
- Photo permission from Chris Kämpfe is documented; player personality rights are confirmed or accepted.
