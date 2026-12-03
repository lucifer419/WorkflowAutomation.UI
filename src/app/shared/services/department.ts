import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Department, DepartmentWithCount } from '../models/user.model';
import { PagedResult } from '../models/purchaserequest.model';

@Injectable({ providedIn: 'root' })
export class DepartmentService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7295/api/Department/get-all-dept';
  private baseUrl = 'https://localhost:7295/api/Department';

  getAll() {
    return this.http.get<Department[]>(this.apiUrl);
  }

  // search + pagination (har department ke saath UserCount)
  search(search: string, page: number, pageSize: number) {
    let params = new HttpParams().set('page', page).set('pageSize', pageSize);
    if (search.trim()) params = params.set('search', search.trim());
    return this.http.get<PagedResult<DepartmentWithCount>>(`${this.baseUrl}/search`, { params });
  }

  create(name: string) {
    return this.http.post<Department>(this.baseUrl, { name });
  }

  update(id: number, name: string) {
    return this.http.put<Department>(`${this.baseUrl}/${id}`, { name });
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
