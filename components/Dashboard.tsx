import React, { useState, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend 
} from 'recharts';
import { motion } from 'framer-motion';
import { Users, UserCheck, CalendarOff, Activity, AlertTriangle, LogOut, Filter, PlusCircle } from 'lucide-react';
import StatsCard from './StatsCard';
import Button from './Button';
import AIReport from './AIReport';
import ManualEntryModal from './ManualEntryModal';
import { MOCK_DATA, COLORS, YEARS } from '../constants';
import { FilterType, MONTHS, WorkerData } from '../types';

interface DashboardProps {
  onLogout: () => void;
  userRole: 'admin' | 'viewer';
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout, userRole }) => {
  // State for Data
  const [workersData, setWorkersData] = useState<WorkerData[]>(MOCK_DATA);
  
  // State for Filters
  const [selectedMonth, setSelectedMonth] = useState<string>(MONTHS[new Date().getMonth()]);
  const [selectedYear, setSelectedYear] = useState<number>(YEARS[YEARS.length - 1]);
  const [selectedWorkerId, setSelectedWorkerId] = useState<string | number>("ALL");

  // State for Modal
  const [isEntryModalOpen, setIsEntryModalOpen] = useState(false);

  // --- Handle Manual Data Update ---
  const handleManualEntry = (workerId: number, date: Date, status: 'hadir' | 'sakit' | 'cuti' | 'mangkir') => {
    const year = date.getFullYear();
    const monthName = MONTHS[date.getMonth()];

    // We only have data for specific years in constants.ts. If year is outside, we might need to handle it.
    // For now, assuming user picks a valid date range or we create the bucket if missing (simple version: only update existing buckets).
    if (!YEARS.includes(year)) {
        alert(`Year ${year} is not in the current dashboard scope (2023-2025).`);
        return;
    }

    setWorkersData(prevData => prevData.map(worker => {
        if (worker.id === workerId) {
            const newYearlyRecords = { ...worker.yearlyRecords };
            
            // Ensure year exists
            if (!newYearlyRecords[year]) newYearlyRecords[year] = {};
            
            // Ensure month exists (should exist from init, but good to be safe)
            if (!newYearlyRecords[year][monthName]) {
                newYearlyRecords[year][monthName] = { hadir: 0, cuti: 0, sakit: 0, mangkir: 0, totalWorkDays: 0 };
            }

            // Update stats
            const newStats = { ...newYearlyRecords[year][monthName] };
            newStats[status] = newStats[status] + 1;
            // Optionally increment total work days if we consider this "adding" a day
            newStats.totalWorkDays = newStats.totalWorkDays + 1;

            newYearlyRecords[year][monthName] = newStats;

            return { ...worker, yearlyRecords: newYearlyRecords };
        }
        return worker;
    }));
  };

  // --- Logic to Aggregate Data ---
  const currentStats = useMemo(() => {
    let aggregate = {
      hadir: 0,
      cuti: 0,
      sakit: 0,
      mangkir: 0,
      totalWorkDays: 0,
      count: 0
    };

    if (selectedWorkerId !== "ALL") {
      // Single Worker Mode
      const worker = workersData.find(w => w.id === Number(selectedWorkerId));
      if (worker) {
        const monthly = worker.yearlyRecords[selectedYear][selectedMonth];
        return { ...monthly, contextName: worker.name };
      }
    } else {
      // Aggregate All Workers Mode
      workersData.forEach(worker => {
        const m = worker.yearlyRecords[selectedYear][selectedMonth];
        aggregate.hadir += m.hadir;
        aggregate.cuti += m.cuti;
        aggregate.sakit += m.sakit;
        aggregate.mangkir += m.mangkir;
        aggregate.totalWorkDays += m.totalWorkDays;
        aggregate.count++;
      });
      return { ...aggregate, contextName: "All Subcont Workers" };
    }
    return { ...aggregate, contextName: "Unknown" };
  }, [selectedMonth, selectedYear, selectedWorkerId, workersData]);

  // Derived metrics
  const totalDays = currentStats.totalWorkDays;
  const hadirRate = totalDays > 0 ? ((currentStats.hadir / totalDays) * 100).toFixed(1) : "0";
  
  // Data for Charts
  const pieData = [
    { name: 'Hadir', value: currentStats.hadir, color: COLORS.hadir },
    { name: 'Cuti', value: currentStats.cuti, color: COLORS.cuti },
    { name: 'Sakit', value: currentStats.sakit, color: COLORS.sakit },
    { name: 'Mangkir', value: currentStats.mangkir, color: COLORS.mangkir },
  ];

  const barData = workersData.map(w => ({
    name: w.name.split(" ")[0] + (w.name.split(" ")[1] ? " " + w.name.split(" ")[1].charAt(0) : ""), // Short name
    hadir: w.yearlyRecords[selectedYear][selectedMonth].hadir,
    sakit: w.yearlyRecords[selectedYear][selectedMonth].sakit,
    mangkir: w.yearlyRecords[selectedYear][selectedMonth].mangkir,
  })).slice(0, 12); // Show top 12

  return (
    <div className="min-h-screen bg-[#0f172a] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] text-white p-4 md:p-8">
      {/* Header */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4"
      >
        <div>
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 drop-shadow-sm">
            Subcont Dashboard
          </h1>
          <p className="text-slate-400 mt-1">Real-time attendance monitoring & AI Insights</p>
        </div>
        <div className="flex gap-4">
            {userRole === 'admin' && (
                <Button onClick={() => setIsEntryModalOpen(true)} className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 border-none shadow-lg shadow-cyan-500/20">
                    <PlusCircle size={18} /> Manual Entry
                </Button>
            )}
            <Button onClick={onLogout} variant="secondary" className="flex items-center gap-2">
                <LogOut size={18} /> Logout
            </Button>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="glass-panel p-4 rounded-2xl mb-8 flex flex-wrap gap-4 items-center border border-slate-700/50"
      >
        <div className="flex items-center gap-2 text-indigo-400 font-bold mr-4">
            <Filter size={20} />
            <span>FILTERS</span>
        </div>
        
        <select 
          value={selectedYear} 
          onChange={(e) => setSelectedYear(Number(e.target.value))}
          className="bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none text-white shadow-lg cursor-pointer hover:bg-slate-700 transition-colors"
        >
          {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
        </select>

        <select 
          value={selectedMonth} 
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none text-white shadow-lg cursor-pointer hover:bg-slate-700 transition-colors"
        >
          {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
        </select>

        <select 
          value={selectedWorkerId} 
          onChange={(e) => setSelectedWorkerId(e.target.value)}
          className="bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none text-white shadow-lg min-w-[200px] cursor-pointer hover:bg-slate-700 transition-colors"
        >
          <option value="ALL">All Workers (24)</option>
          {workersData.map(w => (
            <option key={w.id} value={w.id}>{w.name}</option>
          ))}
        </select>
      </motion.div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard 
          title="Attendance Rate" 
          value={hadirRate} 
          suffix="%"
          icon={UserCheck} 
          color={COLORS.hadir} 
          delay={0.1} 
        />
        <StatsCard 
          title="Total Leave (Cuti)" 
          value={currentStats.cuti} 
          icon={CalendarOff} 
          color={COLORS.cuti} 
          delay={0.2} 
        />
        <StatsCard 
          title="Sick Leave (Sakit)" 
          value={currentStats.sakit} 
          icon={Activity} 
          color={COLORS.sakit} 
          delay={0.3} 
        />
        <StatsCard 
          title="Absent (Mangkir)" 
          value={currentStats.mangkir} 
          icon={AlertTriangle} 
          color={COLORS.mangkir} 
          delay={0.4} 
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Pie Chart */}
        <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="glass-panel p-6 rounded-2xl col-span-1 lg:col-span-1 border-t-4 border-indigo-500"
        >
            <h3 className="text-xl font-bold mb-6 text-center">Distribution</h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                        >
                            {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Legend verticalAlign="bottom" height={36}/>
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </motion.div>

        {/* Bar Chart */}
        <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="glass-panel p-6 rounded-2xl col-span-1 lg:col-span-2 border-t-4 border-cyan-500"
        >
            <h3 className="text-xl font-bold mb-6 flex justify-between items-center">
                <span>Worker Performance</span>
                <span className="text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded">Days Count</span>
            </h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={selectedWorkerId === "ALL" ? barData : [
                         { 
                            name: currentStats.contextName, 
                            hadir: currentStats.hadir, 
                            sakit: currentStats.sakit, 
                            mangkir: currentStats.mangkir 
                         }
                    ]}>
                        <XAxis dataKey="name" stroke="#94a3b8" tick={{fontSize: 12}} />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip 
                            cursor={{fill: 'rgba(255,255,255,0.05)'}}
                            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}
                        />
                        <Legend />
                        <Bar dataKey="hadir" fill={COLORS.hadir} radius={[4, 4, 0, 0]} name="Present" />
                        <Bar dataKey="sakit" fill={COLORS.sakit} radius={[4, 4, 0, 0]} name="Sick" />
                        <Bar dataKey="mangkir" fill={COLORS.mangkir} radius={[4, 4, 0, 0]} name="Absent" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
      </div>

      {/* AI Report Section - Only visible to Admins */}
      {userRole === 'admin' && (
        <AIReport 
            stats={currentStats} 
            contextName={currentStats.contextName}
            month={selectedMonth}
            year={selectedYear}
        />
      )}

      {/* Modal Integration */}
      <ManualEntryModal 
        isOpen={isEntryModalOpen} 
        onClose={() => setIsEntryModalOpen(false)} 
        workers={workersData}
        onSave={handleManualEntry}
      />

    </div>
  );
};

export default Dashboard;