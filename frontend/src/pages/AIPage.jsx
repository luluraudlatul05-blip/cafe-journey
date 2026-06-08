import { useState } from 'react';
import { Sparkles, Star, Wallet, Send } from 'lucide-react';
import { api } from '../services/api';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';

const PURPOSES = ['Nugas', 'Nongkrong', 'Me time', 'Foto-foto', 'Date', 'Kuliner'];
const DESSERT_TYPES = ['Cheesecake', 'Donut', 'Croissant', 'Pastry', 'Ice Cream', 'Gelato', 'Cookies'];
const LOCATIONS = ['Malioboro', 'Prawirotaman', 'Kotagede', 'Sagan', 'Sleman', 'Kotabaru', 'Tugu', 'Gejayan', 'Seturan', 'Tamansari'];

export default function AIPage() {
  const [form, setForm] = useState({
    budget: '',
    location: '',
    dessertType: '',
    purpose: '',
    customQuery: '',
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const hasInput = form.customQuery.trim()
      || form.budget
      || form.location
      || form.dessertType
      || form.purpose;

    if (!hasInput) {
      setError('Isi minimal satu field atau tulis permintaan di kolom custom.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setResult(null);
      const data = await api.getAIRecommendation(form);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pastel-pink/60 dark:bg-rose/20 text-rose-dark dark:text-soft-pink text-sm font-medium mb-4">
          <Sparkles className="w-4 h-4" />
          Powered by AI
        </div>
        <h1 className="text-3xl font-bold text-rose-dark dark:text-soft-pink mb-2">AI Rekomendasi Cafe</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Ceritakan kebutuhanmu, AI akan merekomendasikan cafe terbaik dari database
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-[#2d1f2b] rounded-2xl p-6 sm:p-8 card-shadow mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
          <div>
            <label className="text-sm text-gray-500 mb-1.5 block">Budget Maksimal (Rp)</label>
            <input
              type="number"
              name="budget"
              value={form.budget}
              onChange={handleChange}
              placeholder="50000"
              className="w-full px-4 py-3 rounded-xl border border-soft-pink/50 dark:border-rose/20 bg-cream dark:bg-[#1a1218] focus:outline-none focus:ring-2 focus:ring-rose/30"
            />
          </div>
          <div>
            <label className="text-sm text-gray-500 mb-1.5 block">Lokasi</label>
            <select
              name="location"
              value={form.location}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-soft-pink/50 dark:border-rose/20 bg-cream dark:bg-[#1a1218] focus:outline-none focus:ring-2 focus:ring-rose/30"
            >
              <option value="">Semua Lokasi</option>
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-500 mb-1.5 block">Jenis Dessert</label>
            <select
              name="dessertType"
              value={form.dessertType}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-soft-pink/50 dark:border-rose/20 bg-cream dark:bg-[#1a1218] focus:outline-none focus:ring-2 focus:ring-rose/30"
            >
              <option value="">Tidak spesifik</option>
              {DESSERT_TYPES.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-500 mb-1.5 block">Tujuan Kunjungan</label>
            <select
              name="purpose"
              value={form.purpose}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-soft-pink/50 dark:border-rose/20 bg-cream dark:bg-[#1a1218] focus:outline-none focus:ring-2 focus:ring-rose/30"
            >
              <option value="">Pilih tujuan</option>
              {PURPOSES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-6">
          <label className="text-sm text-gray-500 mb-1.5 block">Atau tulis permintaanmu sendiri</label>
          <textarea
            name="customQuery"
            value={form.customQuery}
            onChange={handleChange}
            rows={3}
            placeholder="Contoh: Saya ingin cafe untuk mengerjakan tugas dengan budget maksimal Rp50.000 dan memiliki cheesecake."
            className="w-full px-4 py-3 rounded-xl border border-soft-pink/50 dark:border-rose/20 bg-cream dark:bg-[#1a1218] focus:outline-none focus:ring-2 focus:ring-rose/30 resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-3.5 bg-rose text-white rounded-xl hover:bg-rose-dark transition-colors font-medium disabled:opacity-50"
        >
          <Send className="w-5 h-5" />
          {loading ? 'Menganalisis...' : 'Dapatkan Rekomendasi'}
        </button>
      </form>

      {loading && <Loading message="AI sedang menganalisis data cafe..." />}
      {error && <ErrorState message={error} />}

      {result && (
        <div className="animate-fade-in">
          {result.summary && (
            <p className="text-center text-gray-600 dark:text-gray-300 mb-6 italic">{result.summary}</p>
          )}
          <div className="space-y-4">
            {(result.recommendations || []).map((rec, index) => (
              <div key={index} className="bg-white dark:bg-[#2d1f2b] rounded-2xl p-6 card-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-xs font-medium text-rose bg-pastel-pink/60 dark:bg-rose/20 px-2.5 py-1 rounded-full">
                      #{index + 1} Rekomendasi
                    </span>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mt-2">{rec.cafe_name}</h3>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-5 h-5 fill-yellow-400" />
                    <span className="font-semibold">{rec.rating}</span>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-3 leading-relaxed">{rec.reason}</p>
                <div className="flex items-center gap-1 text-rose font-medium text-sm">
                  <Wallet className="w-4 h-4" />
                  Estimasi biaya: Rp{rec.estimated_cost?.toLocaleString('id-ID')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
