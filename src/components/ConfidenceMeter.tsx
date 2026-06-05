import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface ConfidenceMeterProps {
  percentage: number;
  verdict: string;
}

export default function ConfidenceMeter({ percentage, verdict }: ConfidenceMeterProps) {
  const getColors = () => {
    if (percentage > 70) return 'from-green-400 to-green-600 shadow-green-100';
    if (percentage >= 40) return 'from-amber-400 to-amber-600 shadow-amber-100';
    return 'from-red-400 to-red-600 shadow-red-100';
  };

  return (
    <div className="w-full h-8 bg-gray-100 rounded-full overflow-hidden p-1.5 relative border border-gray-200">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
        className={cn(
          "h-full rounded-full transition-all bg-gradient-to-r shadow-lg flex items-center justify-end px-2 overflow-hidden",
          getColors()
        )}
      >
        <div className="w-2 h-2 bg-white rounded-full opacity-50 shrink-0" />
      </motion.div>
      
      {/* Percentage Indicators */}
      <div className="absolute inset-0 flex justify-between items-center px-8 pointer-events-none opacity-20">
         <span className="text-[10px] font-black">20</span>
         <span className="text-[10px] font-black">40</span>
         <span className="text-[10px] font-black">60</span>
         <span className="text-[10px] font-black">80</span>
      </div>
    </div>
  );
}
