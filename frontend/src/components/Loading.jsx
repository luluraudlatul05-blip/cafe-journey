import { Coffee } from 'lucide-react';

export default function Loading({ message = 'Memuat...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
      <div className="relative">
        <Coffee className="w-12 h-12 text-rose animate-pulse-soft" />
      </div>
      <p className="mt-4 text-rose-dark dark:text-soft-pink font-medium">{message}</p>
      <div className="mt-3 flex gap-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-pastel-pink animate-pulse-soft"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  );
}
