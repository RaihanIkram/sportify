import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Activity, ArrowLeft, LogIn, ShieldAlert, Sparkles, UserCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DEMO_ACCOUNTS, getDashboardPathByRole } from '../../data/demoAccounts';
import ToastBanner from '../../components/common/ToastBanner';

export default function LoginPage() {
  const { user, isAuthenticated, loginWithCredentials, quickLogin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isAuthenticated && user) {
    return <Navigate to={getDashboardPathByRole(user.role)} replace />;
  }

  function handleManualSubmit(e) {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Mohon isi email dan kata sandi akun demo.');
      return;
    }
    const res = loginWithCredentials(email, password);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate(getDashboardPathByRole(res.user.role));
  }

  function handleQuickLogin(accountId) {
    setError('');
    const res = quickLogin(accountId);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate(getDashboardPathByRole(res.user.role));
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-page)', padding: '28px 16px 48px' }}>
      <div className="container" style={{ maxWidth: 1020 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <Link to="/" className="brand-mark">
            <div className="brand-icon">
              <Activity size={20} />
            </div>
            <div>
              <div className="brand-name">Sportify</div>
              <div className="brand-tagline">My Sportify</div>
            </div>
          </Link>

          <Link to="/" className="btn btn-secondary btn-sm">
            <ArrowLeft size={16} /> Kembali ke Landing Page
          </Link>
        </div>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* Form Login Manual */}
          <div className="card" style={{ padding: 26 }}>
            <div style={{ marginBottom: 18 }}>
              <span className="badge badge-info" style={{ marginBottom: 10 }}>Demo Login Lokal</span>
              <h1 style={{ fontSize: '1.45rem', fontWeight: 800 }}>Masuk ke Sportify</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: 4 }}>
                Gunakan email &amp; kata sandi akun demo di bawah atau pilih Quick Login di sebelah kanan.
              </p>
            </div>

            {error && <ToastBanner type="danger" message={error} onClose={() => setError('')} />}

            <form onSubmit={handleManualSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="form-field">
                <label htmlFor="login-email" className="form-label">Email Akun Demo</label>
                <input
                  id="login-email"
                  type="email"
                  className="form-input"
                  placeholder="contoh: free@sportify.demo"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="login-password" className="form-label">Kata Sandi</label>
                <input
                  id="login-password"
                  type="password"
                  className="form-input"
                  placeholder="sportify123"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: 4 }}>
                <LogIn size={17} /> Masuk ke Dashboard
              </button>
            </form>

            <div className="disclaimer-box" style={{ marginTop: 18 }}>
              <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>
                Autentikasi ini hanya simulasi lokal menggunakan daftar akun demo dan <code>localStorage</code>. Jangan
                gunakan mekanisme ini untuk sistem produksi.
              </span>
            </div>
          </div>

          {/* 4 Kartu Quick Login */}
          <div className="card" style={{ padding: 26 }}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <Sparkles size={18} color="var(--brand-green)" />
                <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Quick Login 4 Akun Demo</h2>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Klik salah satu kartu untuk langsung masuk dan menguji alur lintas peran (kata sandi semua akun:{' '}
                <code>sportify123</code>).
              </p>
            </div>

            <div style={{ display: 'grid', gap: 12 }}>
              {DEMO_ACCOUNTS.map((acc) => {
                const isPremium = acc.tier === 'premium';
                const badgeClass =
                  acc.role === 'member'
                    ? isPremium
                      ? 'badge-premium'
                      : 'badge-info'
                    : acc.role === 'manager'
                      ? 'badge-warning'
                      : 'badge-success';

                return (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => handleQuickLogin(acc.id)}
                    className="card card-hover"
                    style={{
                      textAlign: 'left',
                      padding: 14,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      width: '100%',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                        <span style={{ fontWeight: 800, fontSize: '0.96rem', color: 'var(--text-primary)' }}>
                          {acc.name}
                        </span>
                        <span className={`badge ${badgeClass}`}>
                          {acc.roleLabel} • {acc.tierLabel}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 3 }}>
                        <code>{acc.email}</code>
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{acc.description}</div>
                    </div>

                    <span className="btn btn-secondary btn-sm" style={{ flexShrink: 0 }}>
                      <UserCheck size={15} /> Masuk
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
