// Backend Attendance record (times UTC mein aate hain, aakhir mein Z)
export interface AttendanceModel {
  id: number;
  workDate: string;
  checkInTime: string;
  checkOutTime: string | null;
}

// GET api/Attendance/today: aaj ke saare sessions + total minutes (break shamil nahi)
export interface TodayAttendanceModel {
  sessions: AttendanceModel[];
  totalMinutes: number;
  totalSeconds: number;
  isCheckedIn: boolean;
}

// GET api/Attendance/team-today item (manager ki team ka aaj ka status; time null = abhi tak nahi hua)
export interface TeamAttendanceModel {
  userId: number;
  fullName: string;
  checkInTime: string | null;
  checkOutTime: string | null;
}

// check-in se check-out tak ke minutes (check-out na ho to 0)
export function workedMinutes(r: AttendanceModel): number {
  if (!r.checkOutTime) return 0;
  return Math.round((new Date(r.checkOutTime).getTime() - new Date(r.checkInTime).getTime()) / 60000);
}

// check-in se check-out tak ke seconds (total jodte waqt rounding na ho isliye)
export function workedSeconds(r: AttendanceModel): number {
  if (!r.checkOutTime) return 0;
  return Math.round((new Date(r.checkOutTime).getTime() - new Date(r.checkInTime).getTime()) / 1000);
}

// seconds ko dikhane layak format mein: 1 minute se kam ho to "25s", warna "8h 5m"
export function formatSeconds(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  return formatMinutes(Math.floor(seconds / 60));
}

// minutes ko "8h 5m" format mein
export function formatMinutes(mins: number): string {
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
}
