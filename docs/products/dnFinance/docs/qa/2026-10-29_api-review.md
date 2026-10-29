# Review Desain API dnAccounting — temuan dan perbaikan

> **Author:** Dozer
> **Date:** 2026-10-29
> **Status:** Diperbaiki di kode, belum di-commit dan belum di-deploy
> **Cakupan:** seluruh API backend (`apps/backend`), 25 controller, sekitar 556 route di bawah `/api/v1`

## Ringkasan

Review dilakukan dengan membaca kode controller, DTO, middleware, dan service. Server dan script linter/scorecard dari skill API review tidak dijalankan, jadi tidak ada skor otomatis.

Ada enam temuan. Dua yang berat menyangkut uang dan keamanan login:

- **Pembayaran invoice dan bill tidak memeriksa peran dan nominal.** Pengguna mana pun yang login (termasuk viewer) bisa mencatat pembayaran dengan nominal sembarang, dan itu membuat jurnal kas.
- **Rate limit kemungkinan memukul semua pengguna sekaligus** di belakang proxy, dan tidak ada batas khusus untuk login atau OTP.

Keenam temuan sudah diperbaiki dan diuji. Lihat [Status verifikasi](#status-verifikasi) untuk hasil test.

## Temuan dan perbaikan

| # | Temuan | Berat | Status |
|---|--------|-------|--------|
| 1 | Bayar invoice/bill tanpa cek peran, status, dan nominal | Tinggi | Diperbaiki |
| 2 | Rate limit salah sasaran di belakang proxy, tanpa batas login | Tinggi | Diperbaiki, perlu cek server |
| 3 | 61 endpoint menerima body tanpa validasi | Sedang | Diperbaiki |
| 4 | Tidak ada pagination di endpoint daftar | Sedang | Diperbaiki (opt-in) |
| 5 | Bentuk error 429 tidak seragam | Rendah | Diperbaiki |
| 6 | Tidak ada header keamanan dari aplikasi | Rendah | Diperbaiki |

### 1. Pembayaran invoice dan bill

**Masalah.**
- `markBillPaid` dan `recordInvoicePayment` di `app.service.ts` tidak memanggil `requireRole`, padahal fungsi tulis lain di file yang sama memanggilnya.
- Nominal dipakai mentah untuk membuat jurnal. Body `mark-paid` bertipe inline, jadi `ValidationPipe` tidak memeriksanya.
- Invoice juga bisa dibayar walau masih draft, sudah lunas, atau batal. Piutang baru diposting saat invoice dikirim, jadi membayar draft membuat jurnal Kredit Piutang tanpa Debit yang pernah ada.

**Perbaikan.**
- Hanya peran `admin` dan `accountant` yang boleh mencatat pembayaran.
- Nominal harus angka positif dan tidak boleh melebihi sisa tagihan. Untuk invoice, pembayaran sebelumnya dan uang muka ikut dihitung.
- Invoice hanya bisa dibayar kalau statusnya `sent`, `partially_paid`, atau `overdue`.
- Body `mark-paid` sekarang memakai `MarkBillPaidDto`.

**Dampak ke pengguna.**
- Viewer atau manager yang selama ini mencatat pembayaran akan ditolak dengan 403.
- Tombol "Tandai Lunas" di frontend membayar persis sisa tagihan (`grandTotal - downPaymentApplied`), jadi tetap jalan.
- Satu test lama (`dashboard-widgets.service.spec.ts`) membayar invoice draft. Test itu bergantung pada bug ini dan sudah diubah supaya mengirim invoice dulu.

### 2. Rate limit

**Masalah** di `middleware/rate-limit.middleware.ts`:
- Batasnya 100 request per menit per `req.ip`, dan tidak ada pengaturan `trust proxy`. Di belakang nginx atau Cloudflare, `req.ip` adalah IP proxy, sehingga semua pengunjung berbagi satu jatah.
- Login dan verifikasi OTP hanya dibatasi angka global itu.
- Tabel hitungan per IP tidak pernah dibersihkan, jadi memorinya terus bertambah.
- Respons 429 tidak memakai header `Retry-After`.

**Perbaikan.**
- Batas ketat per IP untuk `auth/login`, `auth/register`, `auth/2fa/verify-login`, dan `approvals/token/:token`. Default 10 per menit, bisa diatur lewat `AUTH_RATE_LIMIT_PER_MIN`. Jatah ini terpisah dari jatah umum (`RATE_LIMIT_PER_MIN`, default tetap 100).
- Window yang sudah lewat dibersihkan paling sering sekali per menit.
- Respons 429 memakai header `Retry-After`.
- `main.ts` membaca `TRUST_PROXY` (nilai Express: `loopback`, jumlah hop, atau daftar IP/CIDR). `ecosystem.config.js` mengisinya `loopback`, yang tidak bisa dipalsukan dari luar server.

**Perlu dicek di server.** `loopback` hanya benar kalau nginx berjalan di server yang sama. Kalau alurnya Cloudflare → nginx dan nginx belum memakai modul `real_ip` (header `CF-Connecting-IP`), `req.ip` menjadi IP edge Cloudflare. Hasilnya lebih baik dari sebelumnya, tapi beberapa pengunjung masih bisa berbagi satu jatah.

### 3. Body tanpa validasi

**Masalah.** 61 endpoint di 15 controller menerima body bertipe `{ ... }` atau `any`. `ValidationPipe` global hanya memeriksa class DTO, jadi body seperti itu lolos tanpa diperiksa. 16 di antaranya di `app.controller.ts`, termasuk impor saldo awal, anggaran, persetujuan, dan `invoices/batch`.

**Perbaikan.** Semua 61 body memakai DTO di `apps/backend/src/request-bodies.dto.ts`.

| Aturan | Alasan |
|--------|--------|
| Field tingkat atas mengikuti tipe di service | `ValidationPipe` memakai `whitelist: true`, jadi field yang tidak dideklarasikan akan dibuang diam-diam |
| Isi array bertingkat hanya dicek sebagai daftar objek | Beberapa service menyimpan baris utuh; membuang field di dalamnya bisa menghilangkan data |
| `invoices/batch` dan template berulang memakai `CreateInvoiceDto` dan `JournalLineDto` | Sama dengan endpoint saudaranya |
| Field angka diberi `@Type(() => Number)` | Angka yang dikirim sebagai string (`"5"`) tetap diterima seperti sebelumnya, teks bukan angka ditolak |

Penjaga regresi: test di `request-bodies.dto.spec.ts` gagal kalau ada controller yang kembali memakai body tanpa DTO.

### 4. Pagination

**Masalah.** Tidak ada endpoint dengan parameter `page`, `limit`, `offset`, atau `cursor`. Daftar seperti invoice, pelanggan, jurnal, dan pemasok mengembalikan semua baris.

**Perbaikan.** `pagination/pagination.interceptor.ts` didaftarkan global lewat `APP_INTERCEPTOR`.
- Hanya aktif untuk GET yang membawa `?limit=` (1–500), opsional `?offset=`.
- Respons `{ data: [...] }` dipotong dan ditambah `pagination: { offset, limit, total, hasMore }`. Array polos dibungkus menjadi `{ data, pagination }`.
- Tanpa `limit`, respons sama persis seperti sebelumnya, jadi frontend tidak perlu diubah.

Data tetap dihitung penuh di service sebelum dipotong. Ini menghemat ukuran respons, bukan beban server.

### 5 dan 6. Format 429 dan header keamanan

- 429 sekarang berbentuk `{ statusCode, message, error }` seperti error Nest lain, dengan pesan bahasa Indonesia.
- `middleware/security-headers.middleware.ts` memasang `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, dan HSTS kalau koneksinya HTTPS. Tanpa CSP, karena API mengembalikan JSON dan Swagger UI di `/api/docs` butuh script inline.
- `x-powered-by` dimatikan di `main.ts`.

## Yang sudah bagus

- Semua route di bawah `/api/v1`, dan nama path konsisten kebab-case.
- Webhook DOKU memverifikasi tanda tangan dari raw body dan membalas 200.
- CORS hanya untuk satu origin (`FRONTEND_URL`) dengan credentials.
- Filter error bahasa Indonesia mempertahankan status dan bentuk respons.
- 133 endpoint sudah memakai DTO sebelum review ini.

## Status verifikasi

Hasil saat dokumen ini ditulis (2026-10-29):

| Cek | Hasil |
|-----|-------|
| Typecheck backend dan frontend | Lolos |
| Test backend (`npx jest`) | 585 lolos, dijalankan dua kali berturut-turut |
| Test frontend (`npm run test:frontend`) | 17 lolos |
| `npm run test:coverage` | Lolos ambang CI: statement 79,58% · cabang 65,25% · fungsi 68,42% · baris 85,66% |

Ambang fungsi tipis: 68,42% dari minimum 68%.

Test baru (38):

| File | Isi |
|------|-----|
| `payment-guards.spec.ts` | Peran, status, dan nominal pembayaran invoice dan bill (11) |
| `middleware/middleware.spec.ts` | Batas login, jatah terpisah, 429 + `Retry-After`, pembersihan tabel, header keamanan (9) |
| `request-bodies.dto.spec.ts` | DTO lewat `ValidationPipe` asli, field bertingkat tetap utuh, penjaga regresi (8) |
| `api-hardening.http.spec.ts` | Lewat HTTP: pagination, header keamanan, penolakan bayar oleh viewer (10) |

Belum dicoba di browser. Pada run coverage pertama di hari yang sama, 2 test pernah gagal sekali, dan seluruh test integrasi juga pernah gagal sekali. Belasan run setelahnya lolos semua, dan penyebabnya belum ketemu.

## Langkah deploy

1. Backup `.data` di server.
2. Cek apakah nginx berjalan di server yang sama, dan apakah IP asli dari Cloudflare diteruskan (lihat temuan 2).
3. `git pull`, lalu build.
4. `pm2 reload ecosystem.config.js --env production`, supaya `TRUST_PROXY` terbaca.
5. Purge cache Cloudflare.
6. Kalau ada viewer atau manager yang biasa mencatat pembayaran, naikkan perannya ke accountant.

## Belum dikerjakan

- Skor otomatis dari linter dan scorecard API. Butuh backend dinyalakan untuk mengambil spec Swagger.
- Pagination di sisi server: data masih dihitung penuh sebelum dipotong.
- Test HTTP per endpoint untuk 61 DTO baru. Saat ini DTO diuji lewat `ValidationPipe` langsung, belum lewat route masing-masing.
