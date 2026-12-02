import { useState } from 'react';
import { Activity, Flame, Info, PlusCircle, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { SPORT_CATEGORIES } from '../../data/seedData';
import { addActivityItem, deleteActivityItem, getActivitiesByUser, getMemberProfile } from '../../services/storageService';
import { CALORIE_DISCLAIMER, estimateCalories } from '../../utils/calorieEstimate';
import { formatTanggalPendek, getTodayISO } from '../../utils/formatters';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ToastBanner from '../../components/common/ToastBanner';

export default function MemberActivitiesPage() {
  const { user } = useAuth();
  const profile = getMemberProfile(user.id);
  const [activities, setActivities] = useState(() => getActivitiesByUser(user.id));
  const [feedback, setFeedback] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [form, setForm] = useState({
    sportType: SPORT_CATEGORIES[0],
    date: getTodayISO(),
    durationMinutes: 40,
    distanceKm: '',
    notes: '',
  });

  const liveCaloriePreview = estimateCalories({
    sportType: form.sportType,
    durationMinutes: form.durationMinutes,
    weightKg: profile?.weightKg || 65,
  });

  function reload() {
    setActivities(getActivitiesByUser(user.id));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const duration = Number(form.durationMinutes);
    if (!form.date) {
      setFeedback({ type: 'danger', message: 'Tanggal aktivitas wajib diisi.' });
      return;
    }
    if (!duration || duration < 5 || duration > 480) {
      setFeedback({ type: 'danger', message: 'Durasi harus antara 5 hingga 480 menit.' });
      return;
    }

    addActivityItem({
      userId: user.id,
      sportType: form.sportType,
      date: form.date,
      durationMinutes: duration,
      distanceKm: form.distanceKm ? Number(form.distanceKm) : null,
      notes: form.notes.trim(),
      caloriesEstimated: liveCaloriePreview,
    });

    setForm((prev) => ({ ...prev, distanceKm: '', notes: '' }));
    reload();
    setFeedback({
      type: 'success',
      message: `Aktivitas ${form.sportType} (${duration} menit) tercatat! Progress dan target mingguan telah diperbarui.`,
    });
  }

  function handleConfirmDelete() {
    if (!deleteTarget) return;
    deleteActivityItem(deleteTarget.id);
    setDeleteTarget(null);
    reload();
    setFeedback({ type: 'info', message: 'Catatan aktivitas dihapus.' });
  }

  const totalMinutes = activities.reduce((sum, a) => sum + (Number(a.durationMinutes) || 0), 0);
  const totalEstimatedCal = activities.reduce((sum, a) => sum + (Number(a.caloriesEstimated) || 0), 0);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Pencatatan Aktivitas Olahraga</h1>
          <p className="page-subtitle">
            Catat setiap sesi latihan yang sudah dilakukan agar progres dan target mingguan Anda selalu akurat.
          </p>
        </div>
      </div>

      {feedback && (
        <ToastBanner type={feedback.type} message={feedback.message} onClose={() => setFeedback(null)} />
      )}

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Form Input Aktivitas */}
        <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <PlusCircle size={18} color="var(--brand-green)" />
            <h2 className="card-title">Catat Aktivitas Baru</h2>
          </div>

          <div className="form-grid">
            <div className="form-field form-field-full">
              <label htmlFor="act-sport" className="form-label">Jenis Olahraga</label>
              <select
                id="act-sport"
                className="form-select"
                value={form.sportType}
                onChange={(e) => setForm({ ...form, sportType: e.target.value })}
              >
                {SPORT_CATEGORIES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="act-date" className="form-label">Tanggal</label>
              <input
                id="act-date"
                type="date"
                className="form-input"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label htmlFor="act-dur" className="form-label">Durasi (menit)</label>
              <input
                id="act-dur"
                type="number"
                min="5"
                max="480"
                className="form-input"
                value={form.durationMinutes}
                onChange={(e) => setForm({ ...form, durationMinutes: e.target.value })}
              />
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="act-dist" className="form-label">Jarak Tempuh in km (Opsional)</label>
              <input
                id="act-dist"
                type="number"
                step="0.1"
                min="0"
                placeholder="Contoh: 4.5"
                className="form-input"
                value={form.distanceKm}
                onChange={(e) => setForm({ ...form, distanceKm: e.target.value })}
              />
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="act-notes" className="form-label">Catatan Latihan (Opsional)</label>
              <textarea
                id="act-notes"
                className="form-textarea"
                placeholder="Bagaimana kondisi tubuh atau pace latihan hari ini?"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>
          </div>

          <div
            style={{
              padding: 12,
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-tint-amber)',
              border: '1px solid #fde68a',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.88rem', fontWeight: 700 }}>
              <Flame size={16} color="#d97706" /> Estimasi Kalori Sesi Ini
            </span>
            <span style={{ fontWeight: 800, fontSize: '1.05rem', color: '#92400e' }}>
              ~{liveCaloriePreview} kkal (estimasi)
            </span>
          </div>

          <button type="submit" className="btn btn-primary">
            <PlusCircle size={17} /> Simpan Aktivitas
          </button>

          <div className="disclaimer-box">
            <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{CALORIE_DISCLAIMER}</span>
          </div>
        </form>

        {/* Ringkasan & Riwayat Aktivitas */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="grid-2" style={{ gap: 14 }}>
            <div className="stat-card">
              <div className="stat-label"><span>Total Sesi Tercatat</span><Activity size={16} color="var(--brand-green)" /></div>
              <div className="stat-value">{activities.length} sesi</div>
              <div className="stat-note">Total durasi {totalMinutes} menit</div>
            </div>
            <div className="stat-card">
              <div className="stat-label"><span>Akumulasi Kalori (Est.)</span><Flame size={16} color="#ea580c" /></div>
              <div className="stat-value">~{totalEstimatedCal} kkal</div>
              <div className="stat-note">Estimasi sederhana</div>
            </div>
          </div>

          <div className="card">
            <h2 className="card-title" style={{ marginBottom: 14 }}>Riwayat Aktivitas</h2>

            {activities.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Belum ada riwayat aktivitas. Mulai catat sesi pertama Anda di sebelah kiri.
              </p>
            ) : (
              <div style={{ display: 'grid', gap: 12 }}>
                {activities.map((act) => (
                  <div
                    key={act.id}
                    style={{
                      padding: 13,
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 12,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>{act.sportType}</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                        {formatTanggalPendek(act.date)} • <strong>{act.durationMinutes} mnt</strong>
                        {act.distanceKm ? ` • ${act.distanceKm} km` : ''} • ~{act.caloriesEstimated} kkal (est.)
                      </div>
                      {act.notes && (
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>{act.notes}</div>
                      )}
                    </div>

                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      aria-label={`Hapus aktivitas ${act.sportType}`}
                      onClick={() => setDeleteTarget(act)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Catatan Aktivitas?"
        message={`Catatan ${deleteTarget?.sportType} tanggal ${formatTanggalPendek(deleteTarget?.date)} akan dihapus dari riwayat.`}
        confirmLabel="Hapus"
        danger
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
