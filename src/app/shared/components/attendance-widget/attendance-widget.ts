import { Component, OnInit, computed, inject, output, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { forkJoin } from 'rxjs';
import { AttendanceService } from '../../services/attendance';
import { TodayAttendanceModel, formatSeconds, workedSeconds } from '../../models/attendance.model';

// roz ka kaam ka target (progress bar aur bars ki height isi se nikalte hain)
const GOAL_SECONDS = 8 * 3600;

// local date ko "YYYY-MM-DD" key mein badalta hai
const dateKey = (d: Date) => d.toLocaleDateString('en-CA');

// Aaj ka Check In / Check Out card + is hafte ke din-wise bars
// (dashboards aur Attendance page dono mein use hota hai)
@Component({
  selector: 'app-attendance-widget',
  imports: [DatePipe],
  templateUrl: './attendance-widget.html',
  styleUrl: './attendance-widget.css',
})
export class AttendanceWidget implements OnInit {
  private attendanceService = inject(AttendanceService);

  // check-in / check-out ke baad parent ko batata hai (history refresh ke liye)
  changed = output<void>();

  now = new Date();
  today = signal<TodayAttendanceModel | null>(null);
  // is hafte ke poore ho chuke sessions ke seconds, date key ke hisaab se (aaj wala alag se today() se aata hai)
  weekHistory = signal<Record<string, number>>({});
  busy = signal(false);
  error = signal('');

  // Mon-Sun ke 7 din: label, seconds, bar ki height
  days = computed(() => {
    const todayKey = dateKey(this.now);
    const todaySeconds = this.today()?.totalSeconds ?? 0;
    const monday = new Date(this.now);
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));

    return ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((label, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const key = dateKey(d);
      const seconds = key === todayKey ? todaySeconds : (this.weekHistory()[key] ?? 0);
      const height = seconds ? Math.max(8, Math.min(1, seconds / GOAL_SECONDS) * 44) : 4;
      return { key, label, seconds, height, isToday: key === todayKey };
    });
  });

  weekTotal = computed(() => formatSeconds(this.days().reduce((sum, d) => sum + d.seconds, 0)));

  // aaj ka progress % (8h goal ke against)
  progress = computed(() => Math.min(100, ((this.today()?.totalSeconds ?? 0) / GOAL_SECONDS) * 100));

  ngOnInit() {
    this.loadToday();
    this.loadWeek();
  }

  loadToday() {
    this.attendanceService.today().subscribe({
      next: (data) => this.today.set(data),
      error: () => this.error.set("Failed to load today's attendance."),
    });
  }

  // hafta do mahino mein bant sakta hai, isliye hafte ke dono mahine mangwate hain
  loadWeek() {
    const monday = new Date(this.now);
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);

    const months = new Map<string, [number, number]>();
    for (const d of [monday, sunday]) {
      months.set(`${d.getFullYear()}-${d.getMonth()}`, [d.getFullYear(), d.getMonth() + 1]);
    }

    forkJoin([...months.values()].map(([y, m]) => this.attendanceService.my(1, 100, y, m))).subscribe({
      next: (results) => {
        const totals: Record<string, number> = {};
        for (const r of results.flatMap((res) => res.items)) {
          const key = r.workDate.slice(0, 10);
          totals[key] = (totals[key] ?? 0) + workedSeconds(r);
        }
        this.weekHistory.set(totals);
      },
      error: () => this.error.set('Failed to load weekly attendance.'),
    });
  }

  // aaj ka sabse naya session (sabse late check-in wala)
  lastSession() {
    const sessions = this.today()?.sessions ?? [];
    return sessions.reduce<(typeof sessions)[number] | null>(
      (latest, s) => (!latest || s.checkInTime > latest.checkInTime ? s : latest),
      null
    );
  }

  // aaj ka total kaam ka time (break shamil nahi), jaise "6h 0m"
  total() {
    return formatSeconds(this.today()?.totalSeconds ?? 0);
  }

  // ek hi button: checked-in ho to Check out, warna Check in
  toggle() {
    if (this.today()?.isCheckedIn) this.checkOut();
    else this.checkIn();
  }

  checkIn() {
    this.run(this.attendanceService.checkIn(), 'Check-in failed.');
  }

  checkOut() {
    this.run(this.attendanceService.checkOut(), 'Check-out failed.');
  }

  // check-in / check-out ka common flow: call, phir today + week refresh
  private run(call: ReturnType<AttendanceService['checkIn']>, failMessage: string) {
    this.busy.set(true);
    this.error.set('');
    call.subscribe({
      next: () => {
        this.busy.set(false);
        this.loadToday();
        this.loadWeek();
        this.changed.emit();
      },
      error: (err) => {
        this.busy.set(false);
        this.error.set(err?.error?.message ?? failMessage);
      },
    });
  }
}
