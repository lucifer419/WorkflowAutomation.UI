import { Component, OnInit, inject, signal, viewChild } from '@angular/core';
import { LeaveBalance } from '../leave-balance/leave-balance';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeaveService } from '../../../shared/services/leave';
import { LEAVE_TYPES, LeaveFilter, LeaveRequestDTO, LeaveRequestModel } from '../../../shared/models/leave.model';
import { Pagination } from '../../../shared/components/pagination/pagination';

// My Requests page ke "Leave" tab ki list
@Component({
  selector: 'app-my-leaves',
  imports: [FormsModule, DatePipe, Pagination, LeaveBalance],
  templateUrl: './my-leaves.html',
  // table/filters ke liye my-requests ka style
  styleUrls: ['../../user/my-requests/my-requests.css', './my-leaves.css'],
})
export class MyLeaves implements OnInit {
  private leaveService = inject(LeaveService);
  private balance = viewChild(LeaveBalance);

  leaveTypes = LEAVE_TYPES;

  leaves = signal<LeaveRequestModel[]>([]);
  loading = signal(true);
  error = signal('');
  page = signal(1);
  totalPages = signal(0);
  totalCount = signal(0);

  filter: LeaveFilter = { status: '', leaveType: '', fromDate: '', toDate: '', page: 1, pageSize: 10 };

  // edit mode (sirf Pending leave), my-requests jaisa inline edit
  editingId = signal<number | null>(null);
  edit: LeaveRequestDTO = { leaveType: 'Casual', fromDate: '', toDate: '', reason: '' };

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.leaveService.search(this.filter, true).subscribe({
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
    this.filter = { status: '', leaveType: '', fromDate: '', toDate: '', page: 1, pageSize: 10 };
    this.load();
  }

  goToPage(page: number) {
    this.filter.page = page;
    this.load();
  }

  startEdit(leave: LeaveRequestModel) {
    this.editingId.set(leave.id);
    this.edit = {
      leaveType: leave.leaveType,
      fromDate: leave.fromDate.slice(0, 10),
      toDate: leave.toDate.slice(0, 10),
      reason: leave.reason,
    };
  }

  cancelEdit() {
    this.editingId.set(null);
  }

  saveEdit(id: number) {
    if (!this.edit.reason.trim()) {
      alert('Reason is required');
      return;
    }
    this.leaveService.update(id, this.edit).subscribe({
      next: () => {
        this.editingId.set(null);
        this.load();
        this.balance()?.load(); // din badle ho sakte hain
      },
      error: (err) => {
        console.error(err);
        // backend 400 par { message } bhejta hai
        alert(err.error?.message ?? 'Failed to update leave');
      },
    });
  }

  cancelLeave(id: number) {
    if (!confirm('Cancel this leave?')) return;
    this.leaveService.cancel(id).subscribe({
      next: () => {
        this.load();
        this.balance()?.load(); // cancelled leave ab nahi gini jaati
      },
      error: (err) => {
        console.error(err);
        alert(err.error?.message ?? 'Failed to cancel leave');
      },
    });
  }
}
