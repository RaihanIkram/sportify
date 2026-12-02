# Sportify — My Sportify (Demo Prototipe)

Prototipe demonstrasi interaktif **Sportify (My Sportify)** oleh **Anaralasak.id** — *AI-Powered Personal Sports Assistant* untuk pelajar, mahasiswa, pekerja muda, dan komunitas olahraga di Pontianak.

> **Penting:** Aplikasi ini adalah prototipe demo front-end lokal menggunakan `localStorage`. Tidak ada backend, basis data cloud, payment gateway, API AI live, maupun autentikasi produksi.

---

## Cara Menjalankan di Lokal (Windows / macOS / Linux)

1. Instal dependensi:
   ```bash
   npm install
   ```
2. Jalankan server development:
   ```bash
   npm run dev
   ```
3. Build produksi & preview:
   ```bash
   npm run build
   npm run preview
   ```
4. Jalankan linter:
   ```bash
   npm run lint
   ```

---

## Akun Demo (4 Akun / 3 Role Sistem)

Gunakan tombol **Quick Login** di halaman `/login` atau masukkan kredensial berikut secara manual:

| Akun | Email | Password | Role / Tier |
|---|---|---|---|
| Member Free | `free@sportify.demo` | `sportify123` | Member / Free |
| Member Premium | `premium@sportify.demo` | `sportify123` | Member / Premium |
| Field Manager | `manager@sportify.demo` | `sportify123` | Field Manager |
| Administrator | `admin@sportify.demo` | `sportify123` | Admin |

---

## Alur Demonstrasi End-to-End yang Didukung

1. **Landing Page (`/`)**: Positioning Sportify sebagai asisten olahraga personal (bukan sekadar marketplace booking lapangan), fitur utama, cara kerja, dan perbandingan Free vs Premium.
2. **Member Free & Member Premium (`/member/*`)**:
   - Profil olahraga + kalkulasi BMI sebagai indikator informasi umum (bukan diagnosis).
   - Simulasi AI lokal deterministik (`src/services/demoRecommendationService.js`) dengan perbedaan hasil Free vs Premium.
   - Workout Planner (tambah/edit/hapus jadwal, tandai selesai, target mingguan, reminder in-app).
   - Pencatatan aktivitas & estimasi kalori sederhana + grafik Progress SVG native.
   - Nutrition Assistant (edukasi umum dengan disclaimer) & Info Event Olahraga Pontianak (label contoh demo).
   - Cari Lapangan (hanya venue `approved`, tanpa komisi layanan Sportify) & Booking Saya (anti double-booking).
   - Simulasi Membership (`Rp15.000/bulan` referensi demo, pindah Free ↔ Premium secara lokal).
3. **Field Manager (`/manager/*`)**:
   - Kelola profil venue, ajukan venue baru (status awal `pending`), atur slot tidak tersedia untuk pemesanan offline, dan konfirmasi/tolak booking masuk.
4. **Admin (`/admin/*`)**:
   - Tinjau detail pengajuan venue, Setujui (`approved`) atau Tolak (`rejected` dengan catatan), serta tombol **Reset Demo Data** dengan dialog konfirmasi.

---

## Penyimpanan Data (`localStorage`) & Cara Reset

Seluruh state demo disimpan terpusat melalui `src/services/storageService.js` menggunakan key berawalan `sportify_`:
- `sportify_session` (sesi login aktif — dihapus saat Logout)
- `sportify_profiles`, `sportify_schedules`, `sportify_activities`
- `sportify_venues`, `sportify_blocked_slots`, `sportify_bookings`
- `sportify_events`, `sportify_saved_events`, `sportify_tier_overrides`

**Cara Reset Data Demo:**
Login sebagai **Admin** (`admin@sportify.demo`), buka menu **Reset Data Demo** (atau klik tombol **Reset Demo Data** di Admin Overview), lalu konfirmasi dialog reset. Semua data akan kembali ke seed awal.

---

## Keterbatasan Simulasi

- Autentikasi hanya mencocokkan daftar akun demo lokal dan tidak aman untuk produksi.
- Rekomendasi olahraga menggunakan aturan deterministik lokal, bukan model ML/AI eksternal.
- BMI, estimasi kalori, dan panduan nutrisi hanya bersifat informasi umum, bukan saran medis.
- Pembayaran Membership Premium (`Rp15.000/bulan`) dan sewa lapangan hanya simulasi/informasi tanpa pemrosesan transaksi nyata.
- Seluruh foto olahraga lokal di `public/images/` berasal dari koleksi berlisensi bebas (Wikimedia Commons & Unsplash).
