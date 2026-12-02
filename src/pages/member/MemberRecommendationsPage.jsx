import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarPlus, CheckCircle2, Clock, Flame, Info, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ACTIVITY_LEVELS, SPORTS_GOALS } from '../../data/seedData';
import { generateSportRecommendations } from '../../services/demoRecommendationService';
import { getMemberProfile, upsertScheduleItem } from '../../services/storageService';
import { addDaysISO, getStartOfWeekISO, getTodayISO } from '../../utils/formatters';
import SmartImage from '../../components/common/SmartImage';
import StatusBadge from '../../components/common/StatusBadge';
import ToastBanner from '../../components/common/ToastBanner';
import PremiumLockCard from '../../components/common/PremiumLockCard';

const DAY_INDEX = {
  Senin: 0,
  Selasa: 1,
  Rabu: 2,
  Kamis: 3,
  Jumat: 4,
  Sabtu: 5,
  Minggu: 6,
};

export default function MemberRecommendationsPage() {
  const { user } = useAuth();
  const isPremium = user?.tier === 'premium';
  const savedProfile = useMemo(() => getMemberProfile(user.id), [user.id]);

  // Memungkinkan presenter menguji variasi tujuan/level secara instan tanpa merusak profil tersimpan
  const [previewGoal, setPreviewGoal] = useState(savedProfile?.goal || 'fitness');
  const [previewLevel, setPreviewLevel] = useState(savedProfile?.activityLevel || 'pemula');
  const [feedback, setFeedback] = useState(null);

  const effectiveProfile = useMemo(
    () => ({
      ...savedProfile,
      goal: previewGoal,
      activityLevel: previewLevel,
    }),
    [savedProfile, previewGoal, previewLevel]
  );

  const result = useMemo(
    () => generateSportRecommendations(effectiveProfile, isPremium),
    [effectiveProfile, isPremium]
  );

  function addSingleToPlanner(rec, preferredDayIndex = 0) {
    const days = savedProfile?.preferredDays?.length ? savedProfile.preferredDays : ['Kamis', 'Sabtu'];
    const targetDay = days[preferredDayIndex % days.length];
    const weekStart = getStartOfWeekISO(getTodayISO());
    const targetDate = addDaysISO(weekStart, DAY_INDEX[targetDay] ?? 3);

    upsertScheduleItem({
      userId: user.id,
      day: targetDay,
      date: targetDate,
      time: rec.suggestedTime?.includes('Pagi')
        ? '06:30'
        : rec.suggestedTime?.includes('Malam')
          ? '19:30'
          : '17:00',
      sportType: rec.sportType,
      durationMinutes: rec.durationMinutes,
      intensity: rec.intensity,
      notes: `Ditambahkan dari Rekomendasi AI Demo (${rec.frequency})`,
      completed: false,
    });

    setFeedback({
      type: 'success',
      message: `${rec.sportType} (${rec.durationMinutes} mnt) berhasil dimasukkan ke Jadwal hari ${targetDay}!`,
    });
  }

  function addFullWeeklyPlan() {
    const weekStart = getStartOfWeekISO(getTodayISO());
    result.weeklyPlan.forEach((planItem) => {
      const targetDate = addDaysISO(weekStart, DAY_INDEX[planItem.day] ?? 0);
      upsertScheduleItem({
        userId: user.id,
        day: planItem.day,
        date: targetDate,
        time: planItem.time,
        sportType: planItem.sportType,
        durationMinutes: planItem.durationMinutes,
        intensity: planItem.intensity,
        notes: planItem.notes,
        completed: false,
      });
    });

    setFeedback({
      type: 'success',
      message: `${result.weeklyPlan.length} sesi rencana mingguan berhasil ditambahkan ke Jadwal & Target Anda!`,
    });
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 4 }}>
            <h1 className="page-title">Rekomendasi Olahraga Personal</h1>
            <StatusBadge status={user.tier} />
          </div>
          <p className="page-subtitle">
            Dihasilkan berdasarkan tujuan, level aktivitas, minat olahraga, waktu luang, dan konteks BMI ringan.
          </p>
        </div>

        <Link to="/member/profile" className="btn btn-secondary btn-sm">
          Ubah Profil Lengkap
        </Link>
      </div>

      {/* Transparent Simulation Notice */}
      <div className="alert alert-info" style={{ marginBottom: 18 }}>
        <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>{result.simulationNotice}</strong>
          <div style={{ fontSize: '0.82rem', marginTop: 2 }}>{result.bmiContextNote}</div>
        </div>
      </div>

      {feedback && (
        <ToastBanner type={feedback.type} message={feedback.message} onClose={() => setFeedback(null)} />
      )}

      {/* Quick Simulation Controls */}
      <div className="card" style={{ marginBottom: 22 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <SlidersHorizontal size={17} color="var(--brand-green)" />
          <h2 className="card-title">Uji Simulasi Tujuan &amp; Level Secara Langsung</h2>
        </div>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="sim-goal" className="form-label">Tujuan Olahraga</label>
            <select
              id="sim-goal"
              className="form-select"
              value={previewGoal}
              onChange={(e) => setPreviewGoal(e.target.value)}
            >
              {SPORTS_GOALS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.label}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="sim-level" className="form-label">Level Aktivitas</label>
            <select
              id="sim-level"
              className="form-select"
              value={previewLevel}
              onChange={(e) => setPreviewLevel(e.target.value)}
            >
              {ACTIVITY_LEVELS.map((lv) => (
                <option key={lv.id} value={lv.id}>
                  {lv.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Primary Recommendation Card */}
      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 22, border: '2px solid var(--brand-green)' }}>
        <div className="grid-2" style={{ gap: 0 }}>
          <div style={{ minHeight: 260, position: 'relative', background: 'var(--bg-subtle)' }}>
            <SmartImage
              src={result.primaryRecommendation.image}
              alt={result.primaryRecommendation.sportType}
            />
            <span
              className="badge badge-premium"
              style={{ position: 'absolute', top: 16, left: 16 }}
            >
              <Sparkles size={13} /> Rekomendasi #1 Untukmu
            </span>
          </div>

          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 800, marginBottom: 8 }}>
                {result.primaryRecommendation.sportType}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: 14 }}>
                {result.primaryRecommendation.reason}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
                <span className="badge badge-success">
                  <Clock size={13} /> {result.primaryRecommendation.durationMinutes} menit/sesi
                </span>
                <span className="badge badge-info">
                  <Flame size={13} /> Intensitas: {result.primaryRecommendation.intensity}
                </span>
                <span className="badge badge-neutral">
                  Frekuensi: {result.primaryRecommendation.frequency}
                </span>
              </div>

              <div style={{ background: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)', padding: 12 }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>Tips Persiapan &amp; Pemula:</div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'grid', gap: 4 }}>
                  {result.primaryRecommendation.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => addSingleToPlanner(result.primaryRecommendation, 0)}
              >
                <CalendarPlus size={17} /> Gunakan Rekomendasi ke Jadwal
              </button>
              <Link to="/member/planner" className="btn btn-secondary">
                Lihat Jadwal Saya
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Free vs Premium Section */}
      {isPremium ? (
        <>
          <div style={{ marginBottom: 22 }}>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: 12 }}>
              Alternatif Olahraga yang Direkomendasikan (Fitur Premium)
            </h2>
            <div className="grid-3">
              {result.alternatives.map((alt, idx) => (
                <div key={alt.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
                  <div>
                    <div style={{ height: 140, borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: 12 }}>
                      <SmartImage src={alt.image} alt={alt.sportType} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <h3 className="card-title">{alt.sportType}</h3>
                      <span className="badge badge-info">Opsi #{alt.rank}</span>
                    </div>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 10 }}>
                      {alt.reason}
                    </p>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Durasi: <strong>{alt.durationMinutes} mnt</strong> • {alt.intensity} • {alt.frequency}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => addSingleToPlanner(alt, idx + 1)}
                  >
                    <CalendarPlus size={15} /> Tambah ke Jadwal
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Saran Rencana Latihan Mingguan (Premium)</h2>
                <p className="card-subtitle">
                  Kombinasi variasi olahraga sesuai hari luang Anda ({savedProfile?.preferredDays?.join(', ') || 'Mingguan'})
                </p>
              </div>
              <button type="button" className="btn btn-primary btn-sm" onClick={addFullWeeklyPlan}>
                <CheckCircle2 size={16} /> Masukkan Semua ke Jadwal
              </button>
            </div>

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Hari</th>
                    <th>Jam Saran</th>
                    <th>Olahraga</th>
                    <th>Durasi</th>
                    <th>Intensitas</th>
                  </tr>
                </thead>
                <tbody>
                  {result.weeklyPlan.map((row) => (
                    <tr key={row.day}>
                      <td style={{ fontWeight: 700 }}>{row.day}</td>
                      <td>{row.time} WIB</td>
                      <td>{row.sportType}</td>
                      <td>{row.durationMinutes} menit</td>
                      <td>{row.intensity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <PremiumLockCard
          title={`Masih Ada ${result.lockedAlternativesCount} Alternatif Olahraga & Rencana Mingguan Otomatis`}
          description="Pada akun Member Free, Anda mendapatkan 1 rekomendasi utama. Aktifkan simulasi Premium untuk melihat seluruh alternatif variasi latihan, alasan detail, dan tombol isi rencana mingguan otomatis."
          previewItems={[
            '3 alternatif olahraga pendamping untuk mencegah rasa bosan',
            'Template jadwal mingguan lengkap sesuai hari luang Anda',
            'Integrasi 1-klik seluruh sesi ke Workout Planner',
          ]}
        />
      )}
    </div>
  );
}
