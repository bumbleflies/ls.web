# Mock Alignment Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply the owner's per-section decisions from the mock-vs-live review (2026-12-13) to the home page: logo from the logo sheet, header label fix, hero accent, mock-style "Der Spieltag", mock quote in the photo band, three open-source cards and the "Mit Liga-Admins gebaut" section.

**Architecture:** All copy lives in `src/i18n/{de,en,nl}.json` (key parity is tested); `src/components/HomePage.astro` renders it; styles in `src/styles/global.css`. Logos are static SVGs in `public/`. Every change is a JSON key + markup + CSS change, guarded by Vitest source tests in `tests/`.

**Tech Stack:** Astro 7, TypeScript, Vitest, plain CSS.

**Spec:** The owner's decision list (below), the visual diff at https://claude.ai/artifact/J5BSFt7zd29aev78zbxxpE, the mock at docstash.ai/s3ootk (EN/NL copy source: its `de`/`en`/`nl` dictionaries, keys `act1`–`act5.*`, `band.*`, `proof.*`, `open.*`) and the logo sheet docstash.ai/ltmwvd.

### Decisions (from the review)

| Section | Decision |
|---|---|
| Logo | Mark and wordmark as in the logo sheet |
| Header label bug | Fix |
| Header | Keep live, with the new logo |
| Hero | Keep live; highlight "aufs Feld." instead of "Feld." |
| Der Spieltag | Back to mock |
| Photo band | Mock quote, live photo |
| Open source | Live, plus the mock's three cards |
| Built with league admins | Back to mock |
| Everything else | Keep live (strips, Für wen, Live & Widget, Before/after, Hosting, NL pilot, Pricing, FAQ, Contact, Footer) |

### Copy needing the owner's OK before Task 4/6 ship

The mock predates `docs/claims.md`. These mock lines break the ledger, so the plan uses the replacement on the right unless the owner signs off on the original:

| Mock line | Problem | Replacement |
|---|---|---|
| act1: "aus der Vorsaison übernehmen", "Schweizer System" | not in ledger | "Ligen, Teams und Spieltage im Gameday Designer anlegen und als Vorlage speichern. Spielpläne und Turnierformate veröffentlichen — ohne Excel." |
| act2: "Trikotnummern" | not in ledger | "Passcheck zeigt, wer spielen darf: Kader, Pässe und offene Transfers stehen dort, wo ihr sie vor dem Anpfiff braucht." |
| act3: "… auch wenn das Netz wackelt", "Interception und Feldposition" | "fully offline" excluded; beta not stated | "Die Scorecard v2 führt am Handy durch Pass, Run und Sack — mit Rückgängig. Sie befindet sich in der Beta." |
| act4: "Tie-Breaker", "Kein Abtippen, keine zweite Wahrheit" | "zero double entry" excluded | "Jedes Ergebnis fließt in Tabelle und Offiziellen-Informationen." |
| proof chips: "Liga mit Tie-Breakern, Pokal, Schweizer System, Turnier" | formats not in ledger | drop the chips; keep the three league names (allowed by `docs/website-plan.md`: "Proof stats use names (DFFL, DFFL2, Jugend U13 & U15)") |
| open card 2: "Rechte nur so weit wie nötig" | not in ledger | "EU-Server bei Hetzner, AVV mit Hetzner, keine zusätzlichen Subunternehmer." (same claims as the live Hosting section) |
| open card 3: "Dokumentierter Snapshot-Endpunkt" | fine, but say "öffentlich" like live | "Öffentliche Snapshot-API statt Insellösung." |

Unchanged from the mock: all titles, `who` labels, times, outcome lines, the band quote, the proof headline and body.

## Global Constraints

- Managed-first: page order still leads with hosting; open source stays after the CTA.
- No third-party requests; logos stay self-hosted SVGs in `public/`.
- All content visible without JS (the `.reveal` classes must not hide content without JS — reuse existing classes only).
- No claim outside `docs/claims.md` "Publishable now"; Scorecard always says Beta.
- DE/EN/NL key parity (`tests/i18n-parity.test.ts`).
- Photo credit stays "Foto: Chris Kämpfe · mit freundlicher Genehmigung" (no Wikimedia photo).
- Conventional commits on a feature branch, PR to `master`; release-please tags. Do not tag by hand.

## Review Focus

1. **Navy mark on the dark footer.** The sheet's navy ball (#101F3A–#2A4A7C) on the footer's dark green is near-invisible; the footer needs a light-ground variant or chip. Expect: the mark is clearly visible in the footer. → Task 1, footer check.
2. **Hero accent wrapping.** "aufs Feld." must stay on one line at every width (390–1440 px) and never orphan "Feld."; same for "on the field." / "op het veld.". → Task 3 CSS `white-space: nowrap` + visual check.
3. **Excluded phrases creeping back** in any locale when copying from the mock dictionaries. → Task 4 banned-phrase test across all three JSONs.
4. **Step 5 widget card on mobile (390 px):** no horizontal overflow. → Task 4 visual check.
5. **No-JS rendering** of the new sections (reveal classes). → Task 6 visual check with JS disabled.

---

### Task 1: Logo from the logo sheet

**Files:**
- Modify: `public/logo-ball-swoosh.svg` (replace with `design-reference/logo-ball-swoosh.svg`)
- Modify: `public/logo-wordmark-dark.svg` (replace with `design-reference/logo-wordmark.svg`: "League" `#16294B`, "Sphere" `#FF8A00`)
- Modify: `public/logo-wordmark-light.svg` ("League" `#F3EEE2`, "Sphere" `#FF8A00`; same paths as the dark file)
- Modify: `src/styles/global.css` (footer `.brand-mark` only, if Review Focus 1 needs it)
- Create: `tests/brand.test.ts`

- [ ] **Step 1: Write the failing test** `tests/brand.test.ts`:
  - `it('ships the logo-sheet mark')`: `public/logo-ball-swoosh.svg` equals `design-reference/logo-ball-swoosh.svg` byte for byte.
  - `it('ships the two-tone wordmark')`: dark file contains `fill="#16294B"` and `fill="#FF8A00"`; light file contains `#F3EEE2` and `#FF8A00`; neither contains `#0A2118`.
- [ ] **Step 2:** `npx vitest run tests/brand.test.ts` → FAIL (mark differs, wordmark `#0A2118`).
- [ ] **Step 3:** Copy/recolour the three SVGs as listed. Footer: if the navy ball is unreadable on the dark footer, give `.site-footer .brand-mark` a `#F3EEE2` rounded background (same look as `public/favicon.svg`).
- [ ] **Step 4:** `npx vitest run tests/brand.test.ts` → PASS. `npm run dev`; check header and footer at 1280 and 390 px.
- [ ] **Step 5:** Commit `fix: use the logo-sheet mark and two-tone wordmark`.

### Task 2: Header logo label

**Files:**
- Modify: `src/components/SiteHeader.astro:12`
- Test: `tests/site-smoke.test.ts`

- [ ] **Step 1:** Add to `site-smoke.test.ts`: `it('fills the header logo label')` — `SiteHeader.astro` source does not contain `"LeagueSphere — {copy.common.home}"` and contains ``aria-label={`LeagueSphere — ${copy.common.home}`}``.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Change the attribute to the template-literal expression.
- [ ] **Step 4:** Run → PASS; `npm run build` and `grep -c '{copy' dist/index.html` → `0`.
- [ ] **Step 5:** Commit `fix: fill the header logo aria-label`.

### Task 3: Hero accent "aufs Feld."

**Files:**
- Modify: `src/i18n/{de,en,nl}.json` — add `home.hero.accent`: DE `aufs Feld.`, EN `on the field.`, NL `op het veld.`
- Modify: `src/components/HomePage.astro:10-14` — `headings.hero` uses `home.hero.accent` (keep `mark: true` and the existing per-locale `breakAfter`)
- Modify: `src/styles/global.css` — `h1 em.mark { white-space: nowrap; }`
- Test: `tests/site-smoke.test.ts`

- [ ] **Step 1:** Test `it('highlights the whole accent in the hero')`: for each locale, `hero.title.endsWith(hero.accent)`; DE `hero.accent === 'aufs Feld.'`; `HomePage.astro` contains `home.hero.accent`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement the three changes.
- [ ] **Step 4:** Run → PASS; visually check DE/EN/NL heroes at 390, 768, 1280, 1440 px (Review Focus 2).
- [ ] **Step 5:** Commit `feat: highlight the full hero accent`.

### Task 4: "Der Spieltag" back to the mock

Five time-stamped steps with role chip, title, body and outcome line; artifacts 1–4 stay as live, step 5 gets the mock's widget card.

**Files:**
- Modify: `src/i18n/{de,en,nl}.json` — `home.moments.intro` (mock: "Keine Funktionsliste, sondern ein Ablauf, den jede Liga kennt — von der Saisonplanung bis zum Montag danach.") and `home.moments.items` → 5 items `{ time, who, title, body, outcome, artifact, type }`
- Modify: `src/components/HomePage.astro:167-275` — render `item.time` (desktop + mobile), `item.who` in `.who-chip`, `item.outcome` below the body; add `type === 'widget'` artifact
- Modify: `src/styles/global.css` — `.moment-outcome`, `.artifact-widget` (from the mock's widget card styles, using existing tokens)
- Test: `tests/site-smoke.test.ts`, new `tests/claims.test.ts`

DE values (EN/NL: the mock's `en`/`nl` dictionaries with the same replacements):

| # | time | who | title | outcome | type |
|---|---|---|---|---|---|
| 1 | VOR DER SAISON | Liga-Admin | Die Saison steht. | Weniger Einrichtung. Mehr Saison. | bracket |
| 2 | 08:00 | Teammanager | Der Kader ist bereit. | Keine Diskussion am Feld. | checks |
| 3 | 10:00 | Offizielle | Ein Fingertipp. Der Spielzug steht. | Live erfassen, ohne Zettel. | score |
| 4 | 13:30 | Spielleitung | Die Tabelle rechnet sich selbst. | Was am Feld steht, steht in der Tabelle. | table |
| 5 | 16:00 | Fans & Medien | Der Spieltag ist schon online. | Sichtbar, bevor der Bus fährt. | widget |

Bodies: rows 1–4 from "Copy needing the owner's OK"; row 5 mock: "Liveticker, Spielplan, Ergebnisse und Tabellen als Widget auf der Vereinsseite oder über die offene API. Ohne Login, ohne Reload." Artifact labels: keep live's (`GAMEDAY DESIGNER`, `PASSCHECK`, `SCORECARD V2 · BETA`, `LIVETICKER · BEISPIEL`), row 5 `WIDGET`.

- [ ] **Step 1:** Tests:
  - `it('tells the matchday as five timed steps')`: DE `moments.items.map(i => i.time)` equals `['VOR DER SAISON','08:00','10:00','13:30','16:00']`; `.map(i => i.type)` equals `['bracket','checks','score','table','widget']`; every item has non-empty `who`, `outcome`; item 3 body contains `Beta`.
  - `tests/claims.test.ts` `it('keeps excluded claims out of every locale')`: the serialized DE/EN/NL JSON matches none of `/offline/i, /zweite Wahrheit|second truth|tweede waarheid/i, /Netz wackelt/i, /all-in-one/i, /zero double/i, /Schweizer System|Swiss system|Zwitsers systeem/i, /Trikotnummer|jersey number|rugnummer/i, /Vorsaison|last season|vorig seizoen/i`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement JSON, markup, CSS.
- [ ] **Step 4:** Run `npm run test` → PASS; `npx astro check` → 0 errors; compare with the mock at 1280 and 390 px (Review Focus 4).
- [ ] **Step 5:** Commit `feat: tell the matchday as five timed steps`.

### Task 5: Photo band quote

**Files:**
- Modify: `src/i18n/{de,en,nl}.json` — add `home.band`: `{ eyebrow, quote, accent }`; DE eyebrow `UNSER LEITSATZ`, quote `Am Ende zählt nicht, wie viele Tools ihr habt. Sondern ob am Sonntag jemand den Spielstand findet.`, accent `jemand den Spielstand findet.` (EN/NL from the mock's `band.kicker` / `band.quote`, accent = its `<em>` text)
- Modify: `src/components/HomePage.astro` — `headings.band` from `home.band`; band eyebrow uses `home.band.eyebrow`; photo, alt and credit unchanged
- Test: `tests/site-smoke.test.ts`

- [ ] **Step 1:** Test `it('quotes the principle over the live photo')`: each locale `band.quote.endsWith(band.accent)`; `HomePage.astro` contains `quote-band.webp` and `home.band.quote`, not `pages.live.title` in the band.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement. Check the longer quote stays readable over the photo at 390 px (shrink `.band-copy blockquote` font only if it overflows).
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: put the principle quote in the photo band`.

### Task 6: Open-source cards and the reference section

**Files:**
- Modify: `src/i18n/{de,en,nl}.json` — `home.openSource.cards`: 3 × `{ tag, title, body }` (DE `LIZENZ / AGPL-3.0 / Selbst hosten, prüfen, verändern. Der Code bleibt offen.`; `VERTRAUEN / EU-Hosting & AVV / <replacement>`; `DATEN / Offene API / <replacement>`); new `home.reference`: `{ eyebrow: 'REFERENZ', title: 'Mit Liga-Admins gebaut. Nicht am Schreibtisch.', accent: 'Nicht am Schreibtisch.', body: 'LeagueSphere ist im Spielbetrieb der DFFL entstanden. Neue Funktionen müssen sich dort am Spieltag bewähren.', stats: [{ value: 'DFFL', label: 'Erste Liga' }, { value: 'DFFL2', label: 'Zweite Liga' }, { value: 'Jugend', label: 'U13 & U15' }] }`; `home.sections` gets `'reference'` after `'managed'`
- Modify: `src/components/HomePage.astro` — cards row under the open-source block (live text and stamp stay); new `<section class="section reference-section">` between managed and pricing
- Modify: `src/styles/global.css` — `.open-cards`, `.reference-section` (mock layout, existing tokens; 1 column under 720 px)
- Modify: `tests/site-smoke.test.ts` — the `sections` expectation becomes `['hero','proof','moments','roles','live','beforeAfter','managed','reference','pricing','faq','cta','openSource']`

- [ ] **Step 1:** Tests: update the `sections` array; `it('shows three open-source cards')` (each locale `openSource.cards.length === 3`); `it('names the leagues, not counts')` (DE `reference.stats.map(s => s.value)` equals `['DFFL','DFFL2','Jugend']`, no stat value matches `/^\d/`).
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** `npm run test`, `npx astro check`, `npm run build` → all pass; check both sections with JS disabled (Review Focus 5) and at 390 px.
- [ ] **Step 5:** Commit `feat: add open-source cards and the league reference section`.

### Task 7: Verify and ship

- [ ] **Step 1:** `npm ci && npm run test && npx astro check && npm run build` → all green.
- [ ] **Step 2:** Re-run the visual-diff screenshots against the new build (`npm run preview`) for header, hero, matchday, band, open, reference; confirm each decision row above is met.
- [ ] **Step 3:** Update `docs/website-plan.md` (section order and the reference section) and `public/llms.txt` / `public/facts.json` only if they list home sections.
- [ ] **Step 4:** Write `history/2026-12-13_mock-alignment.md` (problem, decisions, files, verification commands).
- [ ] **Step 5:** Push the branch and open a PR to `master` with the decision table and before/after screenshots.
