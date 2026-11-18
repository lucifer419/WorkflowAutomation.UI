import { Injectable, inject } from '@angular/core';
import { CreateRequestModel, PurchaseRequestModel } from '../models/purchaserequest.model';
import { HttpClient } from '@angular/common/http';
import { Role } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class PurchaseRequestService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7295/api/PurchaseRequest';      
  getAll() {
    return this.http.get<PurchaseRequestModel[]>(this.apiUrl + '/get-all-request');
  }
  createRequest(request: CreateRequestModel) {
    return this.http.post<{id : number}>(this.apiUrl + '/create-request', request);
  }
  approve(id: number, remarks?: string) {
    return this.http.put<PurchaseRequestModel>(`${this.apiUrl}/approve/${id}`, { remarks });
  }
  reject(id: number, remarks?: string) {
    return this.http.put<PurchaseRequestModel>(`${this.apiUrl}/reject/${id}`, { remarks });
  }
}

 