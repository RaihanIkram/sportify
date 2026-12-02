import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  CalendarCheck,
  Check,
  Compass,
  Dumbbell,
  MapPin,
  Sparkles,
  TrendingUp,
  Trophy,
  Utensils,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getDashboardPathByRole, MEMBERSHIP_CONFIG } from '../../data/demoAccounts';
import { formatRupiah } from '../../utils/formatters';
import SmartImage from '../../components/common/SmartImage';

const FEATURE_CARDS = [
  {
    icon: Sparkles,
    title: 'Rekomendasi Olahraga Personal',
    badge: 'Simulasi AI',
    image: '/images/sport-badminton.jpg',
    alt: 'Pemain badminton berlatih di lapangan indoor',
    desc: 'Saran olahraga yang disesuaikan dengan tujuan, level aktivitas, minat, dan waktu luang Anda.',
  },
  {
    icon: CalendarCheck,
    title: 'Jadwal & Target Mingguan',
    badge: 'Planner',
    image: '/images/sport-running.jpg',
    alt: 'Pelari pagi berolahraga bersama di jalur kota',
    desc: 'Susun jadwal latihan harian/mingguan, atur target menit aktif, dan pantau pengingat agenda.',
  },
  {
    icon: TrendingUp,
    title: 'Activity Tracking & Progress',
    badge: 'Terukur',
    image: '/images/sport-gym.jpg',
    alt: 'Latihan kekuatan dengan dumbbell di pusat kebugaran',
    desc: 'Catat sesi olahraga, lihat estimasi kalori sederhana, dan pantau konsistensi mingguan Anda.',
  },
  {
    icon: Utensils,
    title: 'Nutrition Assistant',
    badge: 'Edukasi Umum',
    image: '/images/nutrition-meal.jpg',
    alt: 'Pilihan buah segar dan sayuran untuk nutrisi setelah olahraga',
    desc: 'Ide menu pendamping latihan dan tips hidrasi sebagai informasi umum yang mudah dipraktikkan.',
  },
  {
    icon: Trophy,
    title: 'Informasi Event Olahraga',
    badge: 'Komunitas Demo',
    image: '/images/event-community.jpg',
    alt: 'Peserta lari santai komunitas di pagi hari',
    desc: 'Jelajahi contoh agenda fun run, sparring badminton, hingga workshop kebugaran di Pontianak.',
  },
  {
    icon: MapPin,
    title: 'Cari & Booking Lapangan',
    badge: 'Add-on Gratis',
    image: '/images/venue-futsal.jpg',
    alt: 'Lapangan futsal rumput sintetis untuk latihan komunitas',
    desc: 'Fitur pendukung untuk menemukan fasilitas olahraga dan memesan slot tanpa komisi layanan Sportify.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Lengkapi Profil & Tujuan',
    desc: 'Isi tinggi, berat badan untuk indikator BMI umum, minat olahraga, level aktivitas, serta waktu luang.',
  },
  {
    num: '02',
    title: 'Dapatkan Rekomendasi Demo AI',
    desc: 'Sistem aturan lokal memberi pilihan olahraga, durasi, intensitas, dan tips pemula yang pas untuk Anda.',
  },
  {
    num: '03',
    title: 'Jadwalkan & Catat Aktivitas',
    desc: 'Masukkan saran ke jadwal mingguan, jalankan latihan, lalu catat hasilnya agar progress terus terpantau.',
  },
  {
    num: '04',
    title: 'Lengkapi dengan Event & Lapangan',
    desc: 'Simpan info event komunitas atau pesan slot lapangan dari pengelola bila membutuhkan fasilitas khusus.',
  },
];

export default function LandingPage() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="public-nav">
        <div className="container public-nav-inner">
          <Link to="/" className="brand-mark">
            <div className="brand-icon">
              <Activity size={20} />
            </div>
            <div>
              <div className="brand-name">Sportify</div>
              <div className="brand-tagline">My Sportify</div>
            </div>
          </Link>

          <nav className="public-nav-links" aria-label="Navigasi Landing Page">
            <a href="#masalah-solusi">Mengapa Sportify</a>
            <a href="#fitur">Fitur Utama</a>
            <a href="#cara-kerja">Cara Kerja</a>
            <a href="#paket">Free vs Premium</a>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {isAuthenticated ? (
              <Link to={getDashboardPathByRole(user.role)} className="btn btn-primary btn-sm">
                Buka Dashboard <ArrowRight size={16} />
              </Link>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm">
                Masuk Demo <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        {/* HERO */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div>
              <div className="hero-pill">
                <Compass size={15} />
                <span>Prototipe Demo SportsTech • Pontianak • Anaralasak.id</span>
              </div>
              <h1 className="hero-title">
                Asisten Olahraga Personal untuk Bantu Kamu{' '}
                <span className="hero-title-accent">Lebih Aktif &amp; Konsisten</span>
              </h1>
              <p className="hero-desc">
                <strong>My Sportify</strong> mendampingi pelajar, mahasiswa, dan pekerja muda merencanakan
                olahraga sesuai profil tubuh, tujuan kebugaran, serta waktu luang—lengkap dengan jadwal,
                pelacakan progres, panduan nutrisi umum, dan akses booking lapangan pendukung.
              </p>

              <div className="hero-cta-row">
                <Link to="/login" className="btn btn-primary btn-lg">
                  Mulai Sekarang <ArrowRight size={18} />
                </Link>
                <a href="#fitur" className="btn btn-secondary btn-lg">
                  Lihat Fitur
                </a>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <ShieldCheck size={16} color="var(--brand-green)" /> 4 Akun Demo Siap Uji
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Dumbbell size={16} color="var(--brand-blue)" /> Fokus Asisten Personal, Bukan Sekadar Booking
                </span>
              </div>
            </div>

            <div className="hero-visual-card">
              <SmartImage
                src="/images/hero-sport.jpg"
                alt="Pengguna berlatih kebugaran dengan panduan asisten olahraga"
                fallbackText="Foto Aktivitas Olahraga Sportify"
              />
              <div className="hero-floating-badge">
                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--brand-green)' }}>
                    SIMULASI ASISTEN HARIAN
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '0.94rem' }}>
                    Rekomendasi, Jadwal &amp; Progres Terhubung
                  </div>
                </div>
                <span className="badge badge-success">Demo Lokal</span>
              </div>
            </div>
          </div>
        </section>

        {/* MASALAH & SOLUSI */}
        <section id="masalah-solusi" className="section-block section-block-alt">
          <div className="container">
            <div className="section-heading">
              <div className="section-kicker">Masalah &amp; Solusi</div>
              <h2 className="section-title">Dari Niat Ingin Olahraga Menjadi Kebiasaan Terarah</h2>
              <p className="section-desc">
                Banyak orang ingin mulai rutin berolahraga, namun bingung memilih aktivitas yang pas, sulit
                mengatur jadwal di tengah kuliah atau kerja, dan kehilangan motivasi karena progres tidak tercatat.
              </p>
            </div>

            <div className="grid-3">
              <div className="card">
                <span className="badge badge-warning" style={{ marginBottom: 10 }}>Tantangan Umum</span>
                <h3 className="card-title" style={{ marginBottom: 8 }}>Bingung Mulai dari Mana</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Memilih jenis olahraga tanpa memperhatikan level kebugaran dan tujuan sering membuat latihan terasa
                  terlalu berat atau cepat bosan.
                </p>
              </div>
              <div className="card">
                <span className="badge badge-info" style={{ marginBottom: 10 }}>Pendekatan Sportify</span>
                <h3 className="card-title" style={{ marginBottom: 8 }}>Rekomendasi &amp; Jadwal Realistis</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Sportify memadukan profil, target, dan hari luang menjadi saran olahraga serta jadwal mingguan yang
                  mudah dieksekusi.
                </p>
              </div>
              <div className="card">
                <span className="badge badge-success" style={{ marginBottom: 10 }}>Ekosistem Terpadu</span>
                <h3 className="card-title" style={{ marginBottom: 8 }}>Pantau Progres &amp; Temukan Fasilitas</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Catat aktivitas, lihat capaian target mingguan, jelajahi contoh event lokal, hingga pesan lapangan
                  pendukung tanpa biaya komisi platform.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FITUR UNGGULAN */}
        <section id="fitur" className="section-block">
          <div className="container">
            <div className="section-heading">
              <div className="section-kicker">Fitur Utama Sportify</div>
              <h2 className="section-title">Pengalaman Terhubung dalam Satu Aplikasi</h2>
              <p className="section-desc">
                Seluruh modul di bawah ini telah diimplementasikan secara interaktif menggunakan data demo lokal di
                peramban Anda.
              </p>
            </div>

            <div className="grid-3">
              {FEATURE_CARDS.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="card card-hover" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ height: 175, position: 'relative', background: 'var(--bg-subtle)' }}>
                      <SmartImage src={item.image} alt={item.alt} />
                      <span
                        className="badge badge-info"
                        style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(255,255,255,0.92)' }}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <div style={{ padding: 18, flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                        <Icon size={18} color="var(--brand-green)" />
                        <h3 className="card-title">{item.title}</h3>
                      </div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.89rem' }}>{item.desc}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* CARA KERJA */}
        <section id="cara-kerja" className="section-block section-block-alt">
          <div className="container">
            <div className="section-heading">
              <div className="section-kicker">Cara Kerja Sportify</div>
              <h2 className="section-title">Empat Langkah Sederhana Memulai Rutinitas</h2>
            </div>

            <div className="stats-grid" style={{ marginBottom: 0 }}>
              {STEPS.map((step) => (
                <div key={step.num} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      background: 'var(--brand-gradient-soft)',
                      color: 'var(--brand-green-dark)',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {step.num}
                  </div>
                  <h3 className="card-title">{step.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FREE VS PREMIUM */}
        <section id="paket" className="section-block">
          <div className="container">
            <div className="section-heading">
              <div className="section-kicker">Paket Demo Member</div>
              <h2 className="section-title">Perbandingan Sportify Free &amp; Premium</h2>
              <p className="section-desc">
                {MEMBERSHIP_CONFIG.packagingDisclaimer}
              </p>
            </div>

            <div className="grid-2" style={{ maxWidth: 920, margin: '0 auto' }}>
              {MEMBERSHIP_CONFIG.plans.map((plan) => {
                const isPrem = plan.id === 'premium';
                return (
                  <div
                    key={plan.id}
                    className="card"
                    style={{
                      borderColor: isPrem ? 'var(--brand-green)' : 'var(--border-color)',
                      borderWidth: isPrem ? 2 : 1,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: 18,
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                        <h3 style={{ fontSize: '1.22rem', fontWeight: 800 }}>{plan.name}</h3>
                        <span className={`badge ${isPrem ? 'badge-premium' : 'badge-info'}`}>
                          {isPrem ? 'Rekomendasi Demo' : 'Dasar'}
                        </span>
                      </div>
                      <div style={{ fontSize: '1.65rem', fontWeight: 800, marginBottom: 4 }}>
                        {plan.price === 0 ? 'Gratis' : `${formatRupiah(plan.price)} / bulan`}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 14 }}>
                        {plan.periodLabel}
                      </div>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
                        {plan.tagline}
                      </p>

                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 9 }}>
                        {plan.features.map((feat) => (
                          <li
                            key={feat.label}
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: 8,
                              fontSize: '0.87rem',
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

                    <Link to="/login" className={`btn ${isPrem ? 'btn-primary' : 'btn-secondary'}`}>
                      Coba Akun {isPrem ? 'Premium' : 'Free'} di Demo <ArrowRight size={16} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA AKHIR */}
        <section className="section-block" style={{ paddingTop: 12 }}>
          <div className="container">
            <div
              className="card"
              style={{
                background: 'var(--brand-gradient)',
                color: '#ffffff',
                padding: '36px 28px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 20,
                border: 'none',
              }}
            >
              <div style={{ maxWidth: 620 }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, opacity: 0.9, marginBottom: 6 }}>
                  MY SPORTIFY • DEMONSTRASI INTERAKTIF
                </div>
                <h2 style={{ fontSize: '1.65rem', fontWeight: 800, marginBottom: 8 }}>
                  Siap Menjelajahi Pengalaman Member, Pengelola Lapangan, &amp; Admin?
                </h2>
                <p style={{ opacity: 0.92, fontSize: '0.95rem' }}>
                  Masuk instan dengan 4 akun demo lokal yang telah dilengkapi data contoh Pontianak.
                </p>
              </div>
              <Link
                to="/login"
                className="btn btn-lg"
                style={{ background: '#ffffff', color: 'var(--brand-green-dark)' }}
              >
                Masuk Halaman Demo <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer style={{ background: '#0f172a', color: '#cbd5e1', padding: '32px 0', fontSize: '0.86rem' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#ffffff' }}>
              Sportify — My Sportify
            </div>
            <div style={{ marginTop: 4 }}>
              Dikembangkan sebagai prototipe demonstrasi oleh <strong>Anaralasak.id</strong> (Konteks Demo: Pontianak).
            </div>
          </div>
          <div style={{ maxWidth: 480, color: '#94a3b8' }}>
            Catatan: Seluruh data venue, event, rekomendasi AI simulasi, estimasi kalori, dan transaksi keanggotaan
            pada aplikasi ini adalah data contoh lokal (<code>localStorage</code>) dan bukan layanan produksi.
          </div>
        </div>
      </footer>
    </div>
  );
}
