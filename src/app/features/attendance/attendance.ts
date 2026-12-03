import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AttendanceService } from '../../shared/services/attendance';
import { AttendanceModel, formatSeconds, workedSeconds } from '../../shared/models/attendance.model';
import { Pagination } from '../../shared/components/pagination/pagination';
import { AttendanceWidget } from '../../shared/components/attendance-widget/attendance-widget';

@Component({
  selector: 'app-attendance',
  imports: [DatePipe, FormsModule, Pagination, AttendanceWidget],
  templateUrl: './attendance.html',
  styleUrl: './attendance.css',
})
export class Attendance implements OnInit {
  private attendanceService = inject(AttendanceService);

  records = signal<AttendanceModel[]>([]);
  page = signal(1);
  totalPages = signal(0);
  totalCount = signal(0);
  error = signal('');

  // ek mahine ke max 31 din, isliye poora mahina ek page mein aata hai (summary ke liye zaroori)
  private pageSize = 31;

  // ek hi calendar: chuni hui date "YYYY-MM-DD" (default aaj, local time)
  selectedDay = signal(new Date().toLocaleDateString('en-CA'));

  // true = us date ka poora mahina, false = sirf wohi din
  wholeMonth = signal(true);

  // mahine ke records, ya selected din ke records
  visible = computed(() =>
    this.wholeMonth()
      ? this.records()
      : this.records().filter((r) => r.workDate.slice(0, 10) === this.selectedDay())
  );

  // total hours aur present days (sirf completed check-in/out records se)
  totalHours = computed(() => formatSeconds(this.visible().reduce((sum, r) => sum + workedSeconds(r), 0)));
  // ek din ke kai sessions ho sakte hain, isliye alag-alag dates gino
  daysPresent = computed(() => new Set(this.visible().map((r) => r.workDate.slice(0, 10))).size);

  ngOnInit() {
    this.loadHistory(1);
  }

  // date badalne par, mahina alag ho to us mahine ka data load hota hai
  onDayChange(day: string) {
    if (!day) return;
    const monthChanged = day.slice(0, 7) !== this.selectedDay().slice(0, 7);
    this.selectedDay.set(day);
    if (monthChanged) this.loadHistory(1);
  }

  loadHistory(page: number) {
    const [year, month] = this.selectedDay().slice(0, 7).split('-').map(Number);
    this.attendanceService.my(page, this.pageSize, year, month).subscribe({
      next: (data) => {
        this.error.set('');
        this.records.set(data.items);
        this.page.set(data.page);
        this.totalPages.set(data.totalPages);
        this.totalCount.set(data.totalCount);
      },
      error: () => this.error.set('Failed to load attendance history.'),
    });
  }

  duration(r: AttendanceModel) {
    return r.checkOutTime ? formatSeconds(workedSeconds(r)) : '—';
  }
}
