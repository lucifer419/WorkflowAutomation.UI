import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PurchaseRequestModel, RequestFilter } from '../../../shared/models/purchaserequest.model';
import { PurchaseRequestService } from '../../../shared/services/purchaserequest';
import { Pagination } from '../../../shared/components/pagination/pagination';


@Component({
  selector: 'app-purchaserequest',
  imports: [FormsModule, RouterLink, Pagination],
  templateUrl: './purchaserequest.html',
  styleUrl: './purchaserequest.css',
})
export class Purchaserequest implements OnInit {
  private purchaseRequestService = inject(PurchaseRequestService);
  purchaseResponse =  signal<PurchaseRequestModel[]>([]);
  page = signal(1);
  totalPages = signal(0);
  totalCount = signal(0);

  // search + filters (ngModel se bind)
  filter: RequestFilter = { status: '', fromDate: '', toDate: '', name: '', page: 1, pageSize: 10 };

  ngOnInit(){
    this.load();
  }

  load() {
    this.purchaseRequestService.search(this.filter).subscribe((data) => {
      this.purchaseResponse.set(data.items);
      this.page.set(data.page);
      this.totalPages.set(data.totalPages);
      this.totalCount.set(data.totalCount);
    });
  }

  // filter badalne par hamesha page 1 se shuru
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
}
