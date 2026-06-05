import { Link, useLocation } from 'react-router-dom';
import { Shield, Menu, X, LogOut, History, TrendingUp, Search } from 'lucide-react';
import { useState } from 'react';
import { signInWithGoogle, logOut } from '../firebase';
import { cn } from '../lib/utils';

export default function Navbar({ user }: { user: any }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Beranda', path: '/', icon: Search },
    { name: 'Cek Hoaks', path: '/cek', icon: Shield },
    { name: 'Trending', path: '/trending', icon: TrendingUp },
  ];

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-green-600 p-1.5 rounded-lg group-hover:rotate-12 transition-transform shadow-md shadow-green-200">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">HoaxCheck AI</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-green-600",
                  location.pathname === link.path ? "text-green-600" : "text-gray-600"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
                <Link
                  to="/riwayat"
                  className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-green-600 transition-colors"
                >
                  <History className="w-4 h-4" />
                  Riwayat
                </Link>
                <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                  <img src={user.photoURL} alt={user.displayName} className="w-6 h-6 rounded-full" />
                  <span className="text-sm font-medium text-gray-700">{user.displayName?.split(' ')[0]}</span>
                  <button onClick={logOut} className="text-gray-400 hover:text-red-500 transition-colors">
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={signInWithGoogle}
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-green-100 flex items-center gap-2"
              >
                Masuk
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-gray-600" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-xl"
              >
                <link.icon className="w-5 h-5 text-green-600" />
                {link.name}
              </Link>
            ))}
            {user && (
              <Link
                to="/riwayat"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-xl"
              >
                <History className="w-5 h-5 text-green-600" />
                Riwayat
              </Link>
            )}
            <div className="pt-4 border-t border-gray-100">
              {user ? (
                <div className="flex items-center justify-between px-3">
                  <div className="flex items-center gap-3">
                    <img src={user.photoURL} alt={user.displayName} className="w-10 h-10 rounded-full" />
                    <span className="text-sm font-semibold">{user.displayName}</span>
                  </div>
                  <button onClick={logOut} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { signInWithGoogle(); setIsOpen(false); }}
                  className="w-full bg-green-600 text-white py-3 rounded-xl font-medium shadow-lg shadow-green-100"
                >
                  Masuk dengan Google
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
