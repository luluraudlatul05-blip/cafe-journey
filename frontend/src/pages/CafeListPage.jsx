import { useEffect, useState, useCallback } from 'react';
import { Search, Filter } from 'lucide-react';
import { api } from '../services/api';
import CafeCard from '../components/CafeCard';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';

const LOCATIONS = ['all', 'Malioboro', 'Prawirotaman', 'Kotagede', 'Sagan', 'Sleman', 'Kotabaru', 'Tugu', 'Gejayan', 'Klitikan', 'Seturan', 'Tamansari', 'Bintaran', 'Condongcatur'];
const CATEGORIES = ['all', 'Tempat nugas', 'Nongkrong', 'Dessert', 'Hidden gem', 'Date spot'];

export default function CafeListPage() {
  const [cafes, setCafes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('all');
  const [rating, setRating] = useState('');
  const [budget, setBudget] = useState('');
  const [category, setCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const fetchCafes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const params = {};
      if (search) params.search = search;
      if (location !== 'all') params.location = location;
      if (rating) params.rating = rating;
      if (budget) params.budget = budget;
      if (category !== 'all') params.category = category;
      const data = await api.getCafes(params);
      setCafes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, location, rating, budget, category]);

  useEffect(() => {
    const timer = setTimeout(fetchCafes, 300);
    return () => clearTimeout(timer);
  }, [fetchCafes]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-rose-dark dark:text-soft-pink mb-2">Daftar Cafe</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">
        Jelajahi {cafes.length} cafe yang pernah dikunjungi di Yogyakarta
      </p>

      {/* Search & Filters */}
      <div className="bg-white dark:bg-[#2d1f2b] rounded-2xl p-5 card-shadow mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari nama cafe..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-soft-pink/50 dark:border-rose/20 bg-cream dark:bg-[#1a1218] focus:outline-none focus:ring-2 focus:ring-rose/30"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-pastel-pink dark:bg-rose/20 text-rose-dark dark:text-soft-pink font-medium sm:w-auto"
          >
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 pt-4 border-t border-soft-pink/30 dark:border-rose/10 animate-fade-in">
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Lokasi</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-soft-pink/50 dark:border-rose/20 bg-cream dark:bg-[#1a1218] focus:outline-none focus:ring-2 focus:ring-rose/30"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>{loc === 'all' ? 'Semua Lokasi' : loc}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Min. Rating</label>
              <select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-soft-pink/50 dark:border-rose/20 bg-cream dark:bg-[#1a1218] focus:outline-none focus:ring-2 focus:ring-rose/30"
              >
                <option value="">Semua Rating</option>
                <option value="4.5">4.5+</option>
                <option value="4.0">4.0+</option>
                <option value="3.5">3.5+</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Max Budget</label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-soft-pink/50 dark:border-rose/20 bg-cream dark:bg-[#1a1218] focus:outline-none focus:ring-2 focus:ring-rose/30"
              >
                <option value="">Semua Budget</option>
                <option value="30000">≤ Rp30.000</option>
                <option value="40000">≤ Rp40.000</option>
                <option value="50000">≤ Rp50.000</option>
                <option value="60000">≤ Rp60.000</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Kategori</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-soft-pink/50 dark:border-rose/20 bg-cream dark:bg-[#1a1218] focus:outline-none focus:ring-2 focus:ring-rose/30"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat === 'all' ? 'Semua Kategori' : cat}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {loading && <Loading />}
      {error && <ErrorState message={error} onRetry={fetchCafes} />}
      {!loading && !error && cafes.length === 0 && (
        <EmptyState title="Cafe tidak ditemukan" description="Coba ubah filter atau kata kunci pencarian." />
      )}
      {!loading && !error && cafes.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cafes.map((cafe) => (
            <CafeCard key={cafe.id} cafe={cafe} />
          ))}
        </div>
      )}
    </div>
  );
}
