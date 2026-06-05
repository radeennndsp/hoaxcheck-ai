import { useState, useEffect } from 'react';
import { History as HistoryIcon, Search, AlertCircle, LogIn, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { signInWithGoogle } from '../firebase';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

export default function History({ user }: { user: any }) {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setLoading(true);
      fetch(`/api/history/${user.uid}`)
        .then(res => res.json())
        .then(data => {
          setItems(Array.isArray(data) ? data : []);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [user]);

  const filteredItems = items.filter(item => 
    item.contentSnippet.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.verdict.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <div className="w-24 h-24 bg-green-50 rounded-3xl flex items-center justify-center mx-auto mb-8">
           <LogIn className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-3xl font-black text-gray-900 mb-4">Masuk untuk Lihat Riwayat</h1>
        <p className="text-gray-500 mb-10 text-lg">Simpan riwayat pengecekan hoaks Anda dan bantu kami memetakan misinformasi dengan lebih baik.</p>
        <button
          onClick={signInWithGoogle}
          className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-green-100 w-full"
        >
          Masuk dengan Google
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 md:py-20 text-slate-800">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight flex items-center gap-4">
            <HistoryIcon className="w-8 h-8 text-green-600" />
            Riwayat Anda
          </h1>
          <p className="text-slate-500 mt-2 text-lg font-medium">Daftar konten yang pernah Anda verifikasi sebelumnya.</p>
        </div>

        <div className="relative group w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-green-600 transition-colors" />
          <input
            type="text"
            placeholder="Cari riwayat..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 glass border border-white/40 rounded-2xl focus:ring-2 focus:ring-green-500/20 focus:outline-none transition-all shadow-sm"
          />
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array(5).fill(0).map((_, i) => (
            <div key={i} className="glass p-6 rounded-2xl border border-white/40 h-24 animate-pulse" />
          ))}
        </div>
      ) : filteredItems.length > 0 ? (
        <div className="glass rounded-[2rem] border border-white/40 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/30 border-b border-white/20">
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Verdict</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Konten</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Waktu</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Kategori</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredItems.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-white/40 transition-colors cursor-pointer group"
                    onClick={() => navigate('/hasil', { state: { result: item } })}
                  >
                    <td className="px-8 py-6">
                      <span className={cn(
                        "status-badge",
                        item.verdict === 'HOAKS' ? "badge-hoaks" :
                        item.verdict === 'FAKTA' ? "badge-fakta" :
                        "badge-verif"
                      )}>
                        {item.verdict}
                      </span>
                    </td>
                    <td className="px-8 py-6 max-w-md">
                      <p className="text-sm font-bold text-slate-800 line-clamp-1 group-hover:text-green-600 transition-colors">
                        {item.contentSnippet === 'image_upload' ? '📷 Analisis Gambar/Screenshot' : item.contentSnippet}
                      </p>
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap">
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-tight">
                        <Clock className="w-3 h-3" />
                        {item.timestamp ? (
                           //@ts-ignore
                           format(new Date(item.timestamp._seconds * 1000 || item.timestamp), 'dd MMM yyyy, HH:mm', { locale: id })
                        ) : 'Baru saja'}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                       <span className="text-[10px] font-bold text-slate-500 bg-slate-100/50 px-2 py-1 rounded-md border border-white/20 uppercase tracking-wider">
                         {item.category}
                       </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="text-center py-24 glass rounded-[3rem] border border-white/40 shadow-sm">
          <div className="w-20 h-20 bg-white/50 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/20">
            <HistoryIcon className="w-10 h-10 text-slate-300" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Belum Ada Riwayat</h2>
          <p className="text-slate-500 mb-8 font-medium">Mulai cek konten pertamamu untuk melihat riwayat di sini!</p>
          <button
            onClick={() => navigate('/cek')}
            className="btn-primary px-8 py-3 rounded-xl font-bold"
          >
            Cek Hoaks Sekarang
          </button>
        </div>
      )}
    </div>
  );
}
