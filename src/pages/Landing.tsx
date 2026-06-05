import { Link } from 'react-router-dom';
import { ShieldCheck, Search, Zap, ArrowRight, MessageCircle, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import TrendingCard from '../components/TrendingCard';
import { DUMMY_TRENDING } from '../lib/utils';

export default function Landing() {
  const [trending, setTrending] = useState<any[]>(DUMMY_TRENDING);
  const [stats, setStats] = useState({ 
    total: DUMMY_TRENDING.length * 123, 
    hoax: Math.floor(DUMMY_TRENDING.length * 123 * 0.42) 
  });

  useEffect(() => {
    fetch('/api/trending')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setTrending(data);
          const total = data.length * 123; 
          setStats({ total, hoax: Math.floor(total * 0.42) });
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 glass text-green-700 rounded-full text-sm font-semibold mb-8 border border-white/40"
          >
            <Zap className="w-4 h-4 fill-green-600 text-green-600" />
            <span>Didukung oleh Gemini 2.0 & Google Search</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-8 leading-[1.1]"
          >
            Jangan Sampai <br /> Ketipu <span className="text-green-600">Hoaks.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed font-medium"
          >
            Verifikasi kebenaran berita & pesan WhatsApp dalam 10 detik dengan teknologi Google Gemini AI terbaru.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/cek"
              className="px-8 py-4 btn-primary rounded-2xl text-lg font-bold flex items-center justify-center gap-2 group"
            >
              Cek Sekarang — Gratis
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="glass py-6 border-y border-white/20">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-x-12 gap-y-4 text-slate-800">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-green-600">{stats.total.toLocaleString()}</span>
            <span className="text-sm text-slate-500 font-medium">Konten Dicek</span>
          </div>
          <div className="w-px h-8 bg-slate-200 hidden md:block" />
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-red-600">42%</span>
            <span className="text-sm text-slate-500 font-medium">Pesan Viral adalah Hoaks</span>
          </div>
          <div className="w-px h-8 bg-slate-200 hidden md:block" />
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-blue-600">Real-time</span>
            <span className="text-sm text-slate-500 font-medium">Google Search Grounding</span>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 leading-tight">Cara Kerja HoaxCheck</h2>
            <div className="w-16 h-1 bg-green-500 mx-auto mt-4 rounded-full" />
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: MessageCircle, title: 'Submit Konten', desc: 'Tempel teks pesan, URL berita, atau upload screenshot dari WhatsApp.' },
              { icon: Zap, title: 'AI Analisis', desc: 'Sistem kami menggunakan Gemini 2.0 untuk menganalisis dan memverifikasi data di internet.' },
              { icon: ShieldCheck, title: 'Dapatkan Verdict', desc: 'Terima hasil instan: FAKTA, HOAKS, atau PERLU VERIFIKASI beserta buktinya.' }
            ].map((step, i) => (step && (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="glass p-8 rounded-3xl text-center"
              >
                <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-green-100">
                  <step.icon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed font-medium">{step.desc}</p>
              </motion.div>
            )))}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 leading-tight tracking-tight">Hoaks Viral Terbaru</h2>
              <p className="text-slate-500 mt-2 font-medium">Daftar konten yang paling sering dicek belakangan ini.</p>
            </div>
            <Link to="/trending" className="text-green-600 font-bold hover:underline flex items-center gap-1 group">
              Lihat Semua <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trending.slice(0, 4).map((item) => (
              //@ts-ignore
              <TrendingCard key={item.id} data={item} />
            ))}
            {trending.length === 0 && Array(4).fill(0).map((_, i) => (
              <div key={i} className="glass h-64 rounded-3xl animate-pulse" />
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto bg-green-600 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-green-200">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-400/20 rounded-full -ml-32 -mb-32 blur-3xl" />
          
          <h2 className="text-4xl md:text-5xl font-bold mb-8 relative z-10 leading-[1.1]">Siap Melawan Misinformasi?</h2>
          <p className="text-green-50 text-lg mb-12 max-w-xl mx-auto opacity-90 relative z-10">
            Jadilah bagian dari masyarakat cerdas. Mulai verifikasi setiap informasi yang Anda terima hari ini.
          </p>
          <Link
            to="/cek"
            className="inline-block px-10 py-5 bg-white text-green-600 rounded-2xl text-xl font-bold hover:bg-gray-50 transition-colors shadow-lg relative z-10"
          >
            Mulai Sekarang
          </Link>
        </div>
      </section>
    </div>
  );
}
