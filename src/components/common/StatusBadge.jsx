const STATUS_MAP = {
  approved: { label: 'Disetujui', tone: 'badge-success' },
  pending: { label: 'Menunggu', tone: 'badge-warning' },
  rejected: { label: 'Ditolak', tone: 'badge-danger' },
  confirmed: { label: 'Dikonfirmasi', tone: 'badge-success' },
  cancelled: { label: 'Dibatalkan', tone: 'badge-danger' },
  free: { label: 'Free', tone: 'badge-info' },
  premium: { label: 'Premium', tone: 'badge-premium' },
};

export default function StatusBadge({ status, customLabel }) {
  const key = String(status || '').toLowerCase();
  const config = STATUS_MAP[key] || { label: status || '-', tone: 'badge-neutral' };
  return <span className={`badge ${config.tone}`}>{customLabel || config.label}</span>;
}
