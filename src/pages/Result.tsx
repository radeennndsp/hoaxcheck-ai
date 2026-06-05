import { useLocation, useNavigate, Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, HelpCircle, Share2, Copy, RefreshCw, ChevronDown, ExternalLink, Lightbulb, MessageSquare, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { cn } from '../lib/utils';
import ConfidenceMeter from '../components/ConfidenceMeter';

export default function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result;
  const [showReasoning, setShowReasoning] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 text-center">
        <AlertTriangle className="w-16 h-16 text-amber-500 mb-6" />
        <h2 className="text-2xl font-bold mb-2">Hasil Tidak Ditemukan</h2>
        <p className="text-gray-500 mb-8">Silakan lakukan pengecekan konten terlebih dahulu.</p>
        <Link to="/cek" className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg">Cek Sekarang</Link>
      </div>
    );
  }

  const verdictConfig: any = {
    'HOAKS': { color: 'bg-red-600', icon: AlertTriangle, label: 'KONTEN INI ADALAH HOAKS' },
    'FAKTA': { color: 'bg-green-600', icon: CheckCircle2, label: 'KONTEN INI ADALAH FAKTA' },
    'PERLU VERIFIKASI': { color: 'bg-amber-600', icon: HelpCircle, label: 'PERLU VERIFIKASI LEBIH LANJUT' },
  };

  const config = verdictConfig[result.verdict] || verdictConfig['PERLU VERIFIKASI'];

  const handleCopy = () => {
    navigator.clipboard.writeText(result.teksBalasan);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    const text = `🚨 *Hasil Cek Hoax: ${result.verdict}*\n\n"${result.summary}"\n\nCek selengkapnya di HoaxCheck AI.`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-20"
    >
      {/* Result Banner */}
      <div className={cn("py-20 px-4 text-white text-center relative overflow-hidden", config.color)}>
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
        
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center mb-8 border border-white/20 shadow-xl"
          >
            <config.icon className="w-12 h-12 text-white" />
          </motion.div>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl md:text-5xl font-black tracking-tight mb-4 leading-tight px-4"
          >
            {config.label}
          </motion.h1>
          <div className="px-6 py-2 bg-white/20 backdrop-blur-md rounded-full text-sm font-bold border border-white/30">
            Kategori: {result.category}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-12 relative z-20 space-y-6">
        {/* Confidence Meter Card */}
        <div className="glass rounded-[2rem] p-8 border border-white/40">
          <div className="flex justify-between items-end mb-6">
            <h3 className="text-slate-500 font-bold uppercase text-xs tracking-widest">Tingkat Keyakinan AI</h3>
            <span className="text-4xl font-black text-slate-900">{result.confidence}%</span>
          </div>
          <ConfidenceMeter percentage={result.confidence} verdict={result.verdict} />
        </div>

        {/* Summary Card */}
        <div className="glass rounded-[2rem] p-8 border border-white/40">
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            Ringkasan
          </h3>
          <p className="text-slate-700 text-lg leading-relaxed font-semibold mb-8">
            {result.summary}
          </p>

          {/* Reasoning Accordion */}
          <button
            onClick={() => setShowReasoning(!showReasoning)}
            className="w-full flex items-center justify-between p-4 bg-white/40 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/60 transition-all font-bold text-slate-700"
          >
            <span>Mengapa demikian? (Penjelasan Detail)</span>
            <ChevronDown className={cn("w-5 h-5 transition-transform", showReasoning && "rotate-180")} />
          </button>
          <AnimatePresence>
            {showReasoning && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="p-6 text-slate-600 leading-relaxed space-y-4 whitespace-pre-wrap italic border-l-4 border-green-600 mt-4 bg-green-50/30 rounded-r-xl font-medium">
                  {result.reasoning}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sources & Mini Education */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass rounded-[2rem] p-8 border border-white/40 flex flex-col h-full">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <ExternalLink className="w-5 h-5 text-blue-600" />
              Sumber Terpercaya
            </h3>
            <div className="space-y-3 flex-grow">
              {result.sources?.map((s: any, i: number) => (
                <a
                  key={i}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-3 rounded-xl border border-white/20 hover:bg-white/50 transition-all group"
                >
                  <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100">
                    <Search className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-bold text-slate-800 line-clamp-1">{s.title}</p>
                    <p className="text-[10px] text-slate-400 font-medium truncate">{s.url}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-[2rem] p-8 shadow-xl shadow-blue-600/20 text-white flex flex-col h-full relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <Lightbulb className="w-32 h-32 rotate-12" />
             </div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 relative z-10">
              <Lightbulb className="w-5 h-5" />
              Edukasi Mini
            </h3>
            <p className="text-blue-50 leading-relaxed font-bold relative z-10">
              {result.edukasiMini}
            </p>
          </div>
        </div>

        {/* WhatsApp Reply Card */}
        <div className="bg-slate-900 rounded-[2rem] p-8 shadow-2xl text-white">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                 <MessageSquare className="w-6 h-6 text-green-400" />
               </div>
               <div>
                 <h3 className="text-lg font-bold">Luruskan Berita di Grup WhatsApp</h3>
                 <p className="text-gray-400 text-sm">Copy teks balasan sopan ini untuk diedukasi.</p>
               </div>
            </div>
            <button
               onClick={handleCopy}
               className={cn(
                 "px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all",
                 copied ? "bg-green-500 text-white" : "bg-white text-gray-900 hover:bg-gray-100"
               )}
            >
              {copied ? (
                <> <CheckCircle2 className="w-5 h-5" /> Tersalin! </>
              ) : (
                <> <Copy className="w-5 h-5" /> Salin Teks </>
              )}
            </button>
          </div>
          
          <div className="bg-white/5 rounded-2xl p-6 font-medium text-gray-300 border border-white/10 italic leading-relaxed">
            {result.teksBalasan}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-8">
          <button
            onClick={handleShare}
            className="flex-1 px-8 py-5 bg-[#25D366] hover:bg-[#20bd5c] text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-xl shadow-green-100"
          >
            <Share2 className="w-6 h-6" />
            Bagikan ke WhatsApp
          </button>
          <button
            onClick={() => navigate('/cek')}
            className="flex-1 px-8 py-5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-900 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all"
          >
            <RefreshCw className="w-6 h-6" />
            Cek Konten Lain
          </button>
        </div>
      </div>
    </motion.div>
  );
}
