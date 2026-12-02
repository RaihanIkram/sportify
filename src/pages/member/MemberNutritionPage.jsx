import { useMemo, useState } from 'react';
import { Droplets, Info, Utensils } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { buildSeedData, NUTRITION_DISCLAIMER } from '../../data/seedData';
import { getMemberProfile } from '../../services/storageService';
import SmartImage from '../../components/common/SmartImage';
import StatusBadge from '../../components/common/StatusBadge';
import PremiumLockCard from '../../components/common/PremiumLockCard';

export default function MemberNutritionPage() {
  const { user } = useAuth();
  const isPremium = user?.tier === 'premium';
  const profile = useMemo(() => getMemberProfile(user.id), [user.id]);
  const guides = useMemo(() => buildSeedData().nutritionGuides, []);
  const [selectedContext, setSelectedContext] = useState('Semua');

  const visibleGuides = useMemo(() => {
    const allowed = isPremium ? guides : guides.filter((g) => g.tier === 'free');
    if (selectedContext === 'Semua') return allowed;
    return allowed.filter((g) => g.contextTag === selectedContext);
  }, [guides, isPremium, selectedContext]);

  // Patokan hidrasi umum sangat sederhana: ~30 ml x berat badan (edukasi umum)
  const weight = Number(profile?.weightKg) || 65;
  const hydrationLiters = (Math.round(((weight * 30) / 1000) * 10) / 10).toFixed(1);

  return (
    <div>
      <div className="page-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 4 }}>
            <h1 className="page-title">Nutrition Assistant</h1>
            <StatusBadge status={user.tier} />
          </div>
          <p className="page-subtitle">
            Panduan ide makanan pendamping olahraga dan hidrasi sebagai informasi edukasi umum.
          </p>
        </div>
      </div>

      {/* Disclaimer wajib */}
      <div className="alert alert-warning" style={{ marginBottom: 20 }}>
        <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>Informasi Umum, Bukan Saran Medis:</strong> {NUTRITION_DISCLAIMER}
        </div>
      </div>

      {/* Hero card + hidrasi sederhana */}
      <div className="grid-2" style={{ marginBottom: 22 }}>
        <div className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 190 }}>
            <SmartImage
              src="/images/nutrition-meal.jpg"
              alt="Pilihan makanan sehat dengan buah dan sayuran segar"
            />
          </div>
          <div style={{ padding: 18 }}>
            <h2 className="card-title" style={{ marginBottom: 6 }}>Prinsip Makan Seimbang untuk Pendamping Latihan</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Prioritaskan makanan utuh yang mudah dijangkau sehari-hari: karbohidrat sumber energi, protein untuk
              pemulihan otot, sayur/buah, serta cairan yang cukup.
            </p>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Droplets size={20} color="var(--brand-blue)" />
              <h2 className="card-title">Patokan Hidrasi Harian Sederhana</h2>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--brand-blue-dark)', marginBottom: 6 }}>
              ± {hydrationLiters} liter / hari
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Dihitung secara sederhana menggunakan patokan umum <code>30 ml × berat badan ({weight} kg)</code>.
              Kebutuhan nyata dapat berbeda tergantung suhu cuaca dan intensitas keringat saat berolahraga.
            </p>
          </div>

          <div className="disclaimer-box">
            <Info size={16} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>
              Untuk kebutuhan gizi khusus atau kondisi medis tertentu, konsultasikan langsung dengan dokter atau ahli
              gizi berlisensi.
            </span>
          </div>
        </div>
      </div>

      {isPremium && (
        <div className="chip-group" style={{ marginBottom: 18 }}>
          {['Semua', ...guides.map((g) => g.contextTag)].map((ctx) => (
            <button
              key={ctx}
              type="button"
              className={`chip-btn ${selectedContext === ctx ? 'active' : ''}`}
              onClick={() => setSelectedContext(ctx)}
            >
              {ctx}
            </button>
          ))}
        </div>
      )}

      <div className="grid-2" style={{ marginBottom: 22 }}>
        {visibleGuides.map((guide) => (
          <article key={guide.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="badge badge-info">{guide.contextTag}</span>
              <Utensils size={16} color="var(--brand-green)" />
            </div>

            <div>
              <h3 className="card-title" style={{ marginBottom: 4 }}>{guide.title}</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{guide.summary}</p>
            </div>

            <div style={{ background: 'var(--bg-subtle)', padding: 12, borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>Contoh Pilihan Makanan:</div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.86rem', color: 'var(--text-primary)', display: 'grid', gap: 5 }}>
                {guide.mealIdeas.map((idea) => (
                  <li key={idea}>{idea}</li>
                ))}
              </ul>
            </div>

            <div style={{ fontSize: '0.84rem', color: 'var(--brand-blue-dark)' }}>
              <strong>Tips Hidrasi:</strong> {guide.hydrationTip}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              <strong>Mengapa cocok:</strong> {guide.rationale}
            </div>
          </article>
        ))}
      </div>

      {!isPremium && (
        <PremiumLockCard
          title="Buka 3 Panduan Menu Tambahan (Strength, Pre-Workout & Pengelolaan Berat Badan)"
          description="Akun Free mendapatkan 1 panduan dasar pemulihan setelah kardio. Aktifkan simulasi Premium untuk membuka ide menu sebelum latihan, setelah strength training, serta panduan piring seimbang."
          previewItems={[
            'Ide menu pemulihan otot setelah Gym / Strength Training',
            'Camilan ringan 45–60 menit sebelum olahraga',
            'Panduan porsi seimbang untuk pengelolaan berat badan',
          ]}
        />
      )}
    </div>
  );
}
