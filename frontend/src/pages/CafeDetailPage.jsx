import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Clock, ArrowLeft, ThumbsUp, ThumbsDown } from 'lucide-react';
import { api } from '../services/api';
import StarRating from '../components/StarRating';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';

export default function CafeDetailPage() {
  const { id } = useParams();
  const [cafe, setCafe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCafe = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getCafe(id);
      setCafe(data);
    } catch (err) {
      setError(err.message);
      setCafe(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetchCafe(); }, [fetchCafe]);

  if (loading) return <Loading message="Memuat detail cafe..." />;
  if (error) {
    const isNotFound = error.toLowerCase().includes('tidak ditemukan');
    return (
      <div>
        <Link to="/cafes" className="inline-flex items-center gap-2 text-rose hover:text-rose-dark mb-6 text-sm font-medium px-4 pt-10">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Cafe
        </Link>
        <ErrorState message={error} onRetry={isNotFound ? undefined : fetchCafe} />
      </div>
    );
  }
  if (!cafe) return null;

  const cafePhotos = (cafe.gallery || []).filter((g) => g.type === 'cafe');
  const foodPhotos = (cafe.gallery || []).filter((g) => g.type === 'food');

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 animate-fade-in">
      <Link to="/cafes" className="inline-flex items-center gap-2 text-rose hover:text-rose-dark mb-6 text-sm font-medium">
        <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Cafe
      </Link>

      {/* Header */}
      <div className="bg-white dark:bg-[#2d1f2b] rounded-2xl overflow-hidden card-shadow mb-8">
        <div className="relative h-64 sm:h-80">
          <img
            src={cafe.image_url || 'https://images.unsplash.com/photo-1554118811-1e0d58220f8d?w=800'}
            alt={cafe.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">{cafe.name}</h1>
            <StarRating rating={cafe.rating} />
          </div>
          <div className="flex flex-wrap gap-4 text-gray-500 dark:text-gray-400 text-sm mb-4">
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {cafe.location}</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {cafe.opening_hours}</span>
          </div>
          <p className="text-gray-600 dark:text-gray-300 mb-4">{cafe.address}</p>
          <div className="flex flex-wrap gap-2">
            {(cafe.category || []).map((cat) => (
              <span key={cat} className="px-3 py-1 rounded-full bg-pastel-pink/60 dark:bg-rose/20 text-rose-dark dark:text-soft-pink text-sm">
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery */}
      {(cafePhotos.length > 0 || foodPhotos.length > 0) && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-rose-dark dark:text-soft-pink mb-4">Galeri</h2>
          {cafePhotos.length > 0 && (
            <div className="mb-4">
              <h3 className="text-sm text-gray-500 mb-2">Foto Cafe</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {cafePhotos.map((photo) => (
                  <img key={photo.id} src={photo.image_url} alt="Cafe" className="rounded-xl h-40 object-cover w-full" loading="lazy" />
                ))}
              </div>
            </div>
          )}
          {foodPhotos.length > 0 && (
            <div>
              <h3 className="text-sm text-gray-500 mb-2">Foto Makanan</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {foodPhotos.map((photo) => (
                  <img key={photo.id} src={photo.image_url} alt="Food" className="rounded-xl h-40 object-cover w-full" loading="lazy" />
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Menus */}
      {cafe.menus?.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-rose-dark dark:text-soft-pink mb-4">Menu yang Pernah Dicoba</h2>
          <div className="bg-white dark:bg-[#2d1f2b] rounded-2xl card-shadow overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-soft-pink/30 dark:border-rose/10">
                  <th className="text-left p-4 text-sm text-gray-500">Menu</th>
                  <th className="text-left p-4 text-sm text-gray-500 hidden sm:table-cell">Kategori</th>
                  <th className="text-right p-4 text-sm text-gray-500">Harga</th>
                </tr>
              </thead>
              <tbody>
                {cafe.menus.map((menu) => (
                  <tr key={menu.id} className="border-b border-soft-pink/20 dark:border-rose/10 last:border-0">
                    <td className="p-4 font-medium text-gray-800 dark:text-white">{menu.menu_name}</td>
                    <td className="p-4 text-gray-500 hidden sm:table-cell">{menu.category}</td>
                    <td className="p-4 text-right text-rose font-semibold">Rp{menu.price?.toLocaleString('id-ID')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Reviews */}
      {cafe.reviews?.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-rose-dark dark:text-soft-pink mb-4">Review Pribadi</h2>
          <div className="space-y-4">
            {cafe.reviews.map((review) => (
              <div key={review.id} className="bg-white dark:bg-[#2d1f2b] rounded-2xl p-6 card-shadow">
                <p className="text-xs text-gray-400 mb-3">
                  Kunjungan: {new Date(review.visit_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
                <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">{review.review_text}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex gap-2">
                    <ThumbsUp className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-green-600 dark:text-green-400 mb-1">Kelebihan</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{review.pros}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <ThumbsDown className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-red-500 mb-1">Kekurangan</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{review.cons}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
