/**
 * Kalkulasi BMI (Body Mass Index) sebagai indikator skrining informasi umum.
 * Bukan merupakan diagnosis medis atau penilaian kesehatan klinis.
 */

export function calculateBMI(weightKg, heightCm) {
  const weight = Number(weightKg);
  const height = Number(heightCm);
  if (!weight || !height || weight <= 0 || height <= 0) {
    return null;
  }
  const heightM = height / 100;
  const bmi = weight / (heightM * heightM);
  return Math.round(bmi * 10) / 10;
}

export function getBMICategory(bmiValue) {
  if (bmiValue === null || bmiValue === undefined || Number.isNaN(bmiValue)) {
    return {
      label: 'Belum dihitung',
      badgeTone: 'neutral',
      summary: 'Lengkapi tinggi dan berat badan untuk melihat indikator BMI umum.',
    };
  }

  if (bmiValue < 18.5) {
    return {
      label: 'Berat Badan Kurang',
      badgeTone: 'info',
      summary: 'Indikator BMI berada di bawah rentang umum. Fokus latihan bertahap dan asupan bergizi seimbang dapat membantu.',
    };
  }
  if (bmiValue < 25) {
    return {
      label: 'Rentang Ideal Umum',
      badgeTone: 'success',
      summary: 'Indikator BMI berada pada rentang umum yang seimbang. Pertahankan rutinitas olahraga teratur.',
    };
  }
  if (bmiValue < 30) {
    return {
      label: 'Berat Badan Berlebih',
      badgeTone: 'warning',
      summary: 'Indikator BMI sedikit di atas rentang umum. Aktivitas kardio ringan hingga sedang secara konsisten sangat dianjurkan.',
    };
  }
  return {
    label: 'Perlu Perhatian (Tinggi)',
    badgeTone: 'danger',
    summary: 'Indikator BMI berada pada rentang tinggi. Utamakan olahraga low-impact bertahap seperti jalan cepat atau bersepeda santai.',
  };
}

export const BMI_DISCLAIMER =
  'BMI adalah indikator skrining informasi umum berdasarkan tinggi dan berat badan, bukan diagnosis medis atau penilaian komposisi tubuh yang lengkap.';
