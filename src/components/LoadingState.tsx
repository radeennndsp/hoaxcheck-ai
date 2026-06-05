import { motion } from 'motion/react';
import { Loader2, Search, CheckCircle, FileText } from 'lucide-react';
import { cn } from '../lib/utils';

export default function LoadingState({ step }: { step: number }) {
  const steps = [
    { icon: FileText, label: 'Membaca konten...' },
    { icon: Search, label: 'Mencari fakta di internet...' },
    { icon: CheckCircle, label: 'Menyimpulkan hasil...' },
  ];

  return (
    <div className="fixed inset-0 z-[100] bg-white/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-12 relative flex justify-center">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center relative">
             <Loader2 className="w-12 h-12 text-green-600 animate-spin" />
          </div>
          {/* Pulsing circles */}
          <div className="absolute inset-0 bg-green-100 rounded-full -z-10 animate-ping opacity-20" />
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-2">Sedang Menganalisis</h2>
        <p className="text-gray-500 mb-12">Mohon tunggu sebentar, AI kami sedang bekerja keras.</p>

        <div className="space-y-6">
          {steps.map((s, i) => {
            const index = i + 1;
            const isActive = step >= index;
            const isCompleted = step > index;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: isActive ? 1 : 0.4, x: 0 }}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-2xl transition-all",
                  isActive ? "bg-white shadow-lg border border-gray-100" : "bg-transparent opacity-40"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center font-bold transition-all",
                  isCompleted ? "bg-green-100 text-green-600" : isActive ? "bg-green-600 text-white" : "bg-gray-100 text-gray-400"
                )}>
                  {isCompleted ? <CheckCircle className="w-6 h-6" /> : <s.icon className="w-5 h-5" />}
                </div>
                <span className={cn(
                  "text-lg font-semibold text-left flex-grow",
                  isActive ? "text-gray-900" : "text-gray-500"
                )}>
                  {s.label}
                </span>
                {isActive && !isCompleted && (
                  <Loader2 className="w-5 h-5 text-green-600 animate-spin" />
                )}
              </motion.div>
            );
          })}
        </div>
        
        <p className="mt-12 text-xs text-gray-400 font-medium uppercase tracking-[0.2em]">
          Ditenagai oleh Gemini 2.0 Flash
        </p>
      </div>
    </div>
  );
}
