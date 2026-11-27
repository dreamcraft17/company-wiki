---
owner: Dozer
status: active
canonical: true
last_reviewed: 2026-09-15
review_cadence: monthly
---

# dnPeople — Docs Index (repo)

**Owner:** Dozer (CEO + Tech Lead)  
**Company:** DN Tech (PT. Dozer Napitupulu Technology)  
**Brand:** DnPeople  
**UpdatedAt:** November 27, 2026
**Status:** PRD v5–**v15.0** complete · **DOKU payment live + billing UI + grouped nav + logo3** (Sep 2026) · next = **PRD v16.0 Module 4** (frozen) · **payroll trust boundary locked**
**Codebase:** ~96 pages · ~60 route modules · **129** models · **81** tests  
**Production:** `https://hris.dntech.id` · API `https://api.hris.dntech.id`
**Contact:** info@dntech.id  
**Wiki mirror:** `company-wiki/docs/products/dnPeople/`

> **Payroll positioning (locked):** [PAYROLL-TRUST-BOUNDARY.md](./PAYROLL-TRUST-BOUNDARY.md) — evidence + preview + multi-lokasi + hitung + payslip; transfer di bank customer; no custody/EWA  
> **Soft launch:** [RELEASE-READY.md](./RELEASE-READY.md) + [LAUNCH-GATE-CHECKLIST.md](./LAUNCH-GATE-CHECKLIST.md) · **GTM compliance:** [GTM-SOFT-LAUNCH-COMPLIANCE-POSITIONING.md](./GTM-SOFT-LAUNCH-COMPLIANCE-POSITIONING.md) · **Talenta incident capacity:** [research/talenta-incident-2026-11/2026-11-27_decision.md](./research/talenta-incident-2026-11/2026-11-27_decision.md)  
> **Dasar PRD berikutnya:** [NEXT-PRD-BRIEF.md](./NEXT-PRD-BRIEF.md) · **Prep lengkap v16.0:** [PRD/dnpeople-prd-v16.0-prep-id.md](./PRD/dnpeople-prd-v16.0-prep-id.md)  
> **Baseline panjang:** [CURRENT-IMPLEMENTATION.md](./CURRENT-IMPLEMENTATION.md) — next greenfield Module 4–8 → **v16.0**  
> **Demo creds on UI:** ditampilkan by default (public sandbox **FREE** tier) — lihat [DEMO-ACCOUNTS.md](./DEMO-ACCOUNTS.md); sembunyikan dengan `NEXT_PUBLIC_SHOW_DEMO_CREDS=false`

## Documentation governance

| Document | Purpose |
|----------|---------|
| [BUSINESS-OPERATIONS-KNOWLEDGE-AUDIT.md](./BUSINESS-OPERATIONS-KNOWLEDGE-AUDIT.md) | Documentation-health findings and remediation plan |
| [GLOSSARY.md](./GLOSSARY.md) | Canonical product, engineering, and operations terminology |
| [CURRENT-IMPLEMENTATION.md](./CURRENT-IMPLEMENTATION.md) | Source of truth for the implemented stack and current capabilities |

Canonical operational documents must declare `owner`, `status`, `canonical`, `last_reviewed`, and `review_cadence` metadata. Documents under `docs/PRD/`, `docs/PG/`, `docs/xendit/`, and `docs/legal/legal2/` that describe superseded versions are historical references unless this index explicitly marks them current.

## Reference and historical documents

These pages are intentionally linked for discoverability. Their metadata marks them `canonical: false`; use them for context only and prefer the current implementation, Xendit, legal, and operational documents above.

- [Midtrans comprehensive SDD](./PG/dnpeople-sdd-midtrans-comprehensive-v2.0-id.md)
- [Midtrans comprehensive SRS](./PG/dnpeople-srs-midtrans-comprehensive-v2.0-id.md)
- [Navigation visibility fix](./PRD/dnpeople-navigation-tier-visibility-fix-detailed.md)
- [PRD v15.2 routing](./PRD/dnpeople-prd-v15.2-super-admin-routing-id.md)
- [PRD v16 career marketplace](./PRD/dnpeople-prd-v16.0-career-marketplace-id.md)
- [PRD v17 HR chatbot](./PRD/dnpeople-prd-v17.0-hr-chatbot-rag-id.md)
- [SDD v8 security](./PRD/dnpeople-sdd-v8.0-security-stability-id.md)
- [SDD v10 operations](./PRD/dnpeople-sdd-v10.0-operations-id.md)
- [SDD v11 go-live](./PRD/dnpeople-sdd-v11.0-go-live-execution-id.md)
- [SDD v11.1 website](./PRD/dnpeople-sdd-v11.1-landing-page-website-id.md)
- [SDD v12 tier consolidation](./PRD/dnpeople-sdd-v12.0-tier-consolidation-id.md)
- [SDD v13 talent](./PRD/dnpeople-sdd-v13.0-talent-implementation.md)
- [SDD v15.2 routing](./PRD/dnpeople-sdd-v15.2-super-admin-routing-id.md)
- [SDD v16 career marketplace](./PRD/dnpeople-sdd-v16.0-career-marketplace-id.md)
- [SRS v8 security](./PRD/dnpeople-srs-v8.0-security-stability-id.md)
- [SRS v10 operations](./PRD/dnpeople-srs-v10.0-operations-id.md)
- [SRS v11 go-live](./PRD/dnpeople-srs-v11.0-go-live-execution-id.md)
- [SRS v11.1 website](./PRD/dnpeople-srs-v11.1-landing-page-website-id.md)
- [SRS v12 tier consolidation](./PRD/dnpeople-srs-v12.0-tier-consolidation-id.md)
- [SRS v13 talent](./PRD/dnpeople-srs-v13.0-talent-matrix-requirements.md)
- [SRS v15.2 routing](./PRD/dnpeople-srs-v15.2-super-admin-routing-id.md)
- [SRS v16 career marketplace](./PRD/dnpeople-srs-v16.0-career-marketplace-id.md)
- [Tier consolidation summary](./PRD/dnpeople-v12.0-summary-and-changes.md)
- [Next implementation planning](./Planning/dnpeople-next-implementation-steps-id.md)
- [PRD v9 launch planning](./Planning/dnpeople-prd-v9.0-launch-readiness-checklist-id.md)
- [Dashboard design system](./design/CUSTOMER-DASHBOARD-DESIGN-SYSTEM.md)
- [DPA template](./legal/DPA-TEMPLATE.md)
- [Current privacy policy](./legal/PRIVACY-POLICY.md)
- [Current terms of service](./legal/TERMS-OF-SERVICE.md)
- [Legacy legal PRD](./legal/legal2/dnpeople-prd-legal-docs-management-v1.0-id.md)
- [Legacy privacy specification](./legal/legal2/dnpeople-privacy-policy-v1.0-id-seo.md)
- [Legacy legal SDD](./legal/legal2/dnpeople-sdd-legal-docs-management-v1.0-id.md)
- [Legacy legal SRS](./legal/legal2/dnpeople-srs-legal-docs-management-v1.0-id.md)
- [Legacy terms specification](./legal/legal2/dnpeople-terms-conditions-v1.0-id-seo.md)

| File | Deskripsi |
|------|-----------|
| [**DNPEOPLE-PANDUAN-BUSINESS-DEVELOPMENT.md**](./DNPEOPLE-PANDUAN-BUSINESS-DEVELOPMENT.md) | Panduan BD/sales: ICP, demo, harga, handoff CS |
| [**DNPEOPLE-BISNIS-FITUR-LAYANAN.md**](./DNPEOPLE-BISNIS-FITUR-LAYANAN.md) | **Bisnis, paket, layanan ops, fitur per modul** (sales/onboarding) |
| [**DNPEOPLE-HRIS-OVERVIEW.md**](./DNPEOPLE-HRIS-OVERVIEW.md) | **Penjelasan produk lengkap dalam 1 file** — mulai di sini |
| [PRD/DNPEOPLE-TIER-PACKAGING-RECOMMENDATION-2026-09-19.md](./PRD/DNPEOPLE-TIER-PACKAGING-RECOMMENDATION-2026-09-19.md) | **Rekomendasi placement fitur per paket** — draft for review |
| [PRD/DNPEOPLE-PAYROLL-REVIEW-EVIDENCE-DEMO-2026-09-19.md](./PRD/DNPEOPLE-PAYROLL-REVIEW-EVIDENCE-DEMO-2026-09-19.md) | **Script demo dan acceptance proof payroll review/evidence** — ready for demo |
| [PRD/DNPEOPLE-TIER-PACKAGING-VALIDATION-2026-09-19.md](./PRD/DNPEOPLE-TIER-PACKAGING-VALIDATION-2026-09-19.md) | **Interview instrument dan decision rule pricing/roadmap** — ready for field validation |
| [A11Y-TESTING.md](./A11Y-TESTING.md) | **Aksesibilitas WCAG 2.2 AA** — Playwright + axe, keyboard, manual checklist |
| [CHAOS-ENGINEERING.md](./CHAOS-ENGINEERING.md) | **Chaos engineering** — hipotesis, 3 experiment awal, game day, VPS scripts |
| [NEXT-PRD-BRIEF.md](./NEXT-PRD-BRIEF.md) | **Brief PRD v16.0** — baca ini dulu (1 halaman) |
| [PRD/dnpeople-prd-v16.0-prep-id.md](./PRD/dnpeople-prd-v16.0-prep-id.md) | **Persiapan PRD v16.0 lengkap** — user stories, open questions, DoD |
| [PROJECT-OVERVIEW.md](./PROJECT-OVERVIEW.md) | Ringkasan produk & roadmap |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Arsitektur v7.0+ |
| [API.md](./API.md) | Referensi API |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Setup lokal & production checklist |
| [SUPABASE.md](./SUPABASE.md) | Koneksi database Supabase (PostgreSQL) |
| [VPS.md](./VPS.md) | Instalasi di VPS (Nginx, PM2, TLS) |
| [IMPLEMENTATION-STATUS.md](./IMPLEMENTATION-STATUS.md) | Matrix status fitur per MVP/PRD |
| [FEATURE-CATALOG.md](./FEATURE-CATALOG.md) | Daftar lengkap fitur existing, conditional, dan roadmap |
| [PRD/DNPEOPLE-WEBSITE-MARKETING-IMPLEMENTATION-2026-09-17.md](./PRD/DNPEOPLE-WEBSITE-MARKETING-IMPLEMENTATION-2026-09-17.md) | Spec implementasi positioning, copy, CTA, SEO, analytics, dan acceptance website |
| [PRD/MARKET-FEATURE-OPPORTUNITY-2026-09-17.md](./PRD/MARKET-FEATURE-OPPORTUNITY-2026-09-17.md) | Review fitur implementasi terbaru, kategori pasar, segmen prioritas, dan rencana validasi |
| [research/AI-ASSISTANT-VALUE-DECISION-2026-09-23.md](./research/AI-ASSISTANT-VALUE-DECISION-2026-09-23.md) | **Keputusan positioning AI Assistant** — bukti pasar, batas aman, MVP, metrik, dan decision rule 60 hari |
| [PRD/DNPEOPLE-WELCOME-SEO-UX-RESEARCH-2026-09-17.md](./PRD/DNPEOPLE-WELCOME-SEO-UX-RESEARCH-2026-09-17.md) | Riset SEO, market category, UX, copy, dan prioritas optimasi landing page `/welcome` |
| [EVIDENCE-TIMELINE-IMPLEMENTATION.md](./EVIDENCE-TIMELINE-IMPLEMENTATION.md) | **Evidence Timeline** (P0 exception & evidence layer, phase 1) — who/what/why/approved-by-whom per employee |
| [USER-GUIDE.md](./USER-GUIDE.md) | Panduan pengguna (launch) |
| [ADMIN-GUIDE.md](./ADMIN-GUIDE.md) | Panduan admin / implementer |
| [FAQ-KNOWLEDGE-BASE.md](./FAQ-KNOWLEDGE-BASE.md) | FAQ & troubleshooting |
| [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) | Troubleshooting guide |
| [INTEGRATIONS.md](./INTEGRATIONS.md) | API keys, webhooks, OpenAPI |
| [SECURITY.md](./SECURITY.md) | Security customer-facing |
| [COMPLIANCE.md](./COMPLIANCE.md) | BPJS / PPh / UU PDP |
| [SECURITY-INCIDENT-RESPONSE.md](./SECURITY-INCIDENT-RESPONSE.md) | Incident response &lt;72h |
| [PENTEST-SCOPE.md](./PENTEST-SCOPE.md) | Scope pen-test eksternal |
| [CUSTOMER-ONBOARDING-PLAYBOOK.md](./CUSTOMER-ONBOARDING-PLAYBOOK.md) | Onboarding 10 langkah |
| [SLA-SUPPORT-POLICY.md](./SLA-SUPPORT-POLICY.md) | SLA & support |
| [legal/SLA-SERVICE-LEVEL-AGREEMENT-TEMPLATE.md](./legal/SLA-SERVICE-LEVEL-AGREEMENT-TEMPLATE.md) | Lampiran SLA kontrak pelanggan (draft) |
| [UU-PDP-COMPLIANCE-CHECKLIST.md](./UU-PDP-COMPLIANCE-CHECKLIST.md) | Checklist UU PDP |
| [RESTORE-DRILL-RUNBOOK.md](./RESTORE-DRILL-RUNBOOK.md) | Drill restore backup |
| [DEMO-ACCOUNTS.md](./DEMO-ACCOUNTS.md) | Akun demo seed (tier FREE — honest nav) |
| [LAUNCH-GATE-CHECKLIST.md](./LAUNCH-GATE-CHECKLIST.md) | Go/no-go checklist PRD v11.0 |
| [RELEASE-READY.md](./RELEASE-READY.md) | Soft-launch Agustus — apa yang sudah dikunci di kode vs ops |
| [SLA-COMMITMENT-RPO-RTO.md](./SLA-COMMITMENT-RPO-RTO.md) | RPO/RTO commitments |
| [legal/](./legal/) | Privacy, Terms, DPA templates |
| [PG/README.md](./PG/README.md) | **DOKU payment — gateway aktif/default, webhook, DOKU SNAP, dan alternatif gateway** |
| [xendit/dnpeople-prd-xendit-payment-v1.0-id.md](./xendit/dnpeople-prd-xendit-payment-v1.0-id.md) | **PRD Xendit v1.0 legacy/alternative** (+ SRS/SDD) — dipertahankan sebagai histori implementasi |
| [PG/README.md](./PG/README.md) | **Midtrans legacy** — spec historis; diganti Xendit Agustus 2026 |
| [PRD/dnpeople-prd-v15.0-admin-dashboard.md](./PRD/dnpeople-prd-v15.0-admin-dashboard.md) | **PRD v15.0** Admin dashboard & control panel (internal, SUPER_ADMIN) |
| [PRD/dnpeople-srs-v15.0-admin-requirements.md](./PRD/dnpeople-srs-v15.0-admin-requirements.md) | **SRS v15.0** admin acceptance criteria |
| [PRD/dnpeople-sdd-v15.0-admin-implementation.md](./PRD/dnpeople-sdd-v15.0-admin-implementation.md) | **SDD v15.0** admin technical implementation |
| [PRD/dnpeople-prd-v14.0-tutorial-onboarding.md](./PRD/dnpeople-prd-v14.0-tutorial-onboarding.md) | **PRD v14.0** In-app tutorial & onboarding (no video library) |
| [PRD/dnpeople-srs-v14.0-tutorial-requirements.md](./PRD/dnpeople-srs-v14.0-tutorial-requirements.md) | **SRS v14.0** tutorial/KB acceptance |
| [PRD/dnpeople-sdd-v14.0-tutorial-implementation.md](./PRD/dnpeople-sdd-v14.0-tutorial-implementation.md) | **SDD v14.0** tutorial/KB technical (video draft historical only) |
| [PRD/dnpeople-prd-v12.1-free-tier-50-emp-final.md](./PRD/dnpeople-prd-v12.1-free-tier-50-emp-final.md) | **PRD v12.1** FREE tier 50 emp final (LOCKED) |
| [PRD/dnpeople-srs-v12.1-free-tier-50-emp-final.md](./PRD/dnpeople-srs-v12.1-free-tier-50-emp-final.md) | **SRS v12.1** acceptance criteria |
| [PRD/dnpeople-sdd-v12.1-free-tier-50-emp-final.md](./PRD/dnpeople-sdd-v12.1-free-tier-50-emp-final.md) | **SDD v12.1** technical implementation |
| [PRD/dnpeople-prd-v12.0-tier-consolidation-id.md](./PRD/dnpeople-prd-v12.0-tier-consolidation-id.md) | **PRD v12.0** tier consolidation |
| [PRD/dnpeople-prd-v11.1-landing-page-website-id.md](./PRD/dnpeople-prd-v11.1-landing-page-website-id.md) | **PRD v11.1** landing page |
| [PRD/dnpeople-prd-v11.0-go-live-execution-id.md](./PRD/dnpeople-prd-v11.0-go-live-execution-id.md) | **PRD v11.0** go-live execution |
| [PRD/dnpeople-prd-v10.0-operations-launch-readiness-id.md](./PRD/dnpeople-prd-v10.0-operations-launch-readiness-id.md) | **PRD v10.0** ops & launch |
| [V5-SUBSCRIPTION-IMPLEMENTATION.md](./V5-SUBSCRIPTION-IMPLEMENTATION.md) | Subscription tier, billing, feature gating |
| [V6-ENTERPRISE-MULTITENANT-IMPLEMENTATION.md](./V6-ENTERPRISE-MULTITENANT-IMPLEMENTATION.md) | Isolation, SCIM, scoped RBAC, quota |
| [NEXT-PRD-BRIEF.md](./NEXT-PRD-BRIEF.md) | **Dasar utuh untuk menulis PRD berikutnya** |
| [CURRENT-IMPLEMENTATION.md](./CURRENT-IMPLEMENTATION.md) | **Baseline kanonik — detail panjang** |
| [AUDIT-FEATURE-BUG-PERFORMANCE.md](./AUDIT-FEATURE-BUG-PERFORMANCE.md) | Audit fitur, bug, dan performa (18 Jul 2026) + remediasi v8.0 |
| [PRD-COMPLIANCE-MATRIX.md](./PRD-COMPLIANCE-MATRIX.md) | Traceability acceptance criteria |
| [SECURITY-NFR-EVIDENCE.md](./SECURITY-NFR-EVIDENCE.md) | Bukti security & NFR |
| [CHANGELOG.md](./CHANGELOG.md) | Riwayat versi |
| [../README.md](../README.md) | Quick start |
| [PRD/dnpeople-prd-v8.0-security-stability-fixes-id.md](./PRD/dnpeople-prd-v8.0-security-stability-fixes-id.md) | **PRD v8.0** security & stability |

## Spec (company-wiki)

| Spec | Path |
|------|------|
| PRD | `company-wiki/docs/products/dnPeople/PRD/dnpeople-prd.md` |
| SRS | `company-wiki/docs/products/dnPeople/PRD/dnpeople-srs.md` |
| SDD | `company-wiki/docs/products/dnPeople/PRD/dnpeople-sdd.md` |
| PRD v8.0 | `company-wiki/docs/products/dnPeople/PRD/dnpeople-prd-v8.0-security-stability-fixes-id.md` |
| Wiki Index | `company-wiki/docs/products/dnPeople/00_INDEX.md` |

## SSOT

Edit langsung di folder ini. Repo `dnpeople/` hanya stub `docs/README.md` + seed legal di `backend/content/legal/`.

Opsional setelah rilis: `cp dnpeople/README.md company-wiki/docs/products/dnPeople/README.md`

---

*Last Updated: September 17, 2026*
