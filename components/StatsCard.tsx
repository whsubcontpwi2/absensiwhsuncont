import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  color: string;
  delay?: number;
  suffix?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon: Icon, color, delay = 0, suffix = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.6, delay, type: "spring", stiffness: 100 }}
      className="relative group perspective-container"
    >
      <div 
        className="glass-panel p-6 rounded-2xl h-full transform transition-transform duration-500 group-hover:scale-105 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] overflow-hidden"
        style={{ borderTop: `4px solid ${color}` }}
      >
        <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-10" style={{ backgroundColor: color }} />
        
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 rounded-xl bg-slate-800/50 shadow-inner">
            <Icon size={28} style={{ color }} />
          </div>
          <span className="text-sm font-medium text-slate-400 tracking-wider uppercase">{title}</span>
        </div>
        
        <div className="flex items-baseline gap-1">
          <h3 className="text-4xl font-bold text-white tracking-tight drop-shadow-lg">
            {value}
          </h3>
          {suffix && <span className="text-xl text-slate-400 font-medium">{suffix}</span>}
        </div>

        <div className="mt-4 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
                initial={{ width: 0 }}
                animate={{ width: typeof value === 'number' && suffix === '%' ? `${value}%` : '100%' }}
                transition={{ duration: 1.5, delay: delay + 0.3 }}
                className="h-full rounded-full"
                style={{ backgroundColor: color }}
            />
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;