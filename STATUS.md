---
# Machine-leesbare status (schema versie 1) — houd dit blok synchroon met de tabel hieronder.
schema_version: 1
project: "BBsS Ben Builds Solutions"
live_domain: "www.grokbot-inrichting.example"   # bestemming voor de LIVE-variant; DNS-neutrale placeholder, nooit actieve status van een STANDBY-variant
live_variant: none                     # none | a | b | c — maximaal 1 variant live (0 zolang geen livegang)
last_switch:                           # verplicht in te vullen bij elke live-wissel
  date: null                           # ISO 8601-datum van de wissel
  from_variant: null                   # vorige LIVE-variant (of null bij eerste livegang)
  to_variant: null                     # nieuwe LIVE-variant
  approved_by: null                    # benoemde approver (naam/rol) die de wissel vooraf goedkeurde
  approval_ref: null                   # verwijzing naar vastgelegde goedkeuring (PR/issue/log)
  rollback_target: null                # variant/artefact waarnaar bij falen wordt teruggezet
  built_by: null                       # bouwer (agent of mens) die de PR/wissel heeft gebouwd
  reviewed_by: null                    # reviewer(s) van de PR (bijv. PR-reviewer + auditor)
variants:
  a:
    status: standby                    # standby | live
    preview_url: "https://grokbot-inrichting-4layers.pages.dev"
    basis0_commit: "02af04b82ed7e24fa079a4128ea03f7d61b85d70"  # Ronde 1 design-sync op main (30-11-2026, issue #2) — basis-0 is daarmee doorgevoerd in Variant A
    deploy_commit: "46ba8d13-08e4-46de-9345-62050f2f96c3" # Cloudflare Pages direct-upload staging-deploy (30-11-2026, build van main 02af04b; geen livegang)
    test_status: "pass 2026-11-30 — node --test, 84 tests (60 variant + 24 scripts); staging-healthcheck pass 2026-11-30 na Ronde 1 design-sync (alle routes 200, byte-identiek aan lokale build, X-Robots-Tag noindex)"  # lokaal én op staging geverifieerd
  b:
    status: standby
    preview_url: "https://staging.grokbot-inrichting.example"
    basis0_commit: null
    deploy_commit: null
    test_status: null
  c:
    status: standby
    preview_url: "https://c.grokbot-inrichting.example"
    basis0_commit: null
    deploy_commit: null
    test_status: null
---

# Project Status — BBsS Ben Builds Solutions

> Klantkopie-stand: nog **geen** variant `LIVE`. Bij de eerste livegang wordt exact **één** variant (A, B of C) aangewezen als `LIVE` — maximaal 1 live.

De YAML-frontmatter bovenaan is de **machine-leesbare bron** van de status; de tabel hieronder is de mens-leesbare weergave ervan. Invarianten: `live_variant` is hooguit één variant (`none` zolang er geen livegang is); als `live_variant` een variant is, staat `variants.<id>.status` op `live` en alle overige op `standby`; een `STANDBY`-variant heeft nooit het hoofddomein als actieve URL. Houd frontmatter en tabel altijd synchroon — ze worden in één statuscommit bijgewerkt.

- **Live domein (bestemming voor de LIVE-variant):** `https://www.grokbot-inrichting.example` (DNS-neutrale placeholder — in te vullen in de klantkopie)
- **Actieve LIVE-variant:** geen — kies A, B of C bij de eerste livegang
- **Laatste sync met Basis 0:** Variant A synchroon t/m de Ronde 1 design-sync (30-11-2026, tests `pass 2026-11-30` — zie frontmatter); B en C: n.v.t. (nog niet gebouwd)

| Laag | Stack | Status | URL / Locatie |
| :--- | :--- | :--- | :--- |
| **Basis 0** | Figma + Tokens + Content | `BRON` | `/basis-0/` (intern) |
| **Variant A** | Statisch / SSG (geen framework, geen server) | `STANDBY` | `https://grokbot-inrichting-4layers.pages.dev` (staging/preview, noindex) |
| **Variant B** | WordPress + CrocoBuilder | `STANDBY` | `https://staging.grokbot-inrichting.example` (staging-placeholder — het hoofddomein is bestemming, geen actieve status) |
| **Variant C** | Framework (Next.js / Astro) | `STANDBY` | `https://c.grokbot-inrichting.example` (staging/preview-placeholder) |

## Kort wissel-overzicht (maximaal 1 variant LIVE — status altijd vóór DNS)
1. Controleer of de doelvariant synchroon loopt met `basis-0/` en `CHANGELOG.md`: `synchroon` = `variants.<id>.basis0_commit` is ingevuld en gelijk aan de commit van de doorgevoerde basis-0-wijziging, én er staat geen open sync-vinkje (`[ ]`) voor die variant in `CHANGELOG.md`.
2. Verkrijg voorafgaande goedkeuring van de benoemde approver en leg die vast (`last_switch.approved_by` + `approval_ref` — zie "Goedkeuring" hieronder en `AGENTS.md`, Stap 4).
3. Test op staging/preview: desktop/mobiel, links, formulieren, console-fouten — en controleer dat previewpagina's `noindex` zijn en geen ruwe bron-, meta- of debug-JSON tonen (zie `AGENTS.md`, Stap 5). Vul `variants.<id>.test_status` en `basis0_commit`/`deploy_commit`.
4. Werk `STATUS.md` bij in één statuscommit: de vorige `LIVE`-variant op `STANDBY` én de doelvariant op `LIVE` (frontmatter én tabel), plus `last_switch` volledig ingevuld inclusief `rollback_target` — atomair en altijd vóór de DNS-mutatie (er mag nooit meer dan één variant `LIVE` staan).
5. Zet pas daarna de DNS/Cloudflare-route om naar de doelvariant.
6. Verifieer de live-omgeving (healthcheck; geen meta-/debug-JSON op live). Bij falen: zet DNS én `STATUS.md` terug naar `rollback_target` (rollback) en leg dat vast in `CHANGELOG.md`.

## Goedkeuring (approver)
Een live-wissel of DNS-mutatie vereist altijd voorafgaande, vastgelegde goedkeuring van de **benoemde approver**: in de klantkopie de projecteigenaar/opdrachtgever (of een daarvoor aangestelde beheerder); in deze klantkopie is nog niemand benoemd (`approved_by: null`). Vastlegging gebeurt in de frontmatter (`last_switch.approved_by`, `approval_ref`) én in de wissel-entry in `CHANGELOG.md`. Zonder vastgelegde goedkeuring vindt geen DNS-mutatie plaats. Vul bij elke wissel ook `last_switch.built_by` en `last_switch.reviewed_by` in (bouwer en reviewer van de PR/wissel), zodat de inzet van agents machine-leesbaar vastligt — zie `AGENTS.md`, sectie 5.
