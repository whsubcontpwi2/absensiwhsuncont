export interface Worker {
  id: number;
  name: string;
  role: string;
}

export interface AttendanceStats {
  hadir: number; // Present
  cuti: number;  // Leave
  sakit: number; // Sick
  mangkir: number; // Absent without notice
  totalWorkDays: number;
}

export interface MonthlyData {
  month: string;
  stats: AttendanceStats;
}

export interface WorkerData extends Worker {
  // Structure: Year -> Month Name -> Stats
  yearlyRecords: Record<number, Record<string, AttendanceStats>>;
}

export const MONTHS = [
  "January", "February", "March", "April", "May", "June", 
  "July", "August", "September", "October", "November", "December"
];

export enum FilterType {
  ALL = "All Workers",
}