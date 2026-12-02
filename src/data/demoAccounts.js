/**
 * Konfigurasi akun demo lokal dan batas paket Free vs Premium (packaging demo).
 * Catatan: Ini hanya data simulasi lokal, bukan autentikasi produksi atau klaim validasi pasar.
 */

export const ROLES = {
  MEMBER: 'member',
  MANAGER: 'manager',
  ADMIN: 'admin',
};

export const TIERS = {
  FREE: 'free',
  PREMIUM: 'premium',
};

export const DEMO_ACCOUNTS = [
  {
    id: 'acc-member-free',
    email: 'free@sportify.demo',
    password: 'sportify123',
    name: 'Raka Pratama',
    role: ROLES.MEMBER,
    tier: TIERS.FREE,
    roleLabel: 'Member',
    tierLabel: 'Free',
    description: 'Mahasiswa di Pontianak — mencoba rencana olahraga dasar.',
  },
  {
    id: 'acc-member-premium',
    email: 'premium@sportify.demo',
    password: 'sportify123',
    name: 'Nadia Kusuma',
    role: ROLES.MEMBER,
    tier: TIERS.PREMIUM,
    roleLabel: 'Member',
    tierLabel: 'Premium',
    description: 'Pekerja muda di Pontianak — akses penuh rekomendasi & insight lanjutan.',
  },
  {
    id: 'acc-manager',
    email: 'manager@sportify.demo',
    password: 'sportify123',
    name: 'Budi Hartono',
    role: ROLES.MANAGER,
    tier: null,
    roleLabel: 'Field Manager',
    tierLabel: 'Pengelola Lapangan',
    description: 'Mengelola profil venue, slot waktu, dan persetujuan booking.',
  },
  {
    id: 'acc-admin',
    email: 'admin@sportify.demo',
    password: 'sportify123',
    name: 'Siti Rahmawati',
    role: ROLES.ADMIN,
    tier: null,
    roleLabel: 'Administrator',
    tierLabel: 'Moderasi Sistem',
    description: 'Meninjau pengajuan venue dan memantau ekosistem demo.',
  },
];

/**
 * Konfigurasi pembagian fitur Free vs Premium (dapat diubah terpusat di satu tempat).
 */
export const MEMBERSHIP_CONFIG = {
  premiumPriceMonthly: 15000,
  currencyNote: 'Harga referensi simulasi Rp15.000/bulan. Tidak ada pembayaran nyata yang diproses.',
  packagingDisclaimer:
    'Pembagian fitur Free dan Premium ini adalah rancangan packaging untuk demo prototipe, bukan batas final yang sudah divalidasi pasar.',
  plans: [
    {
      id: TIERS.FREE,
      name: 'Sportify Free',
      price: 0,
      periodLabel: 'Gratis selamanya (Demo)',
      tagline: 'Mulai bangun kebiasaan olahraga rutin dengan asisten pribadi.',
      features: [
        { label: 'Profil olahraga & indikator BMI umum', included: true },
        { label: 'Rekomendasi olahraga dasar (1 fokus utama)', included: true },
        { label: 'Target mingguan & jadwal latihan dasar', included: true },
        { label: 'Pencatatan aktivitas manual & estimasi kalori', included: true },
        { label: 'Ringkasan progress mingguan dasar', included: true },
        { label: 'Jelajah event komunitas & booking lapangan (tanpa biaya layanan Sportify)', included: true },
        { label: 'Rekomendasi personal mendalam + alternatif latihan & rencana mingguan', included: false },
        { label: 'Analisis tren progress & breakdown kategori olahraga', included: false },
        { label: 'Nutrition Assistant lengkap dengan ide menu harian', included: false },
      ],
    },
    {
      id: TIERS.PREMIUM,
      name: 'Sportify Premium',
      price: 15000,
      periodLabel: 'Simulasi Rp15.000 / bulan',
      tagline: 'Panduan olahraga personal lebih lengkap, adaptif, dan terstruktur.',
      features: [
        { label: 'Semua fitur pada paket Sportify Free', included: true },
        { label: 'Rekomendasi AI simulasi mendalam + 3 alternatif olahraga & alasan detail', included: true },
        { label: 'Template rencana mingguan siap pakai ke Jadwal & Target', included: true },
        { label: 'Analisis tren mingguan & breakdown durasi per kategori olahraga', included: true },
        { label: 'Nutrition Assistant lengkap (pre/post workout, hidrasi, & contoh menu Pontianak)', included: true },
        { label: 'Insight konsistensi & saran penyesuaian beban latihan', included: true },
        { label: 'Booking lapangan tetap gratis biaya layanan Sportify', included: true },
      ],
    },
  ],
};

export function getDashboardPathByRole(role) {
  switch (role) {
    case ROLES.MEMBER:
      return '/member';
    case ROLES.MANAGER:
      return '/manager';
    case ROLES.ADMIN:
      return '/admin';
    default:
      return '/login';
  }
}
