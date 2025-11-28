import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Bot, X } from 'lucide-react';
import Button from './Button';
import { generateAttendanceReport } from '../services/geminiService';
import { AttendanceStats } from '../types';

interface AIReportProps {
  stats: AttendanceStats;
  contextName: string;
  month: string;
  year: number;
}

const AIReport: React.FC<AIReportProps> = ({ stats, contextName, month, year }) => {
  const [report, setReport] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setIsOpen(true);
    const result = await generateAttendanceReport(contextName, month, year, stats);
    setReport(result);
    setLoading(false);
  };

  const closeReport = () => {
    setIsOpen(false);
    setTimeout(() => setReport(null), 300); // Clear after animation
  };

  return (
    <div className="mt-8">
      {!isOpen && (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
        >
            <Button 
                onClick={handleGenerate} 
                className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:to-indigo-600"
            >
                <Sparkles className="w-5 h-5 animate-pulse" />
                Generate Wonderful AI Report
            </Button>
        </motion.div>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: 20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: 20 }}
            className="overflow-hidden"
          >
            <div className="relative mt-4 glass-panel rounded-2xl p-6 border border-purple-500/30 shadow-[0_0_50px_rgba(168,85,247,0.15)]">
              <button 
                onClick={closeReport}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg shadow-lg">
                    <Bot className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                  AI Attendance Insights
                </h3>
              </div>

              {loading ? (
                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                  <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                  <p className="text-indigo-300 animate-pulse">Analyzing patterns & generating wisdom...</p>
                </div>
              ) : (
                <div className="prose prose-invert max-w-none">
                  <div className="bg-slate-900/50 p-6 rounded-xl border border-white/5 shadow-inner">
                    <div className="whitespace-pre-line text-lg leading-relaxed text-slate-200">
                        {report}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIReport;