import { Coffee } from 'lucide-react';

export default function EmptyState({ title = 'Belum ada data', description = 'Data akan muncul di sini.' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
      <div className="w-20 h-20 rounded-full bg-pastel-pink/50 dark:bg-rose/20 flex items-center justify-center mb-4">
        <Coffee className="w-10 h-10 text-rose/60" />
      </div>
      <h3 className="text-lg font-semibold text-rose-dark dark:text-soft-pink mb-2">{title}</h3>
      <p className="text-gray-500 dark:text-gray-400 max-w-md">{description}</p>
    </div>
  );
}
