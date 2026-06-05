import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { auth } from './firebase';
import Landing from './pages/Landing';
import Check from './pages/Check';
import Result from './pages/Result';
import Trending from './pages/Trending';
import History from './pages/History';
import Navbar from './components/Navbar';

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        <Navbar user={user} />
        <main>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/cek" element={<Check />} />
            <Route path="/hasil" element={<Result />} />
            <Route path="/trending" element={<Trending />} />
            <Route path="/riwayat" element={<History user={user} />} />
          </Routes>
        </main>
        <footer className="py-8 text-center text-gray-500 text-sm border-t border-gray-100 mt-auto bg-white">
          <p>© 2026 HoaxCheck AI. Lawan Hoaks Bersama AI. | by Raden Dewa Saktia Purnama</p>
        </footer>
      </div>
    </Router>
  );
}
