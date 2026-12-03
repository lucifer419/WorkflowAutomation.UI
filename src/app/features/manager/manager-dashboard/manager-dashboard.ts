import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../../core/auth';
import { PurchaseRequestService } from '../../../shared/services/purchaserequest';
import { PurchaseRequestModel } from '../../../shared/models/purchaserequest.model';
import { AttendanceWidget } from '../../../shared/components/attendance-widget/attendance-widget';

@Component({
  selector: 'app-manager-dashboard',
  imports: [FormsModule, AttendanceWidget],
  templateUrl: './manager-dashboard.html',
  styleUrls: ['../../user/user-dashboard/user-dashboard.css', './manager-dashboard.css'],
})
export class ManagerDashboard implements OnInit {
  private purchaseRequestService = inject(PurchaseRequestService);
  private auth = inject(Auth);

  requests = signal<PurchaseRequestModel[]>([]);
  error = signal('');
  rejectingId = signal<number | null>(null);
  remarks = '';

  // manager ki apni requests approval list mein nahi aati (backend bhi block karta hai)
  teamRequests = computed(() => this.requests().filter((r) => r.createdByUserId !== this.auth.getUserId()));
  pending = computed(() => this.teamRequests().filter((r) => r.status === 'Pending'));
  approved = computed(() => this.teamRequests().filter((r) => r.status === 'Approved').length);
  rejected = computed(() => this.teamRequests().filter((r) => r.status === 'Rejected').length);

  ngOnInit() {
    this.load();
  }

  load() {
    this.purchaseRequestService.getAll().subscribe({
      next: (data) => this.requests.set(data),
      error: (err) => console.error(err),
    });
  }

  approve(r: PurchaseRequestModel) {
    this.error.set('');
    this.purchaseRequestService.approve(r.id!).subscribe({
      next: () => this.load(),
      error: (err) => this.error.set(err.error?.message ?? 'Action failed'),
    });
  }

  startReject(r: PurchaseRequestModel) {
    this.rejectingId.set(r.id!);
    this.remarks = '';
  }

  confirmReject(r: PurchaseRequestModel) {
    this.error.set('');
    this.purchaseRequestService.reject(r.id!, this.remarks).subscribe({
      next: () => {
        this.rejectingId.set(null);
        this.load();
      },
      error: (err) => this.error.set(err.error?.message ?? 'Action failed'),
    });
  }
}
