import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Building2, CalendarClock, CheckCircle2, Clock, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getBookingsByManager, getVenuesByOwner } from '../../services/storageService';
import { formatHariTanggal, formatRupiah } from '../../utils/formatters';
import StatusBadge from '../../components/common/StatusBadge';

export default function ManagerOverviewPage() {
  const { user } = useAuth();
  const venues = useMemo(() => getVenuesByOwner(user.id), [user.id]);
  const bookings = useMemo(() => getBookingsByManager(user.id), [user.id]);

  const approvedCount = venues.filter((v) => v.status === 'approved').length;
  const pendingVenueCount = venues.filter((v) => v.status === 'pending').length;
  const pendingBookings = bookings.filter((b) => b.status === 'pending');
  const confirmedBookings = bookings.filter((b) => b.status === 'confirmed');

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Halo, {user.name}</h1>
          <p className="page-subtitle">
            Ringkasan operasional fasilitas olahraga Anda. Perubahan di sini langsung terhubung ke Member &amp; Admin.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/manager/venues" className="btn btn-primary btn-sm">
            <Building2 size={16} /> Kelola Venue
          </Link>
          <Link to="/manager/slots" className="btn btn-secondary btn-sm">
            <CalendarClock size={16} /> Atur Slot
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label"><span>Total Venue Anda</span><Building2 size={16} color="var(--brand-blue)" /></div>
          <div className="stat-value">{venues.length}</div>
          <div className="stat-note">{approvedCount} disetujui • {pendingVenueCount} menunggu Admin</div>
        </div>

        <div className="stat-card">
          <div className="stat-label"><span>Booking Menunggu</span><Clock size={16} color="#d97706" /></div>
          <div className="stat-value">{pendingBookings.length}</div>
          <div className="stat-note">Perlu konfirmasi pengelola</div>
        </div>

        <div className="stat-card">
          <div className="stat-label"><span>Booking Dikonfirmasi</span><CheckCircle2 size={16} color="var(--brand-green)" /></div>
          <div className="stat-value">{confirmedBookings.length}</div>
          <div className="stat-note">Jadwal aktif mendatang</div>
        </div>

        <div className="stat-card">
          <div className="stat-label"><span>Total Semua Booking</span><CalendarClock size={16} color="var(--brand-blue)" /></div>
          <div className="stat-value">{bookings.length}</div>
          <div className="stat-note">Dari akun Member demo</div>
        </div>
      </div>

      <div className="grid-2">
        {/* Status Verifikasi Venue */}
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Status Verifikasi Venue</h2>
              <p className="card-subtitle">Hanya venue Disetujui yang tampil di pencarian Member</p>
            </div>
            <Link to="/manager/venues" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--brand-blue)' }}>
              Semua Venue →
            </Link>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {venues.map((v) => (
              <div
                key={v.id}
                style={{
                  padding: 12,
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div>
                  <div style={{ fontWeight: 700 }}>{v.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {v.sportCategory} • {v.area} • {formatRupiah(v.pricePerHour)}/jam
                  </div>
                </div>
                <StatusBadge status={v.status} />
              </div>
            ))}
          </div>
        </div>

        {/* Reservasi Masuk & Mendatang */}
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Permintaan Booking Terbaru</h2>
              <p className="card-subtitle">Tinjau dan ubah status reservasi member</p>
            </div>
            <Link to="/manager/bookings" className="btn btn-secondary btn-sm">
              Kelola <ArrowRight size={14} />
            </Link>
          </div>

          {bookings.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Belum ada permintaan booking masuk.</p>
          ) : (
            <div style={{ display: 'grid', gap: 10 }}>
              {bookings.slice(0, 4).map((bk) => (
                <div
                  key={bk.id}
                  style={{
                    padding: 12,
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{bk.venueName}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {bk.memberName} • {formatHariTanggal(bk.date)} • {bk.slot}
                    </div>
                  </div>
                  <StatusBadge status={bk.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
