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
