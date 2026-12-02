import { useMemo, useState } from 'react';
import { Bell, CheckCircle2, Circle, Edit3, Plus, Target, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DAYS_OF_WEEK, SPORT_CATEGORIES } from '../../data/seedData';
import {
  addActivityItem,
  deleteScheduleItem,
  getMemberProfile,
  getSchedulesByUser,
  saveMemberProfile,
  upsertScheduleItem,
} from '../../services/storageService';
import { estimateCalories } from '../../utils/calorieEstimate';
import { addDaysISO, formatTanggalPendek, getStartOfWeekISO, getTodayISO } from '../../utils/formatters';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ToastBanner from '../../components/common/ToastBanner';

const DAY_OFFSET = { Senin: 0, Selasa: 1, Rabu: 2, Kamis: 3, Jumat: 4, Sabtu: 5, Minggu: 6 };

export default function MemberPlannerPage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(() => getMemberProfile(user.id));
  const [schedules, setSchedules] = useState(() => getSchedulesByUser(user.id));
  const [dayFilter, setDayFilter] = useState('Semua');
  const [feedback, setFeedback] = useState(null);

  const [targetMinutes, setTargetMinutes] = useState(profile?.weeklyTargetMinutes || 150);
  const [targetSessions, setTargetSessions] = useState(profile?.weeklyTargetSessions || 3);

  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    day: 'Kamis',
    time: '17:00',
    sportType: SPORT_CATEGORIES[0],
    durationMinutes: 45,
    intensity: 'Sedang',
    notes: '',
  });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const weekStart = getStartOfWeekISO(getTodayISO());

  const reload = () => {
    setSchedules(getSchedulesByUser(user.id));
  };

  function handleSaveTargets(e) {
    e.preventDefault();
    const min = Math.max(30, Number(targetMinutes) || 120);
    const ses = Math.max(1, Number(targetSessions) || 3);
    const updated = saveMemberProfile(user.id, {
      ...profile,
      weeklyTargetMinutes: min,
      weeklyTargetSessions: ses,
    });
    setProfile(updated);
    setFeedback({ type: 'success', message: `Target mingguan diperbarui: ${min} menit dan ${ses} sesi/minggu.` });
  }

  function openAddModal() {
    setEditingId(null);
    setForm({
      day: 'Kamis',
      time: '17:00',
      sportType: SPORT_CATEGORIES[0],
      durationMinutes: 45,
      intensity: 'Sedang',
      notes: '',
    });
    setShowForm(true);
  }

  function openEditModal(item) {
    setEditingId(item.id);
    setForm({
      day: item.day,
      time: item.time,
      sportType: item.sportType,
      durationMinutes: item.durationMinutes,
      intensity: item.intensity || 'Sedang',
      notes: item.notes || '',
    });
    setShowForm(true);
  }

  function handleSaveSchedule(e) {
    e.preventDefault();
    const duration = Number(form.durationMinutes);
    if (!duration || duration < 10 || duration > 300) {
      setFeedback({ type: 'danger', message: 'Durasi latihan harus antara 10 hingga 300 menit.' });
      return;
    }

    const computedDate = addDaysISO(weekStart, DAY_OFFSET[form.day] ?? 0);
    upsertScheduleItem({
      id: editingId,
      userId: user.id,
      day: form.day,
      date: computedDate,
      time: form.time,
      sportType: form.sportType,
      durationMinutes: duration,
      intensity: form.intensity,
      notes: form.notes.trim(),
    });
    setShowForm(false);
    reload();
    setFeedback({
      type: 'success',
      message: editingId ? 'Jadwal latihan diperbarui.' : 'Jadwal latihan baru ditambahkan.',
    });
  }

  function handleToggleComplete(item) {
    const nextCompleted = !item.completed;
    upsertScheduleItem({ ...item, completed: nextCompleted });
    if (nextCompleted) {
      // Catat otomatis ke aktivitas bila belum ada catatan identik hari itu agar overview & progress sinkron
      addActivityItem({
        userId: user.id,
        sportType: item.sportType,
        date: item.date || getTodayISO(),
        durationMinutes: Number(item.durationMinutes) || 30,
        distanceKm: null,
        notes: `Diselesaikan dari Jadwal (${item.day} ${item.time})`,
        caloriesEstimated: estimateCalories({
          sportType: item.sportType,
          durationMinutes: item.durationMinutes,
          weightKg: profile?.weightKg || 65,
        }),
      });
      setFeedback({
        type: 'success',
        message: `Mantap! Sesi ${item.sportType} ditandai selesai dan dicatat ke Progress mingguan Anda.`,
      });
    } else {
      setFeedback({ type: 'info', message: `Status selesai untuk ${item.sportType} dibatalkan.` });
    }
    reload();
  }

  function handleConfirmDelete() {
    if (!deleteTarget) return;
    deleteScheduleItem(deleteTarget.id);
    setDeleteTarget(null);
    reload();
    setFeedback({ type: 'info', message: 'Item jadwal telah dihapus.' });
  }

  const filteredSchedules = useMemo(() => {
    const list = dayFilter === 'Semua' ? schedules : schedules.filter((s) => s.day === dayFilter);
    return [...list].sort((a, b) => (DAY_OFFSET[a.day] ?? 9) - (DAY_OFFSET[b.day] ?? 9));
  }, [schedules, dayFilter]);

  const upcomingReminders = schedules.filter((s) => !s.completed);
  const completedCount = schedules.filter((s) => s.completed).length;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Jadwal Latihan, Target &amp; Reminder</h1>
          <p className="page-subtitle">
            Kelola agenda olahraga mingguan Anda dan pantau pengingat sesi yang belum dikerjakan.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openAddModal}>
          <Plus size={17} /> Tambah Jadwal
        </button>
      </div>

      {feedback && (
        <ToastBanner type={feedback.type} message={feedback.message} onClose={() => setFeedback(null)} />
      )}

      <div className="grid-2" style={{ marginBottom: 22 }}>
        {/* Pengatur Target Mingguan */}
        <form onSubmit={handleSaveTargets} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Target size={18} color="var(--brand-green)" />
            <h2 className="card-title">Target Olahraga Mingguan</h2>
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="target-min" className="form-label">Target Menit / Minggu</label>
              <input
                id="target-min"
                type="number"
                min="30"
                max="1000"
                className="form-input"
                value={targetMinutes}
                onChange={(e) => setTargetMinutes(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="target-ses" className="form-label">Target Sesi / Minggu</label>
              <input
                id="target-ses"
                type="number"
                min="1"
                max="14"
                className="form-input"
                value={targetSessions}
                onChange={(e) => setTargetSessions(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Jadwal selesai minggu ini: <strong>{completedCount} / {schedules.length}</strong>
            </span>
            <button type="submit" className="btn btn-secondary btn-sm">
              Simpan Target
            </button>
          </div>
        </form>

        {/* Reminder Dalam Aplikasi */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <Bell size={18} color="var(--brand-blue)" />
            <h2 className="card-title">Reminder Agenda Mendatang</h2>
          </div>

          {upcomingReminders.length === 0 ? (
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Semua jadwal minggu ini telah diselesaikan. Kerja bagus!
            </p>
          ) : (
            <div style={{ display: 'grid', gap: 8 }}>
              {upcomingReminders.slice(0, 3).map((rem) => (
                <div
                  key={rem.id}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-tint-blue)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{rem.sportType}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      {rem.day} • {rem.time} WIB • {rem.durationMinutes} mnt
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => handleToggleComplete(rem)}
                  >
                    Tandai Selesai
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Filter Hari & Daftar Jadwal */}
      <div className="card">
        <div className="card-header" style={{ flexWrap: 'wrap' }}>
          <div>
            <h2 className="card-title">Daftar Jadwal Mingguan</h2>
            <p className="card-subtitle">Klik centang bila sesi sudah Anda selesaikan</p>
          </div>
          <div className="chip-group">
            {['Semua', ...DAYS_OF_WEEK].map((day) => (
              <button
                key={day}
                type="button"
                className={`chip-btn ${dayFilter === day ? 'active' : ''}`}
                onClick={() => setDayFilter(day)}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {filteredSchedules.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '28px 12px', color: 'var(--text-muted)' }}>
            Belum ada jadwal untuk filter ini. Klik "Tambah Jadwal" untuk membuat sesi baru.
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 12 }}>
            {filteredSchedules.map((item) => (
              <div
                key={item.id}
                style={{
                  padding: 14,
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  background: item.completed ? 'var(--bg-tint-green)' : 'var(--bg-surface)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <button
                    type="button"
                    onClick={() => handleToggleComplete(item)}
                    aria-label={item.completed ? 'Batalkan selesai' : 'Tandai selesai'}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 2,
                      color: item.completed ? 'var(--brand-green)' : 'var(--text-muted)',
                    }}
                  >
                    {item.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                  </button>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontWeight: 800,
                          fontSize: '0.98rem',
                          textDecoration: item.completed ? 'line-through' : 'none',
                        }}
                      >
                        {item.sportType}
                      </span>
                      <span className={`badge ${item.completed ? 'badge-success' : 'badge-neutral'}`}>
                        {item.completed ? 'Selesai' : 'Terjadwal'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 3 }}>
                      {item.day} ({formatTanggalPendek(item.date)}) • {item.time} WIB • {item.durationMinutes} menit •
                      Intensitas {item.intensity}
                    </div>
                    {item.notes && (
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 3 }}>{item.notes}</div>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => openEditModal(item)}
                  >
                    <Edit3 size={14} /> Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => setDeleteTarget(item)}
                  >
                    <Trash2 size={14} /> Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal Tambah / Edit Jadwal */}
      {showForm && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <form onSubmit={handleSaveSchedule} className="modal-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h3 className="card-title">{editingId ? 'Edit Jadwal Latihan' : 'Tambah Jadwal Latihan'}</h3>

            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="sch-day" className="form-label">Hari</label>
                <select
                  id="sch-day"
                  className="form-select"
                  value={form.day}
                  onChange={(e) => setForm({ ...form, day: e.target.value })}
                >
                  {DAYS_OF_WEEK.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="sch-time" className="form-label">Jam</label>
                <input
                  id="sch-time"
                  type="time"
                  className="form-input"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                />
              </div>
              <div className="form-field form-field-full">
                <label htmlFor="sch-sport" className="form-label">Jenis Olahraga</label>
                <select
                  id="sch-sport"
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
                <label htmlFor="sch-dur" className="form-label">Durasi (menit)</label>
                <input
                  id="sch-dur"
                  type="number"
                  min="10"
                  max="300"
                  className="form-input"
                  value={form.durationMinutes}
                  onChange={(e) => setForm({ ...form, durationMinutes: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label htmlFor="sch-int" className="form-label">Intensitas</label>
                <select
                  id="sch-int"
                  className="form-select"
                  value={form.intensity}
                  onChange={(e) => setForm({ ...form, intensity: e.target.value })}
                >
                  <option value="Rendah">Rendah</option>
                  <option value="Rendah–Sedang">Rendah–Sedang</option>
                  <option value="Sedang">Sedang</option>
                  <option value="Sedang–Tinggi">Sedang–Tinggi</option>
                </select>
              </div>
              <div className="form-field form-field-full">
                <label htmlFor="sch-notes" className="form-label">Catatan (Opsional)</label>
                <input
                  id="sch-notes"
                  className="form-input"
                  placeholder="Contoh: Bawa air minum, pemanasan 5 menit"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
              <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
                Batal
              </button>
              <button type="submit" className="btn btn-primary">
                Simpan Jadwal
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Jadwal Latihan?"
        message={`Apakah Anda yakin ingin menghapus jadwal ${deleteTarget?.sportType} pada hari ${deleteTarget?.day}?`}
        confirmLabel="Hapus"
        danger
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
