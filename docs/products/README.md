# Product Documentation Index

> **Author:** Dozer  
> **Date:** 2026-11-22

**Document Version**: 1.23
**Last Updated**: November 22, 2026
**Status**: Published
**Owner**: Dozer (CEO + Tech Lead + PM)

---

Semua dokumentasi produk DN Tech dikelompokkan per produk di folder ini. Halaman ini adalah **directory dan status snapshot**, bukan pengganti dokumentasi teknis tiap produk.

### Cara membaca index ini

1. Mulai dari `00_INDEX.md` atau `README.md` pada folder produk.
2. Ikuti dokumen yang ditandai sebagai **SSOT** bila ada perbedaan antara app repo dan wiki.
3. Anggap status, commit, dan jumlah test sebagai snapshot saat sinkronisasi terakhir—cek dokumen produk untuk kondisi terbaru.

> **Aturan SSOT:** jangan menyalin PRD, SRS, atau status implementasi ke index ini. Simpan detailnya di folder produk dan tautkan dari sini.

### Leadership & ownership (DN Tech internal)

| Role | Nama | Cakupan |
|------|------|---------|
| **CEO** | Dozer | Strategi perusahaan, BD, keputusan investasi produk internal |
| **Tech Lead** | Dozer | Arsitektur, engineering standards, release & infra portfolio internal |
| **PM (Product Management)** | Dozer | PRD, roadmap, prioritas fitur, stakeholder produk internal |
| **Finance** | Nur Annisa Sofyan | Keuangan, invoicing, budgeting |

Posisi CTO / VP Product (formal) / Head of Design / COO masih **vacant** — fungsi **Tech Lead + PM** dipegang Dozer secara interim.

> **DOVA** (produk klien) dokumentasi tim & role terpisah di [`dova/`](./dova/00_INDEX.md) — tidak di-update di blok ownership internal ini.

## 📦 Products

| Product | Folder | Docs | Status | Repository |
|---------|--------|------|--------|------------|
| **DN Tech Compro** | [dntech/](./dntech/00_INDEX.md) | Index + product docs | Production + **relaunch** · **v0.10.0** · HEAD `95ca50e` · blog AI Gemini teks + OpenAI cover | `dntech` |
| **dnPeople HRIS** | [dnPeople/](./dnPeople/00_INDEX.md) | Living + PRD v15 + **v1.1.2** + **GTM** + DOKU PG + **payroll trust boundary locked** (evidence/preview/hitung/payslip; no custody/EWA) | Production · **GTM motion live** · **v16+ frozen** · HEAD `208fde2` · **223/223** tests · ops gates Conditional | `dnpeople` |
| **dnCore (ERP)** | [dnpeople-erp/](./dnpeople-erp/00_INDEX.md) | PRD/SDD/SRS + refactor + deployment | Express + Remix · PM2/Nginx · 408/88 | `ERP` |
| **dnShop Finance** | [dnShopee/](./dnShopee/00_INDEX.md) | Living + SOPI + **v2.2** PRD/SRS/SDD + changelog + review bundle | **v2.2.1** shipped · next **v3.0** · app `576021c` | `dnShopee` |
| **dnAccounting** | [dnFinance/](./dnFinance/00_INDEX.md) | **SSOT wiki** · [README](./dnFinance/README.md) · finance-core + Wave A/B/C · [PILOT-READY](./dnFinance/docs/PILOT-READY.md) · Accurate research Nov 20 | Finance-core **100% (logic)** · pilot-ready checklist · last verified **458** tests | `dnFinance` |
| **DuaVulnScanner** | [dvs/](./dvs/00_INDEX.md) | PRD/SRS/SDD + MVP scaffold | Week 1 scaffold · passive scanner | `dvs` |
| **DOVA** | [dova/](./dova/00_INDEX.md) | Full docs + PRD/SRS/SDD + **All-features** (101) + QA/release audit + **Bundle Feature PRD/SDD** | **v0.5.4** production live (app `f10c79f`) · DOVA AI widget UX fix · bundles on `stg` (`5ce09c4`) · [dova.dntech.id](https://dova.dntech.id) | `dova` + **`dova-comp-wiki`** |
| **Nearwork (NextWork)** | [nearwork/](./nearwork/00_INDEX.md) | Living + **BUSINESS-MODEL** + **FEATURE-CATALOG** | **V2 + v2.1 DoD Done** · PSP GA Conditional · HEAD `3983ddf` | `nextwork` |
| **Threads Automation** | [threads-automation/](./threads-automation/00_INDEX.md) | Living docs + PRD/SRS/SDD + NEXT-PRD-BRIEF (**26** markdown) + **NestJS v3.2** subsection (separate repo) | MVP in repo · live publish Conditional · 2nd impl (NestJS/Next.js) backend+frontend done, review pending fixes | `auto` + `threads-automation` |
| **Trusted Jurist (TJ)** | [tj/](./tj/00_INDEX.md) | **17** markdown | Go-live readiness | `tj` |
| **Propose (Entro LY)** | [propose/](./propose/00_INDEX.md) | 1 DOCX | Proposal | `propose` |
| **Porto** (personal) | [porto/](./porto/00_INDEX.md) | Pointer only | Personal portfolio · Studio Ledger UI · **SSOT `private-wiki/porto/`** | `porto` |
| **PacaRent** | [pacarent/](./pacarent/00_INDEX.md) | Index + product docs | MVP testing · UI v3 · **membership mock** · API VPS + Vercel · HEAD `ca1769e` | `pacarent` |

**Catatan:** jumlah file markdown sengaja tidak dipelihara di index ini karena berubah setiap kali dokumentasi produk disinkronkan. Gunakan folder produk atau `find` untuk hitungan aktual.

---

## Recent sync notes

Catatan berikut adalah perubahan dokumentasi yang paling relevan. Riwayat lama tetap dipertahankan di bawah untuk konteks.

| Product | Sync | Change |
|---------|------|--------|
| **dnAccounting** | app `758246e` + local wave / wiki sync 2026-11-22 | **Finance-core 100% + Wave A/B/C** — period lock, AP/AR void, bank create-GL, FA fiscal-diff, PG `module_snapshots`, Coretax XML + checklist, unrealized FX · [PILOT-READY](./dnFinance/docs/PILOT-READY.md) · [FEATURE-CATALOG](./dnFinance/docs/FEATURE-CATALOG.md) · Accurate [2026-11-20 decision](./dnFinance/docs/research/accurate-comparison/2026-11-20_decision.md) · tests last verified **458** (re-run after wave) |
| **dnAccounting** | app `3dfb2d1` / wiki sync 2026-10-25 | **SSOT wiki** — living docs in [dnFinance/docs/](./dnFinance/docs/00_INDEX.md) + V1 `docs/v1/` · [FITUR-LENGKAP](./dnFinance/docs/FITUR-LENGKAP.md) · Accurate research · **224/224** tests |
| **PacaRent** | app `ca1769e` / wiki sync 2026-10-18 | **UI v3 + membership (mock)** — Plus/Pro/Pendamping Pro · `/membership` · tier cap booking · [MONETIZATION](./pacarent/docs/MONETIZATION-SUBSCRIPTION.md) · [membership research](./pacarent/docs/research/dating-app-membership-patterns-2026-10-17.md) |
| **PacaRent** | app `8bda7c9` / wiki sync 2026-10-14 | Hybrid prod testing — VPS API + Vercel · `git pull` auto-deploy · visitor GPS filter |
| **DN Tech Compro** | app `95ca50e` / wiki sync 2026-10-08 | **Blog AI providers** — Gemini primary untuk teks (draft/translate); cover blog **OpenAI only**; worker butuh `GEMINI_API_KEY` + `OPENAI_API_KEY` |
| **DN Tech Compro** | app `ab11862` / wiki sync 2026-09-27 | **Blog AI cover** — OpenAI size `1536x1024` (not `1536x864`); blog detail hero cover tidak crop |
| **DOVA** | app `f10c79f` / wiki sync 2026-09-27 | **DOVA AI widget UX** — user bubble white text on green; send button centered |
| **DN Tech Compro** | app `922b571` / wiki sync 2026-09-26 | **Hero + security review** — `hero_bg.png` on homepage; [`SECURITY-REVIEW-2026-09-26.md`](./dntech/docs/SECURITY-REVIEW-2026-09-26.md) (manual Git secret scan); **127+109** tests · blog content worker scaffold |
| **dnPeople HRIS** | wiki sync 2026-11-27 | **Payroll trust boundary locked** — Evidence + preview + multi-lokasi + hitung + payslip; transfer di bank customer; no custody/disbursement/EWA · [PAYROLL-TRUST-BOUNDARY.md](./dnPeople/docs/PAYROLL-TRUST-BOUNDARY.md) · Talenta-incident capacity [decision](./dnPeople/docs/research/talenta-incident-2026-11/2026-11-27_decision.md) |
| **dnPeople HRIS** | app `208fde2` / wiki sync 2026-10-02 | **GTM engineering 100%** — north star admin + CSV, marketing leads, WhatsApp motion, checklist, design-partner onboarding · **223/223** tests |
| **dnPeople HRIS** | app `4235ae5` / wiki sync 2026-10-02 | **GTM + PM/market reset** — 90-day design-partner program (retail/F&B 50–300 HC); freeze **PRD v16+**; mirrors [GTM-IMPLEMENTATION-90-DAYS.md](./dnPeople/docs/GTM-IMPLEMENTATION-90-DAYS.md) + [product-market-reset-2026-10-02](./dnPeople/docs/research/product-market-reset-2026-10-02/2026-10-02_decision.md); **216/216** tests unchanged |
| **dnPeople HRIS** | app `c54fa5a` / wiki sync 2026-09-26 | **Web traffic analytics + Gemini assistant** — first-party marketing page views (`POST /public/page-views`, `/admin/analytics/web-traffic`); assistant synthesis Gemini-primary with OpenAI-compatible fallback · **216/216** tests · **139** Prisma models · **41** migrations |
| **dnPeople HRIS** | app `55ec9ae` / wiki sync 2026-09-25 | **Plan catalog + assistant Professional+** — `/admin/tier-pricing` edits prices, trial months (Starter 4 / Professional 2, revocable), and catalog copy; `GET /subscription/plans`; HR assistant Professional+ · **214/214** tests · **138** Prisma models |
| **dnPeople HRIS** | app `09eca19` / wiki sync 2026-09-17 | **Evidence Timeline** (P0 "Exception & Evidence Layer" phase 1) — unified per-employee who/what/why/approved-by-whom view aggregating profile/attendance/leave/payroll audit trails; also fixed `/audit` to render before/after diffs it always had but never showed · **191/191** tests |
| **dnPeople HRIS** | wiki sync 2026-09-19 | **Feature research evidence pack** — wedge, segment screening, competitor baseline, UX journey, product-research study plan, dan refresh targets; no customer insight/persona promoted without field evidence |
| **dnPeople HRIS** | app `083edf8` / wiki sync 2026-09-21 | **Admin monitoring/alerting** — `/admin/health` now shows API errors and latency, DOKU webhook outcomes, DB/queue health, and threshold alerts; DOKU is the active/default payment gateway |
| **dnPeople HRIS** | app `33bedda` / wiki sync 2026-09-16 | **DOKU Checkout** added as third admin-switchable payment gateway (Xendit/Midtrans/DOKU), now the **default**; verified against official DOKU API docs; no unit tests yet for `doku.ts` (known gap) · **165/165** tests |
| **dnPeople HRIS** | app `cdccf89` | **Legal v1.1** (UU PDP/ITE) + sticky TOC · assistant v17 tools/RAG · **161** tests · seed `db:seed:legal` |
| **Porto** | app `5944230` / private-wiki sync 2026-09-27 | **Studio Ledger** public UI + case pages; deploy troubleshooting (`pdo_mysql`); living docs **not** mirrored here → `private-wiki/porto/` |
| **Porto** | app `7b041e6` · pointer | Personal portfolio indexed; living docs **not** mirrored here → `private-wiki/porto/` |
| **dnShop Finance** | app `576021c` / wiki `8fa99c9` | README **v2.2.1** + review bundle; tag **v2.2.1** |
| **DN Tech Compro** | app `84a2448` / wiki sync | `/about` **Founded by Dozer Napitupulu**; legal seed (privacy/terms); README test counts **206** |
| **Threads Automation** | app `threads-automation` (separate repo) / wiki sync 2026-09-14 | New **NestJS v3.2** implementation (static-token Graph API, no Playwright) documented under `docs/nestjs-v3.2/`: backend+frontend done, 29/29 tests, six-lens engineering review with open Critical/High findings not yet fixed |
| **DN Tech Compro** | app `8e3b8a7` / wiki sync | **Dashboard SEO/marketing copy** reference doc mirrored; hero deploy + CSS runbook on main |
| **DOVA** | `stg` `5ce09c4` / wiki sync 2026-09-15 | **Product bundles (backend)** — bundle CRUD, discovery, add-to-cart, atomic bundle checkout expanding into per-component order_items; migration `009_bundles.sql`; 206/208 unit tests passing; not yet in production, no FE integration yet |
| **DOVA** | app `642b165` / wiki sync | **Register success modal** (Bug-016) · **QA security checklist** (4/4 pass) · bcrypt + Paystack evidence doc |
| **DOVA** | app `71225e3` / wiki sync | **Inline registration OTP** on register page · legacy Profile verify · auth UI split layout · **158** unit tests |
| **DOVA** | app `972ffbc` | Admin user delete (cascade) · Customer copy in auth |
| **DOVA** | app `9e37a8a` / wiki sync | **All-features.md** (101 fitur) · mirror dari `dova-comp-wiki` · CEO doc dihapus · UAT-BUG-FIXES + PAYSTACK-TEST-MODE |
| **DOVA** | app `9e37a8a` / wiki sync | **FEATURE-CATALOG lengkap** — 11 modul · 151 tests · smoke 29+10 · profile self-service · auth OTP auto-resend |
| **DOVA** | app `dcb5c2f` / tag **v0.5.2** | Production live — release audit + QA docs mirrored |
| **DOVA** | app `00c8601` / wiki sync | **v0.5.0** — admin user management, Remember Me, backend hardening, supplier approve fix |
| **dnPeople HRIS** | app `a51d839` / wiki sync | **v1.1.0** — a11y CI (16 tests), payment idempotency, SUPER_ADMIN routing, `/metrics` token gate, demo creds, chaos scaffold; mirror README + CHANGELOG |
| **dnShop Finance** | SOPI + UI2 6 Agu | Wiki product baru: STATUS, FEATURE-CATALOG, SOPI PRD/SRS/SDD Implemented, NEXT-PRD-BRIEF → **v2.2** |
| **Threads Automation** | docs tree 24 Jul | Living docs di `auto/docs/` + wiki: status MVP, FEATURE-CATALOG, **NEXT-PRD-BRIEF** (live publish & media) |
| **dnPeople HRIS** | app `8a75871` / docs `e7cf0ca` | Soft-launch **release-ready**: secrets fail-closed, demo creds gated, smoke expanded, RELEASE-READY + launch checklist mirrored |
| **DuaVulnScanner** | scaffold 24 Jul | New product `dvs/` from PENTEST_TOOL prompts — PRD/SRS/SDD + Nest/Next MVP |
| **DOVA** | app `27db4da` | Full product docs tree: PRD/SRS/SDD, CURRENT-IMPLEMENTATION, catalog, API, runbook, progress/status |
| **dnCore (ERP)** | `fdc12c2` | Phase 8 close-out: revenue share, reseller, depth — **408** tests / **88** suites · **86** entities · **18** migrations |
| **TJ** | `d0e5382` | Design system fully wired — tokens, UI kit, layout sections, homepage refresh |
| **Nearwork (NextWork)** | app `3983ddf` / wiki sync | **BUSINESS-MODEL** + **FEATURE-CATALOG** + CURRENT-IMPLEMENTATION — V2 DoD done; 55 pages · 60 API · 42 models · 82 tests |
| **DN Tech Compro** | `8c5bd47+` | Jul 9 malam — homepage PRD Indonesia, hide tech/tim section, harga UMKM |
| **company-wiki** | — | dnPeople release-ready docs + DOVA current-phase |

---

## Navigasi cepat

### Berdasarkan tipe dokumen

| Type | Lokasi |
|------|--------|
| PRD (Product Requirements) | `*/PRD*`, `*/Docs/01-*`, `*PRD*.md` |
| SRS (Software Requirements) | `*/Docs/02-*`, `*SRS*.md` |
| SDD (Software Design) | `*/Docs/03-*`, `*SDD*.md`, `*SPEC*.md` |
| Implementation Guides | `*/v*/`, `*/update/` |
| Deployment | `*DEPLOYMENT*`, `*deploy*` |
| Project Status | `*STATUS*`, `*audit*`, `DESIGN_*`, `design_audit*` |

### Ringkasan produk (wiki root)

Dokumen ringkasan per produk ada di folder `products/`:

| # | File | Product |
|---|------|---------|
| 09 | [09_COMPRO_PRD.md](../../products/09_COMPRO_PRD.md) | Compro PRD Summary |
| 10 | [10_COMPRO_SPEC.md](../../products/10_COMPRO_SPEC.md) | Compro Spec Summary |
| 11 | [11_CAREERS_PRD.md](../../products/11_CAREERS_PRD.md) | Careers PRD Summary |
| 12 | [12_CAREERS_SPEC.md](../../products/12_CAREERS_SPEC.md) | Careers Spec Summary |

---

## Struktur folder

```
docs/products/
├── README.md                  # ← Anda di sini
├── dntech/                    # Company Profile Website
├── dnPeople/                  # dnPeople HRIS (Express + Next.js)
├── dnpeople-erp/              # dnCore ERP (Express + Remix) — path legacy; brand dnCore
├── dnShopee/                  # dnShop Finance (Shopee seller + pembukuan) — v2.2.1
├── dnFinance/                 # dnAccounting — wiki SSOT + Accurate comparison
├── aca/                       # Catat Duit — stub → private-wiki/aca/
├── porto/                     # Personal portfolio — stub → private-wiki/porto/
├── dvs/                       # DuaVulnScanner (pentest platform)
├── dova/                      # DOVA marketplace — full docs + PRD (MVP → operations launch)
├── nearwork/                  # Nearwork Platform
├── threads-automation/        # Threads Automation Tool
├── tj/                        # Trusted Jurist Law Firm website
└── propose/                   # Entro LY proposal (DOCX)

images/                        # Logo & assets per produk
├── dntech/
├── nearwork/
└── erp/
```

---

## Dokumen terkait

- [Company Wiki Index](../01_README.md)
- [Product Portfolio](../08_PRODUCTS.md)
- [FILE_MANIFEST](../../guidline/FILE_MANIFEST.md)

---

*Last Updated: October 27, 2026*
