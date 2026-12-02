import { useMemo, useState } from 'react';
import { Calendar, Check, Clock, XCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getBookingsByManager, updateBookingStatus } from '../../services/storageService';
import { formatHariTanggal, formatRupiah } from '../../utils/formatters';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import StatusBadge from '../../components/common/StatusBadge';
import ToastBanner from '../../components/common/ToastBanner';

export default function ManagerBookingsPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState(() => getBookingsByManager(user.id));
  const [filter, setFilter] = useState('Semua');
  const [feedback, setFeedback] = useState(null);
  const [rejectTarget, setRejectTarget] = useState(null);

  function reload() {
    setBookings(getBookingsByManager(user.id));
  }

  function handleConfirmBooking(booking) {
    updateBookingStatus(booking.id, 'confirmed');
    reload();
    setFeedback({
      type: 'success',
      message: `Booking ${booking.id} (${booking.memberName} - ${booking.venueName}) telah dikonfirmasi.`,
    });
  }

  function handleRejectBooking() {
    if (!rejectTarget) return;
    updateBookingStatus(rejectTarget.id, 'rejected');
    setRejectTarget(null);
    reload();
    setFeedback({
      type: 'info',
      message: `Booking ${rejectTarget.id} ditolak/dibatalkan. Slot ${rejectTarget.slot} kini tersedia kembali untuk dipesan.`,
    });
  }

  const filtered = useMemo(() => {
    if (filter === 'Semua') return bookings;
    return bookings.filter((b) => b.status === filter);
  }, [bookings, filter]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Permintaan Booking Masuk</h1>
          <p className="page-subtitle">
            Konfirmasi atau tolak reservasi dari Member. Slot yang ditolak otomatis tersedia kembali.
          </p>
        </div>
      </div>

      {feedback && (
        <ToastBanner type={feedback.type} message={feedback.message} onClose={() => setFeedback(null)} />
      )}

      <div className="chip-group" style={{ marginBottom: 18 }}>
        {[
          { key: 'Semua', label: `Semua (${bookings.length})` },
          { key: 'pending', label: 'Menunggu' },
          { key: 'confirmed', label: 'Dikonfirmasi' },
          { key: 'rejected', label: 'Ditolak' },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`chip-btn ${filter === tab.key ? 'active' : ''}`}
            onClick={() => setFilter(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>
          Tidak ada booking pada kategori ini.
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 14 }}>
          {filtered.map((bk) => (
            <div
              key={bk.id}
              className="card"
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 4 }}>
                  <h2 className="card-title">{bk.venueName}</h2>
                  <StatusBadge status={bk.status} />
                  <span className="badge badge-neutral">{bk.id}</span>
                </div>

                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Pemesan: {bk.memberName} ({bk.memberEmail})
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Calendar size={14} color="var(--brand-green)" /> {formatHariTanggal(bk.date)}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Clock size={14} color="var(--brand-blue)" /> {bk.slot} WIB
                  </span>
                  <span style={{ fontWeight: 700, color: 'var(--brand-green-dark)' }}>
                    {formatRupiah(bk.pricePerHour)}
                  </span>
                </div>

                {bk.notes && (
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    Catatan Member: {bk.notes}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {bk.status !== 'confirmed' && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => handleConfirmBooking(bk)}
                  >
                    <Check size={15} /> Konfirmasi
                  </button>
                )}
                {bk.status !== 'rejected' && (
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => setRejectTarget(bk)}
                  >
                    <XCircle size={15} /> Tolak / Batalkan
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(rejectTarget)}
        title="Tolak / Batalkan Booking?"
        message={`Booking dari ${rejectTarget?.memberName} pada ${rejectTarget?.slot} akan ditolak dan slot otomatis dibuka kembali.`}
        confirmLabel="Ya, Tolak Booking"
        danger
        onConfirm={handleRejectBooking}
        onCancel={() => setRejectTarget(null)}
      />
    </div>
  );
}
