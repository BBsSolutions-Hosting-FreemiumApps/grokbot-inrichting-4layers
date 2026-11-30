# Changelog — Basis 0

Alle structurele, visuele en tekstuele wijzigingen worden eerst in `basis-0/` doorgevoerd en hier vastgelegd voordat varianten worden bijgewerkt.

## Conventies voor entries en checkboxes
- Elke entry heeft een **datum**, een **auteur** (mens of agent) en een **reden**. Live-wissels registreren bovendien: vóór-/nástatus, artefact (deploy-commit), approver, routecontrole en rollbackdoel.
- **Sync-checkboxsemantiek:** `[ ]` = sync/test voor die variant is nog niet uitgevoerd; `[x]` = uitgevoerd, met vermelding van het type (`bronwijziging`, `documentatie-sync`, `staging-geverifieerd`, `live-deployed`). Wie de wijziging doorvoert, vinkt af — met verwijzing naar de commit of PR waar dat vastligt.
- Een open `[ ]`-vinkje bij een variant **blokkeert** een live-wissel naar die variant totdat de sync is uitgevoerd en afgevinkt (zie het wissel-overzicht in `STATUS.md`, stap 1).

## [2026-11-30] - Klantkopie-baseline (Fase 2, deeltje 1)
### auteur
- Vibe (regisseur, via GitHub API) — opdracht Ben TurnOK, fase 2 volgens de vaste drie-fasenroute.
### reden
- Klantkopie van de template neerzetten voor de Grok Bot-account-inrichtingsdienst van BBsS Ben Builds Solutions (Fase 1-rapport 30-11: Variant A als live-kandidaat).
### Gewijzigd
- Klantkopie van agency-starter-4layers main `741d7b7` (38 bestanden): placeholders gevuld (klantnaam BBsS Ben Builds Solutions, DNS-neutraal `www.grokbot-inrichting.example`), `STATUS.md`/`CHANGELOG.md` gereset, org/repo-URL's in `docs/` vervangen, CODEOWNERS-klantkopiecomment, README-Herkomst-sectie.
- `variant-a-static/src/guard.mjs`: guard-substringfix meegevoerd (zelfde fix als BSsS-proef-final-4 en oicoi-4layers): een interne veldwaarde die als substring van een publieke whitelist-waarde voorkomt, is geen lek (de interne merknaam staat in de publieke paginatitels).
### Sync-status naar varianten
- [x] Variant A (Statisch / Node-renderer) — documentatie-sync (baseline 30-11-2026; volledige suite lokaal groen)
- [ ] Variant B (WordPress) — n.v.t. (nog niet gebouwd)
- [ ] Variant C (Framework) — n.v.t. (nog niet gebouwd)

## [2026-11-30] - Content-integratie Grok Bot Inrichting (Fase 2, deeltje 2)
### auteur
- Vibe (regisseur, via GitHub API).
### reden
- Content uit grokbot-testsite-1 letterlijk overnemen in Basis 0 en renderen via Variant A, met twee nieuwe sectietypes (steps, faq) volgens het union-patroon.
### Gewijzigd
- `basis-0/content/pages.json`: alle teksten letterlijk uit grokbot-testsite-1 main `1a52430` (hero, diensten als highlights, werkwijze als steps, voor-wie, faq, contact); contactblok gevuld met het mailadres van de projecteigenaar (keuze 30-11, zie pages.json).
- `basis-0/content/pages.schema.json`: sectietypes steps en faq toegevoegd (enum + verplichte heading/items; items title/body; additionalProperties false).
- `variant-a-static/src/render.mjs`, `allowlist.mjs`, `theme.css`: cases steps (genummerde `<ol>` via CSS-counters) en faq (native details/summary, geen client-side JS); thema uitsluitend op tokens.
- `basis-0/tokens/tokens.json` + gegenereerde `tokens.css`: bronpalet overgenomen (surface #f1f5f9, ink #1e293b, muted #475569, border #cbd5e1, dark #0f172a, onDark #e2e8f0, containerMax 960px); donkere hero/footer via tokens.
- `scripts/validate-content.mjs`: verplichte velden steps/faq. Tests: `content.test.mjs` (6 nieuwe), build/server-testnaalden, `validators.test.mjs` e2e steps/faq (2 nieuwe). Totaal 80 tests.
- Bewust niet overgenomen: alle client-side JS van de vibe-uitbreidingsbranch (typ-animatie, simulator, chatdemo, canvas-video, scroll-spy, FAQ-zoek, mobiel menu) — past niet in Variant A; eventueel later een C3-keuze (React + Vite).
### Sync-status naar varianten
- [x] Variant A (Statisch / Node-renderer) — bronwijziging (content + sectietypes synchroon; 80 tests lokaal groen)
- [ ] Variant B (WordPress) — n.v.t. (nog niet gebouwd)
- [ ] Variant C (Framework) — n.v.t. (nog niet gebouwd)

## [2026-11-30] - Staging-deploy Variant A (Fase 2, deeltje 3)
### auteur
- Vibe (regisseur, via GitHub API).
### reden
- Preview-deploy van Variant A naar Cloudflare Pages voor keuring vóór eventuele livegang; geen DNS-mutatie, geen livegang (vaste drie-fasenroute).
### Gewijzigd
- Cloudflare Pages-project `grokbot-inrichting-4layers` aangemaakt (production branch `main`); direct-upload deployment `0a8d463a-d383-46ce-814d-7a3f6fcd172d` van de Variant A-build van main `7d89863` (5 pagina's + tokens.css/theme.css + `_headers`, noindex via meta én header).
- `STATUS.md`: `variants.a.preview_url` naar de staging-URL, `deploy_commit` gevuld, `test_status` uitgebreid met de staging-healthcheck (frontmatter én tabel synchroon).
- `scripts/validate-governance.mjs`: staging-host opgenomen in ALLOWED_HOSTS (preview-host, geen klantdomein); STATUS-naalden in `scripts/test/validators.test.mjs` mee-gesynchroniseerd.
### Sync-status naar varianten
- [x] Variant A (Statisch / Node-renderer) — staging-geverifieerd (healthcheck 30-11-2026: alle routes HTTP 200, byte-identiek aan de lokale build, X-Robots-Tag noindex aanwezig; deploy-id `0a8d463a`)
- [ ] Variant B (WordPress) — n.v.t. (nog niet gebouwd)
- [ ] Variant C (Framework) — n.v.t. (nog niet gebouwd)

## [2026-11-30] - Ronde 1: design-sync Variant A op het origineel (issue #2)
### auteur
- Vibe (regisseur/bouwer, via GitHub API) — opdracht Ben TurnOK: de site er beter uit laten zien, net als het origineel; geen livegang.
### reden
- De staging-replica is inhoudelijk gelijk aan grokbot-testsite-1 maar oogt vlak: de hero-eyebrow uit het origineel ontbrak en de thema-opmaak had geen enkel visueel accent. Zelfde playbook als de design-sync-ronde bij de eerdere klantkopie.
### Gewijzigd
- `basis-0/content/pages.schema.json`: optioneel veld `eyebrow` op hero-secties en optioneel veld `icon` op highlights-items (union-patroon, additionalProperties false).
- `basis-0/content/pages.json`: hero-eyebrow "BBsS Ben Builds Solutions" (letterlijk uit het origineel) en een icoon per dienst-item; overige teksten ongewijzigd.
- `basis-0/tokens/tokens.json` + gegenereerde `tokens.css`: nieuwe tokens `color.actionHover`, `radius.xl`, `shadow.lg`.
- `variant-a-static/src/theme.css`: eyebrow-stijl, icoon-chips (color-mix op token-kleur), radial-glow in de donkere hero, hover-lifts op kaarten en stappen, cijfer-badges bij de stappen, FAQ-accent-states, focus-visible-outline en prefers-reduced-motion — uitsluitend tokens, geen hardcoded kleuren.
- `variant-a-static/src/allowlist.mjs` + `render.mjs` + `scripts/validate-content.mjs`: `eyebrow`/`icon` in de publieke whitelist en sectie-validatie, synchroon met het schema.
- `variant-a-static/test/design.test.mjs`: 4 nieuwe tests (eyebrow-render, chip-render, allowlist-gedrag, theme.css-contract); totaal 84 tests (60 variant + 24 scripts).
### Sync-status naar varianten
- [x] Variant A (Statisch / Node-renderer) — staging-geverifieerd (design-sync; volledige suite lokaal groen; healthcheck 30-11-2026 na her-deploy: alle routes 200, byte-identiek aan de lokale build, X-Robots-Tag noindex; deploy-id `46ba8d13`)
- [ ] Variant B (WordPress) — n.v.t. (nog niet gebouwd)
- [ ] Variant C (Framework) — n.v.t. (nog niet gebouwd)
