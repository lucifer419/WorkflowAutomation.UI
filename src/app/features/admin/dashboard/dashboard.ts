import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PurchaseRequestService } from '../../../shared/services/purchaserequest';
import { PurchaseRequestModel } from '../../../shared/models/purchaserequest.model';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private purchaseRequestService = inject(PurchaseRequestService);

  requests = signal<PurchaseRequestModel[]>([]);
  total = computed(() => this.requests().length);
  pending = computed(() => this.requests().filter(r => r.status === 'Pending').length);
  approved = computed(() => this.requests().filter(r => r.status === 'Approved').length);
  rejected = computed(() => this.requests().filter(r => r.status === 'Rejected').length);
  // latest 5 requests, newest first
  recent = computed(() =>
    [...this.requests()]
      .sort((a, b) => (b.createdDate ?? '').localeCompare(a.createdDate ?? ''))
      .slice(0, 5)
  );

  ngOnInit() {
    this.purchaseRequestService.getAll().subscribe({
      next: data => this.requests.set(data),
      error: err => console.error(err),
    });
  }
}
