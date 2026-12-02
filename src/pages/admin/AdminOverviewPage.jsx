import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, ClipboardList, Clock, RotateCcw, ShieldCheck, Users } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DEMO_ACCOUNTS } from '../../data/demoAccounts';
import { getAllBookings, getAllVenues } from '../../services/storageService';
import { formatRupiah } from '../../utils/formatters';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import StatusBadge from '../../components/common/StatusBadge';
import ToastBanner from '../../components/common/ToastBanner';

export default function AdminOverviewPage() {
  const { user, resetDemo } = useAuth();
  const [venues, setVenues] = useState(() => getAllVenues());
  const [bookings, setBookings] = useState(() => getAllBookings());
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const pendingVenues = venues.filter((v) => v.status === 'pending');

  function handleConfirmReset() {
    resetDemo();
    setShowResetDialog(false);
    setVenues(getAllVenues());
    setBookings(getAllBookings());
    setFeedback({
      type: 'success',
      message: 'Seluruh data demo berhasil dikembalikan ke kondisi awal (seed data).',
    });
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Halo, {user.name}</h1>
          <p className="page-subtitle">
            Panel moderasi Sportify untuk meninjau pengajuan fasilitas olahraga dan memantau kondisi data demo.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/admin/venues" className="btn btn-primary btn-sm">
            <ShieldCheck size={16} /> Antrean Verifikasi ({pendingVenues.length})
          </Link>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={() => setShowResetDialog(true)}
          >
            <RotateCcw size={15} /> Reset Demo Data
          </button>
        </div>
      </div>

      {feedback && (
        <ToastBanner type={feedback.type} message={feedback.message} onClose={() => setFeedback(null)} />
      )}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label"><span>Akun Demo Terdaftar</span><Users size={16} color="var(--brand-blue)" /></div>
          <div className="stat-value">{DEMO_ACCOUNTS.length}</div>
          <div className="stat-note">Member Free, Premium, Manager &amp; Admin</div>
        </div>

        <div className="stat-card">
          <div className="stat-label"><span>Total Venue</span><Building2 size={16} color="var(--brand-green)" /></div>
          <div className="stat-value">{venues.length}</div>
          <div className="stat-note">{venues.filter((v) => v.status === 'approved').length} disetujui tampil di Member</div>
        </div>

        <div className="stat-card">
          <div className="stat-label"><span>Menunggu Verifikasi</span><Clock size={16} color="#d97706" /></div>
          <div className="stat-value">{pendingVenues.length}</div>
          <div className="stat-note">Perlu persetujuan atau penolakan</div>
        </div>

        <div className="stat-card">
          <div className="stat-label"><span>Total Booking Demo</span><ClipboardList size={16} color="var(--brand-blue)" /></div>
          <div className="stat-value">{bookings.length}</div>
          <div className="stat-note">Tersimpan di localStorage</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Antrean Pengajuan Venue Terbaru</h2>
            <p className="card-subtitle">Setujui agar venue muncul di halaman Cari Lapangan Member</p>
          </div>
          <Link to="/admin/venues" className="btn btn-secondary btn-sm">
            Buka Verifikasi <ArrowRight size={15} />
          </Link>
        </div>

        {pendingVenues.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Tidak ada pengajuan venue yang menunggu verifikasi saat ini.
          </p>
        ) : (
          <div style={{ display: 'grid', gap: 12 }}>
            {pendingVenues.map((v) => (
              <div
                key={v.id}
                style={{
                  padding: 14,
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 800 }}>{v.name}</span>
                    <StatusBadge status={v.status} />
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                    {v.sportCategory} • {v.area} • {formatRupiah(v.pricePerHour)}/jam • Pengelola: {v.ownerName}
                  </div>
                </div>
                <Link to="/admin/venues" className="btn btn-primary btn-sm">
                  Tinjau &amp; Verifikasi
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={showResetDialog}
        title="Reset Seluruh Data Demo?"
        message="Tindakan ini akan mengembalikan profil member, jadwal, aktivitas, daftar venue, slot tutup, dan booking ke data contoh awal."
        confirmLabel="Ya, Reset Data Demo"
        danger
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetDialog(false)}
      />
    </div>
  );
}
