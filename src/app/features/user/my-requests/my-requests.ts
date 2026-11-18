import { Component, OnInit, inject, signal } from '@angular/core';
import { PurchaseRequestService } from '../../../shared/services/purchaserequest';
import { PurchaseRequestModel } from '../../../shared/models/purchaserequest.model';

@Component({
  selector: 'app-my-requests',
  imports: [],
  templateUrl: './my-requests.html',
  styleUrl: './my-requests.css',
})
export class MyRequests implements OnInit {
  private purchaseRequestService = inject(PurchaseRequestService);

  requests = signal<PurchaseRequestModel[]>([]);
  loading = signal(true);
  error = signal('');

  ngOnInit() {
    this.purchaseRequestService.getAll().subscribe({
      next: (data) => {
        this.requests.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Failed to load requests');
        this.loading.set(false);
      },
    });
  }
}
