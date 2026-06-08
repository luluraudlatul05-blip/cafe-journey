import { Coffee, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-soft-pink/30 dark:border-rose/20 bg-cream/60 dark:bg-[#1a1218]/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Coffee className="w-5 h-5 text-rose" />
          <span className="font-semibold text-rose-dark dark:text-soft-pink">Cafe Journey</span>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
          Jurnal perjalanan kuliner cafe & dessert di Yogyakarta
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 flex items-center justify-center gap-1">
          Made with <Heart className="w-3 h-3 text-rose fill-rose" /> for cafe lovers
        </p>
      </div>
    </footer>
  );
}
