# Source 16 — dnFinance codebase audit (bank + fixed assets + adjacent)

> **Author:** Dozer  
> **Date:** 2026-11-20

| Field | Value |
|-------|-------|
| Path | `/Users/dozer-entropi/dozer/dnFinance` |
| Type | primary / internal product evidence |
| Accessed | 2026-11-20 |
| Credibility | high for code presence; medium for production ops |
| Bias | product-owner codebase |

## Method

Code exploration of NestJS bank + fixed-assets modules, UI screens, specs, and adjacent modules (period close, warehouse, manufacturing nav, tax export). Cross-checked against stale wiki catalogs dated 2 Aug 2026.

## Bank (`apps/backend/src/bank/*`)

- Routes under `/api/v1/bank`: accounts CRUD, `import`, `auto-match`, statement-lines match/unmatch/ignore, reconciliation report.
- Import: **CSV only** via `parseBankStatementCsv` (date/description/amount or debit/credit).
- Matching: ±3 days, exact amount, 1:1 auto; else manual. Matches existing GL — does **not** create journals from unmatched bank lines.
- UI labels many internet-banking types (Accurate-style) but live feed is not connected; E-Banking UI states credentials/sync not live.
- Tests: `bank.service.spec.ts` (~12 cases) cover CSV/match/reconcile math.
- Persistence: `bank-store.json` (+ optional Postgres snapshot elsewhere) — not Accurate-grade managed cloud DB.

## Fixed assets (`apps/backend/src/fixed-assets/*`)

- Full register lifecycle: create/list/update, depreciation schedule (straight-line / declining / none), fiscal PMK-style tax categories, disposal, edit/revalue, location transfer.
- Monthly depreciation handler via scheduler → real `postLedgerEntry`.
- Large `fixed-assets.service.spec.ts` (~56 tests across 7 describe blocks).
- Status: near SMB production for fixed-asset + GL behavior; still JSON submodule store.

## Adjacent closes vs Oct-2024 “missing” list

| Area | Code signal Nov 2026 |
|------|----------------------|
| Period close | `CompanyService.closePeriod` / `reopenPeriod`; UI tutup buku |
| Warehouse / opname | `WarehouseModule` + frontend warehouse pages |
| Manufacturing | Nav + job orders / material / finish — **light**, not full BOM/MRP costing suite |
| Reports | ~47 catalog entries — not “200+” |
| POS / e-commerce import | UI stubs; Moka/Pawoon etc. marked not available |
| SmartLink Tax | CSV e-Faktur / SPT helpers — **no live DJP** |
| Multi-branch | `branchId` on docs — not full consolidation product |

## Conflict with wiki docs

`FEATURE-CATALOG.md` / `CURRENT-IMPLEMENTATION.md` / `IMPLEMENTATION-STATUS.md` (2 Aug 2026) still describe bank/FA as absent or Phase-3-only. **Code is ahead of wiki.** Treat wiki as stale for parity claims until catalog is regenerated.
