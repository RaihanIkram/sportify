import { useState } from 'react';
import { Database, RotateCcw, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getAllBookings, getAllVenues, getEvents } from '../../services/storageService';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ToastBanner from '../../components/common/ToastBanner';

export default function AdminResetPage() {
  const { resetDemo } = useAuth();
  const [tick, setTick] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const venues = getAllVenues();
  const bookings = getAllBookings();
  const events = getEvents();

  function handleReset() {
    resetDemo();
    setShowConfirm(false);
    setTick((t) => t + 1);
    setFeedback({
      type: 'success',
      message: 'Data demo berhasil di-reset ke kondisi seed awal. Semua venue, booking, jadwal, dan profil telah dipulihkan.',
    });
  }

  return (
    <div key={tick}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Pengaturan &amp; Reset Data Demo</h1>
          <p className="page-subtitle">
            Kelola state penyimpanan lokal (<code>localStorage</code>) untuk mengulang skenario demonstrasi dari awal.
          </p>
        </div>
      </div>

      {feedback && (
        <ToastBanner type={feedback.type} message={feedback.message} onClose={() => setFeedback(null)} />
      )}

      <div className="grid-2">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Database size={18} color="var(--brand-blue)" />
            <h2 className="card-title">Ringkasan Data Tersimpan (localStorage)</h2>
          </div>

          <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'grid', gap: 6 }}>
            <li>Total Venue tersimpan: <strong>{venues.length}</strong> ({venues.filter((v) => v.status === 'pending').length} pending)</li>
            <li>Total Booking tersimpan: <strong>{bookings.length}</strong></li>
            <li>Total Contoh Event: <strong>{events.length}</strong></li>
            <li>Prefix penyimpanan: <code>sportify_*</code></li>
          </ul>

          <div className="disclaimer-box">
            <ShieldAlert size={16} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>
              Logout hanya menghapus sesi aktif (<code>sportify_session</code>). Gunakan tombol Reset di sebelah kanan
              jika ingin mengembalikan seluruh data ke kondisi awal sebelum presentasi/video demo baru.
            </span>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <h2 className="card-title" style={{ marginBottom: 6 }}>Reset Demo Data</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Mengembalikan seluruh data (profil member Free &amp; Premium, jadwal latihan, riwayat aktivitas, pengajuan
              venue, slot tertutup, dan daftar booking) ke kondisi awal.
            </p>
          </div>

          <div>
            <button type="button" className="btn btn-danger" onClick={() => setShowConfirm(true)}>
              <RotateCcw size={16} /> Reset Demo Data Sekarang
            </button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={showConfirm}
        title="Konfirmasi Reset Demo Data"
        message="Semua perubahan yang dibuat selama pengujian (venue baru, persetujuan admin, booking member, dan aktivitas) akan dikembalikan ke data awal. Lanjutkan?"
        confirmLabel="Ya, Reset Sekarang"
        danger
        onConfirm={handleReset}
        onCancel={() => setShowConfirm(false)}
      />
    </div>
  );
}
