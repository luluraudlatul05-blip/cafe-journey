import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Coffee, Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/cafes', label: 'Cafes' },
  { to: '/desserts', label: 'Desserts' },
  { to: '/ai', label: 'AI Rekomendasi' },
  { to: '/admin', label: 'Admin' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-cream/80 dark:bg-[#1a1218]/80 border-b border-soft-pink/30 dark:border-rose/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <Coffee className="w-7 h-7 text-rose group-hover:scale-110 transition-transform" />
            <span className="text-xl font-bold text-rose-dark dark:text-soft-pink">
              Cafe Journey
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  location.pathname === link.to
                    ? 'bg-pastel-pink text-rose-dark dark:bg-rose/30 dark:text-soft-pink'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-soft-pink/50 dark:hover:bg-rose/20'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={toggleDarkMode}
              className="ml-2 p-2 rounded-full hover:bg-soft-pink/50 dark:hover:bg-rose/20 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-rose" />}
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button onClick={toggleDarkMode} className="p-2" aria-label="Toggle dark mode">
              {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-rose" />}
            </button>
            <button onClick={() => setOpen(!open)} className="p-2" aria-label="Toggle menu">
              {open ? <X className="w-6 h-6 text-rose" /> : <Menu className="w-6 h-6 text-rose" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden pb-4 animate-fade-in">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-medium ${
                  location.pathname === link.to
                    ? 'bg-pastel-pink text-rose-dark'
                    : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
