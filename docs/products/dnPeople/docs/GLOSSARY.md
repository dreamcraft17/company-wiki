---
owner: Dozer
status: active
canonical: true
last_reviewed: 2026-11-27
review_cadence: quarterly
---

# dnPeople Canonical Glossary

> **Author:** Dozer

This is the canonical terminology reference for dnPeople documentation. Feature, PRD, support, and operations documents should link here instead of redefining these terms.

| Term | Canonical definition |
|------|----------------------|
| API | Application Programming Interface; dnPeople's backend exposes versioned REST endpoints under `/api/v1`. |
| Custody (payroll) | Holding or controlling employee wage funds. **Out of scope** for dnPeople — see [PAYROLL-TRUST-BOUNDARY.md](./PAYROLL-TRUST-BOUNDARY.md). |
| Disbursement (payroll) | Paying salary into employee bank accounts via the vendor. **Out of scope** for dnPeople. |
| DOKU | Default payment provider for **tenant subscription** billing (not employee salary payout). |
| Early Release | Soft-launch program: akses unlimited gratis + feedback berkala (istilah publik; bukan jargon internal). |
| EWA | Earned Wage Access / “gaji di depan”. **Frozen** until trust-boundary gates. |
| Evidence (payroll) | Audit trail / checklist / timeline proving who changed what before payroll finalize. |
| HR | Human Resources; the organizational function and the dnPeople role that manages employee operations within its permitted scope. |
| HRIS | Human Resources Information System. |
| Payslip | Employee salary statement (PDF/print/export) produced after calculation — not proof of bank transfer. |
| Payroll (dnPeople) | Calculate + preview + evidence + payslip/export. Transfer remains at the customer's bank/gateway/bureau. |
| Preview (payroll) | Pre-finalize review of calculated amounts before closing a payroll run. |
| QRIS | Quick Response Code Indonesian Standard, the Indonesian national QR payment standard. |
| RPO | Recovery Point Objective: the maximum acceptable amount of data loss measured in time. |
| RTO | Recovery Time Objective: the maximum acceptable time to restore service. |
| SDD | Software Design Document. |
| SRS | Software Requirements Specification. |
| SOP | Standard Operating Procedure. |
| SUPER_ADMIN | Platform-level role for internal administration across companies. |
| COMPANY_ADMIN | Company-level administrator role scoped to one company. |
| Xendit | Alternate payment provider integration for **subscription** invoice checkout and webhooks (not salary disbursement). |

## Terminology rules

1. Use `DOKU` as the default **subscription** payment provider; `Xendit` / Midtrans are alternatives or historical. Never describe these as employee salary disbursement rails unless a future trust-boundary decision explicitly opens that scope.
2. Use `QRIS` only for the Indonesian QR payment standard; do not expand it as “Unified QR” or “Unified QR Standard.”
3. Use `API` for the interface and `recurring billing` or `subscription billing` for the payment capability; do not use API as a billing synonym.
4. Use role names exactly as implemented in `backend/prisma/schema.prisma`.
5. Say **payroll calc / preview / payslip** — not “kami cairkan gaji” / custody / EWA — unless citing the frozen roadmap with the trust boundary.
