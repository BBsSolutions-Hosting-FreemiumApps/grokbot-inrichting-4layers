# grokbot-inrichting-4layers

Klantkopie van de agency-starter-template (Basis 0: Figma tokens & content + 3 varianten: Statisch/SSG, WordPress/CrocoBuilder, Framework) voor de Grok Bot-account-inrichtingsdienst van BBsS Ben Builds Solutions — altijd maximaal 1 variant live.

## Herkomst

![Preview](preview.png)


- Klantkopie van [agency-starter-4layers](https://github.com/BBsSolutions-Hosting-FreemiumApps/agency-starter-4layers) main `741d7b7` (30-11-2026), gemaakt in Fase 2 van de vaste drie-fasenroute (Fase 1-rapport: conversie van [grokbot-testsite-1](https://github.com/BBsSolutions-Hosting-FreemiumApps/grokbot-testsite-1) naar het 4-lagenmodel).
- Bij de kopie doorgevoerd: placeholders gevuld (klantnaam BBsS Ben Builds Solutions, DNS-neutraal `www.grokbot-inrichting.example`), `STATUS.md`/`CHANGELOG.md` gereset, org/repo-URL's in `docs/` vervangen, CODEOWNERS-klantkopiecomment en de guard-substringfix meegevoerd (interne waarde die als substring in een publieke waarde voorkomt is geen lek).
- Content uit de statische one-pager van grokbot-testsite-1 (main `1a52430`) is letterlijk overgenomen in `basis-0/content/pages.json`; de interactieve uitbreiding op de branch (simulator, chatdemo, canvas-video) is bewust niet meegenomen (client-side JS past niet in Variant A).

## Aanlooproute

- `AGENTS.md` — vaste workflow- en governanceregels; lees dit eerst (inclusief het goedkeurings- en rollbackpad én de vaste agentrollen en taakvolgorde, sectie 5).
- `STATUS.md` — huidige live-status: machine-leesbare frontmatter, statustabel en het canonieke wissel-overzicht (status vóór DNS).
- `CHANGELOG.md` — log van wijzigingen, sync-status en live-wissels (incl. checkboxsemantiek).
- `MIGRATION.md` — vast migratie-recept voor het overzetten van een bestaande site (WordPress, headless of statisch) naar Basis 0.
- `basis-0/` — bron van waarheid: `tokens/tokens.json` (enige bron; `tokens.css` is gegenereerd), `content/pages.json` + `pages.schema.json`, `content/README.md` (renderer-contract), `figma/`.
- `variant-a-static/`, `variant-b-wordpress/`, `variant-c-app/` — de drie varianten (hoofuit één `LIVE`, de rest `STANDBY` op staging/preview).
- `.github/` — CI-gate (`workflows/validate.yml`), `CODEOWNERS` en de PR-template; `scripts/` bevat de validators en de tokens-generator (`generate-tokens-css.mjs`, incl. `--check` voor CI).
- `docs/` — statische documentatie-overzichtspagina voor GitHub Pages (`docs/index.html`, `noindex, nofollow`) met interactieve startchecklist (`docs/checklist.html`: afvinken per fase, export als GitHub-issue of download als Markdown); publiceer uitsluitend deze map (Pages-source: `main` / `docs`) zodat `basis-0/`, `scripts/` en variant-code niet publiek bereikbaar zijn.
