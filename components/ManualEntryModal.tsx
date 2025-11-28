import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, Save, CheckCircle } from 'lucide-react';
import Button from './Button';
import { WorkerData, MONTHS } from '../types';
import { COLORS } from '../constants';

interface ManualEntryModalProps {
  isOpen: boolean;
  onClose: () => void;
  workers: WorkerData[];
  onSave: (workerId: number, date: Date, status: 'hadir' | 'sakit' | 'cuti' | 'mangkir') => void;
}

const ManualEntryModal: React.FC<ManualEntryModalProps> = ({ isOpen, onClose, workers, onSave }) => {
  const [selectedWorkerId, setSelectedWorkerId] = useState<number>(workers[0]?.id || 1);
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [status, setStatus] = useState<'hadir' | 'sakit' | 'cuti' | 'mangkir'>('hadir');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(selectedWorkerId, new Date(date), status);
    onClose();
  };

  const statusOptions = [
    { value: 'hadir', label: 'Hadir (Present)', color: COLORS.hadir },
    { value: 'cuti', label: 'Cuti (Leave)', color: COLORS.cuti },
    { value: 'sakit', label: 'Sakit (Sick)', color: COLORS.sakit },
    { value: 'mangkir', label: 'Mangkir (Absent)', color: COLORS.mangkir },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 50, rotateX: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0, rotateX: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 50 }}
            transition={{ type: "spring", bounce: 0.4 }}
            className="relative w-full max-w-lg perspective-container"
          >
            <div className="glass-panel rounded-2xl p-6 md:p-8 border border-white/20 shadow-2xl overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-cyan-400 to-indigo-500" />
              
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-6 h-6 text-slate-400" />
              </button>

              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <div className="p-2 bg-indigo-500/20 rounded-lg">
                    <Save className="w-6 h-6 text-indigo-400" />
                </div>
                Manual Data Entry
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Date Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <Calendar size={16} className="text-cyan-400" /> Select Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-slate-800/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all"
                  />
                </div>

                {/* Worker Select */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <User size={16} className="text-purple-400" /> Worker Name
                  </label>
                  <select
                    value={selectedWorkerId}
                    onChange={(e) => setSelectedWorkerId(Number(e.target.value))}
                    className="w-full bg-slate-800/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all cursor-pointer"
                  >
                    {workers.map(w => (
                      <option key={w.id} value={w.id}>{w.name}</option>
                    ))}
                  </select>
                </div>

                {/* Status Selection */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-slate-300">Attendance Status</label>
                  <div className="grid grid-cols-2 gap-3">
                    {statusOptions.map((opt) => (
                      <label 
                        key={opt.value}
                        className={`
                          relative flex items-center justify-center p-3 rounded-xl cursor-pointer border transition-all duration-200
                          ${status === opt.value 
                            ? 'bg-slate-700/50 border-white/30 shadow-[0_0_15px_rgba(0,0,0,0.3)]' 
                            : 'bg-slate-800/30 border-slate-700 hover:bg-slate-700/50'}
                        `}
                        style={{ borderColor: status === opt.value ? opt.color : '' }}
                      >
                        <input
                          type="radio"
                          name="status"
                          value={opt.value}
                          checked={status === opt.value}
                          onChange={(e) => setStatus(e.target.value as any)}
                          className="sr-only"
                        />
                        <div className="flex items-center gap-2">
                            <div 
                                className="w-3 h-3 rounded-full shadow-[0_0_8px_currentColor]"
                                style={{ backgroundColor: opt.color }} 
                            />
                            <span className={status === opt.value ? 'font-bold text-white' : 'text-slate-400'}>
                                {opt.label.split(' ')[0]}
                            </span>
                        </div>
                        {status === opt.value && (
                            <motion.div
                                layoutId="checkmark"
                                className="absolute -top-2 -right-2 bg-white text-slate-900 rounded-full p-0.5"
                            >
                                <CheckCircle size={14} fill={opt.color} className="text-white" />
                            </motion.div>
                        )}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <Button type="submit" className="w-full text-lg">
                    Update Record
                  </Button>
                </div>

              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ManualEntryModal;