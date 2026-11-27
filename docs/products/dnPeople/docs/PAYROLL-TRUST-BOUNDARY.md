# dnPeople — Payroll Trust Boundary

> **Status:** Accepted · **Last updated:** 2026-11-27 · **Author:** Dozer  
> **Decision:** [research/talenta-incident-2026-11/2026-11-27_decision.md](./research/talenta-incident-2026-11/2026-11-27_decision.md)

## Positioning (locked)

**dnPeople = Evidence + preview + multi-lokasi + software hitung + cetak/export payslip.**  
**Transfer gaji tetap di bank / gateway / payroll bureau milik customer.**

Satu baris:

> Kamu yang bayar, kami yang bikin slip tidak kejutan.

## In scope (payroll)

| Capability | Notes |
|------------|--------|
| Hitung komponen gaji | Termasuk BPJS, PPh 21, THR sesuai yang sudah ada di produk |
| Preview sebelum finalize | HR/Finance review sebelum closing |
| Evidence / audit trail | Checklist bukti, timeline, export audit |
| Multi-lokasi | Aturan & data per lokasi kerja |
| Payslip | Cetak / PDF / unduh untuk karyawan |
| Export untuk bayar | File/format untuk bank atau partner customer |

## Out of scope (frozen ≥12 bulan kecuali gate di bawah)

| Capability | Why frozen |
|------------|------------|
| Custody / menahan dana gaji | Ampung duit orang → blast radius reputasi & IR |
| Payroll disbursement ke rekening karyawan | Sama seperti jalur “Payroll Disbursement” vendor besar |
| EWA / gaji di depan | Kategori Gajiku — capital, license, trust berbeda |
| Janji “kami cairkan gaji Anda” di marketing | Dilarang di copy & sales |

## Gate sebelum reconsider disbursement / EWA

- [ ] Pen-test + IR runbook drill lulus
- [ ] ≥2 FTE ops produktif (bukan founder-only queue)
- [ ] Partner bank / escrow / legal clear
- [ ] Insurance / risk acceptance tertulis
- [ ] Keputusan founder terpisah (bukan ikut roadmap v16 default)

## Messaging

**Boleh:** preview, bukti, multi-lokasi, hitung, payslip, export ke bank kamu.  
**Jangan:** cairkan, ampung, EWA, ganti Talenta Flex 1:1.

## Related

- [GTM-SOFT-LAUNCH-COMPLIANCE-POSITIONING.md](./GTM-SOFT-LAUNCH-COMPLIANCE-POSITIONING.md)
- [COMPETITIVE-STRATEGY-REVIEW-2026-09.md](./COMPETITIVE-STRATEGY-REVIEW-2026-09.md)
- Repo context: `dnpeople/PROJECT-CONTEXT.md`
