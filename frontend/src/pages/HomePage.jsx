import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Cake, Wallet, ArrowRight, Sparkles } from 'lucide-react';
import { api } from '../services/api';
import CafeCard from '../components/CafeCard';
import DessertCard from '../components/DessertCard';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';

export default function HomePage() {
  const [stats, setStats] = useState(null);
  const [cafes, setCafes] = useState([]);
  const [desserts, setDesserts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [statsData, cafesData, dessertsData] = await Promise.all([
        api.getStats(),
        api.getCafes(),
        api.getDesserts(),
      ]);
      setStats(statsData);
      setCafes(cafesData.slice(0, 3));
      setDesserts(dessertsData.slice(0, 3));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  if (loading) return <Loading message="Menyiapkan perjalanan cafe..." />;
  if (error) return <ErrorState message={error} onRetry={fetchData} />;

  const statCards = [
    { icon: Coffee, label: 'Cafe Dikunjungi', value: stats?.totalCafes || 0, color: 'bg-pastel-pink' },
    { icon: Cake, label: 'Dessert Dicoba', value: stats?.totalDesserts || 0, color: 'bg-soft-pink' },
    { icon: Wallet, label: 'Total Budget', value: `Rp${(stats?.totalBudget || 0).toLocaleString('id-ID')}`, color: 'bg-beige' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-20 sm:py-28 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pastel-pink/60 dark:bg-rose/20 text-rose-dark dark:text-soft-pink text-sm font-medium mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            Jurnal Kuliner Yogyakarta
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-rose-dark dark:text-soft-pink mb-6 animate-fade-in">
            Cafe Journey
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8 animate-fade-in">
            Dokumentasikan perjalanan kuliner cafe dan dessert di Yogyakarta.
            Temukan hidden gem, review pengalaman, dan dapatkan rekomendasi AI.
          </p>
          <Link
            to="/cafes"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-rose text-white rounded-full hover:bg-rose-dark transition-all hover:scale-105 font-medium shadow-lg shadow-rose/25 animate-fade-in"
          >
            Explore Cafes
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {statCards.map(({ icon: Icon, label, value, color }) => (
            <div
              key={label}
              className={`${color} dark:bg-[#2d1f2b] rounded-2xl p-6 card-shadow text-center animate-fade-in`}
            >
              <Icon className="w-8 h-8 text-rose mx-auto mb-3" />
              <p className="text-2xl font-bold text-rose-dark dark:text-soft-pink">{value}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Cafes */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-rose-dark dark:text-soft-pink">Featured Cafes</h2>
          <Link to="/cafes" className="text-rose hover:text-rose-dark text-sm font-medium flex items-center gap-1">
            Lihat Semua <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cafes.map((cafe) => (
            <CafeCard key={cafe.id} cafe={cafe} />
          ))}
        </div>
      </section>

      {/* Featured Desserts */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-rose-dark dark:text-soft-pink">Featured Desserts</h2>
          <Link to="/desserts" className="text-rose hover:text-rose-dark text-sm font-medium flex items-center gap-1">
            Lihat Semua <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {desserts.map((dessert) => (
            <DessertCard key={dessert.id} dessert={dessert} />
          ))}
        </div>
      </section>
    </div>
  );
}
