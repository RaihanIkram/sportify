import { useMemo, useState } from 'react';
import { Calendar, Clock, Lock, Unlock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DEFAULT_TIME_SLOTS } from '../../data/seedData';
import {
  getAllBookings,
  getBlockedSlots,
  getVenuesByOwner,
  toggleBlockedSlot,
} from '../../services/storageService';
import { addDaysISO, formatHariTanggal, getTodayISO } from '../../utils/formatters';
import ToastBanner from '../../components/common/ToastBanner';

export default function ManagerSlotsPage() {
  const { user } = useAuth();
  const venues = useMemo(() => getVenuesByOwner(user.id), [user.id]);
  const [selectedVenueId, setSelectedVenueId] = useState(venues[0]?.id || '');
  const [selectedDate, setSelectedDate] = useState(() => addDaysISO(getTodayISO(), 1));
  const [bookings, setBookings] = useState(() => getAllBookings());
  const [blocked, setBlocked] = useState(() => getBlockedSlots(venues[0]?.id || ''));
  const [feedback, setFeedback] = useState(null);

  const dateChoices = useMemo(() => {
    const today = getTodayISO();
    return Array.from({ length: 7 }, (_, i) => addDaysISO(today, i));
  }, []);

  function reloadSlots(venueId = selectedVenueId) {
    setBookings(getAllBookings());
    setBlocked(getBlockedSlots(venueId));
  }

  function handleToggleSlot(slot) {
    const res = toggleBlockedSlot({
      venueId: selectedVenueId,
      date: selectedDate,
      slot,
      reason: 'Ditutup untuk pemesanan offline',
    });
    reloadSlots(selectedVenueId);
    setFeedback({
      type: 'info',
      message: res.blocked
        ? `Slot ${slot} ditandai TIDAK TERSEDIA (pemesanan offline). Member tidak dapat memesan slot ini.`
        : `Slot ${slot} dibuka kembali dan tersedia untuk dipesan Member.`,
    });
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Manajemen Ketersediaan Slot</h1>
          <p className="page-subtitle">
            Tandai slot waktu yang sudah terisi oleh pemesanan offline agar tidak terjadi bentrok jadwal dengan Member.
          </p>
        </div>
      </div>

      {feedback && (
        <ToastBanner type={feedback.type} message={feedback.message} onClose={() => setFeedback(null)} />
      )}

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="grid-2">
          <div className="form-field">
            <label htmlFor="slot-venue" className="form-label">Pilih Venue</label>
            <select
              id="slot-venue"
              className="form-select"
              value={selectedVenueId}
              onChange={(e) => {
                setSelectedVenueId(e.target.value);
                reloadSlots(e.target.value);
              }}
            >
              {venues.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.status})
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="slot-date" className="form-label">
              <Calendar size={14} style={{ display: 'inline', marginRight: 5 }} />
              Pilih Tanggal
            </label>
            <select
              id="slot-date"
              className="form-select"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            >
              {dateChoices.map((d) => (
                <option key={d} value={d}>
                  {formatHariTanggal(d)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Status Slot pada {formatHariTanggal(selectedDate)}</h2>
            <p className="card-subtitle">Klik slot yang belum dibooking untuk menutup atau membukanya kembali</p>
          </div>
          <Clock size={18} color="var(--brand-blue)" />
        </div>

        <div className="grid-3">
          {DEFAULT_TIME_SLOTS.map((slot) => {
            const activeBooking = bookings.find(
              (b) =>
                b.venueId === selectedVenueId &&
                b.date === selectedDate &&
                b.slot === slot &&
                (b.status === 'pending' || b.status === 'confirmed')
            );
            const isOfflineBlocked = blocked.some((blk) => blk.date === selectedDate && blk.slot === slot);

            if (activeBooking) {
              return (
                <div
                  key={slot}
                  style={{
                    padding: 14,
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid #bae6fd',
                    background: 'var(--bg-tint-blue)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div style={{ fontWeight: 800 }}>{slot}</div>
                  <span className="badge badge-info" style={{ alignSelf: 'flex-start' }}>
                    Booking Member ({activeBooking.status})
                  </span>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Pemesan: {activeBooking.memberName}
                  </div>
                </div>
              );
            }

            return (
              <div
                key={slot}
                style={{
                  padding: 14,
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${isOfflineBlocked ? '#fecaca' : '#a7f3d0'}`,
                  background: isOfflineBlocked ? 'var(--bg-tint-red)' : 'var(--bg-tint-green)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div>
                  <div style={{ fontWeight: 800 }}>{slot}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                    {isOfflineBlocked ? 'Ditutup (Offline)' : 'Tersedia untuk Member'}
                  </div>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${isOfflineBlocked ? 'btn-secondary' : 'btn-outline-danger'}`}
                  onClick={() => handleToggleSlot(slot)}
                >
                  {isOfflineBlocked ? (
                    <>
                      <Unlock size={14} /> Buka Kembali
                    </>
                  ) : (
                    <>
                      <Lock size={14} /> Tutup (Offline)
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
