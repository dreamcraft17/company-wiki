# dnPeople — GTM Implementation (90 hari)

> **Author:** Dozer  
> **Date:** 2026-11-27  
> **Evidence:** [research/product-market-reset-2026-10-02/2026-10-02_decision.md](research/product-market-reset-2026-10-02/2026-10-02_decision.md) · [PAYROLL-TRUST-BOUNDARY.md](./PAYROLL-TRUST-BOUNDARY.md)

## Bottom line

Stop treating dnPeople seperti produk matang. Treat sebagai **design partner program** untuk **retail/F&B multi-outlet (50–300 karyawan)** dengan satu demo workflow: **aturan pusat → override cabang → approval → payroll preview → evidence → payslip/export** (customer bayar via bank sendiri).

**Positioning locked:** Evidence + preview + multi-lokasi + hitung + payslip — **bukan** custody / disbursement / EWA.

## North Star (company-level)

**Weekly active tenants completing:** import karyawan + ≥1 payroll preview **or** ≥10 attendance approvals with audit trail.

Instrument di **`/admin/analytics/north-star`** (+ export manual dari tabel mingguan). Leads audit: **`/admin/marketing/leads?kind=AUDIT`**.

## Minggu 1–2 — Motion

| Task | Owner | Done when |
|------|-------|-----------|
| WhatsApp workflow audit live (site + contact) | Eng ✅ | `contact-links.ts`, `/contact` |
| List 50 target accounts (retail/F&B Jakarta+Bali) | Founder | Sheet dengan HR contact |
| Script audit 30 menit (BD panduan §5–6) | Founder | Dipakai 5x |
| Early release: syarat feedback 2x/bulan | Founder + Eng ✅ | [GTM-EARLY-RELEASE-FEEDBACK-EMAIL-TEMPLATE.md](GTM-EARLY-RELEASE-FEEDBACK-EMAIL-TEMPLATE.md) · form di `/billing` |

## Minggu 3–6 — Discovery

| Task | Method |
|------|--------|
| 12 interviews retail/F&B | product-research generative |
| Record: payroll pain, WA approval, multi-outlet | Tag `[PAIN]`/`[BEHAVIOR]` |
| 3 sandbox demos/week | Bukan full module tour — **Evidence exhibit** narrative |

## Minggu 7–12 — Pilot

| Task | Target |
|------|--------|
| 2 design partners | STARTER/PRO, paid or nominal after early release |
| Payroll proof pack | Screenshot + export + signed checklist |
| 1 case study draft | Even anonymous "Outlet chain, 120 HC" |

## Marketing ideas (curated — jangan scatter)

1. **Founder-led WhatsApp audit** 🟢 — primary CTA channel.
2. **Workflow checklist PDF** 🟢 — [`/resources/payroll-evidence-checklist`](/resources/payroll-evidence-checklist) (print-to-PDF).
3. **LinkedIn posts** 🟢 — 1/minggu: masalah WA approval (bukan fitur list).
4. **Comparison page Talenta** 🟡 — only after pilot proof.
5. **Google Ads HRIS** 🔴 — pause until message validated.

## Product freeze (until 2 pilots)

- No v16 Module 4–8 (marketplace, benchmarking); **EWA / salary disbursement frozen** even after pilots until [PAYROLL-TRUST-BOUNDARY.md](./PAYROLL-TRUST-BOUNDARY.md) gates.
- No native app.
- OK: retail/F&B **setup template**, activation metrics, trust page / FAQ updates (non-custodial payroll copy).

## Kill / pivot criteria (day 90)

- **Green:** 2+ pilots active, payroll preview used monthly.
- **Yellow:** pipeline tapi no paid — extend 60 hari, tighten ICP.
- **Red:** 0 pilot after 30 audits — pivot to services-led or single-module wedge.

## Engineering

Status **100%** untuk scope repo: [GTM-ENGINEERING-STATUS.md](./GTM-ENGINEERING-STATUS.md)

## Links

- BD: [DNPEOPLE-PANDUAN-BUSINESS-DEVELOPMENT.md](DNPEOPLE-PANDUAN-BUSINESS-DEVELOPMENT.md)
- Wedge research: [feature-research-2026-09-19](research/feature-research-2026-09-19/2026-09-19_decision.md)
