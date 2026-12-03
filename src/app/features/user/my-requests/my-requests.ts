import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PurchaseRequestService } from '../../../shared/services/purchaserequest';
import { PurchaseRequestModel, RequestFilter } from '../../../shared/models/purchaserequest.model';
import { Pagination } from '../../../shared/components/pagination/pagination';

@Component({
  selector: 'app-my-requests',
  imports: [FormsModule, RouterLink, Pagination],
  templateUrl: './my-requests.html',
  styleUrl: './my-requests.css',
})
export class MyRequests implements OnInit {
  private purchaseRequestService = inject(PurchaseRequestService);

  requests = signal<PurchaseRequestModel[]>([]);
  loading = signal(true);
  error = signal('');
  page = signal(1);
  totalPages = signal(0);
  totalCount = signal(0);

  filter: RequestFilter = { status: '', fromDate: '', toDate: '', name: '', page: 1, pageSize: 10 };

  // edit mode (sirf Pending request)
  editingId = signal<number | null>(null);
  editName = '';
  editDescription = '';

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.purchaseRequestService.search(this.filter, true).subscribe({
      next: (data) => {
        this.requests.set(data.items);
        this.page.set(data.page);
        this.totalPages.set(data.totalPages);
        this.totalCount.set(data.totalCount);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Failed to load requests');
        this.loading.set(false);
      },
    });
  }

  applyFilters() {
    this.filter.page = 1;
    this.load();
  }

  clearFilters() {
    this.filter = { status: '', fromDate: '', toDate: '', name: '', page: 1, pageSize: 10 };
    this.load();
  }

  goToPage(page: number) {
    this.filter.page = page;
    this.load();
  }

  startEdit(request: PurchaseRequestModel) {
    this.editingId.set(request.id!);
    this.editName = request.name;
    this.editDescription = request.description;
  }

  cancelEdit() {
    this.editingId.set(null);
  }

  saveEdit(id: number) {
    this.purchaseRequestService
      .update(id, { name: this.editName, description: this.editDescription, isActive: true })
      .subscribe({
        next: () => {
          this.editingId.set(null);
          this.load();
        },
        error: (err) => {
          console.error(err);
          alert('Failed to update request');
        },
      });
  }

  cancelRequest(id: number) {
    if (!confirm('Cancel this request?')) return;
    this.purchaseRequestService.cancel(id).subscribe({
      next: () => this.load(),
      error: (err) => {
        console.error(err);
        alert('Failed to cancel request');
      },
    });
  }
}
