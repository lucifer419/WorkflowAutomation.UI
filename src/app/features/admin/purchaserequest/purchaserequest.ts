import { Component, OnInit, inject, signal } from '@angular/core';
import { PurchaseRequestModel } from '../../../shared/models/purchaserequest.model';
import { PurchaseRequestService } from '../../../shared/services/purchaserequest';


@Component({
  selector: 'app-purchaserequest',
  imports: [],
  templateUrl: './purchaserequest.html',
  styleUrl: './purchaserequest.css',
})
export class Purchaserequest implements OnInit {
  private purchaseRequestService = inject(PurchaseRequestService);
  purchaseResponse =  signal<PurchaseRequestModel[]>([]);
  ngOnInit(){
    this.purchaseRequestService.getAll().subscribe((data) => {
      this.purchaseResponse.set(data);
    });
  }
}