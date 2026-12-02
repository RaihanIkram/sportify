import { useMemo, useState } from 'react';
import { Activity, Award, Calendar, Flame, Target, TrendingUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getActivitiesByUser, getMemberProfile } from '../../services/storageService';
import { addDaysISO, formatTanggalPendek, getStartOfWeekISO, getTodayISO } from '../../utils/formatters';
import StatusBadge from '../../components/common/StatusBadge';
import PremiumLockCard from '../../components/common/PremiumLockCard';

export default function MemberProgressPage() {
  const { user } = useAuth();
  const isPremium = user?.tier === 'premium';
  const [period, setPeriod] = useState('7d'); // '7d' | '14d' | 'all'

  const profile = useMemo(() => getMemberProfile(user.id), [user.id]);
  const activities = useMemo(() => getActivitiesByUser(user.id), [user.id]);

  const today = getTodayISO();
  const weekStart = getStartOfWeekISO(today);

  const filteredActivities = useMemo(() => {
    if (period === 'all') return activities;
    const minDate = period === '7d' ? weekStart : addDaysISO(today, -13);
    return activities.filter((a) => a.date >= minDate);
  }, [activities, period, weekStart, today]);

  const totalSessions = filteredActivities.length;
  const totalMinutes = filteredActivities.reduce((s, a) => s + (Number(a.durationMinutes) || 0), 0);
  const totalCaloriesEst = filteredActivities.reduce((s, a) => s + (Number(a.caloriesEstimated) || 0), 0);

  // Target completion minggu berjalan
  const weekActivities = activities.filter((a) => a.date >= weekStart && a.date <= addDaysISO(weekStart, 6));
  const weekMinutes = weekActivities.reduce((s, a) => s + (Number(a.durationMinutes) || 0), 0);
  const targetMinutes = profile?.weeklyTargetMinutes || 150;
  const completionPct = Math.min(100, Math.round((weekMinutes / targetMinutes) * 100));

  // Hari aktif unik untuk indikator konsistensi
  const activeDaysCount = new Set(filteredActivities.map((a) => a.date)).size;

  // Grafik SVG batang harian (7 hari minggu ini atau 14 hari terakhir)
  const chartDays = useMemo(() => {
    const count = period === '14d' ? 14 : 7;
    const start = period === '14d' ? addDaysISO(today, -13) : weekStart;
    return Array.from({ length: count }, (_, idx) => {
      const date = addDaysISO(start, idx);
      const mins = activities
        .filter((a) => a.date === date)
        .reduce((s, a) => s + (Number(a.durationMinutes) || 0), 0);
      return {
        date,
        label: date.slice(8, 10) + '/' + date.slice(5, 7),
        minutes: mins,
      };
    });
  }, [activities, period, today, weekStart]);

  const maxChartMin = Math.max(60, ...chartDays.map((d) => d.minutes));

  // Breakdown kategori (untuk Premium)
  const categoryBreakdown = useMemo(() => {
    const map = {};
    filteredActivities.forEach((a) => {
      map[a.sportType] = (map[a.sportType] || 0) + (Number(a.durationMinutes) || 0);
    });
    return Object.entries(map)
      .map(([sport, minutes]) => ({
        sport,
        minutes,
        pct: totalMinutes > 0 ? Math.round((minutes / totalMinutes) * 100) : 0,
      }))
      .sort((a, b) => b.minutes - a.minutes);
  }, [filteredActivities, totalMinutes]);

  return (
    <div>
      <div className="page-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 4 }}>
            <h1 className="page-title">Progress &amp; Konsistensi Latihan</h1>
            <StatusBadge status={user.tier} />
          </div>
          <p className="page-subtitle">
            Semua statistik dan grafik dihitung langsung dari riwayat aktivitas yang Anda catat.
          </p>
        </div>

        <div className="chip-group">
          <button
            type="button"
            className={`chip-btn ${period === '7d' ? 'active' : ''}`}
            onClick={() => setPeriod('7d')}
          >
            Minggu Ini
          </button>
          <button
            type="button"
            className={`chip-btn ${period === '14d' ? 'active' : ''}`}
            onClick={() => setPeriod('14d')}
          >
            14 Hari
          </button>
          <button
            type="button"
            className={`chip-btn ${period === 'all' ? 'active' : ''}`}
            onClick={() => setPeriod('all')}
          >
            Semua Riwayat
          </button>
        </div>
      </div>

      {/* Ringkasan Angka */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label"><span>Total Sesi</span><Activity size={16} color="var(--brand-green)" /></div>
          <div className="stat-value">{totalSessions} sesi</div>
          <div className="stat-note">{activeDaysCount} hari aktif berbeda</div>
        </div>
        <div className="stat-card">
          <div className="stat-label"><span>Menit Aktif</span><Calendar size={16} color="var(--brand-blue)" /></div>
          <div className="stat-value">{totalMinutes} mnt</div>
          <div className="stat-note">Rata-rata {totalSessions ? Math.round(totalMinutes / totalSessions) : 0} mnt/sesi</div>
        </div>
        <div className="stat-card">
          <div className="stat-label"><span>Target Minggu Ini</span><Target size={16} color="var(--brand-green)" /></div>
          <div className="stat-value">{completionPct}%</div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${completionPct}%` }} />
          </div>
          <div className="stat-note">{weekMinutes} / {targetMinutes} menit target</div>
        </div>
        <div className="stat-card">
          <div className="stat-label"><span>Kalori Terbakar (Est.)</span><Flame size={16} color="#ea580c" /></div>
          <div className="stat-value">~{totalCaloriesEst} kkal</div>
          <div className="stat-note">Pendekatan estimasi periode terpilih</div>
        </div>
      </div>

      {/* Grafik Batang SVG Native */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div>
            <h2 className="card-title">
              Grafik Menit Aktivitas ({period === '14d' ? '14 Hari Terakhir' : 'Minggu Berjalan'})
            </h2>
            <p className="card-subtitle">Visualisasi data riwayat nyata per tanggal</p>
          </div>
          <TrendingUp size={20} color="var(--brand-green)" />
        </div>

        <div style={{ width: '100%', overflowX: 'auto' }}>
          <svg
            viewBox={`0 0 ${chartDays.length * 64} 190`}
            style={{ width: '100%', minWidth: chartDays.length > 7 ? 680 : 380, height: 190 }}
            role="img"
            aria-label="Grafik batang menit olahraga"
          >
            {chartDays.map((d, idx) => {
              const barH = d.minutes > 0 ? Math.max(12, Math.round((d.minutes / maxChartMin) * 120)) : 4;
              const x = idx * 64 + 16;
              const y = 148 - barH;
              return (
                <g key={d.date}>
                  <rect
                    x={x}
                    y={y}
                    width={32}
                    height={barH}
                    rx={6}
                    fill={d.minutes > 0 ? (d.date === today ? '#0284c7' : '#059669') : '#e2e8f0'}
                  />
                  {d.minutes > 0 && (
                    <text
                      x={x + 16}
                      y={y - 6}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#0f172a"
                    >
                      {d.minutes}m
                    </text>
                  )}
                  <text x={x + 16} y={172} textAnchor="middle" fontSize="11" fill="#64748b">
                    {d.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Analisis Detail: Free vs Premium */}
      {isPremium ? (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Breakdown Kategori Olahraga (Premium)</h2>
                <p className="card-subtitle">Distribusi durasi latihan berdasarkan cabang olahraga</p>
              </div>
              <Award size={20} color="var(--brand-green)" />
            </div>

            {categoryBreakdown.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Belum ada aktivitas pada periode ini.
              </p>
            ) : (
              <div style={{ display: 'grid', gap: 14 }}>
                {categoryBreakdown.map((item) => (
                  <div key={item.sport}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 700, marginBottom: 6 }}>
                      <span>{item.sport}</span>
                      <span>{item.minutes} mnt ({item.pct}%)</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Insight Konsistensi &amp; Saran (Premium)</h2>
                <p className="card-subtitle">Evaluasi otomatis berbasis data latihan Anda</p>
              </div>
            </div>
            <div style={{ display: 'grid', gap: 12, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <div className="alert alert-success">
                <span>
                  Anda aktif pada <strong>{activeDaysCount} hari</strong> di periode ini dengan total{' '}
                  <strong>{totalMinutes} menit</strong>.
                </span>
              </div>
              <p>
                {completionPct >= 100
                  ? 'Target minggu ini telah tercapai! Anda dapat mempertahankan intensitas atau menambah variasi peregangan pemulihan.'
                  : `Tersisa ${Math.max(0, targetMinutes - weekMinutes)} menit lagi untuk mencapai target mingguan (${targetMinutes} menit). Jadwalkan 1 sesi ringan 30–40 menit agar target terpenuhi.`}
              </p>
              {filteredActivities[0] && (
                <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                  Sesi terakhir tercatat: <strong>{filteredActivities[0].sportType}</strong> pada{' '}
                  {formatTanggalPendek(filteredActivities[0].date)}.
                </p>
              )}
            </div>
          </div>
        </div>
      ) : (
        <PremiumLockCard
          title="Analisis Kategori Olahraga & Insight Konsistensi (Fitur Premium)"
          description="Akun Free menampilkan ringkasan dasar dan grafik mingguan. Aktifkan simulasi Premium untuk melihat porsi menit per cabang olahraga dan rekomendasi penyesuaian beban latihan."
          previewItems={[
            'Breakdown persentase durasi per jenis olahraga',
            'Insight selisih target dan saran penyesuaian bertahap',
          ]}
        />
      )}
    </div>
  );
}
