import { Link } from 'react-router-dom';
import { Lock, Sparkles, ArrowRight } from 'lucide-react';

export default function PremiumLockCard({
  title,
  description,
  previewItems = [],
  ctaLabel = 'Lihat Simulasi Premium (Rp15.000/bln)',
}) {
  return (
    <div className="premium-lock-card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <span className="badge badge-premium">
          <Sparkles size={13} />
          Pratinjau Fitur Premium
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
          <Lock size={14} /> Tersedia di Tier Premium
        </span>
      </div>

      <div>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 4 }}>{title}</h3>
        <p style={{ fontSize: '0.89rem', color: 'var(--text-secondary)' }}>{description}</p>
      </div>

      {previewItems.length > 0 && (
        <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.86rem', display: 'grid', gap: 4 }}>
          {previewItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      <div>
        <Link to="/member/membership" className="btn btn-primary btn-sm">
          {ctaLabel} <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
