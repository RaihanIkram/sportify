import { useState } from 'react';
import { Info, Save, Scale } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
  ACTIVITY_LEVELS,
  AVAILABLE_TIME_OPTIONS,
  DAYS_OF_WEEK,
  SPORT_CATEGORIES,
  SPORTS_GOALS,
} from '../../data/seedData';
import { getMemberProfile, saveMemberProfile } from '../../services/storageService';
import { BMI_DISCLAIMER, calculateBMI, getBMICategory } from '../../utils/bmi';
import ToastBanner from '../../components/common/ToastBanner';

export default function MemberProfilePage() {
  const { user, refreshSession } = useAuth();
  const initial = getMemberProfile(user.id) || {
    displayName: user.name,
    age: '',
    heightCm: 170,
    weightKg: 65,
    goal: 'fitness',
    interests: ['Badminton'],
    activityLevel: 'pemula',
    preferredDays: ['Selasa', 'Kamis', 'Sabtu'],
    preferredTime: AVAILABLE_TIME_OPTIONS[1],
    weeklyTargetMinutes: 150,
    weeklyTargetSessions: 3,
  };

  const [form, setForm] = useState(initial);
  const [feedback, setFeedback] = useState(null);
  const [errors, setErrors] = useState({});

  const liveBmi = calculateBMI(form.weightKg, form.heightCm);
  const bmiInfo = getBMICategory(liveBmi);

  function toggleInterest(sport) {
    setForm((prev) => {
      const exists = prev.interests.includes(sport);
      const next = exists ? prev.interests.filter((s) => s !== sport) : [...prev.interests, sport];
      return { ...prev, interests: next };
    });
  }

  function toggleDay(day) {
    setForm((prev) => {
      const exists = prev.preferredDays.includes(day);
      const next = exists ? prev.preferredDays.filter((d) => d !== day) : [...prev.preferredDays, day];
      return { ...prev, preferredDays: next };
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};
    if (!form.displayName.trim()) nextErrors.displayName = 'Nama tampilan wajib diisi.';
    if (!form.heightCm || Number(form.heightCm) < 100 || Number(form.heightCm) > 230) {
      nextErrors.heightCm = 'Masukkan tinggi badan antara 100–230 cm.';
    }
    if (!form.weightKg || Number(form.weightKg) < 30 || Number(form.weightKg) > 200) {
      nextErrors.weightKg = 'Masukkan berat badan antara 30–200 kg.';
    }
    if (form.interests.length === 0) {
      nextErrors.interests = 'Pilih minimal 1 minat olahraga.';
    }
    if (form.preferredDays.length === 0) {
      nextErrors.preferredDays = 'Pilih minimal 1 hari luang untuk olahraga.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFeedback({ type: 'danger', message: 'Periksa kembali beberapa kolom yang belum valid.' });
      return;
    }

    saveMemberProfile(user.id, {
      ...form,
      displayName: form.displayName.trim(),
      age: form.age ? Number(form.age) : '',
      heightCm: Number(form.heightCm),
      weightKg: Number(form.weightKg),
    });
    refreshSession();
    setFeedback({
      type: 'success',
      message: 'Profil olahraga berhasil disimpan! Indikator BMI dan Rekomendasi AI telah diperbarui.',
    });
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Profil Saya &amp; Indikator BMI</h1>
          <p className="page-subtitle">
            Data profil ini digunakan oleh simulasi AI Sportify untuk menyesuaikan rekomendasi dan jadwal latihan Anda.
          </p>
        </div>
      </div>

      {feedback && (
        <ToastBanner type={feedback.type} message={feedback.message} onClose={() => setFeedback(null)} />
      )}

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 className="card-title">Data Personal &amp; Preferensi Olahraga</h2>

          <div className="form-grid">
            <div className="form-field form-field-full">
              <label htmlFor="displayName" className="form-label">Nama Tampilan</label>
              <input
                id="displayName"
                className="form-input"
                value={form.displayName}
                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
              />
              {errors.displayName && <span className="form-error">{errors.displayName}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="age" className="form-label">Usia (Opsional)</label>
              <input
                id="age"
                type="number"
                min="12"
                max="90"
                className="form-input"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label htmlFor="activityLevel" className="form-label">Level Aktivitas Saat Ini</label>
              <select
                id="activityLevel"
                className="form-select"
                value={form.activityLevel}
                onChange={(e) => setForm({ ...form, activityLevel: e.target.value })}
              >
                {ACTIVITY_LEVELS.map((lv) => (
                  <option key={lv.id} value={lv.id}>
                    {lv.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="heightCm" className="form-label">Tinggi Badan (cm)</label>
              <input
                id="heightCm"
                type="number"
                className="form-input"
                value={form.heightCm}
                onChange={(e) => setForm({ ...form, heightCm: e.target.value })}
              />
              {errors.heightCm && <span className="form-error">{errors.heightCm}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="weightKg" className="form-label">Berat Badan (kg)</label>
              <input
                id="weightKg"
                type="number"
                className="form-input"
                value={form.weightKg}
                onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
              />
              {errors.weightKg && <span className="form-error">{errors.weightKg}</span>}
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="goal" className="form-label">Tujuan Utama Olahraga</label>
              <select
                id="goal"
                className="form-select"
                value={form.goal}
                onChange={(e) => setForm({ ...form, goal: e.target.value })}
              >
                {SPORTS_GOALS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="preferredTime" className="form-label">Waktu Latihan Favorit</label>
              <select
                id="preferredTime"
                className="form-select"
                value={form.preferredTime}
                onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
              >
                {AVAILABLE_TIME_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-field">
            <span className="form-label">Minat Olahraga (pilih 1 atau lebih)</span>
            <div className="chip-group">
              {SPORT_CATEGORIES.map((sport) => (
                <button
                  key={sport}
                  type="button"
                  onClick={() => toggleInterest(sport)}
                  className={`chip-btn ${form.interests.includes(sport) ? 'active' : ''}`}
                >
                  {sport}
                </button>
              ))}
            </div>
            {errors.interests && <span className="form-error">{errors.interests}</span>}
          </div>

          <div className="form-field">
            <span className="form-label">Hari Luang Olahraga</span>
            <div className="chip-group">
              {DAYS_OF_WEEK.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  className={`chip-btn ${form.preferredDays.includes(day) ? 'active' : ''}`}
                >
                  {day}
                </button>
              ))}
            </div>
            {errors.preferredDays && <span className="form-error">{errors.preferredDays}</span>}
          </div>

          <div>
            <button type="submit" className="btn btn-primary">
              <Save size={17} /> Simpan Perubahan Profil
            </button>
          </div>
        </form>

        {/* BMI Summary Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Ringkasan BMI (Indikator Informasi)</h2>
                <p className="card-subtitle">Dihitung otomatis dari tinggi {form.heightCm || '-'} cm dan berat {form.weightKg || '-'} kg</p>
              </div>
              <Scale size={22} color="var(--brand-blue)" />
            </div>

            <div
              style={{
                padding: 20,
                borderRadius: 'var(--radius-md)',
                background: 'var(--brand-gradient-soft)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
                marginBottom: 14,
              }}
            >
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>NILAI BMI SAAT INI</div>
                <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {liveBmi ?? '-'}
                </div>
              </div>
              <span className={`badge badge-${bmiInfo.badgeTone}`} style={{ fontSize: '0.86rem', padding: '7px 14px' }}>
                {bmiInfo.label}
              </span>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 14 }}>{bmiInfo.summary}</p>

            <div className="disclaimer-box">
              <Info size={17} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{BMI_DISCLAIMER}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
