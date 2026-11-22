# dnFinance — tabel app-wide (perapihan UI)

> **Author:** Dozer  
> **Date:** 2026-11-09  

Satu set CSS di `dnFinance/apps/frontend/src/index.css` untuk **semua menu** (`acc-screen` + dialog `acc-dlg`):

- Kartu/border pada `table.acc-grid` (kecuali di dalam `acc-list-grid`, `acc-section`, `dnx-card`, atau shell yang sudah ada)
- Sel: padding, `is-right` / `is-check` / `is-actions`, angka tabular
- Input di sel: `acc-cell-input` / `acc-input` tinggi 34px
- Dialog: `acc-dlg-grid-wrap` / `acc-table-shell` (sama konsepnya)

Komponen inti: `AccDetailGrid` pakai `acc-table-shell`; dialog penjualan/pembelian (`kit.tsx`, `PriceAdjustmentScreen`) memakai wrapper grid.

Tanpa ubah field atau alur form.
