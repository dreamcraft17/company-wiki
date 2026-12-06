---
owner: Dozer
status: review-required
canonical: false
last_reviewed: 2026-12-06
review_cadence: annual
---

# dnPeople Changelog

Format mengikuti [Keep a Changelog](https://keepachangelog.com/).

SemVer: **1.1.1 → 1.1.2** (patch — P1 dual-gateway billing sync and checkout paths; Unreleased: legal v1.1/v1.2, HR assistant v17)

**Author:** Dozer

---

## [Unreleased]

### Added
- HR assistant v17: Prisma fact tools, FAQ/policy lexical RAG, citations, ASK audit
- Legal ToS/PP **v1.1** (UU 27/2022, UU ITE / UU 1/2024) + sticky left table of contents on `/legal/*`
- Legal ToS/PP **v1.2**: AI Assistant processing, provider/sub-processor disclosure, human review, and no automated employment decisions

### Notes
- **161** unit tests pass (`npm test` in backend, includes selected frontend lib tests)
- Production legal pages need `npm run db:seed:legal` to publish v1.2 and trigger re-acceptance for the major legal change

---

## [1.1.2] — 2026-08-23

### Added
- Midtrans-aware `syncPaymentByOrderId` (return-url reconcile for SNAP, not only Xendit hosted checkout)
- `paymentSync.ts` helper + unit tests (`resolvePaymentSyncGateway`, gateway invoice detection)
- Public invoice pay page: Midtrans SNAP modal via `SnapCheckout` (parity with `/billing`)
- Ops docs: [SLO.md](./SLO.md), [ADR 0001 dual payment gateway](./adr/0001-dual-payment-gateway.md), [CTO + focused-fix assessment](./CTO-FOCUSED-FIX-ASSESSMENT.md)

### Changed
- `initiatePayment({ provider })` — explicit Xendit/Midtrans override for subscription billing API
- Admin Revenue & Billing: gateway-paid invoices link to **Payment Management** for refunds (not broken invoice refund modal)

### Notes
- **128** backend unit tests pass after P1 billing hardening
- Deploy migration `20260822100000_payment_pending_unique` if not yet applied on VPS
- Agent harness verified P1 locally (`.agent-harness/state.json` — internal)

---

## [1.1.1] — 2026-08-23

### Added
- Payment checkout reservation under PostgreSQL advisory lock + partial unique index on pending invoice/subscription (`20260822100000_payment_pending_unique`)
- `transitionPaymentStatus()` — conditional payment update prevents duplicate `onSettled` on concurrent webhooks
- `writeAuditLogRequired()` — strict audit for payroll finalize/mark-paid, admin login, role changes
- Startup warning when `XENDIT_SECRET_KEY` set but `XENDIT_WEBHOOK_TOKEN` missing (`billingStartup.ts`)
- CI job `dependency-audit` (`npm audit --audit-level=high` backend + frontend)
- CI commit lint on push to `main` (last 20 commits)
- Chaos script guard (`ALLOW_CHAOS=1`; blocks production hosts)
- Authenticated a11y tests: `/dashboard`, `/billing` after demo login
- Xendit webhook skip rules now compare transaction IDs (parity with Midtrans)

### Changed
- README v1.1.0 onboarding and ops refresh
- `CURRENT-IMPLEMENTATION.md` test/model counts (125 tests, ~130 models); CI audit gate documented
- Demo creds: client-bundle security note in `demoCredentials.ts` and `DEMO-ACCOUNTS.md`

### Fixed
- Concurrent payment webhooks could double-call `onSettled` (status-guarded update)
- Duplicate PENDING checkout rows on concurrent `initiatePayment` (advisory lock + DB index)
- Audit log FK failures silently dropped on P0 payroll/auth ops (now abort with 503)

### Security
- Payment concurrency hardening; P0 routes require durable audit writes

### Notes
- **Deploy:** `cd backend && npx prisma migrate deploy` on VPS
- Tag: `git tag -a v1.1.1 -m "Release 1.1.1 — payment concurrency and audit strict mode"`

---

## [1.1.0] — 2026-08-22

### Added
- Playwright + axe accessibility suite (16 public-page tests) and CI workflow `.github/workflows/a11y.yml`
- Chaos engineering docs and VPS scripts (`docs/CHAOS-ENGINEERING.md`, `backend/scripts/chaos/`)
- `writeAuditLogSafe()` — non-blocking audit writes with Sentry reporting
- Admin payment gateway switch (Midtrans ↔ Xendit) and live tier-pricing admin API
- Consolidated HRIS overview (`docs/DNPEOPLE-HRIS-OVERVIEW.md`)
- Payment idempotency query helper (`backend/src/lib/paymentIdempotency.ts`) + unit tests
- Webhook idempotency helpers (`backend/src/lib/paymentWebhook.ts`) + PR commit message lint (`scripts/lint-commits.sh`)
- PRD v15.2 SUPER_ADMIN auto-redirect to vendor console (`/admin`)

### Changed
- Billing UX: payable draft invoices show **Menunggu bayar** instead of **Pratinjau (trial)** when amount > Rp 0
- Midtrans sandbox accepts `Mid-server-*` keys from the new Midtrans dashboard
- WCAG color contrast on marketing footer, pricing excluded features, and demo credential hints
- SUPER_ADMIN seed supports multiple operator emails via `SUPER_ADMIN_EMAILS`
- Payment webhooks exempt from global `/api/v1` rate limit (Midtrans/Xendit retries no longer hit 429)
- `/metrics` closed in production when `METRICS_TOKEN` is unset (503 until configured)
- `audit_log_failures_total` Prometheus counter for silent audit write failures

### Fixed
- Admin login redirect loops / infinite loading (PRD v15.2 SUPER_ADMIN routing)
- Frontend TypeScript build for trial preview invoice helper
- Vendor admin console routing for SUPER_ADMIN
- Public demo credentials on `/login` after accidental production hide (public sandbox trial)

### Security
- Audit log FK failures no longer abort API requests (monitor Sentry `audit_log` + `audit_log_failures_total`)

### Notes
- **Deploy:** set `METRICS_TOKEN` on VPS before relying on `/metrics`; rebuild frontend after pull
- Commit lint: 6/20 commits since `248c433` pass Conventional Commits — enforce via PR job `commit-messages`
- Tag: `git tag -a v1.1.0 -m "Release 1.1.0 — billing, a11y, SUPER_ADMIN, ops hardening"`

---

## [2026-08-10] — Billing UI, grouped nav, brand logo

### Added
- **Grouped sidebar navigation** — 8 section labels di `navigationMenu.ts` + `AppShell`; flat mode untuk ≤8 item (employee view)
- **Billing page polish** — stat cards, tier cards dengan feature bullets, filter invoice (Semua/Perlu bayar/Lunas), sembunyikan pratinjau trial Rp 0, mobile card layout
- **Brand logo** — `/logo3.png` (tagline + by DN Tech) menggantikan `/logo1.png` di AppShell, marketing, login, careers, JSON-LD

### Changed
- [PRD/dnpeople-prd-v16.0-prep-id.md](./PRD/dnpeople-prd-v16.0-prep-id.md), [NEXT-PRD-BRIEF.md](./NEXT-PRD-BRIEF.md), [CURRENT-IMPLEMENTATION.md](./CURRENT-IMPLEMENTATION.md), [FEATURE-CATALOG.md](./FEATURE-CATALOG.md), [IMPLEMENTATION-STATUS.md](./IMPLEMENTATION-STATUS.md), [PROJECT-OVERVIEW.md](./PROJECT-OVERVIEW.md), [API.md](./API.md), [ARCHITECTURE.md](./ARCHITECTURE.md), [ADMIN-GUIDE.md](./ADMIN-GUIDE.md), [FAQ-KNOWLEDGE-BASE.md](./FAQ-KNOWLEDGE-BASE.md), [xendit/XENDIT-PAYMENT-SETUP.md](./xendit/XENDIT-PAYMENT-SETUP.md)

### Notes
- Asset lama `logo1.png` / `logo2.png` tetap di `frontend/public/` (legacy); canonical brand = **`logo3.png`**
- Invoice PDF export & metode bayar Xendit di riwayat — shipped earlier same day (`83468f8`, `d770f0a`)

---

## [2026-08-10] — PRD v16.0 preparation document

### Added
- [PRD/dnpeople-prd-v16.0-prep-id.md](./PRD/dnpeople-prd-v16.0-prep-id.md) — full prep: launch readiness (~68%), Aug 10 baseline, Module 4 user stories (CM-1…CM-52), data/API sketch, open questions, DoD checklist
- Updated [NEXT-PRD-BRIEF.md](./NEXT-PRD-BRIEF.md) and [00_INDEX.md](./00_INDEX.md) — billing PDF, grouped nav, auth fixes, ops blockers

---

## [2026-08-09] — Baseline docs refresh (PRD v16.0 prep)

### Changed
- Updated [NEXT-PRD-BRIEF.md](./NEXT-PRD-BRIEF.md), [CURRENT-IMPLEMENTATION.md](./CURRENT-IMPLEMENTATION.md), [IMPLEMENTATION-STATUS.md](./IMPLEMENTATION-STATUS.md), [FEATURE-CATALOG.md](./FEATURE-CATALOG.md), [PROJECT-OVERVIEW.md](./PROJECT-OVERVIEW.md) for August 2026 system state
- Inventory: ~96 pages, ~60 route modules, 129 Prisma models, 81 backend tests
- Documented: Xendit PG v1.0, Legal ToS/PP MVP, pay-during-trial, light theme default, production URL `hris.dntech.id`

---

## [2026-08-08] — Xendit payment gateway (replace Midtrans)

### Added
- **Xendit Invoice v2** hosted checkout — primary payment provider (`backend/src/lib/xendit.ts`)
- Payment routes: `POST /payments/initiate-payment`, `POST /payments/sync`, `POST /webhooks/xendit`
- Public invoice pay: `POST /public/invoices/:id/pay` + `POST /public/invoices/:id/sync`
- Return-url sync after checkout (`frontend/src/lib/paymentReturn.ts`) — fallback jika webhook telat
- Prisma migration `20260808100000_xendit_payment_fields` (`paymentRequestId`, `checkoutUrl`, `paymentProvider`)
- Unit tests `xenditPayment.test.ts` (80 backend tests total)
- Docs: `docs/xendit/` + [XENDIT-PAYMENT-SETUP.md](./xendit/XENDIT-PAYMENT-SETUP.md)
- Light/dark theme toggle (`ThemeProvider`, `ThemeToggle`)

### Changed
- `payment.service.ts` — Xendit primary; Midtrans imports/handler **commented**, not deleted
- Billing UI `/billing` — redirect langsung ke Xendit; trial UX + countdown badge
- Admin payments subtitle → Xendit
- Midtrans docs (`docs/PG/`) marked **legacy** — see [PG/README.md](./PG/README.md)

### Notes
- **Test mode:** pakai `XENDIT_SECRET_KEY=xnd_development_…` (tanpa flag terpisah)
- Production acceptance: sandbox E2E + webhook + migration deploy masih **Conditional**

---

## [2026-08-02] — Public documentation hub

### Added
- Public docs page at **`/docs`** (`https://hris.dntech.id/docs`) — getting started, modules, tiers, demo accounts, in-app help, API, legal
- Marketing nav + footer + sitemap include Docs

### Changed
- dnTech product CTA “Baca Dokumentasi” → `https://hris.dntech.id/docs` (was `docs.dnpeople.id`)

---

## [2026-07-26] — Admin Console MFA off by default

### Changed
- Admin MFA gate is **opt-in** via `ADMIN_MFA_REQUIRED=true` (was on by default / `ADMIN_MFA_OPTIONAL` escape)
- SUPER_ADMIN login no longer redirects to `/settings/mfa?required=admin`

---

## [2026-07-26] — Platform operator tenant (DN Tech)

### Changed
- `Company.isPlatformOperator` — DN Tech seed marked as platform operator (not a paying customer)
- Admin customers / MRR / ARR / churn / cohort / feature-adoption analytics exclude `isPlatformOperator=true`
- Clarifies SUPER_ADMIN vs ENTERPRISE client: difference is role + `/admin` access, not subscription tier

---

## [2026-07-26] — PRD v15.0 Admin Dashboard & Control Panel (internal)

### Added
- Internal admin console at **`/admin`** (SUPER_ADMIN only, own layout outside `(app)` shell)
- Modules: Dashboard summary, Customers (list/detail/filter/search/sort), Revenue & Billing (MRR/ARR/tier/trend/payments + refund modal), Analytics (feature usage, tutorial/KB, churn, support trends, cohorts), Support Tickets (queue/detail/reply/close/escalate + send KB + CSAT email), Content CRUD (tutorials & KB articles), Feature Flags (toggle + rollout % + tier gating + history UI; runtime gate via `featureAccess`), System Health (API/DB/queue + alerts ack + logs viewer), Audit Log
- Impersonation: `POST /admin/customers/:id/impersonate` + `POST /admin/impersonation/end`; JWT claims `impersonating`/`homeCompanyId`; banner in AppShell; subscription mutations blocked while impersonating
- Admin MFA gate: `requireAdminMfa` on `/admin/*` (except `/admin/session`); SUPER_ADMIN without MFA redirected to `/settings/mfa?required=admin`; local escape `ADMIN_MFA_OPTIONAL=true`
- Prisma models: `AdminAuditLog`, `FeatureFlag`, `FeatureFlagHistory`, `AdminNotification`, `SupportTicket`, `TicketMessage` (migration `20260726000000_admin_dashboard_v15`)
- Backend: `src/routes/admin.ts`, `src/services/adminDashboard.service.ts`, `src/lib/adminMetrics.ts` (pure, unit-tested)
- Seed: internal **DN Tech** tenant (`isPlatformOperator`) + `SUPER_ADMIN` operator `dozer@dntech.id` (SRS AC-1.1; `SUPER_ADMIN_EMAIL` / `SUPER_ADMIN_PASSWORD`, dev fallback `Admin123!`), baseline feature flags, demo support tickets (`prisma/seedAdmin.ts`, chained after main seed)
- Operator tenant excluded from admin customer lists and revenue/churn analytics (not a paying client)
- Tests: `adminMetrics.test.ts` (MRR/churn/rollout helpers)

### Notes
- Access is SUPER_ADMIN + JWT session expiry (`SESSION_MAX_AGE_MINUTES`, default 30m → AC-1.3) + MFA enrolled (unless `ADMIN_MFA_OPTIONAL`). Live latency P50/P95/P99 / error-rate still null until Prometheus/Datadog; health reports process/DB/queue + AdminNotification alerts honestly until wired.
- Flag names must align with `featureAccess` keys for runtime effect. CSAT on ticket close = email outbox, not a full survey product.

---

## [2026-07-25] — Centered page loading spinner

### Changed
- Replace “Memuat…” / “Loading…” placeholders with shared `PageLoader` (centered spinner; `fullScreen` for auth/public shells)

---

## [2026-07-25] — HR dashboard charts & visual refresh

### Added
- Donut charts: absensi bulan/hari ini, status karyawan (admin); saldo cuti (employee)
- Horizontal bars: headcount per departemen & lokasi
- Shared SVG helpers in `frontend/src/components/dashboard/charts.tsx` (no chart library)

### Changed
- `/dashboard` uses quiet slate palette + split KPI strip (no icon tiles, rainbow colors, hover lift, or pill badges)

---

## [2026-07-25] — FREE tier headcount max 30

### Changed
- FREE hard employee limit **30** (was 50); STARTER remains **50**
- SSOT: `TIER_HEADCOUNT_LIMIT.FREE`, marketing catalog, FAQ, seed/subscription fallbacks, `.env.example`
- Living docs updated; historical PRD v12.1 specs retain original text with product override note

---

## [2026-07-25] — PRD v14.0 In-App Tutorial & Onboarding

### Added
- Interactive tutorials (5 MVP): Employee Creation, Payroll Cycle, Attendance Clock-In, Leave Request, Performance Review
- Knowledge base search + article detail with helpful votes
- Help menu (?) in AppShell (desktop + mobile) → Getting Started / KB / Get Help
- Progress tracking per user (`TutorialProgress`), tier gating per tutorial (`minTierRequired`)
- Prisma models + migration `20260725100000_tutorials_v14`
- API: `/api/v1/tutorials/*`, `/api/v1/kb/*`, `/api/v1/admin/analytics/tutorials`
- Kill switch: `FEATURE_TUTORIALS=false`
- Seed: `prisma/seedTutorials.ts` (5 tutorials + knowledge-base content)
- Unit tests: tutorials feature tier + gating matrix

### Notes
- Video tutorial/library removed from v14.0 implementation by product decision
- FREE: Employee / Attendance / Leave · STARTER+: Payroll · PROFESSIONAL+: Performance

---

## [2026-07-24] — Marketing footer brand + product README

### Changed
- Landing footer logo uses `/logo1.png` as header (Jul 2026) — **superseded Aug 2026 by `/logo3.png`** site-wide
- `README.md` rewritten product-first (apa itu dnPeople, fitur, tier, demo FREE) — tech stack ringkas saja
- `PROJECT-OVERVIEW.md`, `DEMO-ACCOUNTS.md` (demo = FREE), inventory counts synced to v13 + nav tests (**45/45**)

---

## [2026-07-24] — Navigation tier visibility (honest FREE demo)

### Fixed
- Demo seed subscription tier **FREE** (was PROFESSIONAL) so sandbox nav matches FREE entitlements
- App shell builds nav from `navigationMenu.ts` with explicit `feature` keys; unavailable items are **not rendered** (no CSS hide)
- `tierFeatures.ts` frontend mirror of backend `TIER_FEATURES`; `useTierAccess` drives nav + upgrade hints
- While subscription loads, gated nav items stay omitted (no paid-feature flash)

### Tests
- `navTierVisibility.test.ts` — FREE omits payroll/attendance/talent; demo tier constant is FREE

---

## [2026-07-24] — PRD v13.0 Talent Matrix & Succession (Module 3)

### Added
- Feature `talent:matrix` @ **PROFESSIONAL+**; API `/api/v1/talent/*` (config, sessions, placements, lock/unlock, succession, proposals, reports)
- Prisma: `TalentMatrixConfiguration`, `TalentMatrixSession`, `TalentMatrixPlacement`, `SuccessionPlanning`, `SuccessorCandidate`, `DevelopmentProposal`, `TalentMatrixAudit` + migration `20260724100000_talent_matrix_v13`
- Lock rule: all session placements must have box 1–9; empty session cannot lock; unlock requires reason
- UI: `/talent/matrix`, `/talent/sessions`, `/talent/sessions/[id]`, `/talent/succession`, `/talent/settings`, `/talent/reports` (Excel/PDF/HTML)
- Nav tier-hide via `hasFeature` + ROUTE_FEATURES for new talent paths; Finance sees 9-box only (no succession writes)
- Unit tests: readiness scoring, 9-box mapping, lock guard, feature tier

### Changed
- AppShell: Talent Matrix / Kalibrasi / Succession / Laporan / Settings nav; Kompetensi tetap di `/talent`

---

## [2026-07-24] — Public demo sandbox credentials

### Changed
- Demo login credentials **shown by default** on `/login`, `/demo`, `/welcome` (visitors may try the seeded tenant)
- Opt-out only: `NEXT_PUBLIC_SHOW_DEMO_CREDS=false`

---

## [2026-07-24] — Docs sync: PRD v12.1 across all living docs

### Changed
- README, PROJECT-OVERVIEW, FEATURE-CATALOG, RELEASE-READY, V5 subscription notes, CURRENT-IMPLEMENTATION, indexes — aligned to **v12.1** / **36/36** tests / HEAD `61d956f`
- Suggested next scope renamed to *after PRD v12.1* (ops go-live + v4 Module 3–8)

---

## [2026-07-24] — PRD v12.1 FREE tier 50-emp final

### Added
- Specs: `docs/PRD/dnpeople-{prd,srs,sdd}-v12.1-free-tier-50-emp-final.md`
- `/upgrade` page (feature-gated upsell CTA per SRS)
- Soft capacity warning emails every **7 days** at 80%+ headcount (`sendCapacityWarnings`)
- Storage hard-block on upload (`TIER_STORAGE_GB`, FREE 5 GB)
- Jakarta calendar day for tier API daily quota + `X-RateLimit-*` headers (API keys)
- Env overrides: `TIER_*_MAX_EMPLOYEES`, `TIER_*_API_CALLS_PER_DAY`, `TIER_*_STORAGE_GB`, prices

### Changed
- FREE feature matrix includes **helpdesk**; STARTER includes **shifts**
- Import dry-run / cap when remaining seats < rows
- `employee_limit_reached` payload shaped to SRS
- Tier API daily limit applies to **API-key** traffic only (not UI JWT)
- TenantQuota synced from subscription tier (headcount / API / storage)

### Tests
- Backend unit suite **36/36** (v12.1 matrix + Jakarta date key)

---

## [2026-07-24] — Soft-launch release-ready hardening

### Security
- Production secrets **fail-closed** for `JWT_SECRET`, payslip signed URLs, attendance QR HMAC, and document signing (`backend/src/lib/secrets.ts`)
- Demo credentials hidden on marketing/login unless `NEXT_PUBLIC_SHOW_DEMO_CREDS=true` (staging only) — **superseded 24 Jul**: shown by default for public trial

### Fixed
- Trial expiry no longer pretends a card charge without Stripe/Xendit — creates **DRAFT** invoice and skips `lastChargedAt`

### Added
- Expanded `scripts/smoke-test.sh` (health + public leads + optional `WEB_URL` marketing paths)
- `frontend/src/app/robots.ts` + `sitemap.ts`
- Datadog OpenMetrics scrape list aligned with Prometheus exporter
- Docs: `RELEASE-READY.md`; launch checklist status legend (✅ / 🟡 / ⬜)
- Unit tests for secret fail-closed (suite **35/35**)

### Changed
- `.env.example` (backend + frontend) launch variables documented
- `npm run smoke` / `k6:baseline|ramp|spike` scripts on backend package

---

## [2026-07-22] — PRD v11.1 landing page website

### Added
- Full marketing landing at `/welcome` per PRD v11.1 (hero, features, pricing, FAQ, beta form, JSON-LD)
- Spec: `docs/PRD/dnpeople-prd-v11.1-landing-page-website-id.md` (+ SRS/SDD)
- Marketing design system (navy `#1e3a8a`, orange CTA `#f97316`), mobile hamburger nav + Fitur dropdown
- Enhanced beta signup form (name, company, employee count, optional phone) + optional Zapier webhook env
- SEO: page metadata, Open Graph, JSON-LD (Organization, FAQPage, SoftwareApplication)
- GA4 events: `cta_click`, `beta_signup`, `faq_expand`, `pricing_view`, `demo_click`
- `/legal/dpa` page

### Changed
- FREE tier employee hard limit: **50** (was 100) — code, marketing, PRD v11/v12 aligned
- `/pricing`, `/faq`, `/demo` aligned to v11.1 content components
- Beta API accepts employee count ranges `10-50` … `300+`

---

## [2026-07-22] — PRD v12.0 tier consolidation & enforcement

### Added
- PRD v12.0 specs: tier consolidation PRD/SRS/SDD + summary doc
- `subscriptionFeatures.ts` v12 SSOT: trial months (FREE 4, paid 2), API limits/day, min monthly charge (Business Rp 6M), billing grace (3d) / suspend (7d)
- Prisma: `trialEndsAt`, billing period fields, `paymentMethodId`, `ApiUsage` model + migration
- Tier API rate limiting middleware (`tierRateLimit.ts`) per subscription tier
- Daily subscription billing scheduler: trial expiry, downgrade-to-FREE without payment, post-trial invoice
- Frontend: `useTierAccess`, `ProtectedFeature`, `TrialCountdown`, `EmployeeLimitBanner`; billing trial/headcount display
- Script: `backend/scripts/migrate-subscriptions-v12.ts`

### Changed
- `SubscriptionService`: headcount warnings (80%), BUSINESS min charge, trial lifecycle, payment-failure grace 3d/7d
- `/subscription/current` returns `isTrialing`, `trialDaysRemaining`, `headcount` status
- `subscriptionCatalog.ts` mirrors v12 trial/headcount constants
- FREE tier hard employee limit **50** (aligned across enforcement + marketing)

---

### Added
- `frontend/src/lib/subscriptionCatalog.ts` — canonical tier copy (price, headcount range, features) shared by `/billing` and marketing

### Changed
- Landing `/welcome` + `/pricing` pricing cards aligned to in-app billing & PRD v5 tier matrix (Gratis, Rp20.000–25.000, Business **301+**, Enterprise **500+**)
- Marketing JSON-LD offer prices use numeric `TIER_PRICE_PER_EMPLOYEE`
- Hero badge "Beta program · 2 bulan gratis" removed from landing

---

### Added
- **Marketing website:** `/welcome`, `/pricing`, `/faq`, `/contact`, `/about`, `/demo`, `/blog`, `/blog/[slug]`; root `/` redirects to `/welcome`
- **Lead capture API:** `POST /api/v1/public/leads`, `POST /api/v1/public/beta-interest` + `MarketingLead` model/migration
- **Metrics (Datadog-ready):** `payment_webhook_*`, `postgresql_connections`, `attendance_records_today`
- **Ops:** k6 baseline/ramp/spike/stress, `smoke-test.sh`, `install-datadog-agent.sh`, enhanced backup logging + size warning
- **Runbooks/docs:** `LAUNCH-GATE-CHECKLIST.md`, `SLA-COMMITMENT-RPO-RTO.md`, `ops/runbooks/*`, pen-test prep, beta email template
- **Restore drill:** integrity `COUNT(*)` on core tables after restore

### Changed
- `/` home redirect: authenticated dashboard default → public marketing `/welcome`
- Payment webhook handler emits success/error metrics

### Note (Conditional — external ops)
- Datadog/PagerDuty live wiring, signed restore drill on prod, pen-test firm, DNS dnpeople.id, beta customer recruitment, GA4 property remain environment/ops tasks

---

## [2026-07-22] — PRD baseline freeze (post v10.0)

### Changed
- SSOT frozen for next PRD: `CURRENT-IMPLEMENTATION`, `FEATURE-CATALOG`, `IMPLEMENTATION-STATUS`, `00_INDEX`, README
- Inventory aligned to HEAD `ce80640`: **54** pages · **52** routes · **101** models · **32/32** tests
- Next PRD starting scope documented: **PRD v4 Module 3–8** + PRD v10 ops go-live gates (not re-discovery MVP 1–5)

### Fixed (included in baseline)
- Global session-expired redirect to `/login?reason=session_expired` (`fb991a8`)

---

## [2026-07-19] — PRD v10.0 operations & launch readiness (code/docs)

### Added
- `/alive`, enriched `/health` (version/uptime) + `/ready` checks object
- Prometheus metrics: histogram, rate_limit, payroll_jobs, labeled requests
- Privacy API: `/privacy/export`, `/deletion-request`, `/processors`
- Frontend global session-expired handling: authenticated pages auto-redirect to `/login?reason=session_expired` on `401` / `UNAUTHORIZED` / authentication-required API responses, including manual `fetch()` calls
- Backup `verify-backup.sh` + `restore-drill.sh`; k6 authenticated loadtest
- Ops: Datadog compose profile, alert-rules.yaml, incident runbooks
- Legal templates (Privacy/Terms/DPA), pen-test scope, incident response
- Marketing `/welcome` + `/legal/*`; expanded FAQ/troubleshooting/compliance docs
- Spec PRD/SRS/SDD v10.0 mirrored into `docs/PRD/`

### Note
- Datadog/PagerDuty account wiring, live pen-test, and domain DNS remain ops Conditional

## [2026-07-19] — PRD v9.0 launch-readiness code pass

### Added
- Tenant daily API hard-limit (default 10k) enforced on every authenticated request
- Self-service forgot/reset password (token TTL 1 jam) + UI `/reset-password`
- Billing pay-now (Xendit / Stripe / Manual) di `/billing`
- OpenAPI JSON + Swagger UI (`/api/v1/openapi.json`, `/api/v1/docs`)
- Customer docs: USER-GUIDE, ADMIN-GUIDE, FAQ, onboarding playbook, SLA, UU PDP checklist, restore drill runbook

### Changed
- Planning docs v9.0 di company-wiki diselaraskan (v8.0 marked done)

## [2026-07-19] — Docs sync: feature / current / implementation baseline

### Changed
- `FEATURE-CATALOG.md`, `CURRENT-IMPLEMENTATION.md`, `IMPLEMENTATION-STATUS.md` diselaraskan ke HEAD `a8b1882` (50 pages · 51 routes · 101 models · 31 tests)
- Index, PROJECT-OVERVIEW, README mencantumkan PRD v8.0 acceptance wiring dan inventory akurat

## [2026-07-19] — PRD v8.0 acceptance wiring (UI + SSO + idempotent finalize)

### Fixed
- SSO sets httpOnly cookie (JWT tidak lagi di query URL)
- Token/user tidak lagi di localStorage (sessionStorage + cookie)
- Finalize idempotent: sudah FINALIZED → 200 (bukan 409)
- Import attendance membutuhkan `attendance:*` (bukan view)
- Audit payslip action = `PAYSLIP_DOWNLOAD`

### Added
- UI: bagikan signed payslip link; report job list + poll + unduh
- MFA QR code di `/settings/mfa`; `/security` mengarahkan ke sana
- Employee “Lihat Slip” preview
- Acceptance unit tests v8

## [2026-07-19] — PRD v8.0 complete remaining (P1-P02 + P2)

### Added
- Async report export jobs (`POST /reports/jobs`, status + download) + email when ready
- Signed payslip links (`POST /payroll/:id/payslip-link`, `GET /payroll/signed-payslip/:token`, TTL 24h)
- Email outbox + retry scheduler (`email_outbox`, 3 immediate retries then queue)
- httpOnly session cookie `dnpeople_session` + Next.js `/api/v1` rewrite for same-origin cookies
- Shared `Alert` UI component; MFA/login/reports use it
- DB indexes (payroll status, audit action/createdAt, payslip, OT/claim/loan) + migration

### Changed
- Report Excel streams to response; bank/tax exports capped at 1000 rows
- JWT token stored in `sessionStorage` (not `localStorage`); cookie is primary auth
- Removed unused Redis service from `docker-compose.yml`

### Fixed
- P1-P02 / P2-B09 / P2-P05 / P2-B10 / P2-B11 / P2-R02 / AC-1.4 signed URL

## [2026-07-18] — PRD v8.0 follow-up (B06 UI + P01 adjustments batch)

### Fixed
- Attendance import UI mengirim `Idempotency-Key` (hash file); backend selalu derive key dari file bila header kosong
- Payroll run batch attendance/leave/shift adjustments (hilangkan sisa N+1 per karyawan)

## [2026-07-18] — PRD v8.0 security & stability

### Fixed
- **B01:** Hapus public `express.static('/uploads')`; file via `GET /api/v1/files/*` (auth + company scope); payslip download diaudit
- **B02:** Enforce API key `scopes` (default deny; `*` = admin); `requirePermission` memanggil `assertApiKeyScope`
- **B03:** Payroll finalize atomic (`updateMany` status DRAFT → FINALIZED) — cegah double loan installment
- **P01:** Payroll run batch query OT/claims/loans/variables
- **B04/B05:** Nav Slip Gaji untuk employee; halaman `/settings/mfa` untuk semua user
- **B06–B08:** Attendance import `Idempotency-Key`; offline sync tidak overwrite jam; upload validasi magic byte + MIME
- **P02:** Cap export laporan 1000 baris

### Added
- Spec PRD/SRS/SDD v8.0 (repo + company-wiki mirror)
- Unit tests API scopes + upload validation (28 total)

### Changed
- Frontend `fileUrl()` mengarah ke `/api/v1/files/...` dengan `access_token`
- Docs: IMPLEMENTATION-STATUS, CURRENT-IMPLEMENTATION, AUDIT, indexes

## [2026-07-18] — PRD v7.0 attendance Excel + docs sync

### Added
- `/attendance` HR/Admin Excel panel: template download, `.xlsx` upload, dry-run validation, summary/preview, confirm import, recent upload history
- Backend `/attendance/template/download`, `/attendance/import`, `/attendance/imports` with company isolation, role guard, 5 MB `.xlsx` validation, duplicate checks, all-or-nothing import, `MANUAL_UPLOAD` source marker, and audit log metadata
- Excel template sheets: `Attendance`, `Instructions`, `Employee List`

### Changed
- Admin attendance UI is Excel-first; office QR **generator card removed** from admin `/attendance` (employee QR scan + API `GET /attendance/qr/today` remain)
- Documentation aligned to codebase HEAD `a345e4b`: **49** pages, **49** routes, **99** models, **24** tests
- Architecture / feature catalog updated for PRD v5 billing surfaces and v7.0 attendance import
- Payslip verify path documented as `GET /payroll/verify/:payslipId`

### Previously shipped on this date (folded from Unreleased)
- PRD v6.1 seamless tenant discovery login
- Payroll admin inline payslip preview
- Central `/staff-accounts` administration

## [2026-07-18] — Docs & inventory sync (earlier)

### Changed
- Documentation aligned to **49** frontend pages, **49** route modules, **99** Prisma models, **24** backend tests, package **1.0.0**
- Architecture rewritten for PRD v5–v6.1 (SSO+JIT implemented; discovery login; MFA; staff-accounts)

## Unreleased

_(empty — ship notes go under dated releases)_

## Previous release notes

### Added — Talent Development (PRD v4 Module 1–2 foundation)

- Mounted competency framework/library/role-mapping/assessment API
- IDP auto-generation from competency gaps; LMS basic (`/talent`, `/idp`, `/lms`)

### Added — PRD completion hardening

- Employee lifecycle, configurable payroll, landscape payslip PDF, Excel/PDF exports, digital offer e-sign, leave carry-forward, notifications, CI/backup/metrics, HR role, optional Sentry

### Security

- AES-256-GCM field encryption, append-only audit, biometric fail-closed adapter, correction evidence

### Verification

- Backend automated suite **24/24**; frontend production build **49** routes; `npm audit` 0 known vulnerabilities

---

## Older Planned (reclassified)

Items below were marked Planned before Jul 18 and are now **Done** or **Conditional**:

| Item | Status now |
|------|------------|
| Survey dedicated UI | Done (`/surveys`) |
| Binary file upload | Conditional — local/S3 |
| QR/selfie camera capture UI | Done (employee); admin QR panel removed |
| Payslip PDF | Done |
| LLM assistant + careers portal | Conditional / Done |
| Full SSO + JIT | Done (IdP Conditional) |
| Unit tests + CI/CD | Done (24 tests + `ci.yml`) |

Still planned / polish:

- Enforce row-level filters on **all** list queries
- Redis session/cache wiring
- Native mobile app
- Full facial recognition
- Full XML-DSig SAML

---

*Last Updated: July 18, 2026*
