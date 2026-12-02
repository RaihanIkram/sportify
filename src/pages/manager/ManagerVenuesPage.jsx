import { useState } from 'react';
import { Edit3, Info, MapPin, Plus, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PONTIANAK_AREAS, SPORT_CATEGORIES, VENUE_IMAGE_PRESETS } from '../../data/seedData';
import { getVenuesByOwner, upsertVenue } from '../../services/storageService';
import { formatRupiah, getTodayISO } from '../../utils/formatters';
import SmartImage from '../../components/common/SmartImage';
import StatusBadge from '../../components/common/StatusBadge';
import ToastBanner from '../../components/common/ToastBanner';

function isValidImageUrl(value) {
  const trimmed = String(value || '').trim();
  return trimmed.startsWith('/images/') || trimmed.startsWith('https://') || trimmed.startsWith('http://');
}

export default function ManagerVenuesPage() {
  const { user } = useAuth();
  const [venues, setVenues] = useState(() => getVenuesByOwner(user.id));
  const [showModal, setShowModal] = useState(false);
  const [editingVenue, setEditingVenue] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [formError, setFormError] = useState('');

  const [form, setForm] = useState({
    name: '',
    sportCategory: 'Badminton',
    area: PONTIANAK_AREAS[0],
    address: '',
    description: '',
    pricePerHour: 50000,
    openingHours: '07:00 – 22:00 WIB',
    facilitiesText: 'Area Parkir, Kamar Ganti, Pencahayaan LED',
    imageUrl: VENUE_IMAGE_PRESETS[0].url,
  });

  function reload() {
    setVenues(getVenuesByOwner(user.id));
  }

  function openCreateModal() {
    setEditingVenue(null);
    setFormError('');
    setForm({
      name: '',
      sportCategory: 'Badminton',
      area: PONTIANAK_AREAS[0],
      address: '',
      description: '',
      pricePerHour: 50000,
      openingHours: '07:00 – 22:00 WIB',
      facilitiesText: 'Area Parkir, Kamar Ganti, Pencahayaan LED',
      imageUrl: VENUE_IMAGE_PRESETS[0].url,
    });
    setShowModal(true);
  }

  function openEditModal(v) {
    setEditingVenue(v);
    setFormError('');
    setForm({
      name: v.name,
      sportCategory: v.sportCategory,
      area: v.area,
      address: v.address,
      description: v.description,
      pricePerHour: v.pricePerHour,
      openingHours: v.openingHours,
      facilitiesText: (v.facilities || []).join(', '),
      imageUrl: v.imageUrl,
    });
    setShowModal(true);
  }

  function handleSave(e) {
    e.preventDefault();
    setFormError('');

    if (!form.name.trim() || !form.address.trim() || !form.description.trim()) {
      setFormError('Nama venue, alamat, dan deskripsi wajib diisi.');
      return;
    }
    if (!Number(form.pricePerHour) || Number(form.pricePerHour) < 5000) {
      setFormError('Masukkan tarif sewa minimal Rp5.000 per jam.');
      return;
    }
    if (!isValidImageUrl(form.imageUrl)) {
      setFormError('URL foto harus berupa aset lokal (/images/...) atau tautan http(s):// yang valid.');
      return;
    }

    const facilities = form.facilitiesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      id: editingVenue?.id,
      ownerId: user.id,
      ownerName: user.name,
      name: form.name.trim(),
      sportCategory: form.sportCategory,
      area: form.area,
      address: form.address.trim(),
      description: form.description.trim(),
      pricePerHour: Number(form.pricePerHour),
      openingHours: form.openingHours.trim() || '08:00 – 22:00 WIB',
      facilities: facilities.length ? facilities : ['Parkir'],
      imageUrl: form.imageUrl.trim(),
      createdAt: editingVenue?.createdAt || getTodayISO(),
      // Jika venue sebelumnya ditolak lalu diedit, ajukan kembali sebagai pending
      status: editingVenue ? (editingVenue.status === 'rejected' ? 'pending' : editingVenue.status) : 'pending',
      rejectionNote: editingVenue?.status === 'rejected' ? '' : editingVenue?.rejectionNote || '',
    };

    upsertVenue(payload);
    setShowModal(false);
    reload();
    setFeedback({
      type: 'success',
      message: editingVenue
        ? `Data venue "${payload.name}" berhasil diperbarui.`
        : `Venue baru "${payload.name}" diajukan dengan status Menunggu Verifikasi Admin (Pending).`,
    });
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Kelola Profil Venue</h1>
          <p className="page-subtitle">
            Tambah pengajuan venue baru atau perbarui informasi, foto, fasilitas, dan tarif sewa venue Anda.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openCreateModal}>
          <Plus size={17} /> Ajukan Venue Baru
        </button>
      </div>

      <div className="alert alert-info" style={{ marginBottom: 18 }}>
        <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <span>
          Venue baru otomatis berstatus <strong>Menunggu (Pending)</strong> dan harus disetujui oleh Admin sebelum tampil
          di daftar pencarian Member. Pengelola tidak dapat menyetujui venue miliknya sendiri.
        </span>
      </div>

      {feedback && (
        <ToastBanner type={feedback.type} message={feedback.message} onClose={() => setFeedback(null)} />
      )}

      <div className="grid-2">
        {venues.map((v) => (
          <article key={v.id} className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ height: 185, position: 'relative' }}>
              <SmartImage src={v.imageUrl} alt={v.name} />
              <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 6 }}>
                <StatusBadge status={v.status} />
                <span className="badge badge-info" style={{ background: 'rgba(255,255,255,0.92)' }}>
                  {v.sportCategory}
                </span>
              </div>
            </div>

            <div style={{ padding: 18, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
              <div>
                <h2 className="card-title" style={{ marginBottom: 4 }}>{v.name}</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                  <MapPin size={14} color="var(--brand-blue)" /> {v.address}
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 10 }}>
                  {v.description}
                </p>

                {v.status === 'rejected' && v.rejectionNote && (
                  <div className="alert alert-danger" style={{ marginBottom: 10, padding: '8px 10px', fontSize: '0.82rem' }}>
                    <span><strong>Catatan Penolakan Admin:</strong> {v.rejectionNote}</span>
                  </div>
                )}

                <div className="chip-group">
                  {(v.facilities || []).map((f) => (
                    <span key={f} className="badge badge-neutral">{f}</span>
                  ))}
                </div>
              </div>

              <div style={{ paddingTop: 10, borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 800, color: 'var(--brand-green-dark)' }}>
                    {formatRupiah(v.pricePerHour)}/jam
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{v.openingHours}</div>
                </div>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => openEditModal(v)}>
                  <Edit3 size={14} /> Edit Venue
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Modal Tambah / Edit Venue */}
      {showModal && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <form onSubmit={handleSave} className="modal-card" style={{ maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 className="card-title">{editingVenue ? 'Edit Informasi Venue' : 'Ajukan Venue Baru (Demo)'}</h3>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowModal(false)} aria-label="Tutup">
                <X size={18} />
              </button>
            </div>

            {formError && <ToastBanner type="danger" message={formError} onClose={() => setFormError('')} />}

            <div className="form-grid">
              <div className="form-field form-field-full">
                <label htmlFor="ven-name" className="form-label">Nama Venue (Contoh Demo)</label>
                <input
                  id="ven-name"
                  className="form-input"
                  placeholder="Contoh: GOR Ayani Demo Arena"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="ven-sport" className="form-label">Kategori Olahraga</label>
                <select
                  id="ven-sport"
                  className="form-select"
                  value={form.sportCategory}
                  onChange={(e) => setForm({ ...form, sportCategory: e.target.value })}
                >
                  {SPORT_CATEGORIES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="ven-area" className="form-label">Area Pontianak</label>
                <select
                  id="ven-area"
                  className="form-select"
                  value={form.area}
                  onChange={(e) => setForm({ ...form, area: e.target.value })}
                >
                  {PONTIANAK_AREAS.map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>

              <div className="form-field form-field-full">
                <label htmlFor="ven-addr" className="form-label">Alamat Lengkap (Contoh)</label>
                <input
                  id="ven-addr"
                  className="form-input"
                  placeholder="Jl. Contoh No. 10, Pontianak"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="ven-price" className="form-label">Tarif Sewa / Jam (Rp)</label>
                <input
                  id="ven-price"
                  type="number"
                  min="5000"
                  step="5000"
                  className="form-input"
                  value={form.pricePerHour}
                  onChange={(e) => setForm({ ...form, pricePerHour: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="ven-hours" className="form-label">Jam Operasional</label>
                <input
                  id="ven-hours"
                  className="form-input"
                  value={form.openingHours}
                  onChange={(e) => setForm({ ...form, openingHours: e.target.value })}
                />
              </div>

              <div className="form-field form-field-full">
                <label htmlFor="ven-fac" className="form-label">Daftar Fasilitas (pisahkan dengan koma)</label>
                <input
                  id="ven-fac"
                  className="form-input"
                  value={form.facilitiesText}
                  onChange={(e) => setForm({ ...form, facilitiesText: e.target.value })}
                />
              </div>

              <div className="form-field form-field-full">
                <label htmlFor="ven-preset" className="form-label">Pilih Foto Aset Lokal Demo</label>
                <select
                  id="ven-preset"
                  className="form-select"
                  value={VENUE_IMAGE_PRESETS.some((p) => p.url === form.imageUrl) ? form.imageUrl : ''}
                  onChange={(e) => {
                    if (e.target.value) setForm({ ...form, imageUrl: e.target.value });
                  }}
                >
                  <option value="">-- Gunakan URL kustom di bawah --</option>
                  {VENUE_IMAGE_PRESETS.map((preset) => (
                    <option key={preset.url} value={preset.url}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field form-field-full">
                <label htmlFor="ven-img" className="form-label">Path / URL Foto Venue</label>
                <input
                  id="ven-img"
                  className="form-input"
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                />
              </div>

              <div className="form-field form-field-full">
                <label htmlFor="ven-desc" className="form-label">Deskripsi Singkat</label>
                <textarea
                  id="ven-desc"
                  className="form-textarea"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                Batal
              </button>
              <button type="submit" className="btn btn-primary">
                {editingVenue ? 'Simpan Perubahan' : 'Kirim Pengajuan Venue'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
