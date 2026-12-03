import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { UserService } from '../../../shared/services/user';
import { User } from '../../../shared/models/user.model';
import { AttendanceService } from '../../../shared/services/attendance';
import { TeamAttendanceModel } from '../../../shared/models/attendance.model';

@Component({
  selector: 'app-manager-team',
  imports: [DatePipe],
  templateUrl: './manager-team.html',
  styleUrls: ['../../user/my-requests/my-requests.css'], // same table style
  styles: [`
    .att { display: inline-block; padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }
    .att.present { color: #166534; background: #dcfce7; }
    .att.out { color: #1e40af; background: #dbeafe; }
    .att.absent { color: #991b1b; background: #fee2e2; }
  `],
})
export class ManagerTeam implements OnInit {
  private userService = inject(UserService);
  private attendanceService = inject(AttendanceService);

  users = signal<User[]>([]);
  // user id -> aaj ka attendance (backend na de to khali rehta hai)
  attendance = signal<Record<number, TeamAttendanceModel>>({});
  loading = signal(true);
  error = signal('');

  ngOnInit() {
    this.userService.getAll().subscribe({
      next: (data) => {
        this.users.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Failed to load users');
        this.loading.set(false);
      },
    });

    this.attendanceService.teamToday().subscribe({
      next: (data) => this.attendance.set(Object.fromEntries(data.map((a) => [a.userId, a]))),
      error: (err) => console.error(err),
    });
  }

  // Present = check-in hua, Checked Out = check-out bhi hua, warna Absent
  status(userId?: number) {
    const a = userId ? this.attendance()[userId] : undefined;
    if (!a?.checkInTime) return 'absent';
    return a.checkOutTime ? 'out' : 'present';
  }
}
