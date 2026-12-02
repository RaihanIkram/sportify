import { useMemo, useState } from 'react';
import { Bookmark, Calendar, Info, MapPin, Trophy, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getEvents, getSavedEventIds, toggleSavedEvent } from '../../services/storageService';
import { formatTanggalIndonesia } from '../../utils/formatters';
import SmartImage from '../../components/common/SmartImage';
import ToastBanner from '../../components/common/ToastBanner';

export default function MemberEventsPage() {
  const { user } = useAuth();
  const events = useMemo(() => getEvents(), []);
  const [savedIds, setSavedIds] = useState(() => getSavedEventIds(user.id));
  const [categoryFilter, setCategoryFilter] = useState('Semua');
  const [onlySaved, setOnlySaved] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const categories = useMemo(
    () => ['Semua', ...Array.from(new Set(events.map((e) => e.category)))],
    [events]
  );

  const filteredEvents = useMemo(() => {
    return events.filter((ev) => {
      const catMatch = categoryFilter === 'Semua' || ev.category === categoryFilter;
      const savedMatch = !onlySaved || savedIds.includes(ev.id);
      return catMatch && savedMatch;
    });
  }, [events, categoryFilter, onlySaved, savedIds]);

  function handleToggleSave(event) {
    const next = toggleSavedEvent(user.id, event.id);
    setSavedIds(next);
    const isNowSaved = next.includes(event.id);
    setFeedback({
      type: isNowSaved ? 'success' : 'info',
      message: isNowSaved
        ? `"${event.title}" disimpan ke daftar event favorit Anda.`
        : `"${event.title}" dihapus dari daftar event tersimpan.`,
    });
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Informasi Event Olahraga (Demo)</h1>
          <p className="page-subtitle">
            Contoh agenda kegiatan komunitas dan olahraga di Pontianak untuk melengkapi rutinitas Anda.
          </p>
        </div>
      </div>

      <div className="alert alert-info" style={{ marginBottom: 18 }}>
        <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <span>
          Seluruh event di halaman ini berstatus <strong>Contoh event untuk demo</strong> (data fiktif Pontianak), bukan
          pendaftaran acara resmi yang sedang berlangsung.
        </span>
      </div>

      {feedback && (
        <ToastBanner type={feedback.type} message={feedback.message} onClose={() => setFeedback(null)} />
      )}

      {/* Filter Bar */}
      <div className="card" style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div className="chip-group">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip-btn ${categoryFilter === cat ? 'active' : ''}`}
              onClick={() => setCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`chip-btn ${onlySaved ? 'active' : ''}`}
          onClick={() => setOnlySaved((v) => !v)}
        >
          <Bookmark size={14} style={{ display: 'inline', marginRight: 4, verticalAlign: '-2px' }} />
          Event Tersimpan ({savedIds.length})
        </button>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>
          Tidak ada event contoh yang sesuai dengan filter Anda.
        </div>
      ) : (
        <div className="grid-2">
          {filteredEvents.map((ev) => {
            const isSaved = savedIds.includes(ev.id);
            return (
              <article key={ev.id} className="card card-hover" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ height: 190, position: 'relative' }}>
                  <SmartImage src={ev.imageUrl} alt={ev.title} />
                  <span
                    className="badge badge-warning"
                    style={{ position: 'absolute', top: 12, left: 12 }}
                  >
                    Contoh Event Demo
                  </span>
                  <span
                    className="badge badge-info"
                    style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(255,255,255,0.92)' }}
                  >
                    {ev.category}
                  </span>
                </div>

                <div style={{ padding: 18, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
                  <div>
                    <h2 className="card-title" style={{ marginBottom: 6 }}>{ev.title}</h2>
                    <div style={{ display: 'grid', gap: 4, fontSize: '0.83rem', color: 'var(--text-secondary)', marginBottom: 10 }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <Calendar size={14} color="var(--brand-green)" /> {formatTanggalIndonesia(ev.date)} • {ev.time}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <MapPin size={14} color="var(--brand-blue)" /> {ev.location}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{ev.summary}</p>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, paddingTop: 8, borderTop: '1px solid var(--border-color)' }}>
                    <span className="badge badge-neutral">{ev.status}</span>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        type="button"
                        className={`btn btn-sm ${isSaved ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => handleToggleSave(ev)}
                      >
                        <Bookmark size={14} /> {isSaved ? 'Tersimpan' : 'Simpan Event'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => setSelectedEvent(ev)}
                      >
                        Lihat Detail
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Detail Modal */}
      {selectedEvent && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card" style={{ maxWidth: 620, padding: 0, overflow: 'hidden' }}>
            <div style={{ height: 220, position: 'relative' }}>
              <SmartImage src={selectedEvent.imageUrl} alt={selectedEvent.title} />
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Tutup detail event"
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

            <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span className="badge badge-warning">Contoh Event Demo</span>
                <span className="badge badge-info">{selectedEvent.category}</span>
                <span className="badge badge-neutral">{selectedEvent.feeLabel}</span>
              </div>

              <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{selectedEvent.title}</h3>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', display: 'grid', gap: 4 }}>
                <span><strong>Tanggal &amp; Waktu:</strong> {formatTanggalIndonesia(selectedEvent.date)} • {selectedEvent.time}</span>
                <span><strong>Lokasi:</strong> {selectedEvent.location}</span>
              </div>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{selectedEvent.description}</p>

              <div style={{ background: 'var(--bg-subtle)', padding: 12, borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: '0.84rem', marginBottom: 6 }}>
                  <Trophy size={15} color="var(--brand-green)" /> Poin Kegiatan (Demo):
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {selectedEvent.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => handleToggleSave(selectedEvent)}
                >
                  <Bookmark size={16} />{' '}
                  {savedIds.includes(selectedEvent.id) ? 'Hapus dari Tersimpan' : 'Simpan Event'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => setSelectedEvent(null)}>
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
