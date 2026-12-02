import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';

export default function ToastBanner({ type = 'info', message, onClose }) {
  if (!message) return null;

  const iconMap = {
    success: <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 1 }} />,
    danger: <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 1 }} />,
    warning: <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 1 }} />,
    info: <Info size={18} style={{ flexShrink: 0, marginTop: 1 }} />,
  };

  return (
    <div className={`alert alert-${type}`} role="status" style={{ justifyContent: 'space-between', marginBottom: 16 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
        {iconMap[type] || iconMap.info}
        <span>{message}</span>
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup notifikasi"
          style={{
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            color: 'inherit',
            padding: 2,
          }}
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
