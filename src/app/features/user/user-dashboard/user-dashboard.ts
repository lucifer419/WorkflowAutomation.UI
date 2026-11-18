import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PurchaseRequestService } from '../../../shared/services/purchaserequest';
import { PurchaseRequestModel } from '../../../shared/models/purchaserequest.model';

@Component({
  selector: 'app-user-dashboard',
  imports: [RouterLink],
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css',
})
export class UserDashboard implements OnInit {
  private purchaseRequestService = inject(PurchaseRequestService);

  requests = signal<PurchaseRequestModel[]>([]);
  total = computed(() => this.requests().length);
  active = computed(() => this.requests().filter((r) => r.isactive).length);
  inactive = computed(() => this.total() - this.active());
  recent = computed(() => this.requests().slice(-5).reverse());

  ngOnInit() {
    this.purchaseRequestService.getAll().subscribe({
      next: (data) => this.requests.set(data),
      error: (err) => console.error(err),
    });
  }
}
