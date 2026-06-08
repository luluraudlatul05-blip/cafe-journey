import { Link } from 'react-router-dom';
import { MapPin, Star, Wallet } from 'lucide-react';

export default function CafeCard({ cafe }) {
  return (
    <div className="bg-white dark:bg-[#2d1f2b] rounded-2xl overflow-hidden card-shadow hover:scale-[1.02] transition-transform duration-300 animate-fade-in">
      <div className="relative h-48 overflow-hidden">
        <img
          src={cafe.image_url || 'https://images.unsplash.com/photo-1554118811-1e0d58220f8d?w=600'}
          alt={cafe.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1">
          <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
          <span className="text-sm font-semibold">{cafe.rating}</span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-1">{cafe.name}</h3>
        <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 text-sm mb-3">
          <MapPin className="w-3.5 h-3.5" />
          {cafe.location}
        </div>
        <div className="flex items-center gap-1 text-rose text-sm mb-4">
          <Wallet className="w-3.5 h-3.5" />
          ~Rp{cafe.avg_budget?.toLocaleString('id-ID')}
        </div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {(cafe.category || []).slice(0, 2).map((cat) => (
            <span
              key={cat}
              className="text-xs px-2.5 py-1 rounded-full bg-pastel-pink/60 dark:bg-rose/20 text-rose-dark dark:text-soft-pink"
            >
              {cat}
            </span>
          ))}
        </div>
        <Link
          to={`/cafes/${cafe.id}`}
          className="block w-full text-center py-2.5 bg-rose text-white rounded-xl hover:bg-rose-dark transition-colors font-medium text-sm"
        >
          Lihat Detail
        </Link>
      </div>
    </div>
  );
}
