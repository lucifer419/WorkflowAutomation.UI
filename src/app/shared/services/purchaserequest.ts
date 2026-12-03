import { Injectable, inject } from '@angular/core';
import { CreateRequestModel, PagedResult, PurchaseRequestModel, RequestFilter, UpdateRequestModel } from '../models/purchaserequest.model';
import { HttpClient, HttpParams } from '@angular/common/http';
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
  // search + filters + pagination (backend role ke hisab se khud filter karta hai)
  // mine = true: sirf logged-in user ki apni banayi hui requests (My Requests page ke liye)
  search(filter: RequestFilter, mine = false) {
    let params = new HttpParams().set('page', filter.page).set('pageSize', filter.pageSize);
    if (mine) params = params.set('mine', true);
    if (filter.status) params = params.set('status', filter.status);
    if (filter.fromDate) params = params.set('fromDate', filter.fromDate);
    if (filter.toDate) params = params.set('toDate', filter.toDate);
    if (filter.name?.trim()) params = params.set('name', filter.name.trim());
    return this.http.get<PagedResult<PurchaseRequestModel>>(`${this.apiUrl}/search`, { params });
  }
  getById(id: number) {
    return this.http.get<PurchaseRequestModel>(`${this.apiUrl}/get-by-id/${id}`);
  }
  update(id: number, request: UpdateRequestModel) {
    return this.http.put<void>(`${this.apiUrl}/update/${id}`, request);
  }
  cancel(id: number) {
    return this.http.put<void>(`${this.apiUrl}/cancel/${id}`, {});
  }
  approve(id: number, remarks?: string) {
    return this.http.put<PurchaseRequestModel>(`${this.apiUrl}/approve/${id}`, { remarks });
  }
  reject(id: number, remarks?: string) {
    return this.http.put<PurchaseRequestModel>(`${this.apiUrl}/reject/${id}`, { remarks });
  }
}

 