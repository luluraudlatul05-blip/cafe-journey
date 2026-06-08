import { useEffect, useState, useCallback } from 'react';
import { api } from '../services/api';
import DessertCard from '../components/DessertCard';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';

const DESSERT_CATEGORIES = [
  'all', 'Cheesecake', 'Donut', 'Croissant', 'Pastry',
  'Ice Cream', 'Gelato', 'Cookies',
];

export default function DessertPage() {
  const [desserts, setDesserts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState('all');

  const fetchDesserts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const params = category !== 'all' ? { category } : {};
      const data = await api.getDesserts(params);
      setDesserts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => { fetchDesserts(); }, [fetchDesserts]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-rose-dark dark:text-soft-pink mb-2">Dessert Collection</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">
        Semua dessert yang pernah dicoba di perjalanan cafe Yogyakarta
      </p>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {DESSERT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              category === cat
                ? 'bg-rose text-white shadow-md shadow-rose/25'
                : 'bg-white dark:bg-[#2d1f2b] text-gray-600 dark:text-gray-300 hover:bg-pastel-pink/50 dark:hover:bg-rose/20 card-shadow'
            }`}
          >
            {cat === 'all' ? 'Semua' : cat}
          </button>
        ))}
      </div>

      {loading && <Loading message="Memuat dessert..." />}
      {error && <ErrorState message={error} onRetry={fetchDesserts} />}
      {!loading && !error && desserts.length === 0 && (
        <EmptyState title="Belum ada dessert" description="Dessert akan muncul setelah ditambahkan ke database." />
      )}
      {!loading && !error && desserts.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {desserts.map((dessert) => (
            <DessertCard key={dessert.id} dessert={dessert} />
          ))}
        </div>
      )}
    </div>
  );
}
