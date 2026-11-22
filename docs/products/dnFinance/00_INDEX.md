# dnFinance — Documentation Index

> **Author:** Dozer · **Date:** 2026-11-22

**Product:** dnFinance — cloud accounting SaaS for Indonesian businesses of every type and size (positioning vs Accurate/Jurnal)  
**Repository / path:** `dnFinance/` · package `dnfinance`  
**Remote:** https://github.com/dreamcraft17/dnfinance.git  
**Owner:** Dozer · **Company:** DN Tech  
**UpdatedAt:** 22 November 2026  
**HEAD:** `758246e` (`main`, app repo — docs live only in wiki; finance-core + Wave A/B/C may be uncommitted locally)  
**Status:** MVP **demo-ready** · **finance-core 100% (logic)** + Wave A/B/C · [PILOT-READY](./docs/PILOT-READY.md) · last verified tests **458** (27 Okt; re-run `npm test` after wave)  
**Prod (target):** `finance.dntech.id` / `api.finance.dntech.id` — see [docs/DEPLOY-VPS.md](./docs/DEPLOY-VPS.md)

> **SSOT:** folder ini — repo app `dnFinance/` hanya berisi **README.md** + kode.  
> **App repo:** https://github.com/dreamcraft17/dnfinance

---

## Mulai di sini

| Peran | Dokumen |
|-------|---------|
| Overview produk | [README.md](./README.md) · [docs/PROJECT-OVERVIEW.md](./docs/PROJECT-OVERVIEW.md) |
| **Playbook pemakaian & runbook ops** | [docs/PLAYBOOK-PEMAKAIAN.md](./docs/PLAYBOOK-PEMAKAIAN.md) — onboarding pelanggan, alur harian per modul, langganan, `/admin`, deploy & troubleshooting |
| Fitur lengkap | [docs/FITUR-LENGKAP.md](./docs/FITUR-LENGKAP.md) · per modul & status: [docs/FITUR-PER-MODUL.md](./docs/FITUR-PER-MODUL.md) |
| Harga, paket & pembayaran | [docs/Rancangan_Harga_dan_Paket_dnFinance.md](./docs/Rancangan_Harga_dan_Paket_dnFinance.md) (hipotesis harga + billing deposit DOKU) |
| Snapshot repo & git | [docs/REPO-SNAPSHOT.md](./docs/REPO-SNAPSHOT.md) |
| Status vs spek V2 | [docs/IMPLEMENTATION-STATUS.md](./docs/IMPLEMENTATION-STATUS.md) |
| Pilot-ready checklist | [docs/PILOT-READY.md](./docs/PILOT-READY.md) |
| Feature catalog (post-wave) | [docs/FEATURE-CATALOG.md](./docs/FEATURE-CATALOG.md) |
| Demo / BD | [docs/USER-GUIDE.md](./docs/USER-GUIDE.md) · [docs/DEMO-ACCOUNTS.md](./docs/DEMO-ACCOUNTS.md) |
| Accurate comparison research | [docs/research/accurate-comparison/](./docs/research/accurate-comparison/plan.md) · [2026-11-20 decision](./docs/research/accurate-comparison/2026-11-20_decision.md) |
| PRD baseline (curated) | [current-implementation.md](./current-implementation.md) |

## Living docs (`docs/`)

Index lengkap: [docs/00_INDEX.md](./docs/00_INDEX.md)

| Area | Files |
|------|--------|
| Implementation | [CURRENT-IMPLEMENTATION.md](./docs/CURRENT-IMPLEMENTATION.md) · [FEATURE-CATALOG.md](./docs/FEATURE-CATALOG.md) |
| Architecture & API | [ARCHITECTURE.md](./docs/ARCHITECTURE.md) · [API.md](./docs/API.md) |
| Deploy | [DEPLOY.md](./docs/DEPLOY.md) · [DEPLOY-VPS.md](./docs/DEPLOY-VPS.md) |
| Release | [CHANGELOG.md](./docs/CHANGELOG.md) · [NEXT-PRD-BRIEF.md](./docs/NEXT-PRD-BRIEF.md) |
| Spek V2 | [PRD/PRD-V2.md](./docs/PRD/PRD-V2.md) · [SRS-V2.md](./docs/PRD/SRS-V2.md) · [SDD-V2.md](./docs/PRD/SDD-V2.md) |
| Spek V1 (mirror) | [docs/v1/](./docs/v1/PRD.md) |
| QA & review | [qa/2026-10-29_api-review.md](./docs/qa/2026-10-29_api-review.md) — review desain API: 6 temuan (pembayaran tanpa cek peran/nominal, rate limit, 61 body tanpa validasi, pagination, header keamanan) beserta perbaikannya |

## Edit workflow

1. Ubah dokumen **di folder wiki ini** (bukan di repo `dnFinance/`).  
2. Commit **company-wiki**.  
3. Repo app: hanya update `README.md` jika quick start / link berubah.
