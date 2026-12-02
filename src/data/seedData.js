import { addDaysISO, getStartOfWeekISO, getTodayISO } from '../utils/formatters';

export const SPORT_CATEGORIES = [
  'Badminton',
  'Futsal',
  'Lari / Jogging',
  'Gym / Strength Training',
  'Jalan Cepat / Brisk Walking',
  'Bersepeda',
  'Basket',
  'Bodyweight Circuit',
];

export const SPORTS_GOALS = [
  { id: 'fitness', label: 'Meningkatkan Kebugaran Umum' },
  { id: 'weight_loss', label: 'Menurunkan Berat Badan' },
  { id: 'muscle', label: 'Membangun Kekuatan & Massa Otot' },
  { id: 'stamina', label: 'Meningkatkan Stamina & Daya Tahan' },
  { id: 'health', label: 'Menjaga Kesehatan & Rutinitas Harian' },
];

export const ACTIVITY_LEVELS = [
  { id: 'pemula', label: 'Pemula (baru mulai / < 2x seminggu)' },
  { id: 'menengah', label: 'Menengah (rutin 2–3x seminggu)' },
  { id: 'aktif', label: 'Aktif (rutin 4+ kali seminggu)' },
];

export const AVAILABLE_TIME_OPTIONS = [
  'Pagi (06.00 – 09.00)',
  'Sore (16.00 – 18.30)',
  'Malam (19.00 – 21.30)',
  'Akhir Pekan Fleksibel',
];

export const DAYS_OF_WEEK = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

export const PONTIANAK_AREAS = [
  'Pontianak Selatan',
  'Pontianak Kota',
  'Pontianak Tenggara',
  'Pontianak Barat',
  'Pontianak Timur',
  'Pontianak Utara',
];

export const DEFAULT_TIME_SLOTS = [
  '07:00 - 08:00',
  '08:00 - 09:00',
  '16:00 - 17:00',
  '17:00 - 18:00',
  '19:00 - 20:00',
  '20:00 - 21:00',
];

export const VENUE_IMAGE_PRESETS = [
  { label: 'Lapangan Badminton Indoor (Demo)', url: '/images/venue-badminton.jpg' },
  { label: 'Lapangan Futsal Turf (Demo)', url: '/images/venue-futsal.jpg' },
  { label: 'Studio Gym & Fitness (Demo)', url: '/images/venue-gym.jpg' },
  { label: 'Lapangan Basket (Demo)', url: '/images/sport-basketball.jpg' },
  { label: 'Lintasan Lari Taman (Demo)', url: '/images/sport-running.jpg' },
];

export function buildSeedData() {
  const today = getTodayISO();
  const weekStart = getStartOfWeekISO(today);
  const tomorrow = addDaysISO(today, 1);
  const dayAfter = addDaysISO(today, 2);

  const memberProfiles = {
    'acc-member-free': {
      userId: 'acc-member-free',
      displayName: 'Raka Pratama',
      age: 21,
      heightCm: 171,
      weightKg: 74,
      goal: 'weight_loss',
      interests: ['Badminton', 'Jalan Cepat / Brisk Walking', 'Futsal'],
      activityLevel: 'pemula',
      preferredDays: ['Selasa', 'Kamis', 'Sabtu'],
      preferredTime: 'Sore (16.00 – 18.30)',
      weeklyTargetMinutes: 120,
      weeklyTargetSessions: 3,
      city: 'Pontianak',
    },
    'acc-member-premium': {
      userId: 'acc-member-premium',
      displayName: 'Nadia Kusuma',
      age: 25,
      heightCm: 162,
      weightKg: 57,
      goal: 'stamina',
      interests: ['Lari / Jogging', 'Badminton', 'Gym / Strength Training'],
      activityLevel: 'menengah',
      preferredDays: ['Senin', 'Rabu', 'Jumat', 'Minggu'],
      preferredTime: 'Pagi (06.00 – 09.00)',
      weeklyTargetMinutes: 180,
      weeklyTargetSessions: 4,
      city: 'Pontianak',
    },
  };

  const schedules = [
    // Free member schedule
    {
      id: 'sch-free-1',
      userId: 'acc-member-free',
      day: 'Selasa',
      date: addDaysISO(weekStart, 1),
      time: '16:30',
      sportType: 'Jalan Cepat / Brisk Walking',
      durationMinutes: 35,
      intensity: 'Rendah–Sedang',
      notes: 'Pemanasan ringan di Taman Alun-Alun Kapuas',
      completed: true,
    },
    {
      id: 'sch-free-2',
      userId: 'acc-member-free',
      day: 'Kamis',
      date: addDaysISO(weekStart, 3),
      time: '17:00',
      sportType: 'Badminton',
      durationMinutes: 45,
      intensity: 'Sedang',
      notes: 'Latihan footwork santai bersama teman kampus',
      completed: false,
    },
    {
      id: 'sch-free-3',
      userId: 'acc-member-free',
      day: 'Sabtu',
      date: addDaysISO(weekStart, 5),
      time: '07:30',
      sportType: 'Bodyweight Circuit',
      durationMinutes: 30,
      intensity: 'Sedang',
      notes: 'Sirkuit dasar tanpa alat di rumah',
      completed: false,
    },

    // Premium member schedule
    {
      id: 'sch-prem-1',
      userId: 'acc-member-premium',
      day: 'Senin',
      date: weekStart,
      time: '06:30',
      sportType: 'Lari / Jogging',
      durationMinutes: 40,
      intensity: 'Sedang',
      notes: 'Easy pace pagi di area Untan',
      completed: true,
    },
    {
      id: 'sch-prem-2',
      userId: 'acc-member-premium',
      day: 'Rabu',
      date: addDaysISO(weekStart, 2),
      time: '17:30',
      sportType: 'Gym / Strength Training',
      durationMinutes: 50,
      intensity: 'Sedang–Tinggi',
      notes: 'Upper body & core stability',
      completed: true,
    },
    {
      id: 'sch-prem-3',
      userId: 'acc-member-premium',
      day: 'Jumat',
      date: addDaysISO(weekStart, 4),
      time: '19:00',
      sportType: 'Badminton',
      durationMinutes: 60,
      intensity: 'Sedang',
      notes: 'Game santai 2 set',
      completed: false,
    },
    {
      id: 'sch-prem-4',
      userId: 'acc-member-premium',
      day: 'Minggu',
      date: addDaysISO(weekStart, 6),
      time: '06:45',
      sportType: 'Bersepeda',
      durationMinutes: 45,
      intensity: 'Sedang',
      notes: 'Rute santai kota Pontianak',
      completed: false,
    },
  ];

  const activities = [
    // Free member activities
    {
      id: 'act-free-1',
      userId: 'acc-member-free',
      sportType: 'Jalan Cepat / Brisk Walking',
      date: addDaysISO(weekStart, 1),
      durationMinutes: 35,
      distanceKm: 3.1,
      notes: 'Sore hari, napas tetap stabil dan nyaman.',
      caloriesEstimated: 191,
    },
    {
      id: 'act-free-2',
      userId: 'acc-member-free',
      sportType: 'Badminton',
      date: addDaysISO(today, -5),
      durationMinutes: 50,
      distanceKm: null,
      notes: 'Latihan ganda santai (data contoh).',
      caloriesEstimated: 387,
    },

    // Premium member activities
    {
      id: 'act-prem-1',
      userId: 'acc-member-premium',
      sportType: 'Lari / Jogging',
      date: weekStart,
      durationMinutes: 40,
      distanceKm: 5.2,
      notes: 'Pace konsisten dan pendinginan 10 menit.',
      caloriesEstimated: 298,
    },
    {
      id: 'act-prem-2',
      userId: 'acc-member-premium',
      sportType: 'Gym / Strength Training',
      date: addDaysISO(weekStart, 2),
      durationMinutes: 50,
      distanceKm: null,
      notes: 'Fokus dumbbell row, goblet squat, dan plank.',
      caloriesEstimated: 263,
    },
    {
      id: 'act-prem-3',
      userId: 'acc-member-premium',
      sportType: 'Badminton',
      date: addDaysISO(today, -4),
      durationMinutes: 60,
      distanceKm: null,
      notes: 'Sparring komunitas sore.',
      caloriesEstimated: 358,
    },
    {
      id: 'act-prem-4',
      userId: 'acc-member-premium',
      sportType: 'Lari / Jogging',
      date: addDaysISO(today, -7),
      durationMinutes: 35,
      distanceKm: 4.5,
      notes: 'Interval ringan pagi.',
      caloriesEstimated: 261,
    },
    {
      id: 'act-prem-5',
      userId: 'acc-member-premium',
      sportType: 'Bersepeda',
      date: addDaysISO(today, -10),
      durationMinutes: 55,
      distanceKm: 14.0,
      notes: 'Bersepeda akhir pekan.',
      caloriesEstimated: 338,
    },
  ];

  const venues = [
    {
      id: 'ven-1',
      ownerId: 'acc-manager',
      ownerName: 'Budi Hartono',
      name: 'GOR Khatulistiwa Demo Arena',
      sportCategory: 'Badminton',
      area: 'Pontianak Selatan',
      address: 'Jl. Ahmad Yani No. 88 (Alamat Contoh Demo), Pontianak Selatan',
      description:
        'Venue contoh untuk demo dengan 4 lapangan karpet sintetis, pencahayaan LED merata, serta area istirahat dan parkir luas.',
      pricePerHour: 45000,
      openingHours: '07:00 – 22:00 WIB',
      facilities: ['Karpet Sintetis', 'Pencahayaan LED', 'Area Parkir', 'Kamar Ganti & Toilet', 'Kantin Minuman'],
      imageUrl: '/images/venue-badminton.jpg',
      status: 'approved',
      rejectionNote: '',
      createdAt: addDaysISO(today, -14),
    },
    {
      id: 'ven-2',
      ownerId: 'acc-manager',
      ownerName: 'Budi Hartono',
      name: 'Lapangan Futsal Kapuas Contoh',
      sportCategory: 'Futsal',
      area: 'Pontianak Kota',
      address: 'Jl. Tanjungpura Gang Contoh No. 12, Pontianak Kota',
      description:
        'Lapangan futsal rumput sintetis berpagar jaring pengaman untuk permainan komunitas 5v5. Data contoh untuk demonstrasi Sportify.',
      pricePerHour: 110000,
      openingHours: '08:00 – 23:00 WIB',
      facilities: ['Rumput Sintetis', 'Rompi Latihan', 'Papan Skor', 'Mushola', 'Parkir Motor & Mobil'],
      imageUrl: '/images/venue-futsal.jpg',
      status: 'approved',
      rejectionNote: '',
      createdAt: addDaysISO(today, -10),
    },
    {
      id: 'ven-3',
      ownerId: 'acc-manager',
      ownerName: 'Budi Hartono',
      name: 'FitZone Studio Pontianak (Demo)',
      sportCategory: 'Gym / Strength Training',
      area: 'Pontianak Tenggara',
      address: 'Jl. Prof. Dr. H. Hadari Nawawi (Contoh Demo), Pontianak Tenggara',
      description:
        'Studio kebugaran modern untuk latihan beban bebas, kardio, dan functional training bagi pemula maupun menengah.',
      pricePerHour: 35000,
      openingHours: '06:00 – 21:30 WIB',
      facilities: ['Area Free Weights', 'Sepeda Statis & Treadmill', 'Loker', 'Shower Bersih', 'AC Penuh'],
      imageUrl: '/images/venue-gym.jpg',
      status: 'approved',
      rejectionNote: '',
      createdAt: addDaysISO(today, -8),
    },
    {
      id: 'ven-4',
      ownerId: 'acc-manager',
      ownerName: 'Budi Hartono',
      name: 'GOR Sungai Jawi Sport Hall (Contoh)',
      sportCategory: 'Badminton',
      area: 'Pontianak Barat',
      address: 'Jl. H. Rais A. Rahman No. 45 (Alamat Contoh Demo), Pontianak Barat',
      description:
        'Pengajuan venue baru (contoh demo berstatus Pending) dengan 3 lapangan badminton dan lantai kayu terawat.',
      pricePerHour: 40000,
      openingHours: '07:00 – 22:00 WIB',
      facilities: ['3 Lapangan Indoor', 'Kipas Sirkulasi Besar', 'Sewa Raket', 'Parkir Luas'],
      imageUrl: '/images/sport-badminton.jpg',
      status: 'pending',
      rejectionNote: '',
      createdAt: addDaysISO(today, -1),
    },
  ];

  // Offline / manual blocked slots set by Field Manager
  // Format key: `${venueId}__${date}__${slot}`
  const blockedSlots = [
    {
      id: 'blk-1',
      venueId: 'ven-1',
      date: tomorrow,
      slot: '19:00 - 20:00',
      reason: 'Pemesanan rutin klub lokal (offline)',
    },
  ];

  const bookings = [
    {
      id: 'bkg-101',
      venueId: 'ven-1',
      venueName: 'GOR Khatulistiwa Demo Arena',
      sportCategory: 'Badminton',
      userId: 'acc-member-premium',
      memberName: 'Nadia Kusuma',
      memberEmail: 'premium@sportify.demo',
      date: tomorrow,
      slot: '17:00 - 18:00',
      pricePerHour: 45000,
      status: 'confirmed',
      notes: 'Booking contoh awal untuk demo.',
      createdAt: addDaysISO(today, -1),
    },
    {
      id: 'bkg-102',
      venueId: 'ven-2',
      venueName: 'Lapangan Futsal Kapuas Contoh',
      sportCategory: 'Futsal',
      userId: 'acc-member-free',
      memberName: 'Raka Pratama',
      memberEmail: 'free@sportify.demo',
      date: dayAfter,
      slot: '20:00 - 21:00',
      pricePerHour: 110000,
      status: 'pending',
      notes: 'Main futsal bareng teman angkatan.',
      createdAt: today,
    },
  ];

  const events = [
    {
      id: 'evt-1',
      title: 'Khatulistiwa Morning 5K Fun Run (Contoh Event)',
      category: 'Lari / Jogging',
      date: addDaysISO(today, 9),
      time: '06:00 WIB',
      location: 'Taman Alun-Alun Kapuas, Pontianak',
      status: 'Pendaftaran Contoh Dibuka',
      feeLabel: 'Gratis (Simulasi)',
      imageUrl: '/images/event-community.jpg',
      summary:
        'Lari santai 5 km ramah pemula menyusuri tepian Sungai Kapuas bersama komunitas pelari muda Pontianak.',
      description:
        'Contoh informasi event untuk demonstrasi Sportify. Acara ini dirancang untuk pelajar, mahasiswa, dan pekerja muda yang ingin mencoba lari santai tanpa tekanan waktu kompetitif. Dilengkapi sesi pemanasan bersama dan area hidrasi.',
      highlights: ['Rute datar ramah pemula', 'Pemanasan dipandu instruktur demo', 'Cocok untuk target kebugaran mingguan'],
    },
    {
      id: 'evt-2',
      title: 'Pontianak Campus Badminton Sparring Day (Contoh)',
      category: 'Badminton',
      date: addDaysISO(today, 14),
      time: '15:30 WIB',
      location: 'GOR Khatulistiwa Demo Arena, Pontianak Selatan',
      status: 'Segera Hadir (Demo)',
      feeLabel: 'Patungan Kok Contoh Rp25.000',
      imageUrl: '/images/sport-badminton.jpg',
      summary:
        'Sesi sparring santai antar mahasiswa dan pekerja muda untuk mengasah footwork serta mencari partner main rutin.',
      description:
        'Contoh event komunitas badminton lokal di Pontianak. Peserta dibagi ke kelompok level Pemula dan Menengah agar permainan tetap seimbang dan menyenangkan.',
      highlights: ['Pembagian level Pemula & Menengah', 'Format rotasi ganda santai', 'Networking komunitas olahraga'],
    },
    {
      id: 'evt-3',
      title: 'Sunday Functional Mobility & Core Workshop (Contoh)',
      category: 'Gym / Strength Training',
      date: addDaysISO(today, 20),
      time: '07:30 WIB',
      location: 'FitZone Studio Pontianak (Demo)',
      status: 'Kuota Contoh Tersedia',
      feeLabel: 'Gratis untuk Member Demo',
      imageUrl: '/images/sport-gym.jpg',
      summary:
        'Kelas pengenalan latihan kekuatan dasar, postur tubuh, dan mobilitas sendi untuk pekerja kantoran dan mahasiswa.',
      description:
        'Contoh event workshop olahraga dalam aplikasi Sportify. Membahas teknik dasar squat, push-up aman, serta peregangan untuk mengurangi pegal akibat duduk terlalu lama.',
      highlights: ['Fokus teknik gerakan aman', 'Tanpa alat berat wajib', 'Sesi tanya jawab santai'],
    },
    {
      id: 'evt-4',
      title: 'Kapuas Sunset Basketball 3x3 Community (Contoh)',
      category: 'Basket',
      date: addDaysISO(today, 25),
      time: '16:30 WIB',
      location: 'Lapangan Basket Taman Kota (Contoh), Pontianak',
      status: 'Contoh Event Demo',
      feeLabel: 'Gratis (Simulasi)',
      imageUrl: '/images/sport-basketball.jpg',
      summary:
        'Mini turnamen persahabatan 3x3 sore hari untuk komunitas basket pelajar dan mahasiswa Pontianak.',
      description:
        'Contoh informasi kegiatan basket komunitas di Pontianak untuk memperlihatkan fitur kalender event pada Sportify.',
      highlights: ['Pertandingan cepat 10 menit', 'Suasana santai & suportif', 'Terbuka untuk penonton'],
    },
  ];

  const savedEventIdsByUser = {
    'acc-member-free': ['evt-1'],
    'acc-member-premium': ['evt-1', 'evt-2'],
  };

  const nutritionGuides = [
    {
      id: 'nut-1',
      contextTag: 'Setelah Cardio / Lari / Badminton',
      title: 'Pemulihan Energi & Hidrasi Ringan',
      tier: 'free',
      summary: 'Kombinasi karbohidrat mudah cerna, protein secukupnya, dan penggantian cairan.',
      mealIdeas: [
        'Nasi merah / nasi putih porsi sedang + dada ayam panggang atau ikan kembung + tumis kangkung',
        'Pisang kepok / cavendish + yoghurt tawar atau susu rendah lemak',
      ],
      hydrationTip: 'Minum 300–500 ml air putih bertahap dalam 30 menit setelah selesai latihan.',
      rationale:
        'Karbohidrat membantu mengembalikan cadangan energi (glikogen) setelah aktivitas aerobik, sedangkan protein membantu pemulihan otot.',
    },
    {
      id: 'nut-2',
      contextTag: 'Setelah Gym / Strength Training',
      title: 'Dukungan Pemulihan Otot & Protein Seimbang',
      tier: 'premium',
      summary: 'Fokus sumber protein berkualitas disertai karbohidrat kompleks dan sayuran.',
      mealIdeas: [
        'Telur rebus 2 butir + tempe panggang + ubi rebus atau roti gandum',
        'Ikan tongkol/patin bakar khas lokal + nasi secukupnya + lalapan segar & sambal secukupnya',
        'Smoothie pisang + susu kedelai/oat tanpa gula berlebih',
      ],
      hydrationTip: 'Pastikan asupan air sepanjang hari tercukupi (±2 liter sebagai patokan umum).',
      rationale:
        'Asupan protein setelah latihan beban membantu proses perbaikan jaringan otot yang bekerja selama sesi strength training.',
    },
    {
      id: 'nut-3',
      contextTag: 'Sebelum Olahraga Pagi / Sore',
      title: 'Camilan Ringan Penambah Tenaga',
      tier: 'premium',
      summary: 'Porsi ringan 45–60 menit sebelum latihan agar perut tetap nyaman.',
      mealIdeas: [
        '1–2 buah pisang ukuran sedang atau 2 lembar roti gandum dengan selai kacang tipis',
        'Oatmeal hangat porsi kecil dengan potongan buah lokal (pepaya/pisang)',
      ],
      hydrationTip: 'Minum 1 gelas air putih (200–250 ml) sekitar 30 menit sebelum pemanasan.',
      rationale:
        'Makanan ringan rendah lemak sebelum latihan memberi energi siap pakai tanpa membuat perut terasa penuh saat bergerak.',
    },
    {
      id: 'nut-4',
      contextTag: 'Mendukung Tujuan Pengelolaan Berat Badan',
      title: 'Piring Seimbang Tinggi Serat & Protein',
      tier: 'premium',
      summary: 'Menjaga rasa kenyang lebih lama dengan porsi sayur dan protein yang cukup.',
      mealIdeas: [
        'Isi setengah piring dengan sayur (bayam, capcay, buncis), seperempat protein (tahu/tempe/ayam/ikan), seperempat karbohidrat kompleks',
        'Ganti minuman manis kemasan dengan air putih, infused water jeruk nipis, atau teh tawar',
      ],
      hydrationTip: 'Minum segelas air sebelum makan membantu mengontrol ritme makan.',
      rationale:
        'Serat dari sayur dan protein membantu menjaga kenyang lebih lama secara alami tanpa diet ekstrem.',
    },
  ];

  return {
    accountsTierOverrides: {},
    memberProfiles,
    schedules,
    activities,
    venues,
    blockedSlots,
    bookings,
    events,
    savedEventIdsByUser,
    nutritionGuides,
  };
}

export const NUTRITION_DISCLAIMER =
  'Informasi nutrisi dan contoh menu di halaman ini bersifat edukasi umum, bukan diagnosis medis, resep diet klinis, atau pengganti konsultasi ahli gizi/dokter.';
