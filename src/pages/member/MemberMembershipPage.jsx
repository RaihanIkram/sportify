import { useState } from 'react';
import { Award, Check, Info, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { MEMBERSHIP_CONFIG, TIERS } from '../../data/demoAccounts';
import { formatRupiah } from '../../utils/formatters';
import StatusBadge from '../../components/common/StatusBadge';
import ToastBanner from '../../components/common/ToastBanner';

export default function MemberMembershipPage() {
  const { user, changeMemberTier } = useAuth();
  const isPremium = user?.tier === TIERS.PREMIUM;
  const [feedback, setFeedback] = useState(null);

  function handleSwitchTier(targetTier) {
    changeMemberTier(targetTier);
    setFeedback({
      type: 'success',
      message:
        targetTier === TIERS.PREMIUM
          ? 'Simulasi berhasil: Paket akun Anda kini aktif sebagai Sportify Premium (tanpa pembayaran nyata). Jelajahi Rekomendasi AI, Progress, dan Nutrition untuk melihat perbedaannya!'
          : 'Simulasi berhasil: Akun dikembalikan ke paket Sportify Free.',
    });
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 4 }}>
            <h1 className="page-title">Membership Sportify (Simulasi Demo)</h1>
            <StatusBadge status={user.tier} customLabel={`Tier Aktif: ${isPremium ? 'Premium' : 'Free'}`} />
          </div>
          <p className="page-subtitle">
            Bandingkan manfaat Free dan Premium serta uji perubahan paket secara instan di demo lokal.
          </p>
        </div>
      </div>

      <div className="alert alert-info" style={{ marginBottom: 20 }}>
        <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>{MEMBERSHIP_CONFIG.currencyNote}</strong>
          <div style={{ fontSize: '0.82rem', marginTop: 2 }}>{MEMBERSHIP_CONFIG.packagingDisclaimer}</div>
        </div>
      </div>

      {feedback && (
        <ToastBanner type={feedback.type} message={feedback.message} onClose={() => setFeedback(null)} />
      )}

      <div className="grid-2">
        {MEMBERSHIP_CONFIG.plans.map((plan) => {
          const isPlanPremium = plan.id === TIERS.PREMIUM;
          const isCurrent = user?.tier === plan.id;

          return (
            <div
              key={plan.id}
              className="card"
              style={{
                borderColor: isCurrent ? 'var(--brand-green)' : 'var(--border-color)',
                borderWidth: isCurrent ? 2 : 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 18,
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
                    {isPlanPremium ? <Sparkles size={19} color="var(--brand-green)" /> : <Award size={19} color="var(--brand-blue)" />}
                    {plan.name}
                  </h2>
                  {isCurrent && <span className="badge badge-success">Paket Aktif</span>}
                </div>

                <div style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: 2 }}>
                  {plan.price === 0 ? 'Gratis' : `${formatRupiah(plan.price)} / bulan`}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 14 }}>
                  {plan.periodLabel}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
                  {plan.tagline}
                </p>

                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
                  {plan.features.map((feat) => (
                    <li
                      key={feat.label}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 8,
                        fontSize: '0.88rem',
                        color: feat.included ? 'var(--text-primary)' : 'var(--text-muted)',
                        opacity: feat.included ? 1 : 0.65,
                      }}
                    >
                      <Check
                        size={16}
                        color={feat.included ? 'var(--brand-green)' : '#94a3b8'}
                        style={{ flexShrink: 0, marginTop: 2 }}
                      />
                      <span>{feat.label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {isPlanPremium ? (
                  isCurrent ? (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ width: '100%' }}
                      onClick={() => handleSwitchTier(TIERS.FREE)}
                    >
                      Kembali ke Free (Simulasi)
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ width: '100%' }}
                      onClick={() => handleSwitchTier(TIERS.PREMIUM)}
                    >
                      <Sparkles size={16} /> Aktifkan Premium (Simulasi)
                    </button>
                  )
                ) : isCurrent ? (
                  <button type="button" className="btn btn-secondary" style={{ width: '100%' }} disabled>
                    Paket Anda Saat Ini
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ width: '100%' }}
                    onClick={() => handleSwitchTier(TIERS.FREE)}
                  >
                    Kembali ke Free (Simulasi)
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
