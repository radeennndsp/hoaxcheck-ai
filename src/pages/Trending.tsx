import { useState, useEffect } from 'react';
import { TrendingUp, Filter, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import TrendingCard from '../components/TrendingCard';
import { cn, DUMMY_TRENDING } from '../lib/utils';

export default function Trending() {
  const [items, setItems] = useState<any[]>(DUMMY_TRENDING);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('Semua');

  const categories = ['Semua', 'Kesehatan', 'Politik', 'Agama', 'Teknologi', 'Bencana', 'Lainnya'];

  useEffect(() => {
    fetch('/api/trending')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setItems(data);
        }
      })
      .catch(() => {});
  }, []);

  const filteredItems = filter === 'Semua' 
    ? items 
    : items.filter(item => item.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 text-slate-800">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight flex items-center gap-4">
            <TrendingUp className="w-8 h-8 text-green-600" />
            Hoaks Viral
          </h1>
          <p className="text-slate-500 mt-2 text-lg font-medium">Pantau berita dan pesan yang sedang ramai diverifikasi oleh masyarakat.</p>
        </div>

        <div className="flex items-center gap-3 glass p-1.5 rounded-2xl border border-white/40 shadow-sm overflow-x-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap",
                filter === cat ? "bg-white text-green-600 shadow-lg border border-white/50" : "text-slate-500 hover:text-slate-800"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array(8).fill(0).map((_, i) => (
            <div key={i} className="glass p-6 rounded-3xl border border-white/40 h-64 animate-pulse">
              <div className="flex justify-between mb-4">
                <div className="w-20 h-6 bg-white/50 rounded-full" />
                <div className="w-16 h-6 bg-white/50 rounded-lg" />
              </div>
              <div className="w-full h-4 bg-white/50 rounded mb-2" />
              <div className="w-full h-4 bg-white/50 rounded mb-2" />
              <div className="w-2/3 h-4 bg-white/50 rounded mb-8" />
              <div className="flex justify-between mt-auto">
                <div className="w-24 h-4 bg-white/50 rounded" />
                <div className="w-12 h-4 bg-white/50 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredItems.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <TrendingCard data={item} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 glass rounded-[3rem] border border-white/40 shadow-sm">
          <div className="w-20 h-20 bg-white/50 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/20">
            <Filter className="w-10 h-10 text-slate-300" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Belum Ada Data</h2>
          <p className="text-slate-500 font-medium">Tidak ada hoaks dalam kategori ini untuk saat ini.</p>
        </div>
      )}
    </div>
  );
}
