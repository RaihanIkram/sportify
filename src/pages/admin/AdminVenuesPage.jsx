import { useMemo, useState } from 'react';
import { CheckCircle2, MapPin, UserCheck, XCircle } from 'lucide-react';
import { getAllVenues, updateVenueStatus } from '../../services/storageService';
import { formatRupiah, formatTanggalPendek } from '../../utils/formatters';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import SmartImage from '../../components/common/SmartImage';
import StatusBadge from '../../components/common/StatusBadge';
import ToastBanner from '../../components/common/ToastBanner';

export default function AdminVenuesPage() {
  const [venues, setVenues] = useState(() => getAllVenues());
  const [statusFilter, setStatusFilter] = useState('pending');
  const [feedback, setFeedback] = useState(null);

  const [rejectTarget, setRejectTarget] = useState(null);
  const [rejectionNote, setRejectionNote] = useState('');

  function reload() {
    setVenues(getAllVenues());
  }

  function handleApprove(venue) {
    updateVenueStatus(venue.id, 'approved', '');
    reload();
    setFeedback({
      type: 'success',
      message: `Venue "${venue.name}" telah DISETUJUI dan kini tampil di pencarian fasilitas Member!`,
    });
  }

  function openRejectDialog(venue) {
    setRejectTarget(venue);
    setRejectionNote('');
  }

  function handleConfirmReject() {
    if (!rejectTarget) return;
    updateVenueStatus(
      rejectTarget.id,
      'rejected',
      rejectionNote.trim() || 'Data venue belum memenuhi kelengkapan contoh demo.'
    );
    setRejectTarget(null);
    reload();
    setFeedback({
      type: 'info',
      message: `Pengajuan venue "${rejectTarget.name}" telah ditolak dan catatan dikirim ke pengelola.`,
    });
  }

  const filtered = useMemo(() => {
    if (statusFilter === 'Semua') return venues;
    return venues.filter((v) => v.status === statusFilter);
  }, [venues, statusFilter]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Verifikasi &amp; Moderasi Venue</h1>
          <p className="page-subtitle">
            Tinjau detail fasilitas olahraga yang diajukan pengelola. Hanya venue Disetujui yang dapat dipesan Member.
          </p>
        </div>
      </div>

      {feedback && (
        <ToastBanner type={feedback.type} message={feedback.message} onClose={() => setFeedback(null)} />
      )}

      <div className="chip-group" style={{ marginBottom: 18 }}>
        {[
          { key: 'pending', label: `Menunggu (${venues.filter((v) => v.status === 'pending').length})` },
          { key: 'approved', label: `Disetujui (${venues.filter((v) => v.status === 'approved').length})` },
          { key: 'rejected', label: `Ditolak (${venues.filter((v) => v.status === 'rejected').length})` },
          { key: 'Semua', label: `Semua (${venues.length})` },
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
        <div className="card" style={{ textAlign: 'center', padding: 34, color: 'var(--text-muted)' }}>
          Tidak ada venue dengan status ini.
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 18 }}>
          {filtered.map((v) => (
            <article key={v.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div className="grid-2" style={{ gap: 0 }}>
                <div style={{ minHeight: 220, position: 'relative', background: 'var(--bg-subtle)' }}>
                  <SmartImage src={v.imageUrl} alt={v.name} />
                  <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 6 }}>
                    <StatusBadge status={v.status} />
                    <span className="badge badge-info" style={{ background: 'rgba(255,255,255,0.92)' }}>
                      {v.sportCategory}
                    </span>
                  </div>
                </div>

                <div style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap', marginBottom: 4 }}>
                      <h2 className="card-title">{v.name}</h2>
                      <span style={{ fontWeight: 800, color: 'var(--brand-green-dark)' }}>
                        {formatRupiah(v.pricePerHour)}/jam
                      </span>
                    </div>

                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', display: 'grid', gap: 3, marginBottom: 10 }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <MapPin size={14} color="var(--brand-blue)" /> {v.address} ({v.area})
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <UserCheck size={14} color="var(--brand-green)" /> Pengelola: {v.ownerName} • Diajukan {formatTanggalPendek(v.createdAt)}
                      </span>
                    </div>

                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 10 }}>
                      {v.description}
                    </p>

                    <div className="chip-group">
                      {(v.facilities || []).map((f) => (
                        <span key={f} className="badge badge-neutral">{f}</span>
                      ))}
                    </div>

                    {v.status === 'rejected' && v.rejectionNote && (
                      <div className="alert alert-danger" style={{ marginTop: 10, padding: '8px 10px', fontSize: '0.82rem' }}>
                        <span><strong>Catatan Penolakan:</strong> {v.rejectionNote}</span>
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingTop: 10, borderTop: '1px solid var(--border-color)' }}>
                    {v.status !== 'approved' && (
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => handleApprove(v)}>
                        <CheckCircle2 size={15} /> Setujui Venue
                      </button>
                    )}
                    {v.status !== 'rejected' && (
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => openRejectDialog(v)}
                      >
                        <XCircle size={15} /> Tolak Venue
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(rejectTarget)}
        title="Tolak Pengajuan Venue?"
        message={`Berikan catatan alasan penolakan untuk "${rejectTarget?.name}" (opsional) agar pengelola dapat memperbaikinya.`}
        confirmLabel="Ya, Tolak Venue"
        danger
        onConfirm={handleConfirmReject}
        onCancel={() => setRejectTarget(null)}
      >
        <div className="form-field">
          <label htmlFor="reject-note" className="form-label">Catatan Penolakan (Opsional)</label>
          <textarea
            id="reject-note"
            className="form-textarea"
            placeholder="Contoh: Mohon lengkapi detail alamat dan jam operasional."
            value={rejectionNote}
            onChange={(e) => setRejectionNote(e.target.value)}
          />
        </div>
      </ConfirmDialog>
    </div>
  );
}
