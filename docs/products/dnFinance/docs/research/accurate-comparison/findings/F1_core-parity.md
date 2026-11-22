# F1 — dnFinance already covers the accounting core

Confidence: high for code-level capability; medium for production readiness.

The repository shows double-entry journals, GL, AR/AP, invoice and bill flows, Indonesian tax helpers, inventory movements, approvals, tenant isolation, RBAC, and core reports. This is enough to position dnFinance as an accounting MVP rather than a spreadsheet wrapper.

**2026-11-20 addendum:** Code now also includes bank CSV reconcile, fixed-asset register with GL depreciation, and period close — ahead of the Aug 2026 wiki catalog. Core claim strengthens; production-trust caveat still applies.

The important qualification is operational readiness: the current baseline still marks PostgreSQL, Redis/Bull, Gmail, and staging deployment as conditional. Therefore “feature exists” and “customer can depend on it in production” must remain separate product states.

Evidence: [Source 01](../sources/01_dnfinance-baseline.md), [Source 16](../sources/16_dnfinance-code-bank-assets-2026-11.md).
