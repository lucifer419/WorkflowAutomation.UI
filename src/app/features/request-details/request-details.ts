import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe, Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PurchaseRequestModel } from '../../shared/models/purchaserequest.model';
import { PurchaseRequestService } from '../../shared/services/purchaserequest';

@Component({
  selector: 'app-request-details',
  imports: [DatePipe],
  templateUrl: './request-details.html',
  styleUrl: './request-details.css',
})
export class RequestDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private location = inject(Location);
  private purchaseRequestService = inject(PurchaseRequestService);

  request = signal<PurchaseRequestModel | null>(null);
  error = signal('');

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.purchaseRequestService.getById(id).subscribe({
      next: (data) => this.request.set(data),
      error: (err) => {
        console.error(err);
        this.error.set('Request not found');
      },
    });
  }

  back() {
    this.location.back();
  }
}
