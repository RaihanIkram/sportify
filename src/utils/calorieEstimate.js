/**
 * Aproksimasi sederhana estimasi kalori terbakar untuk keperluan demo.
 * Tidak menggunakan sensor biometrik dan bukan angka klinis/akurat.
 */

const ESTIMATED_KCAL_PER_MINUTE = {
  'Jalan Cepat / Brisk Walking': 4.8,
  'Lari / Jogging': 8.5,
  'Badminton': 6.8,
  'Futsal': 8.2,
  'Gym / Strength Training': 6.0,
  'Bersepeda': 7.0,
  'Basket': 7.5,
  'Bodyweight Circuit': 6.5,
  'Yoga / Mobility': 3.5,
};

export function estimateCalories({ sportType, durationMinutes, weightKg = 65 }) {
  const duration = Math.max(0, Number(durationMinutes) || 0);
  if (duration === 0) return 0;
  const baseRate = ESTIMATED_KCAL_PER_MINUTE[sportType] || 5.8;
  const weightFactor = Math.max(0.75, Math.min(1.4, (Number(weightKg) || 65) / 65));
  return Math.round(baseRate * duration * weightFactor);
}

export const CALORIE_DISCLAIMER =
  'Angka kalori di atas merupakan estimasi pendekatan sederhana berdasarkan jenis aktivitas, durasi, dan berat badan profil—bukan pengukuran medis akurat.';
