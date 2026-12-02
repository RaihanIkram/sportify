import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Flame,
  PlusCircle,
  Scale,
  Sparkles,
  Target,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
  getActivitiesByUser,
  getBookingsByUser,
  getMemberProfile,
  getSchedulesByUser,
} from '../../services/storageService';
import { generateSportRecommendations } from '../../services/demoRecommendationService';
import { calculateBMI, getBMICategory } from '../../utils/bmi';
import { addDaysISO, formatTanggalPendek, getStartOfWeekISO, getTodayISO } from '../../utils/formatters';
import StatusBadge from '../../components/common/StatusBadge';
import PremiumLockCard from '../../components/common/PremiumLockCard';

const SHORT_DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

export default function MemberOverviewPage() {
  const { user } = useAuth();
  const isPremium = user?.tier === 'premium';

  const profile = useMemo(() => getMemberProfile(user.id), [user.id]);
  const schedules = useMemo(() => getSchedulesByUser(user.id), [user.id]);
  const activities = useMemo(() => getActivitiesByUser(user.id), [user.id]);
  const bookings = useMemo(() => getBookingsByUser(user.id), [user.id]);

  const bmi = calculateBMI(profile?.weightKg, profile?.heightCm);
  const bmiInfo = getBMICategory(bmi);

  const today = getTodayISO();
  const weekStart = getStartOfWeekISO(today);
  const weekEnd = addDaysISO(weekStart, 6);

  const thisWeekActivities = activities.filter((a) => a.date >= weekStart && a.date <= weekEnd);
  const weekMinutes = thisWeekActivities.reduce((sum, a) => sum + (Number(a.durationMinutes) || 0), 0);
  const targetMinutes = profile?.weeklyTargetMinutes || 150;
  const targetPercent = Math.min(100, Math.round((weekMinutes / targetMinutes) * 100));

  const nextSchedule = schedules.find((s) => !s.completed);
  const completedSchedulesCount = schedules.filter((s) => s.completed).length;

  const recSummary = useMemo(() => generateSportRecommendations(profile, isPremium), [profile, isPremium]);

  // Data grafik 7 hari minggu berjalan (Senin - Minggu)
  const weeklyChartBars = SHORT_DAYS.map((label, idx) => {
    const dayIso = addDaysISO(weekStart, idx);
    const minutes = activities
      .filter((a) => a.date === dayIso)
      .reduce((sum, a) => sum + (Number(a.durationMinutes) || 0), 0);
    return { label, dayIso, minutes };
  });
  const maxChartMinutes = Math.max(60, ...weeklyChartBars.map((b) => b.minutes));

  return (
    <div>
      {/* Header Greeting */}
      <div className="page-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
            <h1 className="page-title">Halo, {profile?.displayName || user.name}!</h1>
            <StatusBadge status={user.tier} customLabel={isPremium ? 'Member Premium' : 'Member Free'} />
          </div>
          <p className="page-subtitle">
            Selamat datang di My Sportify. Pantau target mingguan, jadwal latihan, dan rekomendasi olahraga Anda.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/member/recommendations" className="btn btn-primary btn-sm">
            <Sparkles size={16} /> Rekomendasi AI
          </Link>
          <Link to="/member/activities" className="btn btn-secondary btn-sm">
            <PlusCircle size={16} /> Catat Aktivitas
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">
            <span>Target Mingguan</span>
            <Target size={16} color="var(--brand-green)" />
          </div>
          <div className="stat-value">
            {weekMinutes} / {targetMinutes} mnt
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${targetPercent}%` }} />
          </div>
          <div className="stat-note">{targetPercent}% tercapai minggu ini ({thisWeekActivities.length} sesi)</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            <span>Indikator BMI Umum</span>
            <Scale size={16} color="var(--brand-blue)" />
          </div>
          <div className="stat-value">{bmi ?? '-'}</div>
          <div>
            <span className={`badge badge-${bmiInfo.badgeTone}`}>{bmiInfo.label}</span>
          </div>
          <div className="stat-note">Bukan diagnosis medis • <Link to="/member/profile" style={{ color: 'var(--brand-blue)', fontWeight: 600 }}>Ubah profil</Link></div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            <span>Jadwal Terpenuhi</span>
            <CheckCircle2 size={16} color="var(--brand-green)" />
          </div>
          <div className="stat-value">
            {completedSchedulesCount} / {schedules.length} sesi
          </div>
          <div className="stat-note">
            <Link to="/member/planner" style={{ color: 'var(--brand-blue)', fontWeight: 600 }}>
              Kelola jadwal &amp; reminder →
            </Link>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            <span>Total Kalori (Estimasi)</span>
            <Flame size={16} color="#ea580c" />
          </div>
          <div className="stat-value">
            {thisWeekActivities.reduce((s, a) => s + (a.caloriesEstimated || 0), 0)} kkal
          </div>
          <div className="stat-note">Pendekatan sederhana minggu ini • {bookings.length} booking lapangan</div>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        {/* Jadwal Berikutnya + Rekomendasi Utama */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Jadwal Olahraga Berikutnya</h2>
                <p className="card-subtitle">Pengingat agenda terdekat dari Workout Planner</p>
              </div>
              <CalendarClock size={20} color="var(--brand-blue)" />
            </div>

            {nextSchedule ? (
              <div
                style={{
                  padding: 14,
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-tint-blue)',
                  border: '1px solid #bae6fd',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1rem' }}>{nextSchedule.sportType}</div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                    {nextSchedule.day} ({formatTanggalPendek(nextSchedule.date)}) • Pukul {nextSchedule.time} WIB •{' '}
                    {nextSchedule.durationMinutes} menit
                  </div>
                  {nextSchedule.notes && (
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>
                      Catatan: {nextSchedule.notes}
                    </div>
                  )}
                </div>
                <Link to="/member/planner" className="btn btn-primary btn-sm">
                  Buka Planner <ArrowRight size={15} />
                </Link>
              </div>
            ) : (
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Semua jadwal minggu ini sudah selesai atau belum ada jadwal.{' '}
                <Link to="/member/planner" style={{ color: 'var(--brand-green)', fontWeight: 700 }}>
                  Tambah jadwal baru →
                </Link>
              </div>
            )}
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Rekomendasi Utama untuk Anda</h2>
                <p className="card-subtitle">Simulasi rekomendasi lokal sesuai profil &amp; level aktivitas</p>
              </div>
              <Sparkles size={20} color="var(--brand-green)" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <span style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--brand-green-dark)' }}>
                  {recSummary.primaryRecommendation.sportType}
                </span>
                <span className="badge badge-success">
                  {recSummary.primaryRecommendation.durationMinutes} mnt • {recSummary.primaryRecommendation.intensity}
                </span>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {recSummary.primaryRecommendation.reason}
              </p>
              <div>
                <Link to="/member/recommendations" className="btn btn-secondary btn-sm">
                  Lihat Detail Rekomendasi <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Grafik Aktivitas Mingguan + Aktivitas Terbaru */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Grafik Menit Aktif Minggu Ini</h2>
                <p className="card-subtitle">Dihitung langsung dari riwayat aktivitas Anda</p>
              </div>
              <Link to="/member/progress" style={{ fontSize: '0.83rem', fontWeight: 700, color: 'var(--brand-blue)' }}>
                Detail Progress →
              </Link>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 10, height: 150, paddingTop: 12 }}>
              {weeklyChartBars.map((bar) => {
                const heightPct = Math.round((bar.minutes / maxChartMinutes) * 100);
                return (
                  <div
                    key={bar.dayIso}
                    style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%' }}
                  >
                    <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      {bar.minutes > 0 ? `${bar.minutes}m` : '-'}
                    </div>
                    <div
                      style={{
                        flex: 1,
                        width: '100%',
                        maxWidth: 34,
                        background: 'var(--bg-subtle)',
                        borderRadius: 8,
                        display: 'flex',
                        alignItems: 'flex-end',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: '100%',
                          height: `${Math.max(bar.minutes > 0 ? 12 : 0, heightPct)}%`,
                          background: bar.dayIso === today ? 'var(--brand-blue)' : 'var(--brand-green)',
                          borderRadius: 8,
                          transition: 'height 250ms ease',
                        }}
                      />
                    </div>
                    <div style={{ fontSize: '0.76rem', fontWeight: bar.dayIso === today ? 800 : 600 }}>
                      {bar.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Aktivitas Terbaru</h2>
                <p className="card-subtitle">Catatan latihan terakhir Anda</p>
              </div>
              <Activity size={18} color="var(--brand-green)" />
            </div>

            {activities.length === 0 ? (
              <p style={{ fontSize: '0.89rem', color: 'var(--text-muted)' }}>Belum ada aktivitas tercatat.</p>
            ) : (
              <div style={{ display: 'grid', gap: 10 }}>
                {activities.slice(0, 3).map((act) => (
                  <div
                    key={act.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                      paddingBottom: 10,
                      borderBottom: '1px solid var(--border-color)',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{act.sportType}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {formatTanggalPendek(act.date)} {act.distanceKm ? `• ${act.distanceKm} km` : ''}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--brand-green-dark)' }}>
                        {act.durationMinutes} mnt
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        ~{act.caloriesEstimated} kkal (est.)
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Free vs Premium visual differentiation on Overview */}
      {!isPremium && (
        <PremiumLockCard
          title="Buka Analisis Progres Mendalam & Rencana Mingguan Otomatis"
          description="Akun Free Anda saat ini menampilkan ringkasan dasar. Di paket Premium, Anda mendapatkan 3 alternatif olahraga tambahan, breakdown durasi per kategori olahraga, serta panduan Nutrition Assistant lengkap."
          previewItems={[
            'Alternatif olahraga adaptif + rencana latihan mingguan siap pakai',
            'Tren mingguan & grafik porsi per kategori olahraga',
            'Ide menu makanan sebelum & sesudah latihan khas harian',
          ]}
        />
      )}
    </div>
  );
}
