import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Info, MapPin, Search, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DEFAULT_TIME_SLOTS, PONTIANAK_AREAS } from '../../data/seedData';
import { createBooking, getApprovedVenues, isSlotUnavailable } from '../../services/storageService';
import { addDaysISO, formatHariTanggal, formatRupiah, getTodayISO } from '../../utils/formatters';
import SmartImage from '../../components/common/SmartImage';
import ToastBanner from '../../components/common/ToastBanner';

export default function MemberVenuesPage() {
  const { user } = useAuth();
  const [venues] = useState(() => getApprovedVenues());

  const [searchQuery, setSearchQuery] = useState('');
  const [sportFilter, setSportFilter] = useState('Semua');
  const [areaFilter, setAreaFilter] = useState('Semua');

  const [activeVenue, setActiveVenue] = useState(null);
  const [selectedDate, setSelectedDate] = useState(() => addDaysISO(getTodayISO(), 1));
  const [selectedSlot, setSelectedSlot] = useState('');
  const [bookingNotes, setBookingNotes] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [modalError, setModalError] = useState('');
  const [refreshTick, setRefreshTick] = useState(0);

  const sportOptions = useMemo(
    () => ['Semua', ...Array.from(new Set(venues.map((v) => v.sportCategory)))],
    [venues]
  );

  const filteredVenues = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return venues.filter((v) => {
      const matchSearch =
        !q || v.name.toLowerCase().includes(q) || v.area.toLowerCase().includes(q) || v.sportCategory.toLowerCase().includes(q);
      const matchSport = sportFilter === 'Semua' || v.sportCategory === sportFilter;
      const matchArea = areaFilter === 'Semua' || v.area === areaFilter;
      return matchSearch && matchSport && matchArea;
    });
  }, [venues, searchQuery, sportFilter, areaFilter]);

  const dateChoices = useMemo(() => {
    const today = getTodayISO();
    return Array.from({ length: 7 }, (_, i) => addDaysISO(today, i));
  }, []);

  function openBookingModal(venue) {
    setActiveVenue(venue);
    setSelectedDate(addDaysISO(getTodayISO(), 1));
    setSelectedSlot('');
    setBookingNotes('');
    setModalError('');
  }

  function handleConfirmBooking(e) {
    e.preventDefault();
    setModalError('');
    if (!selectedDate || !selectedSlot) {
      setModalError('Silakan pilih tanggal dan slot jam yang masih tersedia.');
      return;
    }

    try {
      const created = createBooking({
        venue: activeVenue,
        user,
        date: selectedDate,
        slot: selectedSlot,
        notes: bookingNotes.trim(),
      });
      setActiveVenue(null);
      setRefreshTick((t) => t + 1);
      setFeedback({
        type: 'success',
        message: `Permintaan booking ${created.venueName} (${created.slot}, ${formatHariTanggal(created.date)}) terkirim dengan status Menunggu (Pending).`,
      });
    } catch (err) {
      setModalError(err.message);
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Cari Lapangan &amp; Fasilitas Olahraga</h1>
          <p className="page-subtitle">
            Fitur pendukung untuk menemukan fasilitas olahraga terverifikasi di Pontianak. Gratis biaya layanan dari
            Sportify.
          </p>
        </div>
        <Link to="/member/bookings" className="btn btn-secondary btn-sm">
          Lihat Booking Saya
        </Link>
      </div>

      <div className="alert alert-info" style={{ marginBottom: 18 }}>
        <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <span>
          Hanya fasilitas berstatus <strong>Disetujui Admin</strong> yang tampil di sini. Sportify tidak memungut komisi
          platform; harga sewa dan pembayaran mengikuti ketentuan pengelola lapangan.
        </span>
      </div>

      {feedback && (
        <ToastBanner type={feedback.type} message={feedback.message} onClose={() => setFeedback(null)} />
      )}

      {/* Search & Filter */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="grid-3">
          <div className="form-field">
            <label htmlFor="venue-search" className="form-label">Cari Nama Venue</label>
            <div style={{ position: 'relative' }}>
              <Search
                size={16}
                color="var(--text-muted)"
                style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                id="venue-search"
                className="form-input"
                style={{ paddingLeft: 34 }}
                placeholder="Contoh: Khatulistiwa, Futsal..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="venue-sport" className="form-label">Jenis Olahraga</label>
            <select
              id="venue-sport"
              className="form-select"
              value={sportFilter}
              onChange={(e) => setSportFilter(e.target.value)}
            >
              {sportOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="venue-area" className="form-label">Area Pontianak</label>
            <select
              id="venue-area"
              className="form-select"
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
            >
              <option value="Semua">Semua Area</option>
              {PONTIANAK_AREAS.map((area) => (
                <option key={area} value={area}>{area}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Venue Grid */}
      {filteredVenues.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>
          Tidak ditemukan venue yang cocok dengan kata kunci atau filter Anda.
        </div>
      ) : (
        <div className="grid-3">
          {filteredVenues.map((venue) => (
            <article
              key={venue.id}
              className="card card-hover"
              style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ height: 175, position: 'relative' }}>
                <SmartImage src={venue.imageUrl} alt={venue.name} />
                <span
                  className="badge badge-success"
                  style={{ position: 'absolute', top: 12, left: 12 }}
                >
                  {venue.sportCategory}
                </span>
              </div>

              <div style={{ padding: 18, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
                <div>
                  <h2 className="card-title" style={{ marginBottom: 4 }}>{venue.name}</h2>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                    <MapPin size={14} color="var(--brand-blue)" /> {venue.area}
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 10 }}>
                    {venue.description}
                  </p>
                  <div className="chip-group">
                    {venue.facilities.slice(0, 3).map((fac) => (
                      <span key={fac} className="badge badge-neutral" style={{ fontWeight: 600 }}>
                        {fac}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ paddingTop: 10, borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                  <div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Harga Sewa Pengelola</div>
                    <div style={{ fontWeight: 800, color: 'var(--brand-green-dark)' }}>
                      {formatRupiah(venue.pricePerHour)}/jam
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => openBookingModal(venue)}
                  >
                    Detail &amp; Booking
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Modal Detail Venue & Pilih Slot */}
      {activeVenue && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card" style={{ maxWidth: 640, padding: 0, overflow: 'hidden' }}>
            <div style={{ height: 210, position: 'relative' }}>
              <SmartImage src={activeVenue.imageUrl} alt={activeVenue.name} />
              <button
                type="button"
                onClick={() => setActiveVenue(null)}
                aria-label="Tutup modal booking"
                style={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  background: 'rgba(15,23,42,0.75)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '50%',
                  width: 34,
                  height: 34,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{activeVenue.name}</h3>
                  <span className="badge badge-success">{formatRupiah(activeVenue.pricePerHour)}/jam</span>
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                  {activeVenue.address} • Jam buka: {activeVenue.openingHours}
                </div>
              </div>

              <div className="chip-group">
                {activeVenue.facilities.map((fac) => (
                  <span key={fac} className="badge badge-neutral">{fac}</span>
                ))}
              </div>

              {modalError && <ToastBanner type="danger" message={modalError} onClose={() => setModalError('')} />}

              <div className="form-field">
                <label htmlFor="bk-date" className="form-label">
                  <Calendar size={14} style={{ display: 'inline', marginRight: 5 }} />
                  Pilih Tanggal Main
                </label>
                <select
                  id="bk-date"
                  className="form-select"
                  value={selectedDate}
                  onChange={(e) => {
                    setSelectedDate(e.target.value);
                    setSelectedSlot('');
                  }}
                >
                  {dateChoices.map((d) => (
                    <option key={d} value={d}>
                      {formatHariTanggal(d)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <span className="form-label">
                  <Clock size={14} style={{ display: 'inline', marginRight: 5 }} />
                  Pilih Slot Waktu Tersedia
                </span>
                <div className="slot-grid" key={refreshTick}>
                  {DEFAULT_TIME_SLOTS.map((slot) => {
                    const status = isSlotUnavailable(activeVenue.id, selectedDate, slot);
                    const isSelected = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={status.unavailable}
                        className={`slot-btn ${isSelected ? 'selected' : ''}`}
                        onClick={() => setSelectedSlot(slot)}
                      >
                        <span>{slot}</span>
                        <span style={{ fontSize: '0.7rem', fontWeight: 500 }}>
                          {status.unavailable ? status.reason : 'Tersedia'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="bk-notes" className="form-label">Catatan untuk Pengelola (Opsional)</label>
                <input
                  id="bk-notes"
                  className="form-input"
                  placeholder="Contoh: Butuh sewa 2 raket di tempat"
                  value={bookingNotes}
                  onChange={(e) => setBookingNotes(e.target.value)}
                />
              </div>

              <div className="disclaimer-box">
                <Info size={16} style={{ flexShrink: 0, marginTop: 1 }} />
                <span>
                  Biaya layanan Sportify Rp0 (gratis). Pembayaran sewa lapangan mengikuti ketentuan pengelola dan tidak
                  diproses melalui website demo ini.
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setActiveVenue(null)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  Ajukan Booking Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
