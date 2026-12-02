# MASTER PROMPT — BUILD WEBSITE DEMO SPORTIFY

Kamu bertindak sebagai **Senior Frontend Engineer, UI/UX Designer, dan QA Engineer** yang bertanggung jawab membangun website demo Sportify sampai benar-benar dapat dijalankan dan seluruh alur demo utamanya berfungsi.

## 0. Instruksi eksekusi paling penting

- **Jangan hanya membuat rencana, wireframe, mockup, atau daftar TODO. Implementasikan website secara langsung sampai selesai.**
- Jangan berhenti setelah membuat struktur folder atau halaman landing page.
- Jangan meminta konfirmasi untuk keputusan teknis kecil. Gunakan keputusan terbaik yang konsisten dengan spesifikasi ini dan `AGENTS.md`.
- Kerjakan seluruh aplikasi dalam workspace yang sedang terbuka. Jangan membuat folder proyek lain di luar workspace.
- Pertama, periksa isi workspace dan baca `AGENTS.md` sampai selesai. Pertahankan file yang sudah benar. Jika workspace masih kosong, scaffold aplikasi. Jika sudah ada project Vite/React, lanjutkan dari project tersebut.
- Buat atau perbarui file seperlunya, instal dependency yang dibutuhkan, jalankan aplikasi, periksa error, perbaiki, dan lakukan pengujian alur utama.
- Jangan mengklaim fitur sudah selesai jika belum diuji. Jangan meninggalkan tombol, tautan, form, filter, tab, atau menu yang hanya dekoratif.
- Jika ada integrasi eksternal yang tidak tersedia, buat simulasi lokal yang jujur dan tetap fungsional. Jangan membuat klaim palsu bahwa aplikasi menggunakan AI live, payment gateway live, atau backend.
- Jangan menunggu persetujuan user di antara tahapan. Selesaikan keseluruhan deliverable dalam satu sesi kerja agent.

## 1. Konteks produk dan positioning

Nama produk: **Sportify**  
Tagline: **My Sportify**  
Perusahaan/rintisan: **Anaralasak.id**  
Kategori: SportsTech — AI-Powered Personal Sports Assistant.  
Target awal: pelajar, mahasiswa, pekerja muda, komunitas olahraga di Pontianak, Kalimantan Barat.

Sportify bukan marketplace booking lapangan. Nilai utama Sportify adalah membantu pengguna merencanakan, menjalankan, dan memantau aktivitas olahraga yang sesuai profil, tujuan, serta preferensi masing-masing.

Pusat pengalaman produk:
1. Personal profile dan tujuan olahraga, termasuk BMI sebagai indikator informasi.
2. Rekomendasi olahraga yang dipersonalisasi berdasarkan profil dan tujuan.
3. Target dan jadwal olahraga harian/mingguan.
4. Pengingat aktivitas.
5. Activity tracking dan progress.
6. Estimasi kalori aktivitas dan Nutrition Assistant.
7. Informasi event olahraga.
8. Pencarian dan pemesanan fasilitas olahraga sebagai fitur add-on/gratis.

Field booking dan dashboard pengelola harus ada untuk menunjukkan ekosistem produk, tetapi jangan sampai menggeser fokus utama dari personal sports assistant.

## 2. Teknologi dan batasan implementasi

Gunakan stack sederhana berikut:
- Vite + React + JavaScript (bukan TypeScript).
- React Router untuk routing.
- CSS biasa dengan CSS variables. Hindari framework styling berat.
- `lucide-react` untuk ikon.
- `localStorage` untuk menyimpan sesi dan seluruh data demo.
- Chart sederhana menggunakan CSS/SVG native. Jangan menambah library chart kecuali benar-benar dibutuhkan.

Jangan menambahkan backend, server API, database cloud, Supabase/Firebase, OAuth, payment gateway, payment processor, atau AI API berbayar. Tidak ada kebutuhan autentikasi production-grade.

Aplikasi harus bisa dijalankan secara lokal dengan:
```bash
npm install
npm run dev
```

Pastikan script `dev`, `build`, dan `preview` tersedia dan berfungsi.

## 3. Aktor dan akun demo

Ada **3 role sistem**. Free dan Premium adalah dua tier dari role Member, bukan role berbeda.

Buat empat akun demo berikut:

| Role/Tier | Email | Password |
|---|---|---|
| Member Free | `free@sportify.demo` | `sportify123` |
| Member Premium | `premium@sportify.demo` | `sportify123` |
| Field Manager | `manager@sportify.demo` | `sportify123` |
| Admin | `admin@sportify.demo` | `sportify123` |

Pada halaman login:
- Sediakan input email dan password untuk login manual.
- Sediakan empat kartu/tombol Quick Login yang mengisi/mengautentikasi akun demo secara instan.
- Tampilkan label role dan tier pada kartu quick login.
- Validasi email/password terhadap daftar akun demo lokal.
- Simpan sesi aktif di localStorage.
- Sediakan logout.
- Beri keterangan kecil bahwa ini adalah demo login lokal, bukan autentikasi produksi.

Role-based route protection:
- Member hanya dapat membuka halaman member.
- Field Manager hanya dapat membuka halaman manager.
- Admin hanya dapat membuka halaman admin.
- User yang belum login diarahkan ke halaman login.
- User yang membuka route role lain diarahkan ke dashboard sesuai rolenya.

## 4. Gaya visual dan branding

Buat website dengan kualitas visual seperti produk SaaS/SportsTech yang siap dipresentasikan, bukan template admin generik.

Arah visual:
- Warna utama hijau energik dan biru; gunakan kombinasi yang modern, segar, sporty, dan terpercaya.
- Background terang/off-white, teks gelap, kartu bersih, garis pemisah halus, radius konsisten, bayangan tipis.
- Tipografi modern dan mudah dibaca.
- Layout lega, hierarchy jelas, visual kuat, tidak terlalu padat.
- Micro-interaction halus untuk hover, focus, modal, tab, dan transisi.
- Responsif untuk desktop, tablet, dan mobile.
- Dashboard member memiliki sidebar/topbar yang rapi; navigasi mobile harus tetap nyaman.
- Dashboard Manager dan Admin mempunyai navigasi yang berbeda sesuai peran.
- Semua teks UI menggunakan Bahasa Indonesia yang natural. Format uang Rupiah dan tanggal Indonesia.
- Gunakan nama **Sportify** secara konsisten. Tagline: **My Sportify**.

### Foto pendukung wajib

Website harus memakai foto nyata yang relevan, bukan hanya ikon, gradient, atau kotak placeholder.

Gunakan foto royalty-free yang sesuai dari Unsplash atau Pexels. Jika bisa diunduh, simpan file ke `public/images/` dengan nama yang deskriptif. Pastikan URL/file valid sebelum dipakai. Jika tidak bisa mengunduh, gunakan URL gambar langsung yang valid dengan fallback visual saat gagal dimuat.

Foto minimal untuk:
- Hero landing page: seseorang/kelompok sedang olahraga.
- Kartu kategori olahraga: gym/fitness, badminton, futsal, running/cardio, basket/voli bila tersedia.
- Venue/fasilitas olahraga: lapangan badminton, futsal, gym.
- Nutrition Assistant: makanan sehat/post-workout meals.
- Event olahraga: aktivitas komunitas/turnamen.

Hindari foto acak yang tidak relevan. Gunakan `alt` text yang jelas. Jangan gunakan foto sebagai latar untuk setiap kartu dashboard; foto hanya pada bagian yang memang menambah konteks. Tambahkan sumber/link aset gambar ke README jika memungkinkan.

## 5. Halaman publik

### Landing page (`/`)

Bangun landing page yang kuat dan menarik untuk presentasi:
- Navbar dengan logo teks Sportify, tautan fitur, cara kerja, dan tombol Masuk.
- Hero section dengan heading yang menjelaskan manfaat personal sports assistant, CTA “Mulai Sekarang” dan “Lihat Fitur”, serta foto olahraga yang kuat.
- Section masalah dan solusi: membantu orang memilih olahraga, mengatur jadwal, dan menjaga konsistensi.
- Section fitur unggulan dengan 5–7 kartu visual: AI Sports Recommendation, Workout Planner, Activity Tracking, Nutrition Assistant, Sports Events, dan Court Booking.
- Section “Cara Kerja Sportify” dalam 3–4 langkah.
- Section perbedaan Free dan Premium.
- Section CTA akhir.
- Footer yang menyebut Anaralasak.id dan tagline My Sportify.

Jangan menyatakan Sportify sudah memiliki pengguna nyata atau mitra resmi. Konten venue, event, statistik, testimoni, dan angka apa pun harus diberi label sebagai contoh/demo bila bersifat fiktif.

### Login (`/login`)

Halaman login yang profesional, memiliki branding, form manual, empat tombol quick-login, validasi, dan feedback yang jelas.

## 6. Fitur Member

Gunakan navigasi Member yang mencakup setidaknya:
- Overview
- Profil Saya
- Rekomendasi AI
- Jadwal & Target
- Aktivitas Saya
- Progress
- Nutrition Assistant
- Event Olahraga
- Cari Lapangan
- Booking Saya
- Membership

### 6.1 Member Overview

Tampilkan:
- Greeting berdasarkan nama akun.
- Badge Free/Premium.
- Ringkasan BMI atau status profil.
- Target aktivitas minggu ini (menit dan progress bar).
- Jadwal olahraga berikutnya.
- Ringkasan aktivitas terbaru.
- Shortcut ke rekomendasi AI dan pencatatan aktivitas.
- Visualisasi progres sederhana.

### 6.2 Profil & BMI

Pengguna dapat melihat dan mengedit:
- Nama tampilan.
- Usia (opsional).
- Tinggi badan (cm).
- Berat badan (kg).
- Tujuan olahraga (misalnya menurunkan berat badan, meningkatkan kebugaran, membangun massa otot, menjaga kesehatan).
- Minat olahraga.
- Level aktivitas (pemula/menengah/aktif).
- Hari dan waktu luang untuk olahraga.

Hitung BMI dari berat dan tinggi badan. Jelaskan bahwa BMI hanya indikator skrining/informasi umum, bukan diagnosis atau penilaian kesehatan lengkap.

### 6.3 AI Sports Recommendation

Ini adalah fitur pembeda utama dan harus mendapatkan perhatian visual serta fungsional paling tinggi.

Implementasikan **simulasi AI lokal yang deterministic dan berbasis aturan**, bukan API AI sungguhan. Buat service terpisah seperti `demoRecommendationService.js`.

Input yang memengaruhi hasil:
- Tujuan olahraga.
- Tinggi/berat/BMI (sebagai konteks ringan, jangan membuat keputusan medis).
- Level aktivitas.
- Minat olahraga.
- Hari/waktu yang tersedia.

Hasil rekomendasi minimal menampilkan:
- Nama olahraga.
- Alasan rekomendasi berdasarkan preferensi/tujuan.
- Durasi latihan.
- Intensitas (rendah/sedang/tinggi).
- Frekuensi yang disarankan.
- Tips pemula atau persiapan.
- CTA untuk memasukkan ke jadwal.

Buat variasi hasil yang masuk akal untuk beberapa goal, misalnya:
- Kebugaran umum: brisk walking/cardio, cycling, badminton.
- Penurunan berat badan: low-impact cardio, brisk walking, cycling, bodyweight circuit pemula.
- Membangun kekuatan/otot: strength/bodyweight training, resistance exercise.
- Meningkatkan stamina: jogging bertahap, cycling, interval ringan.

Jangan memberikan klaim medis. BMI tidak boleh menjadi satu-satunya faktor keputusan. Tampilkan label kecil “Simulasi rekomendasi untuk demo” atau penjelasan yang setara agar jujur tentang implementasi AI lokal.

Untuk Member Free, tampilkan rekomendasi dasar/terbatas dan preview fitur insight Premium. Member Premium mendapatkan alasan dan detail yang lebih lengkap, beberapa alternatif, serta rencana mingguan yang lebih lengkap.

### 6.4 Workout Planner, Target & Reminder

- Tampilkan tampilan jadwal mingguan.
- User bisa menambah, mengedit, dan menghapus aktivitas.
- User bisa mengatur target menit atau jumlah sesi per minggu.
- User dapat menandai jadwal sebagai selesai.
- Tampilkan reminder/agenda dalam aplikasi (tidak perlu push notification).
- Jadwal yang selesai harus tercermin pada overview dan progress.
- Tombol “Gunakan rekomendasi” pada AI page harus dapat menambahkan aktivitas ke jadwal.

### 6.5 Activity Tracking

Form pencatatan aktivitas berisi:
- Jenis olahraga.
- Tanggal.
- Durasi (menit).
- Jarak (opsional).
- Catatan (opsional).

Setelah disimpan:
- Aktivitas muncul di riwayat.
- Ringkasan total aktivitas dan menit diperbarui.
- Progress target mingguan berubah.
- Estimasi kalori dapat ditampilkan sebagai pendekatan sederhana, disertai label “estimasi”.

Jangan menyajikan kalori sebagai angka akurat. Buat rumus aproksimasi sederhana yang mudah dijelaskan dan simpan di utility terpisah.

### 6.6 Progress

- Ringkasan total sesi, menit aktif, target tercapai, dan streak/consistency bila data memadai.
- Grafik aktivitas mingguan menggunakan SVG/CSS sederhana.
- Filter periode bila implementasinya mudah.
- Member Free melihat ringkasan dasar.
- Member Premium melihat analisis lebih detail seperti tren mingguan dan breakdown kategori olahraga.
- Jangan mengisi grafik dengan angka palsu yang tidak konsisten dengan aktivitas. Seed beberapa aktivitas demo yang dapat dimodifikasi.

### 6.7 Nutrition Assistant

Tampilkan rekomendasi makanan sebagai informasi umum berdasarkan konteks aktivitas/tujuan, misalnya:
- Setelah cardio: pilihan makanan dengan karbohidrat dan protein.
- Setelah strength training: ide makanan kaya protein dan sumber karbohidrat.
- Pilihan hidrasi.
- Estimasi kebutuhan kalori sederhana hanya jika dasar perhitungannya transparan.

Berikan disclaimer bahwa saran bersifat umum, bukan diagnosis, resep diet, atau konsultasi ahli gizi. Free mendapat preview sederhana; Premium mendapatkan lebih banyak ide menu dan penjelasan.

### 6.8 Sports Events

- Tampilkan daftar event olahraga demo di Pontianak.
- Kartu event memuat nama, kategori olahraga, tanggal, lokasi, status, dan ringkasan.
- Sediakan filter kategori dan detail event.
- Tampilkan label “Contoh event untuk demo”; jangan seolah-olah event fiktif benar-benar berlangsung.
- Tombol aksi bisa berupa “Lihat detail” atau “Simpan event”. Jangan membuat pendaftaran eksternal palsu.

### 6.9 Facility Discovery & Booking (add-on)

Booking adalah fitur pendukung dan gratis dari sisi biaya layanan Sportify. Jangan menerapkan komisi Sportify atau biaya booking platform. Pengguna tetap dapat melihat harga sewa yang ditetapkan pengelola lapangan.

Implementasikan:
- Daftar fasilitas approved saja.
- Filter berdasarkan jenis olahraga dan area/lokasi.
- Search berdasarkan nama venue.
- Detail venue berisi foto, deskripsi, fasilitas, alamat/area Pontianak, harga, jam operasional.
- Pilih tanggal dan time slot yang tersedia.
- Konfirmasi permintaan booking.
- Simpan booking dengan status Pending.
- Halaman Booking Saya menampilkan semua booking milik member dan statusnya.

Aturan slot:
- Slot yang sudah memiliki booking Pending atau Confirmed tidak boleh dapat dipesan lagi.
- Slot yang ditolak/dibatalkan oleh pengelola menjadi tersedia kembali.
- Hindari double booking untuk venue + tanggal + slot yang sama.
- Status booking harus konsisten antara Member dan Manager.
- Jangan mengimplementasikan pembayaran online. Tampilkan keterangan bahwa pembayaran/sewa lapangan mengikuti ketentuan pengelola dan tidak diproses oleh Sportify.

## 7. Field Manager Dashboard

Manager mempunyai dashboard dan navigasi terpisah.

Fitur:
- Overview jumlah venue, booking pending, booking confirmed, dan reservasi mendatang.
- Daftar venue milik manager.
- Tambah dan edit venue.
- Form venue berisi nama, kategori olahraga, deskripsi, alamat/area, foto, daftar fasilitas, harga, jam operasional.
- Upload/select gambar demo melalui pilihan aset lokal atau input URL yang tervalidasi.
- Status verifikasi venue: Pending, Approved, Rejected.
- Manager dapat mengubah harga, fasilitas, dan informasi dasar.
- Manager mengatur ketersediaan slot dan menandai slot tidak tersedia karena pemesanan offline.
- Manager melihat permintaan booking masuk.
- Manager dapat Confirm atau Reject/Cancel booking.
- Perubahan data harus langsung tersimpan dan tercermin di halaman Member/Admin sesuai hak akses.
- Manager tidak dapat menyetujui venue miliknya sendiri.

Seed setidaknya satu venue yang sudah Approved dan satu venue dengan status Pending agar dua alur demo bisa dilakukan.

## 8. Admin Dashboard

Admin memiliki dashboard tersendiri dengan fokus pada moderasi.

Fitur:
- Ringkasan jumlah demo user, venue, venue pending, dan booking.
- Daftar pengajuan venue/pengelola.
- Detail venue beserta foto, kategori, harga, alamat, dan informasi pemilik.
- Approve dan Reject pengajuan.
- Reject dapat disertai catatan alasan.
- Hanya venue Approved yang bisa ditemukan dan dipesan oleh Member.
- Tampilkan notifikasi keberhasilan/error.
- Tambahkan fitur Reset Demo Data yang aman dengan dialog konfirmasi. Reset mengembalikan semua seed data awal; jangan menjalankan reset tanpa konfirmasi.

Jangan menambah modul enterprise yang tidak relevan.

## 9. Free vs Premium

Free dan Premium adalah tier Member.

Paket Premium menampilkan harga referensi **Rp15.000/bulan** sesuai business plan. Ini hanya simulasi, tidak ada pembayaran uang sungguhan.

Pembagian demo yang diusulkan (buat konfigurasi di satu file agar mudah diubah):

**Free:**
- Profil dan BMI.
- Rekomendasi olahraga dasar.
- Target dan jadwal dasar.
- Pencatatan aktivitas dasar.
- Ringkasan progress dasar.
- Browse event dan fasilitas.
- Booking lapangan gratis dari sisi Sportify.
- Preview/locked cards untuk insight Premium.

**Premium:**
- Rekomendasi personal lebih terperinci dan alternatif.
- Rencana mingguan lebih lengkap.
- Analisis dan insight progress lebih mendalam.
- Nutrition Assistant dengan lebih banyak saran.
- Insight perencanaan aktivitas.

Halaman Membership harus memuat perbandingan fitur, harga, badge tier, dan tombol “Aktifkan Premium”/“Kembali ke Free” untuk simulasi. Upgrade/downgrade hanya mengubah tier akun demo yang sedang aktif dan disimpan di localStorage. Beri pesan bahwa transaksi ini hanya simulasi.

Batas Free/Premium di atas adalah keputusan packaging untuk demo, bukan klaim bahwa batas tersebut sudah divalidasi pasar.

## 10. Demo seed data

Buat realistic but fictional seed data yang ditandai sebagai demo:
- Empat akun demo di atas.
- Profil awal untuk kedua member (Free dan Premium), dengan data profil yang masuk akal dan berbeda.
- Beberapa aktivitas olahraga untuk mempopulasikan progress.
- Jadwal workout minggu berjalan.
- Beberapa venue Pontianak fiktif: badminton, futsal, gym atau kategori olahraga lain. Gunakan nama yang jelas merupakan contoh, jangan menyamar sebagai mitra nyata.
- Minimal satu venue approved dan satu venue pending.
- Availability slots untuk beberapa hari ke depan.
- Minimal satu booking sample dengan status yang dapat ditunjukkan.
- Beberapa event sample dengan label demo.
- Contoh data nutrition.

Seed data hanya ketika localStorage key belum ada, bukan setiap refresh. Reset Demo Data mengembalikan data seed.

Gunakan localStorage key dengan prefix `sportify_`. Buat storage utility terpusat untuk get/set/remove/seed/reset, bukan memanggil localStorage langsung secara tersebar di semua komponen.

Logout hanya menghapus session aktif, bukan keseluruhan data.

## 11. Demo flow wajib (end-to-end)

Pastikan urutan berikut benar-benar bisa dilakukan dengan empat akun demo:

1. Buka landing page dan pahami positioning Sportify.
2. Quick Login sebagai Member Free.
3. Lengkapi profil, lihat BMI, buat/lihat rekomendasi dasar.
4. Buka Premium preview dan Membership.
5. Logout, Quick Login sebagai Member Premium.
6. Tampilkan rekomendasi lebih lengkap, workout planner, tracking, progress, Nutrition Assistant.
7. Buka daftar event dan detail salah satu event.
8. Logout, Quick Login sebagai Manager.
9. Ajukan atau edit venue dengan status Pending; kelola foto, harga dan slot.
10. Logout, Quick Login sebagai Admin.
11. Review dan approve venue pending tersebut.
12. Logout, login kembali sebagai Member.
13. Cari venue yang baru disetujui, pilih tanggal dan slot, lalu buat booking.
14. Login kembali sebagai Manager dan lihat booking yang masuk.
15. Confirm atau Reject booking.
16. Login kembali sebagai Member dan pastikan status booking berubah.
17. Refresh browser dan pastikan state tersimpan di localStorage.

Akun dan data seed harus membuat demo ini dapat dilakukan tanpa mengisi semua data dari nol.

## 12. Struktur kode dan kualitas

Gunakan struktur sederhana yang mudah dipelihara, misalnya:

```text
src/
  app/
  components/
    common/
    layout/
    cards/
  context/
  data/
  pages/
    public/
    member/
    manager/
    admin/
  services/
  styles/
  utils/
public/
  images/
AGENTS.md
README.md
```

Bebas menyesuaikan selama modular dan tidak over-engineered.

Pisahkan minimal:
- Demo account/seed data.
- Auth/session helper.
- Storage service.
- Recommendation service.
- BMI/calorie/formatting utilities.
- Route guards.
- Shared layout/components.

Gunakan React component yang wajar dan hindari satu file raksasa. Tangani empty state, validation, errors, success feedback, dan loading state yang relevan. Pastikan kontras, focus states, semantic labels, keyboard navigation dasar, dan responsivitas.

Semua interaksi harus fungsional. Jika tombol aksi muncul, tombol itu harus melakukan aksi nyata di dalam simulasi atau diarahkan ke route/section yang benar.

## 13. Acceptance criteria — syarat selesai

Jangan menyatakan pekerjaan selesai sebelum semua hal ini diperiksa:

- [ ] Vite + React project berjalan tanpa error.
- [ ] `npm run build` berhasil.
- [ ] Landing page profesional, responsif, dan memakai foto pendukung relevan.
- [ ] Login manual dan keempat Quick Login berfungsi.
- [ ] Route protection untuk ketiga role berfungsi.
- [ ] Member Free dan Premium melihat perbedaan yang nyata.
- [ ] Profil, BMI, rekomendasi, planner, activity log, progress, nutrition, events berfungsi.
- [ ] Venue discovery hanya menampilkan venue Approved.
- [ ] Booking mencegah double booking.
- [ ] Booking Member terlihat di Manager.
- [ ] Manager dapat mengubah status booking dan status terlihat kembali di Member.
- [ ] Manager dapat mengajukan venue dan Admin dapat approve/reject.
- [ ] Perubahan tetap ada setelah refresh.
- [ ] Reset demo data bekerja setelah konfirmasi.
- [ ] Mobile layout tidak mengalami horizontal overflow yang mengganggu.
- [ ] Tidak ada gambar rusak atau tombol dekoratif yang tidak berfungsi.
- [ ] README berisi cara instalasi, menjalankan aplikasi, akun demo, keterbatasan simulasi, dan cara reset data.

Jika browser preview tersedia, buka aplikasi dan smoke-test seluruh role serta flow utama. Jika browser preview tidak tersedia, jalankan build dan uji logika/route utama sejauh lingkungan memungkinkan.

## 14. Deliverables akhir

Hasil akhir di workspace harus mencakup:
1. Website Sportify yang sudah diimplementasikan secara lengkap sesuai scope demo.
2. `AGENTS.md` tetap berada di root workspace dan menjadi pedoman proyek.
3. `README.md` berisi instruksi penggunaan dan empat akun demo.
4. Asset foto pendukung pada `public/images/` atau URL gambar valid dengan fallback.
5. Tidak ada TODO penting yang menghalangi demo utama.

Setelah implementasi dan testing selesai, berikan ringkasan singkat:
- Fitur yang berhasil dibangun.
- Akun demo.
- Perintah menjalankan website.
- Hasil build/test.
- Batasan yang memang masih simulasi.

**Mulai sekarang: baca `AGENTS.md`, periksa workspace, lalu implementasikan seluruh website Sportify sampai selesai. Jangan berhenti pada tahap perencanaan dan jangan menunggu instruksi tambahan.**
