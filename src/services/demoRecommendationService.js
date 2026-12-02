import { calculateBMI } from '../utils/bmi';

/**
 * Simulasi AI lokal berbasis aturan deterministik untuk demonstrasi Sportify.
 * Bukan model machine learning live dan bukan saran medis.
 */

const SPORT_CATALOG = {
  'Jalan Cepat / Brisk Walking': {
    image: '/images/sport-running.jpg',
    equipment: 'Sepatu olahraga nyaman',
    defaultDuration: 35,
    baseTips: [
      'Mulai 5 menit pemanasan peregangan pergelangan kaki dan bahu.',
      'Jaga tempo napas: masih bisa berbicara kalimat pendek dengan nyaman.',
      'Tambahkan 5 menit durasi secara bertahap setiap 1–2 minggu.',
    ],
  },
  'Lari / Jogging': {
    image: '/images/sport-running.jpg',
    equipment: 'Sepatu lari dengan bantalan baik',
    defaultDuration: 35,
    baseTips: [
      'Gunakan teknik jalan-lari (2 menit lari santai, 1 menit jalan) bila masih beradaptasi.',
      'Pilih waktu pagi atau sore agar suhu Pontianak lebih sejuk.',
      'Lakukan pendinginan jalan santai 5 menit di akhir sesi.',
    ],
  },
  Badminton: {
    image: '/images/sport-badminton.jpg',
    equipment: 'Raket, kok, sepatu indoor non-marking',
    defaultDuration: 50,
    baseTips: [
      'Lakukan pemanasan pergelangan tangan, bahu, dan lutut sebelum reli.',
      'Fokus pada footwork ringan terlebih dahulu daripada smash keras.',
      'Siapkan air minum untuk hidrasi di sela pergantian set.',
    ],
  },
  Futsal: {
    image: '/images/sport-futsal.jpg',
    equipment: 'Sepatu futsal, pelindung tulang kering, air minum',
    defaultDuration: 50,
    baseTips: [
      'Lakukan pemanasan dinamis 8–10 menit (high knees, ankle circles) sebelum bermain.',
      'Lakukan rotasi posisi secara bergantian agar beban kardio merata.',
      'Jangan langsung duduk setelah main; lakukan jalan pelan 3–5 menit.',
    ],
  },
  'Gym / Strength Training': {
    image: '/images/sport-gym.jpg',
    equipment: 'Pakaian olahraga, handuk, botol minum',
    defaultDuration: 45,
    baseTips: [
      'Utamakan teknik gerakan yang terkontrol sebelum menambah beban.',
      'Mulai dengan gerakan majemuk seperti goblet squat, push-up, dan dumbbell row.',
      'Beri jeda istirahat 60–90 detik antar set.',
    ],
  },
  Bersepeda: {
    image: '/images/sport-running.jpg',
    equipment: 'Sepeda, helm, lampu kecil bila sore',
    defaultDuration: 45,
    baseTips: [
      'Atur tinggi sadel agar lutut tidak menekuk berlebihan saat mengayuh.',
      'Pertahankan irama kayuhan (cadence) ringan dan stabil.',
      'Gunakan rute datar dan aman di sekitar kota terlebih dahulu.',
    ],
  },
  'Bodyweight Circuit': {
    image: '/images/hero-sport.jpg',
    equipment: 'Matras olahraga (opsional)',
    defaultDuration: 30,
    baseTips: [
      'Kerjakan 4 gerakan dasar: squat, incline push-up, glute bridge, dan plank.',
      'Lakukan 30 detik kerja dan 30 detik istirahat per gerakan selama 3 putaran.',
      'Berhenti atau kurangi tempo bila bentuk gerakan mulai menurun.',
    ],
  },
  Basket: {
    image: '/images/sport-basketball.jpg',
    equipment: 'Sepatu basket, bola, air minum',
    defaultDuration: 45,
    baseTips: [
      'Awali dengan latihan dribble dan lay-up pelan sebagai pemanasan.',
      'Latih pendaratan dua kaki yang lembut saat melompat.',
      'Mainkan half-court 3x3 jika ingin intensitas lebih terkontrol.',
    ],
  },
};

function getGoalBaseSports(goal) {
  switch (goal) {
    case 'weight_loss':
      return ['Jalan Cepat / Brisk Walking', 'Bersepeda', 'Bodyweight Circuit', 'Badminton'];
    case 'muscle':
      return ['Gym / Strength Training', 'Bodyweight Circuit', 'Badminton', 'Basket'];
    case 'stamina':
      return ['Lari / Jogging', 'Bersepeda', 'Futsal', 'Badminton'];
    case 'health':
      return ['Jalan Cepat / Brisk Walking', 'Badminton', 'Bersepeda', 'Bodyweight Circuit'];
    case 'fitness':
    default:
      return ['Badminton', 'Jalan Cepat / Brisk Walking', 'Bodyweight Circuit', 'Lari / Jogging'];
  }
}

function getIntensityByLevel(level, isLowImpactPreferred) {
  if (level === 'pemula') {
    return isLowImpactPreferred ? 'Rendah (Low-Impact)' : 'Rendah–Sedang';
  }
  if (level === 'menengah') {
    return isLowImpactPreferred ? 'Sedang (Terkontrol)' : 'Sedang';
  }
  return 'Sedang–Tinggi';
}

function getDurationModifier(level) {
  if (level === 'pemula') return -5;
  if (level === 'aktif') return 10;
  return 0;
}

function getFrequencyText(level, preferredDaysCount) {
  const days = preferredDaysCount || 3;
  if (level === 'pemula') return `${Math.min(Math.max(days, 2), 3)}x seminggu`;
  if (level === 'menengah') return `${Math.min(Math.max(days, 3), 4)}x seminggu`;
  return `${Math.min(Math.max(days, 4), 5)}x seminggu`;
}

function buildGoalReason(goal, sport, interests, level, isLowImpactContext, preferredTime) {
  const matchedInterest = interests.includes(sport);
  const goalPhraseMap = {
    weight_loss: 'membantu pembakaran energi bertahap yang berkelanjutan',
    muscle: 'melatih kekuatan otot utama dan stabilitas tubuh',
    stamina: 'meningkatkan kapasitas kardiorespirasi dan daya tahan secara terukur',
    health: 'menjaga kebugaran harian dengan beban sendi yang bersahabat',
    fitness: 'membangun kebugaran menyeluruh yang mudah dijalankan rutin',
  };

  const parts = [];
  if (matchedInterest) {
    parts.push(`Sesuai dengan minat olahraga Anda (${sport})`);
  } else {
    parts.push(`${sport} melengkapi variasi latihan Anda`);
  }
  parts.push(`dan cocok untuk tujuan ${goalPhraseMap[goal] || goalPhraseMap.fitness}`);

  if (level === 'pemula') {
    parts.push('dengan ritme ramah pemula');
  }
  if (isLowImpactContext && (sport === 'Jalan Cepat / Brisk Walking' || sport === 'Bersepeda')) {
    parts.push('(pendekatan low-impact yang lebih nyaman untuk sendi)');
  }
  if (preferredTime) {
    parts.push(`serta praktis dijadwalkan pada sesi ${preferredTime.toLowerCase()}.`);
  }

  return `${parts.join(' ')}.`;
}

/**
 * Menghasilkan rekomendasi deterministik dari profil member.
 */
export function generateSportRecommendations(profile, isPremium = false) {
  const safeProfile = profile || {};
  const goal = safeProfile.goal || 'fitness';
  const level = safeProfile.activityLevel || 'pemula';
  const interests = Array.isArray(safeProfile.interests) ? safeProfile.interests : [];
  const preferredDays = Array.isArray(safeProfile.preferredDays) && safeProfile.preferredDays.length > 0
    ? safeProfile.preferredDays
    : ['Selasa', 'Kamis', 'Sabtu'];
  const preferredTime = safeProfile.preferredTime || 'Sore (16.00 – 18.30)';

  const bmi = calculateBMI(safeProfile.weightKg, safeProfile.heightCm);
  // BMI hanya sebagai konteks ringan untuk memilih opsi low-impact bagi pemula
  const isLowImpactContext = bmi !== null && bmi >= 26 && level === 'pemula';

  const baseCandidates = getGoalBaseSports(goal);
  // Prioritaskan minat user yang relevan dengan tujuan
  const scored = Array.from(new Set([...interests, ...baseCandidates])).map((sport) => {
    let score = 0;
    if (baseCandidates.includes(sport)) {
      score += 40 - baseCandidates.indexOf(sport) * 5;
    }
    if (interests.includes(sport)) {
      score += 35;
    }
    if (isLowImpactContext && (sport === 'Jalan Cepat / Brisk Walking' || sport === 'Bersepeda')) {
      score += 20;
    }
    if (isLowImpactContext && sport === 'Lari / Jogging') {
      score -= 15;
    }
    return { sport, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const durationDelta = getDurationModifier(level);
  const frequency = getFrequencyText(level, preferredDays.length);

  const allRecommendations = scored.slice(0, 4).map((entry, idx) => {
    const meta = SPORT_CATALOG[entry.sport] || SPORT_CATALOG['Jalan Cepat / Brisk Walking'];
    const durationMinutes = Math.max(20, meta.defaultDuration + durationDelta);
    const intensity = getIntensityByLevel(level, isLowImpactContext);

    return {
      id: `rec-${idx + 1}`,
      rank: idx + 1,
      isPrimary: idx === 0,
      sportType: entry.sport,
      image: meta.image,
      equipment: meta.equipment,
      durationMinutes,
      intensity,
      frequency,
      suggestedTime: preferredTime,
      reason: buildGoalReason(goal, entry.sport, interests, level, isLowImpactContext, preferredTime),
      tips: meta.baseTips,
    };
  });

  // Rencana mingguan terstruktur untuk Premium (dapat dimasukkan ke jadwal)
  const weeklyPlan = preferredDays.slice(0, isPremium ? 4 : 2).map((day, index) => {
    const pick = allRecommendations[index % Math.min(allRecommendations.length, isPremium ? 3 : 1)];
    return {
      day,
      sportType: pick.sportType,
      durationMinutes: pick.durationMinutes,
      intensity: pick.intensity,
      time: preferredTime.includes('Pagi') ? '06:30' : preferredTime.includes('Malam') ? '19:30' : '17:00',
      notes: `Rekomendasi demo AI (${pick.frequency})`,
    };
  });

  return {
    isSimulation: true,
    simulationNotice:
      'Simulasi rekomendasi untuk demo (aturan deterministik lokal berbasis profil & preferensi, bukan AI live atau saran medis).',
    bmiContextNote:
      bmi !== null
        ? `BMI ${bmi} digunakan hanya sebagai konteks ringan penyesuaian intensitas awal, bukan penentu tunggal atau diagnosis.`
        : 'Lengkapi tinggi dan berat badan di Profil untuk konteks rekomendasi yang lebih lengkap.',
    primaryRecommendation: allRecommendations[0],
    alternatives: isPremium ? allRecommendations.slice(1) : [],
    lockedAlternativesCount: isPremium ? 0 : Math.max(0, allRecommendations.length - 1),
    weeklyPlan,
  };
}
