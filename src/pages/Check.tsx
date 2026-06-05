import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Type, Image, Link as LinkIcon, Send, Camera, X, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import LoadingState from '../components/LoadingState';
import { auth } from '../firebase';

type Tab = 'text' | 'image' | 'url';

export default function Check() {
  const [activeTab, setActiveTab] = useState<Tab>('text');
  const [content, setContent] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!content && !image) return;
    
    setLoading(true);
    setCurrentStep(1); // Reading content

    // Simulation steps for UX
    setTimeout(() => setCurrentStep(2), 1500); // Searching facts
    setTimeout(() => setCurrentStep(3), 3500); // Concluding

    try {
      const response = await fetch('/api/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: activeTab,
          content: activeTab === 'image' ? '' : content,
          imageBase64: activeTab === 'image' ? image : null,
          userId: auth.currentUser?.uid
        })
      });

      const result = await response.json();
      
      // Navigate after steps finish or with a slight delay
      setTimeout(() => {
        navigate('/hasil', { state: { result } });
      }, 5000);

    } catch (error) {
      console.error(error);
      setLoading(false);
      alert('Maaf, terjadi kesalahan. Silakan coba lagi.');
    }
  };

  const tabs = [
    { id: 'text', icon: Type, label: 'Teks / Pesan' },
    { id: 'image', icon: Image, label: 'Gambar / Screenshot' },
    { id: 'url', icon: LinkIcon, label: 'Link Artikel' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-20">
      <AnimatePresence>
        {loading && <LoadingState step={currentStep} />}
      </AnimatePresence>

      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Cek Hoaks Sekarang</h1>
        <p className="text-gray-600">Pastikan kebenaran informasi sebelum membagikannya.</p>
      </div>

      <div className="glass rounded-[2rem] border border-white/40 overflow-hidden shadow-2xl">
        {/* Tabs */}
        <div className="flex border-b border-white/20 p-2 gap-1 bg-white/30">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-4 px-2 rounded-2xl text-sm font-bold transition-all",
                activeTab === tab.id
                  ? "bg-white text-green-600 shadow-lg border border-white/50"
                  : "text-slate-500 hover:text-slate-800 hover:bg-white/50"
              )}
            >
              <tab.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="inline sm:hidden">{tab.label.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        <div className="p-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'text' && (
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Tempel pesan WhatsApp atau teks berita di sini..."
                className="w-full h-48 p-6 glass rounded-2xl focus:ring-2 focus:ring-green-500/20 focus:outline-none transition-all resize-none text-lg text-slate-800 placeholder:text-slate-400 shadow-inner"
              />
            )}

            {activeTab === 'image' && (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-72 border-2 border-dashed border-white/40 rounded-3xl flex flex-col items-center justify-center gap-4 glass hover:bg-white/50 hover:border-green-300 transition-all cursor-pointer relative overflow-hidden group"
              >
                {image ? (
                  <>
                    <img src={image} alt="Upload preview" className="absolute inset-0 w-full h-full object-contain p-4" />
                    <button
                      onClick={(e) => { e.stopPropagation(); setImage(null); }}
                      className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full shadow-lg hover:bg-red-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 bg-white/80 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform border border-white/50">
                      <Camera className="w-8 h-8 text-green-600" />
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-slate-900">Pilih atau Seret Gambar</p>
                      <p className="text-sm text-slate-500">Mendukung PNG, JPG (Maks. 5MB)</p>
                    </div>
                  </>
                )}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />
              </div>
            )}

            {activeTab === 'url' && (
              <div className="flex gap-2 glass p-2 rounded-2xl border border-white/40 focus-within:ring-2 focus-within:ring-green-500/20 transition-all">
                <div className="flex items-center pl-4 pr-2 text-slate-400">
                  <LinkIcon className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="https://..."
                  className="w-full py-4 text-lg bg-transparent focus:outline-none text-slate-800"
                />
              </div>
            )}
          </motion.div>

          <button
            onClick={handleSubmit}
            disabled={(!content && !image) || loading}
            className="w-full mt-8 btn-primary py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-6 h-6" />
            Cek Sekarang
          </button>
          
          <p className="mt-6 text-center text-xs text-gray-400 uppercase tracking-widest font-bold">
            Privasi Anda Terjamin · Tidak Ada Data yang Disimpan Tanpa Izin
          </p>
        </div>
      </div>

      <div className="mt-12 bg-blue-50 border border-blue-100 rounded-2xl p-6 flex gap-4">
        <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
        <div>
          <h4 className="font-bold text-blue-900 mb-1">Tips Cek Cepat</h4>
          <p className="text-sm text-blue-800/80 leading-relaxed">
            Untuk hasil terbaik, pastikan teks atau gambar yang Anda masukkan tidak terpotong. Untuk link, pastikan link tersebut mengarah langsung ke sumber berita.
          </p>
        </div>
      </div>
    </div>
  );
}
