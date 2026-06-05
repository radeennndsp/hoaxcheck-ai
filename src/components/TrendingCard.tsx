import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, HelpCircle, Clock, Image as ImageIcon } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { id } from 'date-fns/locale';
import { cn } from '../lib/utils';

export default function TrendingCard({ data }: { data: any }) {
  const verdictConfig: any = {
    'HOAKS': { color: 'badge-hoaks', icon: AlertCircle, label: 'HOAKS' },
    'FAKTA': { color: 'badge-fakta', icon: CheckCircle2, label: 'FAKTA' },
    'PERLU VERIFIKASI': { color: 'badge-verif', icon: HelpCircle, label: 'VERIFIKASI' },
  };

  const config = verdictConfig[data.verdict] || verdictConfig['PERLU VERIFIKASI'];

  return (
    <div className="glass p-0 rounded-3xl hover:shadow-xl transition-all flex flex-col group h-full border border-white/40 overflow-hidden bg-white/50">
      {/* Image Section */}
      <div className="relative h-40 w-full bg-slate-200 overflow-hidden flex-shrink-0">
        {data.imageUrl ? (
          <img src={data.imageUrl} alt={data.category} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-300">
             <ImageIcon className="w-10 h-10" />
          </div>
        )}
        <div className="absolute top-3 left-3 shadow-lg">
          <div className={cn("status-badge", config.color)}>
            {config.label}
          </div>
        </div>
        <div className="absolute top-3 right-3 shadow-sm">
          <div className="text-[10px] font-bold text-slate-700 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md uppercase tracking-wider">
            {data.category}
          </div>
        </div>
      </div>
      
      {/* Content Section */}
      <div className="p-5 flex flex-col flex-grow">
        <p className="text-slate-800 font-semibold mb-4 line-clamp-3 leading-snug flex-grow text-sm md:text-base">
          {data.contentSnippet === 'image_upload' ? 'Analisis gambar/screenshot viral' : data.contentSnippet}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-200/60 mt-auto">
          <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold uppercase tracking-tight">
            <Clock className="w-3 h-3" />
            {data.timestamp ? (
              //@ts-ignore
              formatDistanceToNow(data.timestamp instanceof Date ? data.timestamp : new Date(data.timestamp._seconds ? data.timestamp._seconds * 1000 : data.timestamp), { addSuffix: true, locale: id })
            ) : 'Baru saja'}
          </div>
          <div className="text-[10px] font-black text-slate-900 bg-slate-100 px-2 py-1 rounded-md">
            {data.confidence}% CONF.
          </div>
        </div>
      </div>
    </div>
  );
}
