# dnFinance — current implementation (PRD baseline)

> **Author:** Dozer  
> **Date:** 2026-11-22

| Field | Value |
|-------|--------|
| Snapshot date | November 22, 2026 |
| HEAD | `758246e` (`main`) — product docs SSOT: this wiki folder; wave code may still be local |
| Updated at | November 22, 2026 |
| Tests | Last verified **458** (27 Okt: 448 + 10 billing). Re-run `npm test` after finance-core + Wave A/B/C |
| Product | Multi-tenant cloud accounting — semua jenis & skala bisnis di Indonesia |
| Stack | NestJS 11 + React 19/Vite · monorepo `dnfinance` |
| Persistence | JSON file store · optional Postgres `app_snapshots` + **`module_snapshots`** (bank/FA) |
| Status | Finance-core **100% (logic)** + Wave A/B/C · MVP **demo-ready** · pilot checklist: [PILOT-READY](./docs/PILOT-READY.md) |

## Shipped (product)

- COA templates (5 industries), journal/GL, AR/AP, inventory, tax (PPN/PPh), reports, e-Faktur CSV + **Coretax XML** (+ checklist)
- Period hard lock · AP/AR partial + void · bank CSV reconcile + create-GL · FA month-end + fiscal-diff
- Unrealized FX on month-end (+ optional period lock) · bank statement header aliases · owner dashboard pulse
- Bill & journal approval (UI + email token), scheduled reports, departments on P&L
- Demo tenant seed · Swagger `/api/docs`
- Langganan & Tagihan: deposit DOKU Checkout — sandbox verify still open (see [FITUR-PER-MODUL](./docs/FITUR-PER-MODUL.md))

## Production gates (open)

- Managed PostgreSQL + Redis + Gmail + GCP staging secrets for full V2 stack
- Normalized relational tables for all modules (still JSONB blobs)
- Live bank H2H / DJP PJAP upload / POS — out of pilot scope

## Docs SSOT

- **Product docs:** edit only under [./docs/](./docs/00_INDEX.md) (this wiki folder). App repo `dnFinance/` = code + root README — no tracked PRD/docs.
- **V1 spek:** [./docs/v1/](./docs/v1/PRD.md)
- **Competitive research:** [./docs/research/accurate-comparison/](./docs/research/accurate-comparison/plan.md)

Detail: [FEATURE-CATALOG.md](./docs/FEATURE-CATALOG.md) · [FITUR-LENGKAP.md](./docs/FITUR-LENGKAP.md) · [REPO-SNAPSHOT.md](./docs/REPO-SNAPSHOT.md)
