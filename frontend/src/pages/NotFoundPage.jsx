import { Link } from 'react-router-dom';
import { Coffee, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-4 text-center animate-fade-in">
      <div className="w-24 h-24 rounded-full bg-pastel-pink/50 dark:bg-rose/20 flex items-center justify-center mb-6">
        <Coffee className="w-12 h-12 text-rose/60" />
      </div>
      <h1 className="text-6xl font-bold text-rose-dark dark:text-soft-pink mb-2">404</h1>
      <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-3">
        Halaman Tidak Ditemukan
      </h2>
      <p className="text-gray-500 dark:text-gray-400 max-w-md mb-8">
        Sepertinya kamu tersesat di perjalanan cafe. Halaman yang dicari tidak ada.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-rose text-white rounded-full hover:bg-rose-dark transition-colors font-medium"
      >
        <Home className="w-5 h-5" />
        Kembali ke Home
      </Link>
    </div>
  );
}
