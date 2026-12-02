import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ClipboardList, Clock, MapPin } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getBookingsByUser } from '../../services/storageService';
import { formatHariTanggal, formatRupiah } from '../../utils/formatters';
import StatusBadge from '../../components/common/StatusBadge';

export default function MemberBookingsPage() {
  const { user } = useAuth();
  const [bookings] = useState(() => getBookingsByUser(user.id));
  const [statusFilter, setStatusFilter] = useState('Semua');

  const filtered = useMemo(() => {
    if (statusFilter === 'Semua') return bookings;
    return bookings.filter((b) => b.status === statusFilter);
  }, [bookings, statusFilter]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Booking Lapangan Saya</h1>
          <p className="page-subtitle">
            Pantau status permintaan booking Anda. Perubahan status oleh Field Manager langsung terlihat di sini.
          </p>
        </div>
        <Link to="/member/venues" className="btn btn-primary btn-sm">
          <MapPin size={16} /> Cari Lapangan Lain
        </Link>
      </div>

      <div className="chip-group" style={{ marginBottom: 18 }}>
        {[
          { key: 'Semua', label: `Semua (${bookings.length})` },
          { key: 'pending', label: 'Menunggu' },
          { key: 'confirmed', label: 'Dikonfirmasi' },
          { key: 'rejected', label: 'Ditolak / Dibatalkan' },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`chip-btn ${statusFilter === tab.key ? 'active' : ''}`}
            onClick={() => setStatusFilter(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 36 }}>
          <ClipboardList size={32} color="var(--text-muted)" style={{ margin: '0 auto 10px' }} />
          <div style={{ fontWeight: 700, marginBottom: 4 }}>Belum ada riwayat booking pada filter ini</div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 14 }}>
            Jelajahi fasilitas olahraga yang sudah disetujui untuk mengajukan slot latihan.
          </p>
          <Link to="/member/venues" className="btn btn-primary btn-sm">
            Cari Lapangan
          </Link>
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
                  <span className="badge badge-neutral">{bk.sportCategory}</span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Calendar size={14} color="var(--brand-green)" /> {formatHariTanggal(bk.date)}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Clock size={14} color="var(--brand-blue)" /> {bk.slot} WIB
                  </span>
                </div>

                {bk.notes && (
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    Catatan: {bk.notes}
                  </div>
                )}
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Tarif Pengelola (Tanpa Komisi)</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--brand-green-dark)' }}>
                  {formatRupiah(bk.pricePerHour)}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: {bk.id}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
