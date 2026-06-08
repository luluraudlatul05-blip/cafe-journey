import { Star, MapPin } from 'lucide-react';

export default function DessertCard({ dessert }) {
  const cafeName = dessert.cafes?.name || 'Unknown Cafe';

  return (
    <div className="bg-white dark:bg-[#2d1f2b] rounded-2xl overflow-hidden card-shadow hover:scale-[1.02] transition-transform duration-300 animate-fade-in">
      <div className="relative h-44 overflow-hidden">
        <img
          src={dessert.image_url || 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400'}
          alt={dessert.dessert_name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 text-xs px-2.5 py-1 rounded-full bg-pastel-pink/90 dark:bg-rose/40 text-rose-dark dark:text-soft-pink font-medium backdrop-blur-sm">
          {dessert.category}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-800 dark:text-white mb-1">{dessert.dessert_name}</h3>
        <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 text-sm mb-2">
          <MapPin className="w-3.5 h-3.5" />
          {cafeName}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-rose font-semibold">Rp{dessert.price?.toLocaleString('id-ID')}</span>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-medium">{dessert.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
