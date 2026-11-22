# dnFinance — Pilot-ready checklist

> **Author:** Dozer  
> **Date:** 2026-11-20  
> **Scope:** After finance-core 100% + Wave A/B/C (Postgres module mirror, Coretax XML, unrealized FX)

## Boleh diklaim di pilot

- Tutup buku tim kecil: COA → invoice/bill → approval → **period hard lock** → P&L/BS/CF
- AP/AR partial + void pembayaran
- Bank CSV reconcile (multi-header ID/EN) + Buat Jurnal dari unmatched
- Aset tetap + penyusutan GL + perbedaan komersial vs fiskal
- Proses akhir bulan: kurs + FA dep + **unrealized FX** (+ optional kunci periode)
- Ekspor **XML Coretax** praktis + checklist validasi (bukan upload DJP)
- Core `store.json` + modul bank/FA di-mirror ke Postgres bila `DATABASE_URL` set

## Jangan diklaim

- Live SmartLink bank / SNAP host-to-host
- Upload e-Faktur langsung ke DJP (butuh **PJAP**)
- CSV CTAS sebagai format resmi Coretax (itu **legacy**)
- Paritas 200+ laporan Accurate / POS / manufaktur
- Normalized relational tables untuk semua modul (masih JSONB blob)

## Staging wajib sebelum pilot bayar

1. `DATABASE_URL` + verifikasi `app_snapshots` + `module_snapshots` terisi setelah transaksi bank/FA  
2. `GMAIL_*` real (bukan simulasi) untuk approval email  
3. `REDIS_URL` optional tapi direkomendasikan untuk queue  
4. Smoke: tutup periode → post jurnal ditolak → reopen → post OK  
5. Smoke: `GET /tax/efaktur-coretax/checklist` lalu export XML  

## Demo login

Lihat [DEMO-ACCOUNTS.md](./DEMO-ACCOUNTS.md).
