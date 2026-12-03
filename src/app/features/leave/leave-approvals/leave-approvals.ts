import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeaveService } from '../../../shared/services/leave';
import { Auth } from '../../../core/auth';
import { LEAVE_TYPES, LeaveFilter, LeaveRequestModel } from '../../../shared/models/leave.model';
import { Pagination } from '../../../shared/components/pagination/pagination';

// Manager: apni + direct reports ki leaves, Admin: sab leaves (backend filter karta hai)
@Component({
  selector: 'app-leave-approvals',
  imports: [FormsModule, DatePipe, Pagination],
  templateUrl: './leave-approvals.html',
  styleUrls: ['../../user/my-requests/my-requests.css'], // same table style
  styles: [`
    .by { display: block; margin-top: 4px; color: #64748b; font-size: 12px; }
    .actions button.approve { background: #16a34a; }
  `],
})
export class LeaveApprovals implements OnInit {
  private leaveService = inject(LeaveService);
  private auth = inject(Auth);

  leaveTypes = LEAVE_TYPES;
  myId = this.auth.getUserId();

  leaves = signal<LeaveRequestModel[]>([]);
  loading = signal(true);
  error = signal('');
  page = signal(1);
  totalPages = signal(0);
  totalCount = signal(0);
  busyId = signal<number | null>(null);

  // default: sirf Pending dikhao
  filter: LeaveFilter = { status: 'Pending', leaveType: '', fromDate: '', toDate: '', page: 1, pageSize: 10 };

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.leaveService.search(this.filter).subscribe({
      next: (data) => {
        this.leaves.set(data.items);
        this.page.set(data.page);
        this.totalPages.set(data.totalPages);
        this.totalCount.set(data.totalCount);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Failed to load leaves');
        this.loading.set(false);
      },
    });
  }

  applyFilters() {
    this.filter.page = 1;
    this.load();
  }

  clearFilters() {
    this.filter = { status: 'Pending', leaveType: '', fromDate: '', toDate: '', page: 1, pageSize: 10 };
    this.load();
  }

  goToPage(page: number) {
    this.filter.page = page;
    this.load();
  }

  // apni leave khud approve/reject nahi kar sakte
  canAct(leave: LeaveRequestModel) {
    return leave.status === 'Pending' && leave.createdByUserId !== this.myId;
  }

  approve(leave: LeaveRequestModel) {
    if (!confirm(`Approve leave of ${leave.createdByName}?`)) return;
    this.busyId.set(leave.id);
    this.leaveService.approve(leave.id).subscribe({
      next: () => {
        this.busyId.set(null);
        this.load();
      },
      error: (err) => this.onError(err, 'Failed to approve leave'),
    });
  }

  reject(leave: LeaveRequestModel) {
    const remarks = prompt(`Reject leave of ${leave.createdByName}? Remarks (optional):`);
    if (remarks === null) return; // Cancel dabaya
    this.busyId.set(leave.id);
    this.leaveService.reject(leave.id, remarks.trim() || undefined).subscribe({
      next: () => {
        this.busyId.set(null);
        this.load();
      },
      error: (err) => this.onError(err, 'Failed to reject leave'),
    });
  }

  private onError(err: any, fallback: string) {
    console.error(err);
    this.busyId.set(null);
    alert(err.error?.message ?? fallback);
  }
}
