import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { PagedResult } from '../models/purchaserequest.model';
import { LeaveBalance, LeaveFilter, LeaveRequestDTO, LeaveRequestModel } from '../models/leave.model';

@Injectable({ providedIn: 'root' })
export class LeaveService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7295/api/LeaveRequest';

  // naya leave apply (response mein sirf id)
  create(request: LeaveRequestDTO) {
    return this.http.post<{ id: number }>(this.apiUrl, request);
  }

  // search + filters + pagination (backend role ke hisab se filter karta hai)
  // mine = true: sirf logged-in user ki apni leaves
  search(filter: LeaveFilter, mine = false) {
    let params = new HttpParams().set('page', filter.page).set('pageSize', filter.pageSize);
    if (mine) params = params.set('mine', true);
    if (filter.status) params = params.set('status', filter.status);
    if (filter.leaveType) params = params.set('leaveType', filter.leaveType);
    if (filter.fromDate) params = params.set('fromDate', filter.fromDate);
    if (filter.toDate) params = params.set('toDate', filter.toDate);
    return this.http.get<PagedResult<LeaveRequestModel>>(`${this.apiUrl}/search`, { params });
  }

  // logged-in user ka saal bhar ka balance (year na do to current year)
  balance(year?: number) {
    let params = new HttpParams();
    if (year) params = params.set('year', year);
    return this.http.get<LeaveBalance>(`${this.apiUrl}/balance`, { params });
  }

  getById(id: number) {
    return this.http.get<LeaveRequestModel>(`${this.apiUrl}/${id}`);
  }

  // sirf Pending leave, sirf creator (204)
  update(id: number, request: LeaveRequestDTO) {
    return this.http.put<void>(`${this.apiUrl}/${id}`, request);
  }

  cancel(id: number) {
    return this.http.put<void>(`${this.apiUrl}/cancel/${id}`, {});
  }

  // approve remarks nahi leta
  approve(id: number) {
    return this.http.put<LeaveRequestModel>(`${this.apiUrl}/approve/${id}`, {});
  }

  reject(id: number, remarks?: string) {
    return this.http.put<LeaveRequestModel>(`${this.apiUrl}/reject/${id}`, { remarks });
  }
}
