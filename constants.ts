import { WorkerData, MONTHS, AttendanceStats } from './types';

export const WORKER_NAMES = [
  "Aisyah", "Fitri", "Dewi", "Siti Maryati", 
  "Narti", "Jenab", "Santep", "Tri", 
  "Nia B1", "Masroh", "Iim", "Nadiroh", 
  "Nia B2", "erna", "Juju", "Vivi", 
  "Nafidoh", "Een", "Dahlia", "Anita", 
  "Eka", "Nuraini", "Laela", "Zarkasyi"
];

export const YEARS = [2023, 2024, 2025];

const generateRandomStats = (): AttendanceStats => {
  const totalDays = 22; // Approx work days
  const hadir = Math.floor(Math.random() * (totalDays - 15) + 15); // Mostly present
  const remainder = totalDays - hadir;
  
  const cuti = Math.floor(Math.random() * (remainder + 1));
  const sakit = Math.floor(Math.random() * (remainder - cuti + 1));
  const mangkir = remainder - cuti - sakit;

  return {
    hadir,
    cuti,
    sakit,
    mangkir,
    totalWorkDays: totalDays
  };
};

export const MOCK_DATA: WorkerData[] = WORKER_NAMES.map((name, index) => {
  const yearlyRecords: Record<number, Record<string, AttendanceStats>> = {};
  
  YEARS.forEach(year => {
    yearlyRecords[year] = {};
    MONTHS.forEach(month => {
      yearlyRecords[year][month] = generateRandomStats();
    });
  });

  return {
    id: index + 1,
    name,
    role: "Subcont Worker",
    yearlyRecords
  };
});

export const COLORS = {
  hadir: "#10b981", // Emerald 500
  cuti: "#3b82f6",  // Blue 500
  sakit: "#f59e0b", // Amber 500
  mangkir: "#ef4444" // Red 500
};