# dnFinance — Feature Catalog (production finance core)

> **Author:** Dozer  
> **UpdatedAt:** 2026-11-22  
> **Spec:** PRD/SRS/SDD V2 + post-V2 finance modules in `dnFinance/`  
> **Note:** Replaces stale 2 Aug 2026 snapshot. Status reflects **code**, not marketing claims vs Accurate.

## Cara membaca

| Status | Arti |
|--------|------|
| **Available** | Ada di UI/API + dipakai production-path |
| **Conditional** | Ada, butuh env (Postgres/Redis/Gmail) |
| **Partial** | Kerja, dengan batasan yang disebut |
| **Stub / Roadmap** | UI shell atau belum; jangan dijual |

## Finance core (target 100% wave — Nov 2026)

| Area | Status | Catatan |
|------|--------|---------|
| COA + industry templates | Available | |
| Journal draft / post / approval | Available | Reject via email token **Available** |
| GL + trial balance / P&L / BS / CF | Available | |
| Period close hard lock | Available | `periodCloseChecker` blocks `postLedgerEntry` / `postGl` / `postJournal` |
| Proses akhir bulan | Available | FX rates + FA depreciation + **unrealized FX**; optional **kunci periode** on save |
| Tutup periode (hard lock) | Available | UI `/company?tab=tutup-periode` + API close/reopen |
| AR invoice + partial payment | Available | Void payment: `POST /invoices/:id/payments/:paymentId/void` |
| AP bill + **partial payment** | Available | Status `partially_paid`; void via `POST /purchasing/bill-payments/:id/void` |
| Bill/journal email approval | Available | |
| Bank CSV import + auto/manual match | Available | |
| Bank create GL from unmatched | Available | API + Rekonsiliasi UI **Buat Jurnal** |
| Live bank feed (SmartLink API) | Stub | Metadata Jenis Internet Banking only |
| Fixed assets + GL depreciation | Available | Fiscal schedule + monthly cron + month-end/tutup buku hook |
| Perbedaan penyusutan (komersial vs fiskal) | Available | `GET /fixed-assets/fiscal-difference` + report screen |
| Cash vouchers (KK/KM/TB) | Available | Deferral / penangguhan masih Partial |
| Warehouse / opname / transfer | Available | |
| Tax CSV e-Faktur CTAS | Partial | **Legacy** flat CSV; prefer XML |
| Tax Coretax XML + checklist | Available | `GET /tax/efaktur-coretax/export` + `/checklist` (schema pin; no PJAP upload) |
| SPT PPN / PPh helpers | Partial | Aggregation/export; PJAP connect stub |
| Unrealized FX (month-end) | Available | Revaluasi AR/AP + reverse periode lalu di Proses Akhir Bulan |
| Owner pulse (dashboard) | Available | cash, overdue AR, open AP, `period_locked` |
| Reports launcher | Partial | Core tiles routed (incl. perbedaan penyusutan); many Accurate-parity tiles still disabled |
| Manufacturing / POS / e-commerce | Stub / Partial | Job-order light; POS/marketplace imports not available |
| Persistence | Partial | Core + **bank/FA module blobs** mirrored to Postgres (`module_snapshots`) when `DATABASE_URL` set |

## Identity & multi-tenant

| Fitur | Status |
|-------|--------|
| Register / login / RBAC | Available |
| Tier user limits | Available |
| Demo tenant seed | Available |

## Out of scope for “finance 100%” claim

- Live SmartLink e-Banking / e-Payment / VA
- Live SmartLink Tax / DJP upload
- Accurate POS / marketplace OAuth
- Full manufacturing MRP
- Normalized relational Postgres for every module store

## Related

- Decision pack: [research/accurate-comparison/2026-11-20_decision.md](./research/accurate-comparison/2026-11-20_decision.md)
- Implementation status: [IMPLEMENTATION-STATUS.md](./IMPLEMENTATION-STATUS.md)
