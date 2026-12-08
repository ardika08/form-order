# PRD — Grafista Digital

## Status

Draft hasil discovery. Teknologi, hosting, database, dan beberapa aturan operasional yang belum diputuskan ditandai `TBD`.

## 1. Ringkasan Eksekutif

### Masalah

Pembeli harus bertanya langsung kepada admin untuk memahami produk dan paket. Admin perlu berulang kali menjelaskan detail produk kepada pembeli baru.

### Solusi

Website katalog dan checkout tamu untuk produk langganan digital. Pembeli melihat detail produk, memilih satu atau beberapa paket, membayar melalui QRIS Midtrans, lalu admin memproses order dan mengirim detail akun secara manual melalui WhatsApp.

### Target keberhasilan

- Mencapai 50 order per bulan dalam 2 bulan setelah rilis.
- KPI tambahan: `TBD`.

## 2. Target Pengguna

### Pembeli individu

Pembeli melihat katalog, membaca detail produk, memilih paket, membayar, dan menerima invoice melalui WhatsApp.

### Admin tunggal

Pemilik Grafista Digital yang mengelola produk, paket, harga, deskripsi, banner, stok, dan order melalui dashboard.

## 3. Ruang Lingkup Produk

### Produk saat peluncuran

- Netflix
- Spotify
- Canva Pro
- YouTube Premium
- Claude API
- ChatGPT AI
- ChatGPT Codex
- ElevenLabs
- Viu Premium
- Disney+ Premium
- Video Platinum
- HBO Max
- WeTV
- CapCut Pro
- DramaBox
- Prime Video
- DuoLingo
- Zoom Premium

### Paket

- Setiap produk dapat memiliki beberapa paket.
- Setiap paket dapat memiliki durasi berbeda, misalnya 1 bulan atau 3 bulan.
- Admin mengatur nama paket, durasi, harga, status, dan stok melalui dashboard.
- Paket dengan stok nol tidak dapat dibeli dan menampilkan `Stok Habis`.
- Stok berkurang otomatis ketika pembayaran terkonfirmasi.
- Admin menambah stok melalui dashboard.

## 4. User Stories dan Acceptance Criteria

### Katalog

Sebagai pembeli, saya ingin melihat detail produk agar dapat memilih tanpa bertanya kepada admin.

- Katalog menampilkan logo/nama, deskripsi singkat, harga mulai dari, durasi paket, dan stok.
- Logo produk sementara menggunakan placeholder sampai aset tersedia.
- Katalog memakai grid kartu.
- Katalog menyediakan pencarian berdasarkan nama produk.
- Tidak ada filter kategori atau harga.
- Produk dan paket aktif ditampilkan.
- Paket stok habis tidak dapat ditambahkan ke keranjang.

### Detail produk

Sebagai pembeli, saya ingin memilih paket yang sesuai.

- Pilihan paket memakai dropdown.
- Menampilkan detail produk, deskripsi, durasi, harga, dan stok.
- Menyediakan tombol `Tambah ke Keranjang`.
- Menyediakan tombol `Beli Sekarang`.
- `Beli Sekarang` langsung menuju checkout dengan paket terpilih.

### Keranjang

Sebagai pembeli, saya ingin membeli beberapa paket dalam satu order.

- Satu order dapat berisi beberapa paket.
- Pembeli dapat mengubah jumlah paket.
- Pembeli dapat menghapus item.
- Keranjang menampilkan produk, paket, jumlah, harga, subtotal, dan total.
- Paket yang kehabisan stok sebelum checkout otomatis dihapus.
- Jika keranjang kosong setelah penghapusan, pembeli diarahkan kembali ke katalog.

### Checkout

Sebagai pembeli, saya ingin checkout tanpa registrasi.

- Checkout tidak memerlukan akun pembeli.
- Form meminta nama, nomor WhatsApp, dan email.
- Ringkasan order menampilkan produk, paket, jumlah, subtotal, total, dan tombol pembayaran QRIS.
- Harga dihitung dari data backend.
- Pembeli dapat membayar hanya menggunakan QRIS melalui Midtrans.
- Batas waktu pembayaran mengikuti Midtrans.
- Pembayaran dianggap final setelah QRIS terkonfirmasi.
- Tidak tersedia pembatalan atau refund.

### Pembayaran

Sebagai pembeli, saya ingin melihat instruksi pembayaran dan status transaksi.

- Halaman pembayaran menampilkan QR code, countdown dari Midtrans, nomor invoice, total, dan status pembayaran.
- Pembayaran dikonfirmasi melalui webhook Midtrans.
- Redirect frontend tidak menjadi sumber kebenaran status pembayaran.
- Setelah berhasil, halaman menampilkan ringkasan order.
- Setelah berhasil, halaman memberitahu bahwa detail akun dikirim admin melalui WhatsApp.

### Notifikasi

Sebagai pembeli, saya ingin menerima konfirmasi pembayaran melalui WhatsApp.

- Setelah pembayaran terkonfirmasi, pembeli menerima invoice teks melalui Starsender.
- Invoice mencantumkan nomor invoice, nama produk/paket, harga, total, waktu pembayaran, dan status order.
- Admin menerima notifikasi WhatsApp ketika pembayaran terkonfirmasi.
- Admin mengirim detail akun secara manual melalui WhatsApp.
- Detail akun tidak dikirim otomatis oleh sistem.

### Dashboard admin

Sebagai admin, saya ingin mengelola katalog dan order.

- Admin login menggunakan email dan password.
- Hanya satu admin yang didukung pada MVP.
- Menu: `Dashboard`, `Produk`, `Banner`, `Order`, dan `Pengaturan akun`.
- Desktop memakai sidebar tetap.
- Mobile memakai sidebar yang dibuka melalui tombol menu.
- Dashboard menampilkan total order hari ini, order menunggu pembayaran, order dibayar, dan omzet.
- Admin mengelola produk, paket, durasi, harga, deskripsi, banner, dan stok.
- Admin melihat riwayat order.
- Admin memfilter order berdasarkan status dan tanggal.
- Admin mencari order berdasarkan nomor invoice, nama pembeli, nomor WhatsApp, dan email.
- Admin mengubah status order menjadi `Diproses` atau `Selesai` sesuai proses operasional.
- Detail akun tidak perlu disimpan di dashboard.
- Tindakan penting memerlukan dialog konfirmasi.

### Status order

- `Menunggu Pembayaran`
- `Dibayar`
- `Diproses`
- `Selesai`
- `Dibatalkan`

Status pembayaran sukses berubah otomatis melalui webhook Midtrans. Pemetaan lengkap status Midtrans ke status internal: `TBD`.

## 5. User Flow

### Flow pembeli

1. Membuka Beranda atau Katalog.
2. Melihat produk dan detail paket.
3. Mencari produk jika diperlukan.
4. Memilih paket melalui dropdown.
5. Menekan `Tambah ke Keranjang` atau `Beli Sekarang`.
6. Mengubah jumlah atau menghapus item di keranjang jika diperlukan.
7. Mengisi nama, nomor WhatsApp, dan email.
8. Sistem memvalidasi stok dan menghapus paket yang sudah habis.
9. Jika keranjang kosong, pembeli kembali ke katalog.
10. Sistem membuat invoice dan transaksi QRIS Midtrans.
11. Pembeli membayar QRIS sebelum batas waktu Midtrans.
12. Halaman menampilkan QR code, countdown, invoice, total, dan status.
13. Midtrans mengirim webhook pembayaran.
14. Sistem memverifikasi webhook, mengubah status menjadi `Dibayar`, dan mengurangi stok satu kali.
15. Sistem mengirim invoice WhatsApp kepada pembeli dan notifikasi WhatsApp kepada admin.
16. Admin memproses order dan mengirim detail akun secara manual.
17. Admin mengubah status menjadi `Selesai`.

### Flow admin

1. Admin membuka halaman login.
2. Admin login dengan email dan password.
3. Admin melihat metrik dashboard.
4. Admin mengelola produk, paket, banner, dan stok.
5. Admin melihat, mencari, atau memfilter order.
6. Admin memproses order berstatus `Dibayar`.
7. Admin mengirim detail akun secara manual melalui WhatsApp.
8. Admin mengubah status order menjadi `Selesai`.

## 6. MVP

### Termasuk

- Beranda customer.
- Katalog grid.
- Pencarian produk.
- Detail produk.
- Dropdown paket.
- Keranjang multi-paket.
- Checkout tamu.
- Pembayaran QRIS Midtrans.
- Webhook pembayaran.
- Pengurangan stok otomatis.
- Notifikasi WhatsApp Starsender untuk pembeli dan admin.
- Dashboard admin.
- CRUD produk dan paket.
- Pengaturan banner.
- Pengelolaan stok.
- Status order.
- Pencarian dan filter order.
- Halaman pembayaran.
- Halaman pembayaran berhasil, gagal, dan kedaluwarsa.
- Footer dengan halaman statis.
- Responsive mobile dan desktop.
- Loading, empty, error, stok habis, pembayaran gagal, dan pembayaran kedaluwarsa.
- Animasi dan transisi dengan dukungan `prefers-reduced-motion`.

### Di luar MVP

- Registrasi atau login pembeli.
- Halaman cek status order pembeli.
- Pengiriman detail akun otomatis.
- Metode pembayaran selain QRIS.
- Refund.
- Multi-admin.
- Tema gelap.
- Tombol WhatsApp mengambang.
- Stok dari penyedia layanan secara otomatis.

## 7. Arsitektur Sistem

```text
Pembeli
  ↓
Frontend Website
  ├── Beranda
  ├── Katalog
  ├── Detail Produk
  ├── Keranjang
  ├── Checkout
  └── Pembayaran QRIS
  ↓
Backend API
  ├── Database Relasional
  ├── Midtrans QRIS
  ├── Midtrans Webhook
  └── Starsender WhatsApp

Admin
  ↓
Dashboard Admin
  ↓
Backend API
```

### Komponen

- Frontend customer responsive.
- Dashboard admin responsive.
- Backend API.
- Database relasional.
- Endpoint webhook Midtrans.
- Integrasi Starsender.
- Secret manager atau environment variable.

Framework, hosting, database provider, dan deployment: `TBD`.

### Aturan arsitektur

- Backend menjadi sumber kebenaran harga, stok, status order, dan pembayaran.
- Webhook Midtrans diverifikasi sebelum order dinyatakan dibayar.
- Webhook harus idempotent.
- Pengurangan stok dan perubahan status pembayaran dilakukan dalam transaksi database.
- Kegagalan notifikasi tidak membatalkan pembayaran yang sudah terkonfirmasi.
- Detail akun tidak disimpan di sistem.

## 8. Database

Database relasional direkomendasikan.

### `admins`

- `id`
- `email` unique
- `password_hash`
- `created_at`
- `updated_at`

### `products`

- `id`
- `name`
- `slug` unique
- `description`
- `status`: `ACTIVE`, `INACTIVE`
- `created_at`
- `updated_at`

### `product_packages`

- `id`
- `product_id`
- `name`
- `duration_label`
- `duration_value`
- `duration_unit`: `DAY`, `MONTH`, `YEAR`
- `price`
- `stock`
- `status`: `ACTIVE`, `INACTIVE`
- `created_at`
- `updated_at`

### `orders`

- `id`
- `invoice_number` unique
- `customer_name`
- `customer_whatsapp`
- `customer_email`
- `subtotal`
- `total_amount`
- `payment_status`: `PENDING`, `PAID`, `EXPIRED`, `FAILED`
- `order_status`: `WAITING_PAYMENT`, `PAID`, `PROCESSING`, `COMPLETED`, `CANCELLED`
- `midtrans_order_id`
- `midtrans_transaction_id`
- `payment_expires_at`
- `paid_at`
- `completed_at`
- `created_at`
- `updated_at`

### `order_items`

- `id`
- `order_id`
- `product_id`
- `package_id`
- `product_name` snapshot
- `package_name` snapshot
- `duration_label` snapshot
- `unit_price` snapshot
- `quantity`
- `line_total`
- `created_at`

### `payment_transactions`

- `id`
- `order_id`
- `provider`: `MIDTRANS`
- `transaction_id`
- `transaction_status`
- `payment_type`: `QRIS`
- `gross_amount`
- `status_code`
- `settlement_time`
- `raw_payload`
- `created_at`
- `updated_at`

### `webhook_events`

- `id`
- `provider`: `MIDTRANS`
- `event_key` unique
- `payload`
- `processed_at`
- `processing_status`: `RECEIVED`, `PROCESSED`, `FAILED`
- `created_at`

### `notification_logs`

- `id`
- `order_id`
- `recipient`
- `type`: `CUSTOMER_INVOICE`, `ADMIN_ORDER`
- `provider`: `STARSENDER`
- `status`: `PENDING`, `SENT`, `FAILED`
- `provider_message_id`
- `error_message`
- `sent_at`
- `created_at`

### `banners`

- `id`
- `title`
- `description`
- `image_url` atau asset reference
- `link_url` nullable
- `status`: `ACTIVE`, `INACTIVE`
- `sort_order`
- `created_at`
- `updated_at`

### `audit_logs` — rekomendasi

- `id`
- `admin_id`
- `action`
- `entity_type`
- `entity_id`
- `metadata`
- `created_at`

## 9. API

Base URL: `TBD`. Format request dan response: JSON.

### Public API

#### `GET /api/products`

Mengambil produk dan paket aktif.

#### `GET /api/products/:slug`

Mengambil detail satu produk dan paket aktif.

#### `POST /api/orders`

Membuat order dan transaksi QRIS.

Request minimum:

```json
{
  "customer": {
    "name": "Nama Pembeli",
    "whatsapp": "628xxxxxxxxxx",
    "email": "customer@example.com"
  },
  "items": [
    {
      "package_id": "package-id",
      "quantity": 1
    }
  ]
}
```

Backend wajib memvalidasi pembeli, mengambil harga dari database, memvalidasi stok terbaru, membuat invoice, membuat transaksi Midtrans, dan menyimpan batas waktu pembayaran.

#### `GET /api/orders/:invoiceNumber/payment`

Mengambil informasi pembayaran. Akses publik sebaiknya memakai token akses sementara, bukan nomor invoice saja. Mekanisme token: `TBD`.

### Webhook

#### `POST /api/webhooks/midtrans`

Wajib:

1. Validasi payload.
2. Verifikasi signature Midtrans.
3. Cek webhook duplikat.
4. Cari order berdasarkan ID Midtrans.
5. Validasi nominal pembayaran.
6. Update transaksi dan status order.
7. Kurangi stok satu kali dalam transaksi database.
8. Buat pengiriman notifikasi WhatsApp.
9. Balas success sesuai ketentuan Midtrans.

### Admin authentication

- `POST /api/admin/auth/login`
- `POST /api/admin/auth/logout`
- `GET /api/admin/auth/me`

### Admin product dan package

- `GET /api/admin/products`
- `POST /api/admin/products`
- `GET /api/admin/products/:id`
- `PATCH /api/admin/products/:id`
- `DELETE /api/admin/products/:id`
- `POST /api/admin/products/:id/packages`
- `PATCH /api/admin/packages/:id`
- `PATCH /api/admin/packages/:id/stock`

Penghapusan produk atau paket sebaiknya soft delete atau mengubah status menjadi `INACTIVE` agar riwayat order tetap utuh.

### Admin order

- `GET /api/admin/orders`
- `GET /api/admin/orders/:invoiceNumber`
- `PATCH /api/admin/orders/:id/status`

Query filter:

```text
/api/admin/orders?status=PAID&date_from=2026-01-01&date_to=2026-01-31&search=INV
```

`search` mendukung invoice, nama, WhatsApp, dan email.

## 10. Security

### Admin

- Hash password kuat; jangan simpan plaintext.
- Rate limiting login.
- Session/token memiliki expiry.
- Cookie memakai `HttpOnly`, `Secure`, dan `SameSite`.
- Semua endpoint dashboard wajib terautentikasi.
- Logout menginvalidasi session/token.

### Pembayaran

- Midtrans Server Key hanya di backend.
- Secret tidak dikirim ke frontend dan tidak disimpan di repository.
- Verifikasi signature webhook.
- Cocokkan nominal webhook dengan total order.
- `midtrans_order_id` unique.
- Proses webhook idempotent.
- Stok dikurangi dalam transaksi database.
- Jangan menganggap pembayaran sukses hanya dari redirect frontend.

### Input dan API

- Validasi tipe, format, panjang, dan nilai semua input.
- Normalisasi nomor WhatsApp.
- Escape output untuk mencegah XSS.
- Gunakan parameterized query atau ORM.
- Tolak quantity nol, negatif, atau invalid.
- Jangan percaya harga dari frontend.
- Rate limiting untuk login, checkout, webhook, dan endpoint rawan abuse.
- CORS dibatasi ke domain website.
- HTTPS wajib di production.
- Error tidak boleh membocorkan secret, stack trace, atau detail database.

### Privasi

- Data pembeli: nama, nomor WhatsApp, email, dan riwayat order.
- Detail akun produk tidak disimpan.
- Data pembeli hanya dapat diakses admin.
- Retensi data, privacy policy, dan proses penghapusan data: `TBD`.

### Starsender

- API key hanya di backend.
- Nomor admin tidak dikirim ke frontend.
- Invoice dikirim setelah pembayaran terverifikasi.
- Status pengiriman dicatat.
- Retry atau resend saat gagal: `TBD`.

## 11. Design Direction

### Brand

- Nama: Grafista Digital.
- Logo brand tersedia, tetapi sementara memakai placeholder.
- Header memakai logo saja tanpa teks brand.

### Gaya visual

- Elegan premium.
- Primary: biru.
- Background: putih.
- Tipografi: sans-serif modern.
- Komponen memakai kombinasi sudut membulat dan tajam.
- Satu tema terang.
- Bahasa UI: Bahasa Indonesia.

### Responsive target

- Mobile-first.
- Frame mobile utama: `390×844 px`.
- Frame desktop utama: `1440×900 px`.
- Responsive untuk mobile dan desktop.

### Navigasi customer

Mobile bottom navigation:

- `Beranda`
- `Katalog`
- `Keranjang`

Desktop header navigation:

- `Beranda`
- `Katalog`
- `Keranjang`

### Footer

Footer customer berisi tautan:

- `Tentang Kami`
- `Kontak WhatsApp`
- `Kebijakan Privasi`
- `Syarat & Ketentuan`

Konten `Tentang Kami`, `Kebijakan Privasi`, dan `Syarat & Ketentuan` statis.

Tidak ada tombol WhatsApp mengambang.

### Aksesibilitas

- Kontras warna memadai.
- Ukuran teks terbaca.
- Semua form memiliki label.
- Navigasi keyboard tersedia.
- Fokus keyboard terlihat.
- Status tidak hanya dibedakan dengan warna.
- Animasi menghormati `prefers-reduced-motion`.

## 12. Wireframe High-Fidelity

### 12.1 Beranda customer

#### Mobile

1. Header putih dengan placeholder logo.
2. Banner promosi aktif yang dikelola admin.
3. Section produk unggulan.
4. Kartu produk dalam layout responsif.
5. Section cara pembelian.
6. Footer.
7. Bottom navigation.

#### Desktop

1. Header dengan logo di kiri.
2. Menu `Beranda`, `Katalog`, `Keranjang`.
3. Banner promosi lebar.
4. Grid produk unggulan.
5. Cara pembelian.
6. Footer.

### 12.2 Katalog

#### Mobile

1. Header logo.
2. Judul halaman `Katalog`.
3. Input pencarian `Cari produk`.
4. Grid kartu dua kolom.
5. Bottom navigation.

#### Desktop

1. Header dan menu utama.
2. Judul dan input pencarian.
3. Grid kartu multi-kolom.
4. Footer.

Kartu produk menampilkan placeholder logo, nama, deskripsi singkat, harga mulai dari, durasi paket, dan stok.

### 12.3 Detail produk

1. Placeholder logo produk.
2. Nama produk.
3. Deskripsi lengkap.
4. Dropdown pilihan paket.
5. Harga dan durasi terpilih.
6. Informasi stok.
7. Tombol `Tambah ke Keranjang`.
8. Tombol `Beli Sekarang`.
9. State stok habis.

### 12.4 Keranjang

1. Header.
2. Daftar item.
3. Nama produk dan paket.
4. Dropdown atau kontrol jumlah.
5. Harga per item.
6. Tombol hapus.
7. Subtotal.
8. Total.
9. Tombol `Lanjut ke Checkout`.
10. Empty state jika keranjang kosong.

### 12.5 Checkout

1. Header sederhana.
2. Form nama.
3. Form nomor WhatsApp.
4. Form email.
5. Ringkasan produk.
6. Ringkasan paket dan jumlah.
7. Subtotal.
8. Total.
9. Tombol `Bayar dengan QRIS`.
10. Validasi inline.

### 12.6 Pembayaran QRIS

1. Nomor invoice.
2. Total pembayaran.
3. QR code.
4. Countdown pembayaran Midtrans.
5. Status `Menunggu Pembayaran`.
6. Instruksi pembayaran.
7. State pembayaran berhasil.
8. State pembayaran gagal.
9. State pembayaran kedaluwarsa.

### 12.7 Pembayaran berhasil

1. Status pembayaran berhasil.
2. Nomor invoice.
3. Ringkasan order.
4. Total pembayaran.
5. Pesan bahwa detail akun dikirim admin melalui WhatsApp.

### 12.8 Login admin

1. Logo placeholder.
2. Judul login.
3. Input email.
4. Input password.
5. Tombol `Masuk`.
6. State error kredensial.
7. State loading.

### 12.9 Dashboard admin

#### Desktop

1. Sidebar tetap.
2. Logo placeholder.
3. Menu `Dashboard`, `Produk`, `Banner`, `Order`, `Pengaturan akun`.
4. Top area judul halaman.
5. Kartu metrik:
   - Total order hari ini.
   - Menunggu pembayaran.
   - Order dibayar.
   - Omzet.
6. Ringkasan order terbaru.

#### Mobile

1. Header dengan tombol menu.
2. Sidebar drawer.
3. Kartu metrik satu kolom atau dua kolom.
4. Daftar order responsif.

### 12.10 Produk admin

1. Judul `Produk`.
2. Tombol `Tambah Produk`.
3. Daftar produk.
4. Nama, status, jumlah paket, dan aksi.
5. Form tambah/edit produk.
6. Form paket: nama, durasi, harga, stok, status.
7. Dialog konfirmasi untuk hapus atau nonaktifkan.

### 12.11 Banner admin

1. Daftar banner.
2. Preview banner.
3. Status aktif/nonaktif.
4. Urutan tampil.
5. Form tambah/edit banner.
6. Dialog konfirmasi perubahan penting.

### 12.12 Order admin

1. Judul `Order`.
2. Search input.
3. Filter status.
4. Filter tanggal mulai dan selesai.
5. Tabel desktop.
6. Kartu/list mobile.
7. Nomor invoice, nama, WhatsApp, total, status, tanggal, aksi.
8. Detail order.
9. Dropdown perubahan status.
10. Dialog konfirmasi perubahan status.

### 12.13 Pengaturan akun

1. Email admin.
2. Ubah password.
3. Tombol simpan.
4. Validasi dan feedback berhasil/gagal.

## 13. Design System

### Color tokens

Nilai hex final: `TBD`.

- `primary`: biru brand.
- `primary-hover`: biru lebih gelap.
- `primary-soft`: biru sangat muda.
- `background`: putih.
- `surface`: putih atau abu sangat muda.
- `text-primary`: teks utama gelap.
- `text-secondary`: teks pendukung.
- `border`: border netral.
- `success`: status berhasil.
- `warning`: status menunggu.
- `danger`: error, batal, stok habis.
- `info`: informasi.

### Typography

- Font family: sans-serif modern.
- `display`: judul utama.
- `heading-1`, `heading-2`, `heading-3`: hierarki halaman.
- `body`: isi utama.
- `body-small`: detail tambahan.
- `label`: label form.
- `caption`: metadata.
- Ukuran dan line-height final: `TBD`.

### Spacing

Gunakan skala spacing konsisten berbasis unit kecil, misalnya 4 atau 8 px. Nilai final: `TBD`.

### Radius

- `radius-sm`: input dan kontrol kecil.
- `radius-md`: kartu dan tombol utama.
- `radius-lg`: banner dan panel besar.
- Radius tajam/lebih kecil untuk elemen premium tertentu.
- Nilai final: `TBD`.

### Elevation

- Shadow ringan untuk kartu produk.
- Shadow sedang untuk modal, dropdown, dan drawer.
- Shadow kuat dihindari agar visual tetap premium.

### Komponen

- Header.
- Bottom navigation.
- Sidebar.
- Banner.
- Product card.
- Package dropdown.
- Search input.
- Quantity control.
- Button primary, secondary, ghost, danger.
- Badge status.
- Form input.
- Select.
- Table.
- Order card.
- Modal konfirmasi.
- Toast feedback.
- Skeleton loader.
- Empty state.
- Error state.
- QR payment panel.
- Countdown.
- Footer.

### Interaksi

- Transisi halaman halus.
- Hover kartu dan tombol pada perangkat yang mendukung hover.
- Loading skeleton saat data dimuat.
- Feedback visual setelah item masuk keranjang.
- Focus state untuk keyboard.
- Dialog konfirmasi tindakan penting.
- Semua animasi nonaktif atau dikurangi sesuai `prefers-reduced-motion`.

## 14. UI States

Wajib tersedia untuk customer dan admin sesuai konteks:

- Loading skeleton.
- Empty state.
- Error state.
- Stok habis.
- Produk tidak ditemukan.
- Keranjang kosong.
- Pembayaran menunggu.
- Pembayaran berhasil.
- Pembayaran gagal.
- Pembayaran kedaluwarsa.
- Notifikasi WhatsApp gagal dikirim.
- Form validation error.
- Session admin expired.
- Konfirmasi tindakan penting.

## 15. Technology Stack dan Validasi Teknis

### Technology stack

- Backend dan full-stack framework: Laravel 13.
- Runtime: PHP `^8.3`.
- Frontend: React.
- SPA adapter: Inertia.js untuk React.
- Asset bundler dan development server: Vite.
- CSS framework: Tailwind CSS.
- Database: MySQL 8.4 LTS.
- Web server: Nginx.
- PHP process manager: PHP-FPM.
- Background processing: Laravel Queue Worker.
- Scheduled tasks: Laravel Scheduler.
- Payment gateway: Midtrans, QRIS saja.
- WhatsApp provider: Starsender.

### 15.1 Validasi Laravel 13 dan PHP

- Laravel 13 kompatibel dengan PHP 8.3 sampai 8.5.
- PHP production ditetapkan minimal PHP 8.3.
- Composer harus mengunci dependency utama pada constraint Laravel 13 yang sesuai.
- CI wajib menjalankan test pada versi PHP yang dipakai production.
- Ekstensi PHP minimum yang perlu diverifikasi saat deployment: `ctype`, `curl`, `dom`, `fileinfo`, `filter`, `hash`, `mbstring`, `openssl`, `pcre`, `PDO`, `session`, `tokenizer`, dan `xml`.
- Laravel application disajikan dari directory `public/`, bukan root repository.

### 15.2 Validasi React, Inertia.js, dan Vite

- Laravel menjadi server-side application dan routing utama.
- Inertia.js menjadi adapter antara Laravel dan React tanpa API public terpisah untuk halaman Inertia.
- React merender page dan component di sisi browser.
- Vite mengompilasi JavaScript dan Tailwind CSS untuk development serta production.
- Root template Blade memuat `@vite`, Inertia app, dan React refresh saat development.
- Middleware Inertia terpasang pada web middleware group.
- Form mutation memakai Inertia form/request dengan CSRF protection Laravel.
- API webhook Midtrans tetap memakai endpoint Laravel biasa, bukan endpoint Inertia.

### 15.3 Validasi MySQL 8.4 LTS

- MySQL 8.4 LTS menjadi database utama.
- Laravel memakai driver `mysql` melalui PDO.
- Character set dan collation production: `utf8mb4` dan collation utf8mb4 yang konsisten.
- Engine tabel: InnoDB untuk transaction, foreign key, dan row locking.
- Nilai uang memakai `DECIMAL`, bukan floating point.
- Status dan tipe data yang dibatasi memakai enum aplikasi atau nilai tervalidasi agar migrasi tetap fleksibel.
- Migration wajib membuat index untuk `invoice_number`, `midtrans_order_id`, status, tanggal order, dan kolom pencarian yang relevan.
- Transaksi pembayaran dan pengurangan stok wajib memakai database transaction serta row lock pada package terkait.
- Backup, restore test, connection pool, dan tuning MySQL: `TBD` deployment.

### 15.4 Arsitektur Nginx dan PHP-FPM

```text
Client
  ↓ HTTPS
Nginx
  ├── Static assets dari public/build
  └── FastCGI request
        ↓
      PHP-FPM
        ↓
      Laravel 13
        ├── React + Inertia pages
        ├── MySQL 8.4
        ├── Queue
        └── Scheduler
```

- Nginx `root` menunjuk ke directory `public/`.
- Request asset statis dilayani langsung oleh Nginx.
- Request aplikasi diarahkan ke `public/index.php` melalui `try_files`.
- Request PHP diteruskan ke PHP-FPM melalui Unix socket atau TCP port.
- HTTPS wajib digunakan pada production.
- Nginx tidak boleh mengekspos `.env`, `storage`, `vendor`, atau source code.
- Deployment menjalankan `php artisan config:cache`, `php artisan route:cache`, `php artisan view:cache`, dan build Vite.
- Konfigurasi worker dan scheduler dikelola oleh Supervisor, systemd, atau platform deployment yang setara. Pilihan final: `TBD`.

### 15.5 Queue Worker dan Scheduler

#### Queue Worker

Queue digunakan untuk pekerjaan yang tidak boleh memperlambat request utama:

- Mengirim invoice WhatsApp kepada pembeli melalui Starsender.
- Mengirim notifikasi order kepada admin melalui Starsender.
- Retry request Starsender saat provider sementara gagal.
- Mencatat hasil pengiriman ke `notification_logs`.
- Pekerjaan integrasi eksternal lain yang ditambahkan kemudian.

Rekomendasi:

- Gunakan Redis sebagai queue backend production jika tersedia; database queue dapat dipakai untuk deployment awal.
- Pisahkan queue prioritas tinggi dan default jika volume meningkat.
- Tetapkan timeout, retry, backoff, dan failed jobs.
- Gunakan idempotency key berbasis order dan tipe notifikasi agar pesan tidak terkirim ganda.
- Jalankan worker sebagai process terkelola dan restart saat deployment.
- Jangan menjalankan pekerjaan Starsender secara synchronous di request webhook.

#### Scheduler

Scheduler Laravel menangani:

- Menandai order yang melewati batas pembayaran Midtrans sebagai expired jika diperlukan.
- Retry atau rekonsiliasi notifikasi yang gagal.
- Membersihkan webhook event dan log lama sesuai kebijakan retensi.
- Monitoring failed jobs.
- Rekonsiliasi status transaksi Midtrans sebagai fallback webhook, jika API dan kebijakan Midtrans mengizinkan.

Jadwal, retensi, dan rekonsiliasi final: `TBD`. Production membutuhkan satu scheduler aktif dengan `php artisan schedule:run` setiap menit atau mekanisme scheduler platform yang setara.

### 15.6 Validasi Integrasi Midtrans

- Backend membuat transaksi QRIS menggunakan Server Key Midtrans.
- Server Key dan Client Key disimpan di environment secret; Server Key tidak pernah dikirim ke browser.
- Backend menyimpan `midtrans_order_id`, transaction ID, gross amount, transaction status, dan expiry time.
- Endpoint webhook menerima notifikasi status transaksi Midtrans.
- Signature webhook diverifikasi menggunakan mekanisme resmi Midtrans sebelum data diproses.
- Backend mencocokkan order ID dan nominal pembayaran dengan order internal.
- Webhook diproses idempotent memakai `webhook_events` dan unique event key atau transaction reference.
- Status sukses hanya memicu pengurangan stok dan notifikasi satu kali.
- Webhook gagal diproses harus dapat diulang tanpa membuat stok berkurang dua kali.
- QRIS, expiry, settlement, dan status gagal diuji pada sandbox sebelum production.
- URL webhook production wajib HTTPS dan dapat diakses Midtrans.

### 15.7 Validasi Integrasi Starsender

- API Starsender dipanggil dari backend melalui Laravel HTTP client.
- API key, nomor WhatsApp admin, dan konfigurasi provider disimpan sebagai environment secret.
- Notifikasi dikirim sebagai queued job setelah pembayaran terverifikasi.
- Template invoice pembeli memuat nomor invoice, item, harga, total, waktu pembayaran, dan status order.
- Template admin memuat invoice, nama pembeli, nomor WhatsApp, item, total, dan status order.
- Request memiliki timeout, retry terbatas, backoff, dan logging tanpa menyimpan API key.
- Status request dicatat pada `notification_logs` sebagai `PENDING`, `SENT`, atau `FAILED`.
- Retry harus idempotent agar pembeli atau admin tidak menerima duplikasi yang tidak perlu.
- Format nomor WhatsApp dan template pesan harus divalidasi melalui akun Starsender sebelum production.
- Endpoint, payload, response provider, rate limit, dan kebijakan retry Starsender: `TBD` sampai kredensial dan dokumentasi provider tersedia.

#### Template notifikasi pembeli

```text
Halo {{customer_name}}!

Pembayaran kamu berhasil.

Invoice: {{invoice_number}}

Detail pesanan:
{{order_items}}

Total: {{total_amount}}
Status: {{order_status}}

Pesanan sedang menunggu proses admin.
Terima kasih telah berbelanja di
Grafista Digital.
```

#### Template notifikasi admin

```text
ORDER BARU - GRAFISTA DIGITAL

Invoice: {{invoice_number}}
Pembeli: {{customer_name}}
WhatsApp: {{customer_whatsapp}}

Total: {{total_amount}}

Produk:
{{order_items}}

Status: DIBAYAR

Silakan proses pesanan.
```

### 15.8 Kriteria penerimaan teknis

- Production berjalan pada Laravel 13 dan PHP 8.3+.
- React page berjalan melalui Inertia.js dan asset dibangun oleh Vite.
- Tailwind CSS ter-build pada development dan production.
- Laravel berhasil terhubung ke MySQL 8.4 LTS dengan migration dan transaction.
- Nginx hanya mengekspos `public/` dan meneruskan PHP ke PHP-FPM.
- Queue worker memproses notifikasi tanpa menahan response checkout atau webhook.
- Scheduler berjalan satu kali per interval yang ditetapkan.
- Webhook Midtrans tervalidasi, idempotent, dan tidak menggandakan pengurangan stok.
- Starsender mengirim notifikasi sukses atau mencatat kegagalan untuk retry.
- Secret tidak muncul pada source code, response frontend, log, atau repository.

## 16. Hal yang Masih `TBD`

- Hosting dan deployment provider.
- Base URL API.
- Format autentikasi admin.
- Format QRIS: QR image, QR string, atau Snap UI Midtrans.
- Aturan reservasi stok selama pembayaran belum selesai.
- Pemetaan status Midtrans lengkap.
- Retry notifikasi Starsender final dan rate limit provider.
- Retensi data dan privacy policy final.
- Nilai token warna, ukuran font, spacing, radius, dan breakpoint final.
- Aset logo brand dan logo produk.
- Detail deskripsi, durasi, harga, dan stok final tiap produk.
- Queue backend production: Redis atau database.
- Process manager dan konfigurasi server production.
- Backup, restore test, dan tuning MySQL.

## 17. Risiko dan Roadmap

### MVP

Katalog, detail produk, keranjang, checkout tamu, QRIS Midtrans, webhook, stok, notifikasi Starsender, dashboard admin, order, dan high-fidelity responsive UI.

### V1.1

`TBD` berdasarkan hasil operasional MVP.

### V2.0

`TBD` berdasarkan target bisnis dan kebutuhan pembeli.

### Risiko teknis

- Webhook Midtrans gagal atau terlambat sehingga status pembayaran dan stok tidak sinkron.
- Webhook duplikat dapat mengurangi stok berulang jika idempotency tidak diterapkan.
- Starsender gagal mengirim invoice atau notifikasi admin.
- Stok berubah ketika pembeli belum menyelesaikan pembayaran.
- Detail produk dan kebijakan pemenuhan belum final.
- Aset logo belum tersedia.
